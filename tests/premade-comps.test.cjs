const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');

function setup() {
  const events = [];
  const context = vm.createContext({
    console, premadeFilter: { value: 'All', innerHTML: '' },
    premadeList: { innerHTML: '' }, premadeDetails: { innerHTML: '' },
    recommendRole: { value: 'Top' },
    switchView(view) { events.push(view); }, renderAll() { events.push('render'); },
    setSaveStatus(message) { events.push(message); }
  });
  for (const file of ['data/app-config', 'data/champions', 'data/roster-snapshot', 'data/compositions',
    'core/state', 'core/utils', 'features/draft-analysis', 'features/favorite-builder', 'features/premade-comps', 'features/matchups']) {
    vm.runInContext(fs.readFileSync(path.join(root, 'src', file + '.js'), 'utf8'), context, { filename: file });
  }
  const run = code => vm.runInContext(code, context);
  run('hydrateBuiltInChampionProfiles()');
  return { context, run, events, ...run('({roles,premadeComps,premadeCompVariants,squadStyleProfiles,getPremadeLineup,loadPremadeComp,renderPremadeComps,escapeHtml})') };
}

test('the expanded catalogue has 24 distinct templates, 96 variations and a valid swap for every role', () => {
  const api = setup();
  assert.equal(api.premadeComps.length, 24);
  assert.equal(new Set(api.premadeComps.map(comp => comp.id)).size, 24);
  const variantIds = [];
  let swaps = 0;
  const championsByRole = Object.fromEntries(api.roles.map(role => [role, new Set()]));
  for (const comp of api.premadeComps) {
    assert.ok(api.squadStyleProfiles[comp.id], comp.id);
    const variants = api.premadeCompVariants[comp.id];
    assert.equal(variants.length, 4, comp.id);
    assert.deepEqual(Array.from(comp.alternatives, swap => swap.role), Array.from(api.roles), comp.id);
    const lineups = [api.getPremadeLineup(comp)];
    for (const variant of variants) {
      assert.ok(variant.summary && variant.bestWhen, variant.id);
      variantIds.push(variant.id);
      lineups.push(api.getPremadeLineup(comp, variant.id));
    }
    for (const [index, swap] of comp.alternatives.entries()) {
      assert.equal(swap.from, comp.picks[swap.role]);
      assert.notEqual(swap.from, swap.to);
      assert.ok(swap.why.length > 15, `${comp.id}: ${swap.role} needs a trade-off`);
      const lineup = api.getPremadeLineup(comp, undefined, String(index));
      assert.ok(lineup, `${comp.id}: invalid ${swap.role} swap`);
      assert.equal(lineup.picks[swap.role], swap.to);
      for (const role of api.roles.filter(role => role !== swap.role)) assert.equal(lineup.picks[role], comp.picks[role]);
      lineups.push(lineup);
      swaps++;
    }
    assert.ok(lineups.every(Boolean), comp.id);
    const signatures = lineups.map(lineup => api.roles.map(role => lineup.picks[role]).join('|'));
    assert.equal(new Set(signatures).size, 10, `${comp.id}: repeated lineup`);
    lineups.forEach(lineup => api.roles.forEach(role => championsByRole[role].add(lineup.picks[role])));
    assert.ok(comp.summary && comp.bestWhen && comp.needs && comp.rule);
    assert.equal(comp.pros.length, 3);
    assert.equal(comp.cons.length, 3);
    assert.ok(['early','mid','late'].every(phase => comp.phases[phase]));
  }
  assert.equal(variantIds.length, 96);
  assert.equal(new Set(variantIds).size, 96);
  assert.equal(swaps, 120);
  for (const role of api.roles) assert.ok(championsByRole[role].size >= 10, `${role} needs a choice of champions across the library`);
});

test('base, variation and every role swap load complete teams and clear the old locked core', () => {
  const api = setup();
  for (const comp of api.premadeComps) {
    const actions = [[undefined, undefined], ...api.premadeCompVariants[comp.id].map(variant => [variant.id, undefined]),
      ...comp.alternatives.map((_, index) => [undefined, String(index)])];
    for (const [variant, swap] of actions) {
      api.run("favoriteState.Mid='Locke';roleState.Mid='Locke';recommendRole.value='Top'");
      const expected = api.getPremadeLineup(comp, variant, swap);
      api.loadPremadeComp(comp.id, variant, swap);
      assert.deepEqual(JSON.parse(api.run('JSON.stringify(roleState)')), JSON.parse(JSON.stringify(expected.picks)));
      assert.ok(api.run('Object.values(favoriteState).every(value=>value===null)'));
      assert.equal(api.context.recommendRole.value, 'All');
      assert.deepEqual(api.events.slice(-3), ['builderView', 'render', `${expected.name} loaded.`]);
    }
  }
});

test('invalid actions and invalid rosters preserve the existing draft and locked champions', () => {
  const api = setup();
  api.run("favoriteState.Mid='Locke';roleState.Mid='Locke'");
  const before = api.run('JSON.stringify({roleState,favoriteState})');
  for (const args of [['missing'], ['wombo-combo','missing'], ['wombo-combo',''],
    ...['-1','5','0.5','00','',null,'Top'].map(swap => ['wombo-combo',undefined,swap]),
    ['wombo-combo',api.premadeCompVariants['wombo-combo'][0].id,'0']]) {
    api.loadPremadeComp(...args);
    assert.equal(api.run('JSON.stringify({roleState,favoriteState})'), before);
  }
  const comp = api.premadeComps[0];
  const original = { ...comp.picks };
  for (const invalid of [{ ...original, Mid: 'Missing champion' }, { ...original, Mid: original.Top },
    { ...original, ADC: 'Yuumi' }, { Top: original.Top }]) {
    comp.picks = invalid;
    assert.equal(api.getPremadeLineup(comp), null);
    api.loadPremadeComp(comp.id);
    assert.equal(api.run('JSON.stringify({roleState,favoriteState})'), before);
  }
  assert.deepEqual(api.events, []);
  assert.equal(api.context.recommendRole.value, 'Top');
});

test('each details view offers four full variations and five explained, actionable swaps', () => {
  const api = setup();
  for (const comp of api.premadeComps) {
    api.run(`activePremadeId=${JSON.stringify(comp.id)}`);
    api.renderPremadeComps();
    const html = api.context.premadeDetails.innerHTML;
    assert.equal((html.match(/data-load-variant=/g) || []).length, 4, comp.id);
    assert.equal((html.match(/data-load-swap=/g) || []).length, 5, comp.id);
    for (const swap of comp.alternatives) assert.ok(html.includes(api.escapeHtml(swap.why)));
  }
  assert.equal((api.context.premadeList.innerHTML.match(/data-premade=/g) || []).length, 24);
  for (const category of new Set(api.premadeComps.map(comp => comp.category))) {
    api.context.premadeFilter.value = category;
    api.renderPremadeComps();
    const expected = api.premadeComps.filter(comp => comp.category === category);
    assert.equal((api.context.premadeList.innerHTML.match(/data-premade=/g) || []).length, expected.length);
    assert.ok(expected.every(comp => api.context.premadeList.innerHTML.includes(`data-premade="${comp.id}"`)));
  }
});
