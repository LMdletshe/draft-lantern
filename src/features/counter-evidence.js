function normalizeCounterEvidence(text) {
  return stripRiotText(text).toLowerCase().replace(/\s+/g, " ").trim();
}

function inspectCounterRule(rule) {
  let current = 0;
  const changed = [];
  for (const ref of rule.refs) {
    const reviewed = reviewedAbilityEvidence.abilities[ref];
    if (!reviewed) return { usable: false, status: "missing-reference", changed: [ref] };
    const champion = getChampion(reviewed.champion);
    const actual = reviewed.slot === "P" ? champion?.official?.passive
      : champion?.official?.spells?.["QWER".indexOf(reviewed.slot)];
    if (!actual) continue;
    if (normalizeCounterEvidence(actual.description) !== normalizeCounterEvidence(reviewed.description)
      || actual.name !== reviewed.name
      || (reviewed.tooltip && actual.tooltip && normalizeCounterEvidence(actual.tooltip) !== normalizeCounterEvidence(reviewed.tooltip))) changed.push(ref);
    else if (!reviewed.tooltip || actual.tooltip) current += 1;
  }
  return {
    usable: changed.length === 0,
    status: changed.length ? "needs-review" : current === rule.refs.length && riotData.status === "ready" ? "current-kit" : "reviewed-snapshot",
    changed
  };
}

function getAbilityInteractionCoverage() {
  const usable = counterMatchupRules.filter((rule) => getChampion(rule.candidate) && getChampion(rule.enemy)
    && inspectCounterRule(rule).usable && buildResearchedRunePage(rule.runePlan, rule)?.available);
  const answers = new Map();
  for (const rule of usable) {
    if (rule.role !== rule.enemyRole || !getChampion(rule.candidate).roles.includes(rule.role)
      || !getChampion(rule.enemy).roles.includes(rule.enemyRole)) continue;
    const key = `${rule.enemy}:${rule.enemyRole}`;
    if (!answers.has(key)) answers.set(key, new Set());
    answers.get(key).add(rule.candidate);
  }
  const covered = new Set([...answers].filter(([, picks]) => picks.size > 0).map(([key]) => key));
  return {
    championsTotal: champions.length,
    championsCovered: champions.filter((champion) => champion.roles.every((role) => covered.has(`${champion.name}:${role}`))).length,
    rolesTotal: champions.reduce((count, champion) => count + champion.roles.length, 0),
    rolesCovered: champions.reduce((count, champion) => count + champion.roles.filter((role) => covered.has(`${champion.name}:${role}`)).length, 0),
    entries: usable.length
  };
}

function getResearchedCounterRule(champion, enemy, role, enemyPosition) {
  if (!champion || !enemy) return null;
  return counterMatchupRules
    .filter((rule) => rule.candidate === champion.name && rule.enemy === enemy.name)
    .filter((rule) => !role || rule.role === role)
    .filter((rule) => !enemyPosition || rule.enemyRole === enemyPosition)
    .filter((rule) => inspectCounterRule(rule).usable)
    .sort((a, b) => (a.kind === "direct" ? 0 : 1) - (b.kind === "direct" ? 0 : 1)
      || a.priority - b.priority || a.role.localeCompare(b.role))[0] || null;
}

function makeResearchedCounterResult(rule) {
  const candidate = getChampion(rule.candidate);
  const opponent = getChampion(rule.enemy);
  const inspection = inspectCounterRule(rule);
  if (!candidate || !opponent || !inspection.usable || !buildResearchedRunePage(rule.runePlan, rule)?.available) return null;
  return {
    candidate, opponent, rule, inspection,
    roleFit: getRoleFit(candidate, rule.role),
    tier: rule.kind === "direct"
      ? { key: "interaction", label: "Direct ability interaction", className: "is-edge" }
      : { key: "conditional", label: "Conditional ability tool", className: "is-edge" }
  };
}

function sortResearchedCounters(results) {
  return results.filter(Boolean).sort((a, b) =>
    (a.rule.kind === "direct" ? 0 : 1) - (b.rule.kind === "direct" ? 0 : 1)
    || a.rule.priority - b.rule.priority
    || a.candidate.name.localeCompare(b.candidate.name)
    || a.opponent.name.localeCompare(b.opponent.name));
}

function getResearchedCounters(enemy, role, enemyPosition, includeOffRole = false) {
  if (!enemy) return [];
  return sortResearchedCounters(counterMatchupRules
    .filter((rule) => rule.enemy === enemy.name && rule.role === role && rule.enemyRole === enemyPosition)
    .map(makeResearchedCounterResult)
    .filter((result) => result && (includeOffRole || !result.roleFit.offRole)));
}

function getResearchedExplorerMatchups(champion, opponentRole = "All") {
  if (!champion) return [];
  return sortResearchedCounters(counterMatchupRules
    .filter((rule) => rule.candidate === champion.name && (opponentRole === "All" || rule.enemyRole === opponentRole))
    .map(makeResearchedCounterResult));
}

function getCounterEvidenceStatus(inspection) {
  return inspection.status === "current-kit"
    ? `Ability text matches loaded patch ${riotData.version || counterMatchupReview.patch}`
    : `Reviewed ability snapshot ${counterMatchupReview.patch}`;
}

function getCounterSummary(text, rule) {
  let summary = text.match(/^.*?(?<!\bDr)[.!?](?:\s|$)/)?.[0]?.trim() || text;
  const abilities = rule.refs.map(ref => reviewedAbilityEvidence.abilities[ref]).filter(Boolean)
    .sort((a, b) => b.name.length - a.name.length);
  for (const ability of abilities) {
    summary = summary.replaceAll(ability.name, ability.champion + ' ' + (ability.slot === 'P' ? 'passive' : ability.slot));
  }
  return summary.replaceAll('telegraphed', 'clearly signaled')
    .replaceAll('before the contact', 'before it hits')
    .replaceAll('disable immunity', 'crowd-control immunity')
    .replaceAll('attack-focused trade', 'attack trade');
}

function renderCounterInteraction(result) {
  const { rule, inspection } = result;
  const context = rule.role === rule.enemyRole ? `${rule.role} matchup`
    : `${rule.role} answer to enemy ${rule.enemyRole}; team context`;
  return `
    <div class="counter-proof"><span>${escapeHtml(context)}</span><strong>${inspection.status === "current-kit" ? "Kit checked" : "Dated reference"}</strong></div>
    <div class="counter-interaction"><h4>Why it helps</h4><p>${escapeHtml(getCounterSummary(rule.why, rule))}</p></div>
    <div class="lane-tip"><strong>Your play</strong> ${escapeHtml(getCounterSummary(rule.play, rule))}</div>
    <div class="counter-risk"><strong>Watch out</strong> ${escapeHtml(getCounterSummary(rule.risk, rule))}</div>
    <details class="counter-sources counter-full-plan"><summary>Full matchup plan</summary>
      <p>${escapeHtml(rule.why)}</p><p><strong>Your play</strong> ${escapeHtml(rule.play)}</p>
      <p><strong>Watch out</strong> ${escapeHtml(rule.risk)}</p>
    </details>
    <details class="counter-sources">
      <summary>Evidence and patch review</summary>
      <p>${escapeHtml(getCounterEvidenceStatus(inspection))}. Tactical review: ${escapeHtml(counterMatchupReview.patch)} (${escapeHtml(counterMatchupReview.date)}). Official abilities support the interaction; the counter plan is authored analysis, not Riot matchup statistics.</p>
      <ul>${uniqueList(rule.refs).map((ref) => {
        const ability = reviewedAbilityEvidence.abilities[ref];
        const tooltip = ability.tooltip ? stripRiotText(ability.tooltip).replace(/\{\{[^}]*\}\}/g, "[game value]") : "";
        return `<li><a href="${escapeHtml(ability.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ability.champion)} ${escapeHtml(ability.slot)} · ${escapeHtml(ability.name)}</a><span>${escapeHtml(ability.description)}</span>${tooltip ? `<span>Full mechanic text: ${escapeHtml(tooltip)}</span>` : ""}</li>`;
      }).join("")}</ul>
    </details>`;
}
