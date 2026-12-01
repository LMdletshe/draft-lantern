const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');

function setup() {
  const buildButton = { disabled: false };
  const context = vm.createContext({
    console, allowOffRolePicks: { checked: false }, recommendRole: { value: 'Top' },
    favoriteStyle: { value: 'protect-jinx', innerHTML: '' }, favoriteRole: { value: 'Mid', innerHTML: '' },
    favoriteChampion: { value: 'Locke', innerHTML: '' }, favoriteCore: { innerHTML: '' },
    favoriteCompSuggestions: { innerHTML: '' }, squadStatus: { textContent: '' },
    explorerSearch: { value: '' }, explorerSearchResults: { innerHTML: '' },
    explorerClassTabs: { innerHTML: '' }, explorerTypeTabs: { innerHTML: '' },
    explorerTypeFilters: { hidden: false }, explorerClassDescription: { textContent: '' }, explorerClassGuide: { innerHTML: '' },
    document: { querySelector: selector => selector === '#buildSquad' ? buildButton : null },
    renderAll() {}, setSaveStatus() {}
  });
  const files = [
    'data/app-config', 'data/champions', 'data/roster-snapshot', 'data/compositions', 'data/team-synergies',
    'data/runes', 'data/counter-matchups', 'data/counter-roster', 'data/counter-options', 'data/counter-six-options',
    'data/ability-evidence', 'data/matchup-outcomes', 'core/state', 'core/utils', 'features/team-builder',
    'features/draft-analysis', 'features/recommendations', 'features/favorite-builder', 'features/team-synergy',
    'features/premade-comps', 'features/counter-evidence', 'features/matchup-outcomes', 'features/runes',
    'features/tier-list', 'features/matchups'
  ];
  for (const file of files) vm.runInContext(fs.readFileSync(path.join(root, 'src', file + '.js'), 'utf8'), context, { filename: file });
  vm.runInContext('hydrateBuiltInChampionProfiles()', context);
  return { context, run: code => vm.runInContext(code, context), ...vm.runInContext(`({champions,roles,getChampion,
    getChampionClasses,getChampionTypes,championMatchesClassFilters,championMatchesQuery,getChampionTierRows,getFavoriteVariants,getSquadProfile,premadeComps,
    inspectSynergyRule,getCounterSummary,renderCounterInteraction,makeResearchedCounterResult,counterMatchupRules,
    escapeHtml,renderExplorerSearchResults,selectChampion,buildSquadSuggestions,loadFavoriteVariant,getFavoriteContext})`, context) };
}

test('Tier List is the initial tab and retains the other views in their previous order', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const tabs = [...html.matchAll(/class="view-tab[^"]*" type="button" data-view="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(tabs, ['tierView','championExplorerView','matchupView','builderView','premadeView','draftRoomView','learnView']);
  assert.match(html, /id="tierView" class="app-view tier-view"/);
  assert.match(html, /id="championExplorerView" class="app-view is-hidden/);
  const explorer = html.slice(html.indexOf('id="championExplorerView"'), html.indexOf('id="matchupView"'));
  assert.doesNotMatch(explorer, /id="tierList"/);
});

test('all roster champions have researched types and parent filters work with overlapping classes', () => {
  const api = setup();
  assert.ok(api.champions.every(champion=>api.getChampionTypes(champion).length));
  assert.equal(api.run('Object.values(championClassAssignments).flat().filter(name=>!getChampion(name)).length'),0);
  for (const [name,parent,type] of [['Braum','Tank','Warden'],['Darius','Fighter','Juggernaut'],
    ['Vi','Fighter','Diver'],['Vladimir','Mage','Battlemage'],['Xerath','Mage','Artillery Mage'],
    ['Annie','Mage','Burst Mage'],['Fiora','Slayer','Skirmisher'],['Zed','Slayer','Assassin'],
    ['Lulu','Controller','Enchanter'],['Thresh','Controller','Catcher'],['Jinx','Marksman','Marksman'],
    ['Heimerdinger','Specialist','Specialist']]) {
    assert.ok(api.championMatchesClassFilters(api.getChampion(name),parent,type),name);
    assert.ok(api.championMatchesQuery(api.getChampion(name),type),name);
  }
  assert.ok(!api.championMatchesClassFilters(api.getChampion('Braum'),'Tank','Vanguard'));
  api.run("renderChampionExplorer=()=>{renderExplorerClassTabs();renderExplorerSearchResults()}; activeExplorerChampion='Ahri'; explorerSearch.value='Ahri'; setExplorerClassFilters('Tank','Warden')");
  assert.equal(api.context.explorerSearch.value,'');
  assert.ok(api.championMatchesClassFilters(api.getChampion(api.run('activeExplorerChampion')),'Tank','Warden'));
  assert.match(api.context.explorerSearchResults.innerHTML,/data-explorer-champion="Braum"/);
  assert.doesNotMatch(api.context.explorerSearchResults.innerHTML,/data-explorer-champion="Ahri"/);
  api.run("setExplorerClassFilters('Marksman')");
  assert.equal(api.context.explorerTypeFilters.hidden,true);
  assert.equal(api.run('activeExplorerSubclass'),'All');
  api.run("setExplorerClassFilters('All')");
  assert.equal((api.context.explorerSearchResults.innerHTML.match(/data-explorer-champion=/g)||[]).length,173);
  assert.match(api.context.explorerClassGuide.innerHTML,/support.riotgames.com/);
});

test('tier role filters keep native picks distinct and only add plausible off-role picks when enabled', () => {
  const api = setup();
  const all = Object.values(api.getChampionTierRows('All', false)).flat();
  assert.equal(all.length, api.champions.length);
  assert.equal(new Set(all.map(item => item.champion.name)).size, all.length);
  for (const role of api.roles) {
    const native = Object.values(api.getChampionTierRows(role, false)).flat();
    const expanded = Object.values(api.getChampionTierRows(role, true)).flat();
    assert.ok(native.every(item => item.champion.roles.includes(role) && !item.roleFit.offRole));
    assert.ok(expanded.length >= native.length);
    assert.ok(expanded.filter(item => item.roleFit.offRole).every(item => item.roleFit.score >= 0.58));
    assert.equal(new Set(expanded.map(item => item.champion.name)).size, expanded.length);
  }
});

test('champion classes support multiple labels, class search and an unfiltered roster', () => {
  const api = setup();
  assert.ok(api.getChampionClasses(api.getChampion('Fiora')).includes('Duelist'));
  assert.ok(api.getChampionClasses(api.getChampion('Fiora')).includes('Bruiser'));
  assert.ok(api.getChampionClasses(api.getChampion('Lulu')).includes('Enchanter'));
  assert.ok(api.getChampionClasses(api.getChampion('Ornn')).includes('Tank'));
  assert.ok(api.championMatchesQuery(api.getChampion('Fiora'), 'duelist'));
  assert.ok(api.champions.every(champion => api.getChampionClasses(champion).length));
  api.renderExplorerSearchResults();
  assert.equal((api.context.explorerSearchResults.innerHTML.match(/data-explorer-champion=/g) || []).length, api.champions.length);
  api.run("activeExplorerClass='Duelist'");
  api.renderExplorerSearchResults();
  assert.match(api.context.explorerSearchResults.innerHTML, /data-explorer-champion="Fiora"/);
  assert.doesNotMatch(api.context.explorerSearchResults.innerHTML, /data-explorer-champion="Ahri"/);
  api.context.explorerSearch.value = 'no-such-champion-1234';
  api.renderExplorerSearchResults();
  assert.match(api.context.explorerSearchResults.innerHTML, /No champions match/);
});

test('Locke mid receives complete style-specific squads with a frontline and preserved role', () => {
  const api = setup();
  api.run("favoriteState.Mid='Locke'");
  const protect = api.getFavoriteVariants('protect-jinx');
  const wombo = api.getFavoriteVariants('wombo-combo');
  assert.ok(protect.length && wombo.length);
  assert.ok(protect[0].connections.some(rule => rule.id === 'locke-lulu'));
  assert.notEqual(protect[0].signature, wombo[0].signature);
  for (const variant of [...protect, ...wombo]) {
    assert.equal(variant.picks.Mid, 'Locke');
    assert.equal(new Set(Object.values(variant.picks)).size, 5);
    assert.ok(api.roles.every(role => api.getChampion(variant.picks[role]).roles.includes(role)));
    assert.ok(variant.team.some(champion => champion.scores.frontline >= 4));
    assert.ok(variant.connections.every(rule => api.inspectSynergyRule(rule).usable));
    assert.ok(variant.connections.length);
  }
});

test('every library style is usable for a locked core and multiple locks survive full squad generation', () => {
  const api = setup();
  api.run("favoriteState.Mid='Locke';favoriteState.Top='Ornn'");
  for (const template of api.premadeComps) {
    const variants = api.getFavoriteVariants(template.id);
    assert.ok(variants.length, template.id);
    assert.ok(variants.length <= 3);
    for (const variant of variants) {
      assert.equal(variant.profile.id, template.id);
      assert.equal(variant.picks.Mid, 'Locke');
      assert.equal(variant.picks.Top, 'Ornn');
      assert.equal(new Set(Object.values(variant.picks)).size, 5);
    }
  }
});

test('empty, unknown and duplicate cores do not generate misleading squads', () => {
  const api = setup();
  assert.equal(api.getFavoriteVariants().length, 0);
  api.run("favoriteState.Mid='Locke'");
  assert.equal(api.getFavoriteVariants('unknown-style').length, 0);
  api.run("favoriteState.Jungle='Locke'");
  assert.equal(api.getFavoriteVariants('protect-jinx').length, 0);
});

test('manual selections become locked anchors and moving a champion clears the previous role', () => {
  const api = setup();
  api.selectChampion('Gragas', 'Top');
  api.selectChampion('Gragas', 'Jungle');
  assert.equal(api.run('roleState.Top'), null);
  assert.equal(api.run('favoriteState.Top'), null);
  assert.equal(api.run('roleState.Jungle'), 'Gragas');
  assert.equal(api.run('favoriteState.Jungle'), 'Gragas');
});

test('squad loading fills four roles and retains only the original locked core', () => {
  const api = setup();
  api.run("favoriteState.Mid='Locke';roleState.Mid='Locke'");
  api.buildSquadSuggestions();
  const variant = api.run('favoriteVariantsCache[0]');
  assert.ok(variant);
  api.loadFavoriteVariant(variant.id);
  for (const role of api.roles) assert.equal(api.run(`roleState.${role}`), variant.picks[role]);
  assert.equal(api.run('favoriteState.Mid'), 'Locke');
  assert.equal(api.run('roles.filter(role=>favoriteState[role]).length'), 1);
  assert.match(api.context.favoriteCompSuggestions.innerHTML, /reviewed combos/);
  assert.match(api.context.favoriteCompSuggestions.innerHTML, /Lulu with Locke/);
});

test('style changes and ability drift invalidate old squad actions and evidence', () => {
  const api = setup();
  api.run("favoriteState.Mid='Locke';roleState.Mid='Locke'");
  api.buildSquadSuggestions();
  const variant = api.run('favoriteVariantsCache[0]');
  api.context.favoriteStyle.value = 'wombo-combo';
  api.loadFavoriteVariant(variant.id);
  assert.equal(api.run('roleState.Top'), null);
  api.run("getChampion('Lulu').official.spells[1].description='Changed mechanic'");
  const updated = api.getFavoriteVariants('protect-jinx');
  assert.ok(updated.every(team => team.connections.every(rule => api.inspectSynergyRule(rule).usable)));
  assert.ok(updated.every(team => !team.connections.some(rule => rule.id === 'locke-lulu')));
});

test('short matchup summaries keep complete authored limits and source references available', () => {
  const api = setup();
  const rule = api.counterMatchupRules.find(rule => rule.candidate === 'Fiora' && rule.enemy === 'Aatrox');
  const summary = api.getCounterSummary(rule.why, rule);
  assert.match(summary, /Fiora W/);
  assert.match(summary, /Aatrox Q/);
  assert.equal(api.getCounterSummary('Dr. Mundo can absorb the first control effect. Wait for his passive.', rule), 'Dr. Mundo can absorb the first control effect.');
  const risk = api.getCounterSummary(rule.risk, rule);
  assert.ok(risk.length < rule.risk.length);
  const html = api.renderCounterInteraction(api.makeResearchedCounterResult(rule));
  assert.match(html, /Why it helps/);
  assert.match(html, /Watch out/);
  assert.match(html, /Full matchup plan/);
  assert.ok(html.includes(api.escapeHtml(rule.risk)));
  assert.match(html, /ddragon\.leagueoflegends\.com/);
});
