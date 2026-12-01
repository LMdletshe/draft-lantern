function populateTierControls() {
  tierRoleTabs.innerHTML = ["All", ...roles].map(role =>
    `<button type="button" class="filter-tab ${activeTierRole === role ? "is-active" : ""}" data-tier-role="${role}" aria-pressed="${activeTierRole === role}">${role}</button>`
  ).join("");
}

function getRoleTierWeights(role) {
  const weights = {
    Top: { engage: 0.7, frontline: 1.1, damage: 1.1, pick: 0.65, poke: 0.55, peel: 0.45, scaling: 0.95 },
    Jungle: { engage: 1.15, frontline: 0.85, damage: 0.95, pick: 1.05, poke: 0.35, peel: 0.35, scaling: 0.55 },
    Mid: { engage: 0.55, frontline: 0.35, damage: 1.25, pick: 1.2, poke: 1.05, peel: 0.4, scaling: 0.95 },
    ADC: { engage: 0.25, frontline: 0.2, damage: 1.65, pick: 0.45, poke: 0.85, peel: 0.25, scaling: 1.3 },
    Support: { engage: 1.15, frontline: 0.75, damage: 0.3, pick: 1.05, poke: 0.75, peel: 1.55, scaling: 0.35 }
  };
  return weights[role] || recommendationGoals.balanced.weights;
}

function getRoleTraitBonus(champion, role) {
  const traits = getChampionProfileSignals(champion);
  const roleTraits = {
    Top: ["duel", "sustain", "frontline", "split-push", "durable", "wave-clear"],
    Jungle: ["early", "skirmish", "mobility", "engage", "pick", "map-pressure"],
    Mid: ["burst", "poke", "wave-clear", "pick", "mobility", "scaling"],
    ADC: ["marksman", "range", "high-dps", "safe", "scaling", "frontline-check"],
    Support: ["utility", "peel", "engage", "pick", "disengage", "low-income-value"]
  };
  return (roleTraits[role] || []).filter((trait) => traits.has(trait)).length * 1.8;
}

function getChampionTier(score) {
  if (score >= 78) return { key: "S", label: "S tier", className: "is-s-tier" };
  if (score >= 70) return { key: "A", label: "A tier", className: "is-a-tier" };
  if (score >= 58) return { key: "B", label: "B tier", className: "is-b-tier" };
  if (score >= 52) return { key: "C", label: "C tier", className: "is-c-tier" };
  return { key: "D", label: "D tier", className: "is-d-tier" };
}

function getChampionTierByKey(key) {
  const tiers = {
    S: { key: "S", label: "S tier", className: "is-s-tier" },
    A: { key: "A", label: "A tier", className: "is-a-tier" },
    B: { key: "B", label: "B tier", className: "is-b-tier" },
    C: { key: "C", label: "C tier", className: "is-c-tier" },
    D: { key: "D", label: "D tier", className: "is-d-tier" }
  };
  return tiers[key] || tiers.D;
}

function getRankedTier(index, total) {
  const percentile = (index + 1) / Math.max(1, total);
  if (percentile <= 0.08) return getChampionTierByKey("S");
  if (percentile <= 0.28) return getChampionTierByKey("A");
  if (percentile <= 0.68) return getChampionTierByKey("B");
  if (percentile <= 0.9) return getChampionTierByKey("C");
  return getChampionTierByKey("D");
}

function getChampionTierScore(champion, role = champion.roles[0]) {
  const scores = champion.scores || {};
  const info = getChampionInfo(champion);
  const roleFit = getRoleFit(champion, role);
  const weights = getRoleTierWeights(role);
  const traits = getChampionProfileSignals(champion);
  const scoreTotal = scoreKeys.reduce((total, [key]) => total + ((scores[key] || 0) * (weights[key] || 1)), 0);
  const scoreMax = scoreKeys.reduce((total, [key]) => total + (5 * (weights[key] || 1)), 0);
  let score = 25 + (scoreTotal / Math.max(1, scoreMax)) * 38;
  const reasons = [];

  score += roleFit.offRole ? (roleFit.score - 0.58) * 18 : roleFit.score * 5;
  score += getRoleTraitBonus(champion, role);
  score += Math.min(4, (info.attack || 0) * 0.24 + (info.defense || 0) * 0.16 + (info.magic || 0) * 0.16);

  if (traits.has("early") && traits.has("scaling")) {
    score += 3.5;
    reasons.push("Has both early pressure and scaling insurance.");
  }
  if (champion.roles.length > 1) {
    score += Math.min(2.5, champion.roles.length * 0.9);
    reasons.push("Flexible role profile gives draft value.");
  }
  if (getDifficulty(champion) === "Beginner") {
    score += 1;
    reasons.push("Lower execution floor makes the pick easier to convert.");
  } else if (getDifficulty(champion) === "Advanced") {
    score -= 1.5;
    reasons.push("High execution demand lowers blind climb reliability.");
  }
  if (roleFit.offRole) {
    reasons.push(`${roleFit.label} for ${role}, so the score is role-fit adjusted.`);
  } else {
    reasons.push(`Natural ${role} profile.`);
  }

  const finalScore = Math.max(1, Math.min(99, Math.round(score)));
  return {
    champion,
    role,
    score: finalScore,
    tier: getChampionTier(finalScore),
    roleFit,
    reasons: uniqueList(reasons).slice(0, 4)
  };
}

function getBestTierRole(champion) {
  return champion.roles
    .map((role) => getChampionTierScore(champion, role))
    .sort((a, b) => b.score - a.score || a.role.localeCompare(b.role))[0];
}

function getChampionTierRows(role = "All", includeOffRole = true) {
  const tierKeys = ["S", "A", "B", "C", "D"];
  const rows = Object.fromEntries(tierKeys.map((tier) => [tier, []]));
  const items = [];

  champions.forEach((champion) => {
    let item = null;
    if (role === "All") {
      item = getBestTierRole(champion);
    } else if (champion.roles.includes(role)) {
      item = getChampionTierScore(champion, role);
    } else if (includeOffRole) {
      const roleFit = getRoleFit(champion, role);
      if (roleFit.score >= 0.58) item = getChampionTierScore(champion, role);
    }

    if (item) items.push(item);
  });

  items
    .sort((a, b) => b.score - a.score || a.champion.name.localeCompare(b.champion.name))
    .forEach((item, index) => {
      const rankedItem = { ...item, tier: getRankedTier(index, items.length) };
      rows[rankedItem.tier.key].push(rankedItem);
    });

  return rows;
}

function renderChampionTierList() {
  if (!tierList) return;
  populateTierControls();

  const role = activeTierRole;
  const includeOffRole = Boolean(tierIncludeOffRole?.checked);
  const rows = getChampionTierRows(role, includeOffRole);
  tierFilterHint.textContent = role === "All"
    ? "Each champion appears once, in their best native role. Choose a role to compare off-role picks."
    : includeOffRole ? "Native and plausible off-role picks. Off-role picks are labeled." : "Native-role picks only.";
  const dataSourceLabel = getRiotDataSourceLabel();

  tierList.innerHTML = `
    <div class="tier-list__note">
      <strong>${escapeHtml(dataSourceLabel)}</strong>
      <span>S–D estimates from champion traits and role fit. Open a champion to see their profile.</span>
    </div>
    ${["S", "A", "B", "C", "D"].map((tierKey) => {
      const items = rows[tierKey] || [];
      return `
        <section class="tier-row tier-row--${tierKey.toLowerCase()}">
          <div class="tier-row__label">
            <strong>${tierKey}</strong>
            <span>${items.length} pick${items.length === 1 ? "" : "s"}</span>
          </div>
          <div class="tier-row__champions">
            ${
              items.length
                ? items.map((item) => `
                    <button type="button" class="tier-chip ${item.tier.className}" data-tier-champion="${escapeHtml(item.champion.name)}" title="${escapeHtml(item.reasons.join(" "))}">
                      ${getChampionIconMarkup(item.champion, "small")}
                      <span>
                        <strong>${escapeHtml(item.champion.name)}</strong>
                        <small>${escapeHtml(item.role)}${item.roleFit.offRole ? " off-role" : ""} &middot; ${item.score}/100</small>
                      </span>
                    </button>
                  `).join("")
                : `<p class="empty-state">No champions meet this tier with the current filters.</p>`
            }
          </div>
        </section>
      `;
    }).join("")}
  `;
}
