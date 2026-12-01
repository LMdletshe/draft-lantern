function renderExplorerClassTabs() {
  const groups = ["All", ...championClasses];
  explorerClassTabs.innerHTML = groups.map(className =>
    `<button type="button" class="filter-tab ${activeExplorerClass === className ? "is-active" : ""}" data-champion-class="${className}" aria-pressed="${activeExplorerClass === className}">${escapeHtml(championClassDefinitions[className]?.label || "All")}</button>`
  ).join("");
  const types = Object.keys(championTypeDefinitions).filter(type => activeExplorerClass === "All" || championTypeDefinitions[type].parent === activeExplorerClass);
  explorerTypeFilters.hidden = !types.length;
  explorerTypeTabs.innerHTML = ["All", ...types].map(type =>
    `<button type="button" class="filter-tab ${activeExplorerSubclass === type ? "is-active" : ""}" data-champion-type="${type}" aria-pressed="${activeExplorerSubclass === type}">${escapeHtml(championTypeDefinitions[type]?.label || "All types")}</button>`
  ).join("");
  explorerClassDescription.textContent = championTypeDefinitions[activeExplorerSubclass]?.description
    || championClassDefinitions[activeExplorerClass]?.description || "Choose a class or playstyle type. Champions can appear in several groups.";
  explorerClassGuide.innerHTML = '<p>Riot provides broad class tags. These extra playstyle types use published class terminology and reviewed champion kits. Builds and forms can affect how a champion plays.</p>'
    + '<dl class="class-guide-list">' + Object.values({...championClassDefinitions,...championTypeDefinitions}).map(type =>
      `<div><dt>${escapeHtml(type.label)}</dt><dd>${escapeHtml(type.description)}</dd></div>`
    ).join('') + '</dl><p>' + championClassReview.sources.map(source =>
      `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a>`
    ).join(' · ') + '</p>';
}

function setExplorerClassFilters(className, type = "All") {
  activeExplorerClass = className;
  activeExplorerSubclass = type;
  explorerSearch.value = "";
  if (!championMatchesClassFilters(getChampion(activeExplorerChampion))) {
    activeExplorerChampion = champions.find(champion => championMatchesClassFilters(champion))?.name || "";
  }
  renderChampionExplorer();
}

function optionList(items, selected) {
  return items.map((item) => `<option value="${escapeHtml(item)}" ${item === selected ? "selected" : ""}>${escapeHtml(item)}</option>`).join("");
}

function populateMatchupControls() {
  const currentEnemyRole = enemyRole.value || "Top";
  const currentAllyRole = allyRole.value || currentEnemyRole;
  enemyRole.innerHTML = optionList(roles, currentEnemyRole);
  allyRole.innerHTML = optionList(roles, currentAllyRole);
  populateEnemyPicks();
}

function populateEnemyPicks() {
  const role = enemyRole.value || "Top";
  const picks = champions.filter((champion) => champion.roles.includes(role)).map((champion) => champion.name);
  const previous = picks.includes(enemyPick.value) ? enemyPick.value : picks[0];
  if (!picks.length) {
    enemyPick.innerHTML = "";
    return;
  }
  enemyPick.innerHTML = optionList(picks, previous);
}

function scoreCounter(enemy, candidate, role = candidate.roles[0]) {
  let score = 42;
  const reasons = [];
  const enemyTraits = getChampionProfileSignals(enemy);
  const candidateTraits = getChampionProfileSignals(candidate);
  const enemyWeaknesses = new Set(enemy.weakInto);
  const roleFit = getRoleFit(candidate, role);
  const smartRead = getSmartMatchupFactors(enemy, candidate);
  const kitRead = getKitCounterFactors(enemy, candidate);
  let evidence = 0;

  candidate.goodInto.forEach((trait) => {
    if (enemyTraits.has(trait)) {
      score += 8;
      evidence += 1;
      reasons.push(`${candidate.name} naturally attacks ${enemy.name}'s ${trait.replaceAll("-", " ")} pattern.`);
    } else if (enemyWeaknesses.has(trait)) {
      score += 4;
    }
  });

  candidateTraits.forEach((trait) => {
    if (enemyWeaknesses.has(trait)) {
      score += 9;
      evidence += 1;
      reasons.push(`${enemy.name} tends to dislike ${trait.replace("-", " ")} pressure.`);
    }
  });

  enemy.goodInto.forEach((trait) => {
    if (candidateTraits.has(trait)) {
      score -= 8;
    }
  });

  score += smartRead.scoreDelta;
  evidence += smartRead.positiveEvidence;
  reasons.push(...smartRead.positives.map((factor) => factor.reason));

  score += kitRead.scoreDelta;
  evidence += kitRead.evidence;
  reasons.push(...kitRead.positives.map((factor) => factor.reason));

  const override = explorerCounterOverrides[candidate.name]?.[enemy.name];
  if (override) {
    score += override.bonus;
    evidence += 3;
    reasons.unshift(override.reason);
  }

  if (roleFit.offRole) {
    score -= Math.round((1 - roleFit.score) * 16);
  } else {
    score += candidate.roles[0] === role ? 5 : 3;
  }

  const finalScore = Math.max(5, Math.min(97, Math.round(score)));

  return {
    candidate,
    score: finalScore,
    reasons: uniqueList(reasons).slice(0, 3),
    evidence,
    roleFit,
    kitFactors: kitRead.positives.slice(0, 3),
    smartFactors: uniqueList([...kitRead.positives, ...smartRead.positives]).slice(0, 4),
    smartRisks: smartRead.negatives.slice(0, 2),
    tier: getEvidenceBackedDifficulty(finalScore)
  };
}

function getEvidenceBackedDifficulty(score) {
  // Draft Room model scores cannot certify an exact counter.
  if (score >= 64) return { key: "modeled", label: "Modeled edge", className: "is-edge" };
  if (score >= 48) return { key: "even", label: "Modeled even", className: "is-even" };
  return { key: "difficult", label: "Modeled difficult", className: "is-difficult" };
}

function getKitCounterFactors(enemy, candidate) {
  const enemySignals = getChampionProfileSignals(enemy);
  const candidateSignals = getChampionProfileSignals(candidate);
  const checks = [
    {
      label: "Reliable lockdown",
      candidateAny: ["point-click", "lockdown", "crowd-control"],
      enemyAny: ["mobility", "dash", "assassin", "dive"],
      score: 14,
      evidence: 2,
      reason: `${candidate.name} has reliable control that can punish ${enemy.name}'s mobility or commit window.`
    },
    {
      label: "Anti-dive tools",
      candidateAny: ["peel", "disengage", "anti-dive", "spell-shield", "untargetable", "unstoppable"],
      enemyAny: ["dive", "assassin", "burst", "hard-engage"],
      score: 13,
      evidence: 2,
      reason: `${candidate.name}'s kit can break the first engage that ${enemy.name} usually needs.`
    },
    {
      label: "Range denial",
      candidateAny: ["range", "poke", "kite", "siege"],
      enemyAny: ["low-range", "immobile", "frontline"],
      score: 11,
      evidence: 1,
      reason: `${candidate.name} can threaten ${enemy.name} before ${enemy.name} reaches effective range.`
    },
    {
      label: "Tank shred",
      candidateAny: ["frontline-check", "high-dps", "marksman"],
      enemyAny: ["tank", "frontline", "durable", "sustain"],
      score: 11,
      evidence: 1,
      reason: `${candidate.name} brings sustained damage that directly attacks ${enemy.name}'s durability plan.`
    },
    {
      label: "Safety into pick",
      candidateAny: ["safe", "spell-shield", "untargetable", "unstoppable", "peel"],
      enemyAny: ["pick", "burst", "lockdown", "assassin"],
      score: 10,
      evidence: 1,
      reason: `${candidate.name} has defensive kit texture that lowers ${enemy.name}'s pick threat.`
    },
    {
      label: "Tempo punish",
      candidateAny: ["early", "duel", "skirmish", "snowball"],
      enemyAny: ["scaling", "item-reliant", "farming-jungle"],
      score: 10,
      evidence: 1,
      reason: `${candidate.name} can contest ${enemy.name} before the scaling or farm pattern stabilizes.`
    },
    {
      label: "Zone control",
      candidateAny: ["zone-control", "wave-clear", "global"],
      enemyAny: ["split-push", "roam", "proxy", "low-range"],
      score: 8,
      evidence: 1,
      reason: `${candidate.name} can slow down ${enemy.name}'s map or space-control pattern.`
    }
  ];

  const positives = checks.filter((check) =>
    traitsHaveAny(candidateSignals, check.candidateAny) && traitsHaveAny(enemySignals, check.enemyAny)
  );

  return {
    positives,
    scoreDelta: positives.reduce((total, item) => total + item.score, 0),
    evidence: positives.reduce((total, item) => total + item.evidence, 0)
  };
}

function populateExplorerControls() {
  const currentRole = explorerRole.value || "All";
  explorerRole.innerHTML = optionList(["All", ...roles], currentRole);

  const strengthOptions = [
    ["all", "All ability plans"],
    ["hard", "Direct ability interactions"]
  ];
  const currentStrength = explorerStrength.value || "all";
  explorerStrength.innerHTML = strengthOptions
    .map(([value, label]) => `<option value="${value}" ${value === currentStrength ? "selected" : ""}>${label}</option>`)
    .join("");
}

function getRankedExplorerMatchups(champion, role = "All") {
  return getResearchedExplorerMatchups(champion, role);
}

function getExplorerMatchups(champion) {
  const strength = explorerStrength.value || "all";
  return getRankedExplorerMatchups(champion, explorerRole.value || "All")
    .filter((result) => strength !== "hard" || result.rule.kind === "direct");
}

function getExplorerOpponentPlan(champion, opponent) {
  return getResearchedCounterRule(champion, opponent)?.play || "No researched plan for this pairing yet.";
}


function renderExplorerSearchResults() {
  const query = explorerSearch.value.trim().toLowerCase();

  const matches = champions
    .filter((champion) => championMatchesClassFilters(champion)
      && (!query || championMatchesQuery(champion, query)))
    .sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(query) ? 0 : 1;
      const bStarts = b.name.toLowerCase().startsWith(query) ? 0 : 1;
      return aStarts - bStarts || a.name.localeCompare(b.name);
    });

  explorerSearchResults.innerHTML = matches.length
    ? matches.map((champion) => `
        <button type="button" class="${activeExplorerChampion === champion.name ? "is-selected" : ""}" data-explorer-champion="${escapeHtml(champion.name)}" aria-pressed="${activeExplorerChampion === champion.name}">
          ${getChampionIconMarkup(champion, "small")}
          <span><strong>${escapeHtml(champion.name)}</strong><small>${escapeHtml(getChampionTypes(champion).join(" / ") || getChampionClasses(champion).filter(name => championClasses.includes(name)).join(" / "))} &middot; ${escapeHtml(champion.roles.join(" / "))}</small></span>
        </button>
      `).join("")
    : `<p class="empty-state">No champions match these filters.</p>`;
}

function selectExplorerChampion(name) {
  const champion = getChampion(name);
  if (!champion) return;
  activeExplorerChampion = champion.name;
  explorerSearch.value = "";
  renderChampionExplorer();
}

function renderChampionExplorer() {
  if (!explorerProfile || !explorerCounterResults) return;
  if (!explorerRole.innerHTML || !explorerStrength.innerHTML) populateExplorerControls();

  let champion = getChampion(activeExplorerChampion);
  if (!champion) {
    champion = getChampion("Xin Zhao") || champions[0];
    activeExplorerChampion = champion?.name || "";
  }
  renderExplorerClassTabs();
  explorerRosterCount.textContent = `${champions.length} champions`;

  if (!champion) {
    explorerProfile.innerHTML = `<p class="empty-state">Champion data is not available yet.</p>`;
    explorerCounterResults.innerHTML = "";
    return;
  }

  renderExplorerSearchResults();

  const scores = champion.scores;
  const info = getChampionInfo(champion);
  const evalRole = champion.roles[0];
  const tierEval = getChampionTierScore(champion, evalRole);
  const matchups = getExplorerMatchups(champion);
  const researchedCount = getRankedExplorerMatchups(champion).length;
  const dataSourceLabel = getRiotDataSourceLabel();

  explorerProfile.innerHTML = `
    <div class="explorer-profile__identity">
      ${getChampionIconMarkup(champion)}
      <div>
        <span>${escapeHtml(champion.roles.join(" / "))} &middot; ${escapeHtml(getDamageType(champion))} &middot; ${escapeHtml(getDifficulty(champion))} &middot; ${champion.dataLevel === "curated" ? "Curated profile" : "Modeled full profile"}</span>
        <h2>${escapeHtml(champion.name)}</h2>
        <strong>${escapeHtml(champion.style)}</strong>
        <p>${escapeHtml(champion.beginner)}</p>
      </div>
      <div class="explorer-profile__actions">
        <span>${researchedCount} ability plan${researchedCount === 1 ? "" : "s"}</span>
        ${champion.roles.map((role) => `<button class="text-button" type="button" data-explorer-pick="${escapeHtml(champion.name)}" data-role="${escapeHtml(role)}">Add as ${escapeHtml(role)}</button>`).join("")}
      </div>
    </div>

    <div class="explorer-profile-facts">
      <div><span>Classes</span><strong>${escapeHtml(getChampionClasses(champion).filter(name => championClasses.includes(name)).map(name => championClassDefinitions[name].label).join(" / "))}</strong></div>
      <div><span>Playstyle types</span><strong>${escapeHtml(getChampionTypes(champion).map(type => championTypeDefinitions[type]?.label || type).join(" / "))}</strong></div>
      <div><span>Patch tier model</span><strong>${escapeHtml(tierEval.tier.label)} as ${escapeHtml(evalRole)} (${tierEval.score}/100)</strong></div>
      <div><span>Role fit</span><strong>${escapeHtml(tierEval.roleFit.label)}${tierEval.roleFit.offRole ? ` for ${escapeHtml(evalRole)}` : ""}</strong></div>
      <div><span>Power curve</span><strong>${escapeHtml(champion.profile?.powerCurve || "Most reliable in the mid game")}</strong></div>
      <div><span>Fight pattern</span><strong>${escapeHtml(champion.profile?.fightPattern || getTeamfightPlan(champion))}</strong></div>
      <div><span>Riot attributes</span><strong>Attack ${info.attack || 0}/10, defense ${info.defense || 0}/10, magic ${info.magic || 0}/10, complexity ${info.difficulty || 0}/10</strong></div>
    </div>

    <div class="explorer-attributes">
      <section>
        <h3>Attributes</h3>
        <div class="tags">${champion.tags.map((tag) => `<span class="tag tag--${escapeHtml(tag)}">${escapeHtml(tag)}</span>`).join("")}</div>
      </section>
      <section>
        <h3>Strengths</h3>
        <ul>${getChampionStrengths(champion).slice(0, 5).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section>
        <h3>Weaknesses</h3>
        <ul>${getChampionWeaknesses(champion).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="explorer-score-section">
        <h3>Combat attributes</h3>
        ${[
          ["Attack", info.attack],
          ["Defense", info.defense],
          ["Magic", info.magic],
          ["Complexity", info.difficulty]
        ].map(([label, value]) => `
          <div class="explorer-score-row">
            <span>${label}</span>
            <div><i style="width: ${Math.max(0, Math.min(10, value || 0)) * 10}%"></i></div>
            <strong>${value || 0}/10</strong>
          </div>
        `).join("")}
      </section>
      <section class="explorer-score-section">
        <h3>Team contribution</h3>
        ${scoreKeys.map(([key, label]) => `
          <div class="explorer-score-row">
            <span>${escapeHtml(label)}</span>
            <div><i style="width: ${(scores[key] || 0) * 20}%"></i></div>
            <strong>${scores[key] || 0}/5</strong>
          </div>
        `).join("")}
      </section>
    </div>
  `;

  explorerCounterResults.innerHTML = `
    <div class="explorer-counter-heading">
      <div><p class="eyebrow">${escapeHtml(champion.name)} ability interactions</p><h2>${matchups.length} ability plan${matchups.length === 1 ? "" : "s"}</h2></div>
      <p>Ability tools are not whole-matchup recommendations. A stat-supported badge appears only when the dated all-ranks outcome evidence qualifies. Review ${escapeHtml(counterMatchupReview.patch)}.</p>
    </div>
    ${matchups.length
      ? `<div class="explorer-matchup-grid">${matchups.map((result, index) => renderResearchedCounterCard(result, index, true)).join("")}</div>`
      : `<p class="empty-state">No researched ${explorerStrength.value === "hard" ? "direct counter" : "answer"} entry for ${escapeHtml(champion.name)} with these opponent-role filters yet. The library covers ${new Set(counterMatchupRules.map((rule) => rule.enemy)).size} opponents; an empty result means research is missing, not that no counter exists.</p>`}
  `;
}


function renderResearchedCounterCard(result, index, explorer = false, toolOnly = false) {
  const shownChampion = explorer ? result.opponent : result.candidate;
  const outcome = !toolOnly && getMatchupOutcomeEvidence(result.rule);
  return `<article class="${explorer ? "explorer-matchup-card" : "counter-card"}">
    <div class="counter-card__top">
      ${getChampionIconMarkup(shownChampion, "small")}
      <div><span class="counter-card__rank">${outcome ? "Stat-supported pick" : "Conditional tool"}</span><h3>${escapeHtml(shownChampion.name)}</h3><small>${escapeHtml(result.rule.role)} vs ${escapeHtml(result.rule.enemyRole)}</small></div>
    </div>
    <span class="difficulty-pill ${result.tier.className}">${escapeHtml(result.tier.label)}</span>
    ${outcome ? renderMatchupOutcomeEvidence(result.rule) : '<p class="ability-tool-limit">Useful for a specific play. Check the timing and limits below.</p>'}
    ${renderCounterInteraction(result)}
    ${renderMatchupRunes(result.candidate, result.opponent, result.rule.role, result.rule)}
    <div class="counter-card__actions">
      ${explorer
        ? `<button class="text-button" type="button" data-details="${escapeHtml(result.opponent.name)}">View ${escapeHtml(result.opponent.name)}</button>`
        : `<button class="text-button" type="button" data-counter-pick="${escapeHtml(result.candidate.name)}" data-role="${escapeHtml(result.rule.role)}">${outcome ? "Use in team" : "Add conditional pick"}</button><button class="icon-button icon-button--small" type="button" data-details="${escapeHtml(result.candidate.name)}" aria-label="View ${escapeHtml(result.candidate.name)} details">i</button>`}
    </div>
  </article>`;
}

function renderCounters() {
  const enemy = getChampion(enemyPick.value);
  if (!enemy) {
    matchupOverview.innerHTML = "";
    counterResults.innerHTML = '<p class="empty-state">Choose an enemy champion to see researched counter interactions.</p>';
    return;
  }
  const role = allyRole.value || enemyRole.value;
  const candidates = getMatchupSuggestions(enemy, role, enemyRole.value, Boolean(matchupOffRole?.checked));
  const coverage = getCounterCoverage();
  const qualifiedIds = new Set(getQualifiedMatchupResults(enemy, role, enemyRole.value).map(result => result.rule.id));
  const tools = getResearchedCounters(enemy, role, enemyRole.value, Boolean(matchupOffRole?.checked))
    .filter(result => !qualifiedIds.has(result.rule.id)).slice(0, counterMatchupReview.maximumPicks);
  matchupOverview.innerHTML = `
    <div class="matchup-overview__enemy">
      ${getChampionIconMarkup(enemy, "small")}<div><span>Facing ${escapeHtml(enemy.name)} as enemy ${escapeHtml(enemyRole.value)}</span><strong>${escapeHtml(enemy.style)}</strong></div>
    </div>
    <div class="matchup-overview__notes">
      <span>${candidates.length} stat-supported ${escapeHtml(role)} pick${candidates.length === 1 ? "" : "s"} · ${escapeHtml(getRiotDataSourceLabel())}</span>
      <details><summary>How picks qualify</summary><p>Up to ${coverage.maximumPicks} picks with enough games, a positive matchup effect, and usable ability and rune evidence. ${coverage.entries} dated pairings qualify across ${coverage.rolesCovered}/${coverage.rolesTotal} lanes. Open each pick for its sources and patch.</p></details>
    </div>`;
  counterResults.innerHTML = (candidates.length
    ? candidates.map((result, index) => renderResearchedCounterCard(result, index)).join("")
    : `<p class="empty-state matchup-empty">No stat-supported pick is available for this patch and role.${tools.length ? ' Open the conditional tools below for specific ability plays.' : ' Try another role or champion.'}</p>`)
    + (tools.length ? `<details class="counter-ability-tools"><summary>Conditional ability tools · ${tools.length} options</summary><p>Use these for a specific ability interaction. Read the timing and watch-outs before picking.</p><div class="counter-results">${tools.map((result,index) => renderResearchedCounterCard(result,index,false,true)).join("")}</div></details>` : '');
}

function getMatchupSuggestions(enemy, role, enemyPosition) {
  return getQualifiedMatchupResults(enemy, role, enemyPosition).slice(0, counterMatchupReview.maximumPicks);
}

function showChampionDetails(name) {
  const champion = getChampion(name);
  if (!champion) return;

  selectedDetailChampion = name;
  dialogTitle.textContent = champion.name;
  const info = getChampionInfo(champion);
  const pairings = pairSynergies
    .filter(([a, b]) => a === champion.name || b === champion.name)
    .map(([a, b, reason]) => ({ partner: a === champion.name ? b : a, reason }))
    .filter((item) => getChampion(item.partner))
    .slice(0, 3);
  const sameRoleCounters = sortResearchedCounters(counterMatchupRules
    .filter((rule) => rule.enemy === champion.name && rule.role === rule.enemyRole)
    .map(makeResearchedCounterResult)).slice(0, 3);

  championDetails.innerHTML = `
    <div class="detail-hero">
      ${getChampionIconMarkup(champion)}
      <div>
        <span>${escapeHtml(champion.roles.join(" / "))} &middot; ${escapeHtml(getDamageType(champion))} &middot; ${escapeHtml(getDifficulty(champion))}</span>
        <strong>${escapeHtml(champion.style)}</strong>
        <p>${escapeHtml(champion.beginner)}</p>
      </div>
    </div>
    <div class="detail-profile-facts">
      <div><span>Power curve</span><strong>${escapeHtml(champion.profile?.powerCurve || "Most reliable in the mid game")}</strong></div>
      <div><span>Fight pattern</span><strong>${escapeHtml(champion.profile?.fightPattern || getTeamfightPlan(champion))}</strong></div>
      <div><span>Combat profile</span><strong>Attack ${info.attack}/10, Defense ${info.defense}/10, Magic ${info.magic}/10, Complexity ${info.difficulty}/10</strong></div>
    </div>
    <div class="detail-grid">
      <section>
        <h3>Strengths</h3>
        <ul>${getChampionStrengths(champion).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section>
        <h3>Weaknesses</h3>
        <ul>${getChampionWeaknesses(champion).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section>
        <h3>Lane plan</h3>
        <p>${escapeHtml(getLanePlan(champion))}</p>
      </section>
      <section>
        <h3>Teamfight plan</h3>
        <p>${escapeHtml(getTeamfightPlan(champion))}</p>
      </section>
    </div>
    <div class="detail-section">
      <h3>Useful partners</h3>
      ${
        pairings.length
          ? pairings.map((item) => `<p><strong>${escapeHtml(item.partner)}:</strong> ${escapeHtml(item.reason)}</p>`).join("")
          : `<p>Look for teammates who add ${escapeHtml(champion.scores.engage < 3 ? "engage and target access" : "damage and follow-up")} around this pick.</p>`
      }
    </div>
    <div class="detail-section">
      <h3>Researched answers</h3>
      <div class="detail-answer-row">
        ${sameRoleCounters.length ? sameRoleCounters.map((item) => `<span>${escapeHtml(item.candidate.name)} <small>${escapeHtml(item.rule.role)} · ${escapeHtml(item.tier.label)}</small></span>`).join("") : "<p>No researched same-role entry yet.</p>"}
      </div>
    </div>
    <div class="dialog-actions">
      ${champion.roles.map((role) => `<button class="text-button" type="button" data-dialog-pick="${escapeHtml(champion.name)}" data-role="${escapeHtml(role)}">Add as ${escapeHtml(role)}</button>`).join("")}
    </div>
  `;

  if (typeof championDialog.showModal === "function") championDialog.showModal();
  else championDialog.setAttribute("open", "");
}
