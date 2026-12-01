function renderChampionGrid() {
  const query = champSearch.value.trim();
  const includeOffRole = Boolean(allowOffRolePicks?.checked);
  const filtered = champions
    .filter((champion) => {
      const roleFit = activeRole === "All" ? null : getRoleFit(champion, activeRole);
      const roleMatch = activeRole === "All"
        || champion.roles.includes(activeRole)
        || (includeOffRole && roleFit.score >= 0.3);
      return roleMatch && championMatchesQuery(champion, query);
    })
    .sort((a, b) => {
      const searchDifference = getChampionSearchRank(b, query) - getChampionSearchRank(a, query);
      if (searchDifference) return searchDifference;
      if (activeRole !== "All") {
        const roleDifference = getRoleFit(b, activeRole).score - getRoleFit(a, activeRole).score;
        if (roleDifference) return roleDifference;
      }
      return a.name.localeCompare(b.name);
    });

  championGrid.hidden = !championPoolExpanded;
  toggleChampionPool.setAttribute("aria-expanded", String(championPoolExpanded));
  toggleChampionPool.textContent = championPoolExpanded ? "Hide results"
    : query || activeRole !== "All" ? "Show matches" : "Browse roster";
  championPoolStatus.textContent = championPoolExpanded
    ? `${filtered.length} champion${filtered.length === 1 ? "" : "s"}${activeRole === "All" ? "" : ` for ${activeRole}`}. Select a pick to add and lock it. Esc closes results.`
    : "Search by name, class or playstyle, or choose a role to add a champion.";
  if (!championPoolExpanded) {
    championGrid.innerHTML = "";
    return;
  }

  championGrid.innerHTML = filtered
    .map((champion) => {
      const primaryRole = activeRole !== "All" ? activeRole : champion.roles[0];
      const roleFit = getRoleFit(champion, primaryRole);
      const pickedRole = roles.find(role => roleState[role] === champion.name);
      const roleLabel = roleFit.offRole ? `${roleFit.label} ${primaryRole}` : champion.roles.join(" / ");
      return `
        <article class="champion-card ${pickedRole ? "is-picked" : ""}">
          <button class="champion-card__pick" type="button" data-champion="${escapeHtml(champion.name)}" data-role="${escapeHtml(primaryRole)}" aria-label="Add ${escapeHtml(champion.name)} as ${escapeHtml(primaryRole)}" aria-pressed="${Boolean(pickedRole)}">
            ${getChampionIconMarkup(champion, "small")}
            <div class="champion-card__body">
              <h3>${escapeHtml(champion.name)}</h3>
              <span class="champion-card__roles ${roleFit.offRole ? "off-role-note" : ""}">${escapeHtml(roleLabel)}</span>
              ${pickedRole ? `<span class="champion-card__selected">Picked · ${escapeHtml(pickedRole)}</span>` : ""}
            </div>
          </button>
          <button class="champion-card__info" type="button" data-details="${escapeHtml(champion.name)}" aria-label="View ${escapeHtml(champion.name)} details" title="Champion details">i</button>
        </article>
      `;
    })
    .join("");

  if (!filtered.length) {
    championGrid.innerHTML = `<p class="empty-state">No champions found. Try a role, name, or idea like "poke", "engage", "scaling", or "peel".</p>`;
  }
}

function searchChampionPool() {
  championPoolExpanded = Boolean(champSearch.value.trim()) || activeRole !== "All";
  renderChampionGrid();
}

function handleChampionPoolKeydown(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    championPoolExpanded = false;
    renderChampionGrid();
    champSearch.focus();
  } else if (event.key === "ArrowDown" && event.target === champSearch) {
    event.preventDefault();
    championPoolExpanded = true;
    renderChampionGrid();
    championGrid.querySelector("[data-champion]")?.focus();
  }
}

function selectChampionFromPool(name, role) {
  if (!getChampion(name)) return;
  championPoolExpanded = false;
  champSearch.value = "";
  selectChampion(name, role);
  champSearch.focus();
}

function renderDraftSlots() {
  draftSlots.innerHTML = roles
    .map((role) => {
      const champion = roleState[role] ? getChampion(roleState[role]) : null;
      if (!champion) {
        return `
          <article class="slot">
            <div class="slot__role"><span>${escapeHtml(role)}</span></div>
            <p class="slot__empty">Choose a ${escapeHtml(role)} champion from the pool.</p>
          </article>
        `;
      }

      const roleFit = getRoleFit(champion, role);
      return `
        <article class="slot is-filled">
          <div class="slot__role">
            <span>${escapeHtml(role)}</span>
            <button class="slot__clear" type="button" aria-label="Clear ${escapeHtml(role)}" data-clear="${escapeHtml(role)}">&times;</button>
          </div>
          <div class="slot__pick">
            ${getChampionIconMarkup(champion, "small")}
            <div class="slot__pick-text">
              <h3 class="slot__champ">${escapeHtml(champion.name)}</h3>
              <p class="slot__empty">${escapeHtml(champion.style)}</p>
            </div>
          </div>
          <div class="tags">
            ${roleFit.offRole ? `<span class="off-role-note">${escapeHtml(roleFit.label)}</span>` : ""}
            ${champion.tags.slice(0, 5).map((tag) => `<span class="tag tag--${escapeHtml(tag)}">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function selectedChampions() {
  return roles.map((role) => roleState[role]).filter(Boolean).map(getChampion).filter(Boolean);
}

function selectChampion(name, role) {
  const champion = getChampion(name);
  if (!champion) return;
  const targetRole = roles.includes(role) ? role : champion.roles[0];
  const wasEmpty = !roleState[targetRole];
  for (const slot of roles.filter(slot => slot !== targetRole && roleState[slot] === name)) {
    roleState[slot] = null;
    favoriteState[slot] = null;
  }
  favoriteState[targetRole] = name;
  roleState[targetRole] = name;
  if (wasEmpty && recommendRole?.value === targetRole) {
    recommendRole.value = "All";
  }
  renderAll();
}

function clearRole(role) {
  roleState[role] = null;
  favoriteState[role] = null;
  if (recommendRole) recommendRole.value = role;
  renderAll();
}

function resetDraft() {
  clearFavoriteCore();
  roles.forEach((role) => {
    roleState[role] = null;
  });
  if (recommendRole) recommendRole.value = "All";
  renderAll();
}
