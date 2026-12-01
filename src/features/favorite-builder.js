function getFavoriteAnchors() {
  return roles
    .filter((role) => favoriteState[role])
    .map((role) => ({ role, champion: getChampion(favoriteState[role]) }))
    .filter((item) => item.champion);
}

function populateFavoriteControls() {
  const previousRole = favoriteRole.value || "Jungle";
  favoriteRole.innerHTML = optionList(roles, roles.includes(previousRole) ? previousRole : "Jungle");
  favoriteRole.value = roles.includes(previousRole) ? previousRole : "Jungle";

  const available = champions
    .filter((champion) => {
      const roleFit = getRoleFit(champion, favoriteRole.value);
      return champion.roles.includes(favoriteRole.value)
        || (allowOffRolePicks?.checked && roleFit.score >= 0.3);
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  const previousChampion = available.some((champion) => champion.name === favoriteChampion.value)
    ? favoriteChampion.value
    : available[0]?.name;
  favoriteChampion.innerHTML = optionList(available.map((champion) => champion.name), previousChampion);
}

function getPairCompatibility(candidate, teammate) {
  let score = 0;
  const reasons = [];
  const exact = pairSynergies.find(([a, b]) =>
    (a === candidate.name && b === teammate.name) || (b === candidate.name && a === teammate.name));

  if (exact) {
    score += 22;
    reasons.push(exact[2]);
  }

  if (candidate.tags.some((tag) => ["engage", "frontline", "lockdown"].includes(tag))
    && teammate.tags.some((tag) => ["aoe", "wombo", "scaling", "marksman"].includes(tag))) {
    score += 9;
    reasons.push(`${candidate.name} creates space and reliable targets for ${teammate.name}.`);
  }
  if (candidate.tags.some((tag) => ["peel", "shield", "disengage"].includes(tag))
    && teammate.tags.some((tag) => ["marksman", "scaling", "mage"].includes(tag))) {
    score += 10;
    reasons.push(`${candidate.name} protects ${teammate.name} while their damage scales.`);
  }
  if (candidate.tags.some((tag) => ["damage", "burst", "marksman"].includes(tag))
    && teammate.tags.some((tag) => ["engage", "frontline", "lockdown", "pick"].includes(tag))) {
    score += 7;
    reasons.push(`${candidate.name} supplies follow-up damage after ${teammate.name} starts the play.`);
  }
  if (candidate.tags.includes("early") && teammate.tags.includes("scaling")) {
    score += 6;
    reasons.push(`${candidate.name} adds early pressure while ${teammate.name} develops.`);
  }
  if (candidate.tags.includes("poke") && teammate.tags.some((tag) => ["poke", "siege", "pick"].includes(tag))) {
    score += 6;
    reasons.push(`${candidate.name} reinforces the ranged pressure around ${teammate.name}.`);
  }

  return { score, reasons: uniqueList(reasons) };
}

function scoreFavoriteTeam(team, profile) {
  const scores = calculateScores(team);
  const damageMix = getTeamDamageMix(team);
  const warnings = getDraftWarnings(team);
  let total = 0;

  scoreKeys.forEach(([key]) => {
    total += scores[key] * (profile.weights[key] || 0.5);
  });
  total += findPairSynergies(team).length * 16;
  total -= warnings.reduce((penalty, warning) => {
    if (warning.severity === "high") return penalty + 26;
    if (warning.severity === "medium") return penalty + 14;
    if (warning.severity === "low") return penalty + 6;
    return penalty;
  }, 0);
  if (damageMix.Physical > 0 && (damageMix.Magic > 0 || damageMix.Mixed > 0)) total += 18;
  if (scores.frontline >= 38 && scores.damage >= 45) total += 14;
  if (scores.engage >= 32 || scores.pick >= 42 || scores.poke >= 48) total += 12;

  return total;
}

function scoreFavoriteCandidate(candidate, team, role, profile, links) {
  const fit = scoreRecommendation(candidate, team, role, profile.goal);
  const templatePicks = getTemplateRolePool(profile.template, role);
  const prototype = getChampion(profile.template.picks[role]);
  const distance = scoreKeys.reduce((total, [key]) => total + Math.abs(candidate.scores[key] - (prototype?.scores[key] || 0)), 0);
  const templateFit = Math.max(0, 12 - distance);
  const templateBonus = candidate.name === profile.template.picks[role] ? 28
    : templatePicks.includes(candidate.name) ? 20 : 0;
  const partners = new Set(links.map(link => link.ally.name)).size;
  const goalMatches = links.filter(link => link.rule.goals.includes(profile.goal)).length;
  return fit.score + templateFit + templateBonus + partners * 14 + goalMatches * 9;
}

function getTemplateRolePool(template, role) {
  return uniqueList([template.picks[role], ...getPremadeVariants(template).map(variant => variant.picks[role]),
    ...template.alternatives.filter(swap => swap.role === role).map(swap => swap.to)]);
}

function getTemplateRoleReason(candidate, role, profile) {
  const jobs = { engage: 'starts fights', frontline: 'holds the front line', damage: 'adds follow-up damage',
    pick: 'sets up catches', poke: 'chips enemies from range', peel: 'protects the carries', scaling: 'adds late-game damage' };
  const contributions = scoreKeys.filter(([key]) => candidate.scores[key] >= 4)
    .sort(([a], [b]) => (profile.weights[b] || 1) - (profile.weights[a] || 1));
  const job = contributions.slice(0, 2).map(([key]) => jobs[key]);
  return `${candidate.name} ${job.length ? job.join(' and ') : `fills the ${role} role`} in the ${profile.name} plan.`;
}

function getSquadResearch() {
  const inspections = new Map(teamSynergyResearch.rules.map(rule => [rule.id, inspectSynergyRule(rule)]));
  const rules = teamSynergyResearch.rules.filter(rule => inspections.get(rule.id).usable);
  const byChampion = new Map();
  for (const rule of rules) {
    for (const name of rule.champions) {
      if (!byChampion.has(name)) byChampion.set(name, []);
      byChampion.get(name).push(rule);
    }
  }
  return { rules, byChampion, inspections };
}

function getSquadLinks(candidate, team, research) {
  return (research.byChampion.get(candidate.name) || [])
    .map(rule => ({ rule, ally: team.find(ally => rule.champions.includes(ally.name)), inspection: research.inspections.get(rule.id) }))
    .filter(link => link.ally && link.inspection.usable);
}

function getSquadProfile(template) {
  const style = squadStyleProfiles[template.id] || { goal: 'balanced', plan: template.summary };
  const goal = getRecommendationGoalProfile(style.goal);
  const base = favoriteCompProfiles.find(profile => profile.id === style.goal);
  return { id: template.id, name: template.name, description: style.plan, template,
    goal: style.goal, weights: base?.weights || goal.weights };
}

function buildFavoriteCandidates(profile, research = getSquadResearch()) {
  const anchors = getFavoriteAnchors();
  if (!anchors.length || new Set(anchors.map(anchor => anchor.champion.name)).size !== anchors.length) return [];
  const missingCount = roles.length - anchors.length;
  const allowOffRole = Boolean(allowOffRolePicks?.checked);
  let beam = [{ picks: { ...favoriteState }, team: anchors.map(anchor => anchor.champion), pathScore: 0 }];

  // Try different role orders so a later support pick can connect a locked mid
  // to other lanes. Template rosters also preserve a playable five-role plan.
  for (let depth = 0; depth < missingCount; depth += 1) {
    const expanded = new Map();
    for (const state of beam) {
      const usedNames = new Set(state.team.map(champion => champion.name));
      const neighborNames = new Set(state.team.flatMap(champion =>
        (research.byChampion.get(champion.name) || []).flatMap(rule => rule.champions)));
      for (const role of roles.filter(role => !state.picks[role])) {
        const templateNames = getTemplateRolePool(profile.template, role);
        const poolNames = new Set([...templateNames, ...neighborNames]);
        const pool = [...poolNames].filter(name => !usedNames.has(name)).map(getChampion).filter(Boolean);
        const candidates = pool.filter(candidate => candidate.roles.includes(role)
          || (allowOffRole && getRoleFit(candidate, role).score >= 0.58))
          .map(candidate => {
            const links = getSquadLinks(candidate, state.team, research);
            return { candidate, links, score: scoreFavoriteCandidate(candidate, state.team, role, profile, links) };
          })
          .filter(result => result.links.length || templateNames.includes(result.candidate.name))
          .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name))
          .slice(0, 6);
        for (const result of candidates) {
          const picks = { ...state.picks, [role]: result.candidate.name };
          const signature = roles.map(slot => picks[slot] || '').join('|');
          const next = { picks, signature, team: [...state.team, result.candidate],
            pathScore: state.pathScore + result.score };
          next.rankScore = next.pathScore + scoreFavoriteTeam(next.team, profile);
          if (!expanded.has(signature) || expanded.get(signature).pathScore < next.pathScore) expanded.set(signature, next);
        }
      }
    }
    beam = [...expanded.values()].sort((a, b) =>
      b.rankScore - a.rankScore
      || a.signature.localeCompare(b.signature)).slice(0, 24);
    if (!beam.length) return [];
  }

  const anchorNames = new Set(anchors.map(anchor => anchor.champion.name));
  return beam.map(state => {
    const names = new Set(state.team.map(champion => champion.name));
    const connections = research.rules.filter(rule => rule.champions.every(name => names.has(name)));
    const signature = roles.map(role => state.picks[role]).join('|');
    const reasons = Object.fromEntries(roles.filter(role => !favoriteState[role]).map(role => {
      const candidate = getChampion(state.picks[role]);
      const teammates = state.team.filter(champion => champion.name !== candidate.name);
      const links = getSquadLinks(candidate, teammates, research).sort((a, b) =>
        Number(anchorNames.has(b.ally.name)) - Number(anchorNames.has(a.ally.name))
        || Number(b.rule.goals.includes(profile.goal)) - Number(a.rule.goals.includes(profile.goal))
        || a.rule.priority - b.rule.priority);
      return [role, links];
    }));
    return { ...state, reasons, profile, connections, signature, id: profile.id + ':' + signature,
      totalScore: state.pathScore + scoreFavoriteTeam(state.team, profile) };
  }).sort((a, b) => b.totalScore - a.totalScore || a.signature.localeCompare(b.signature));
}

function getFavoriteVariants(styleId = 'auto') {
  const anchors = getFavoriteAnchors();
  if (!anchors.length) return [];
  const research = getSquadResearch();
  let templates = premadeComps.filter(template => styleId === 'auto' || template.id === styleId);
  if (styleId === 'auto') {
    templates = templates.map(template => {
      const profile = getSquadProfile(template);
      const fit = anchors.reduce((total, anchor) => {
        const prototype = getChampion(template.picks[anchor.role]);
        const samePick = template.picks[anchor.role] === anchor.champion.name || getPremadeVariants(template).some(variant => variant.picks[anchor.role] === anchor.champion.name);
        const distance = scoreKeys.reduce((sum, [key]) => sum + Math.abs(anchor.champion.scores[key] - prototype.scores[key]), 0);
        return total + (samePick ? 25 : 0) + (28 - distance)
          + (research.byChampion.get(anchor.champion.name) || []).filter(rule => rule.goals.includes(profile.goal)).length * 3;
      }, 0);
      return { template, fit };
    }).sort((a, b) => b.fit - a.fit || a.template.id.localeCompare(b.template.id)).map(item => item.template);
  }
  const variants = [];
  const signatures = new Set();
  for (const template of templates) {
    const candidates = buildFavoriteCandidates(getSquadProfile(template), research);
    for (const candidate of candidates) {
      if (signatures.has(candidate.signature)) continue;
      signatures.add(candidate.signature);
      variants.push(candidate);
      if (styleId === 'auto' || variants.length === 3) break;
    }
    if (variants.length === 3) break;
  }
  return variants;
}

function getFavoriteVariantSummary(variant) {
  const scores = calculateScores(variant.team);
  const warnings = getDraftWarnings(variant.team).filter(warning => warning.severity !== 'info');
  const damageMix = getTeamDamageMix(variant.team);
  return { identity: getCompIdentity(scores),
    warningText: warnings.length ? warnings.slice(0, 2).map(warning => warning.title).join(', ') : 'Core team needs are covered.',
    damageText: `${damageMix.Physical} physical, ${damageMix.Magic} magic, ${damageMix.Mixed} mixed` };
}

function getFavoriteContext() {
  return JSON.stringify([roles.map(role => favoriteState[role]), favoriteStyle.value,
    Boolean(allowOffRolePicks.checked), riotData.status, riotData.version, riotData.detailedChampions]);
}

function buildSquadSuggestions() {
  favoriteVariantsCache = getFavoriteVariants(favoriteStyle.value);
  favoriteVariantsContext = getFavoriteContext();
  renderFavoriteBuilder();
}

function renderFavoriteBuilder() {
  populateFavoriteControls();
  const selectedStyle = favoriteStyle.value || 'auto';
  favoriteStyle.innerHTML = '<option value="auto">Best fit for our picks</option>'
    + premadeComps.map(template => `<option value="${escapeHtml(template.id)}">${escapeHtml(template.name)}</option>`).join('');
  favoriteStyle.value = selectedStyle;
  const anchors = getFavoriteAnchors();
  if (favoriteVariantsContext !== getFavoriteContext()) {
    favoriteVariantsCache = [];
    favoriteVariantsContext = '';
  }
  document.querySelector('#buildSquad').disabled = !anchors.length || anchors.length === roles.length;
  favoriteCore.innerHTML = anchors.length ? anchors.map(({ role, champion }) => `
    <article class="favorite-anchor">
      ${getChampionIconMarkup(champion, 'small')}
      <div><span>${escapeHtml(role)}</span><strong>${escapeHtml(champion.name)}</strong></div>
      <button type="button" data-remove-favorite="${escapeHtml(role)}" aria-label="Unlock ${escapeHtml(champion.name)}">&times;</button>
    </article>`).join('') : '<p class="empty-state">Pick champions from the pool, or add a favorite above. Their roles will be locked.</p>';

  squadStatus.textContent = !anchors.length ? 'Choose at least one champion to build around.'
    : anchors.length === roles.length ? 'All five roles are locked. Unlock a pick to explore replacements.'
    : favoriteVariantsContext ? favoriteVariantsCache.length
      ? 'Squads adapt the comp library to your locked picks. Open each squad to see its reviewed combos and template choices.'
      : 'No complete squad fits these locks and role settings. Try another style or unlock a pick.'
    : `Choose a comp style, then build the remaining ${roles.length - anchors.length} roles.`;
  if (!favoriteVariantsCache.length) {
    favoriteCompSuggestions.innerHTML = '';
    return;
  }

  favoriteCompSuggestions.innerHTML = favoriteVariantsCache.map(variant => {
    const summary = getFavoriteVariantSummary(variant);
    return `<article class="favorite-variant">
      <div class="favorite-variant__heading">
        <div><span>${escapeHtml(variant.profile.name)}</span><h3>${escapeHtml(summary.identity)}</h3></div>
        <strong>${variant.connections.length} reviewed combo${variant.connections.length === 1 ? '' : 's'}</strong>
      </div>
      <p>${escapeHtml(variant.profile.description)}</p>
      <div class="favorite-variant__roster">${roles.map(role => {
        const champion = getChampion(variant.picks[role]);
        const locked = favoriteState[role] === champion.name;
        return `<div class="${locked ? 'is-locked' : ''}"><span>${escapeHtml(role)}</span>
          ${getChampionIconMarkup(champion, 'small')}<strong>${escapeHtml(champion.name)}</strong>
          <small>${locked ? 'Locked' : getRoleFit(champion, role).offRole ? 'Off-role' : 'Suggested'}</small></div>`;
      }).join('')}</div>
      <div class="favorite-variant__reasons">${roles.filter(role => !favoriteState[role]).map(role => {
        const link = variant.reasons[role][0];
        if (link) return `<p><strong>${escapeHtml(variant.picks[role])} with ${escapeHtml(link.ally.name)}</strong><br>${escapeHtml(link.rule.why)}</p>`;
        return `<p><strong>${escapeHtml(variant.picks[role])} · template role</strong><br>${escapeHtml(getTemplateRoleReason(getChampion(variant.picks[role]), role, variant.profile))}</p>`;
      }).join('')}</div>
      <details class="squad-evidence"><summary>Combo plays, limits and sources</summary>
        <p>Adapted from the ${escapeHtml(variant.profile.template.name)} template. Ranking combines reviewed ability links, the chosen template and modeled team balance.</p>
        ${variant.connections.map(rule => renderSynergyEvidence({ rule, ally: getChampion(rule.champions[0]), inspection: inspectSynergyRule(rule) })).join('')}
      </details>
      <div class="favorite-variant__footer"><span>${escapeHtml(summary.damageText)}. ${escapeHtml(summary.warningText)}</span>
        <button class="text-button" type="button" data-load-favorite-variant="${escapeHtml(variant.id)}">Use this team</button></div>
    </article>`;
  }).join('');
}

function addFavoriteChampion() {
  const role = favoriteRole.value;
  const champion = getChampion(favoriteChampion.value);
  if (!roles.includes(role) || !champion || (!champion.roles.includes(role) && !allowOffRolePicks.checked)) return;
  selectChampion(champion.name, role);
}

function removeFavoriteChampion(role) {
  favoriteState[role] = null;
  renderAll();
}

function clearFavoriteCore(clearPicks = false) {
  roles.forEach(role => {
    favoriteState[role] = null;
    if (clearPicks) roleState[role] = null;
  });
}

function lockCurrentPicksAsFavorites() {
  roles.forEach(role => { favoriteState[role] = roleState[role]; });
  renderAll();
}

function loadFavoriteVariant(variantId) {
  const variant = favoriteVariantsCache.find(item => item.id === variantId);
  if (!variant || favoriteVariantsContext !== getFavoriteContext()) return;
  if (variant.connections.some(rule => !inspectSynergyRule(rule).usable)) {
    favoriteVariantsContext = '';
    renderFavoriteBuilder();
    squadStatus.textContent = 'The ability data changed. Build a fresh squad to check its combos.';
    return;
  }
  roles.forEach(role => { roleState[role] = variant.picks[role]; });
  renderAll();
  setSaveStatus(`${variant.profile.name} squad loaded.`);
}
