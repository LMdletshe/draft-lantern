const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');

function setup() {
  const focus = [];
  const attributes = {};
  const context = vm.createContext({
    console,
    champSearch: { value:'', focus(){ focus.push('search'); } },
    championGrid: { innerHTML:'', hidden:false, querySelector(){ return {focus(){focus.push('first result');}}; } },
    toggleChampionPool: { textContent:'', setAttribute(name,value){attributes[name]=value;} },
    championPoolStatus: { textContent:'' }, allowOffRolePicks: { checked:false }, recommendRole: {value:'All'},
    renderAll(){vm.runInContext('renderChampionGrid()',context);}
  });
  for (const file of ['data/app-config','data/champions','data/roster-snapshot','data/compositions',
    'core/state','core/utils','features/team-builder']) {
    vm.runInContext(fs.readFileSync(path.join(root,'src',file+'.js'),'utf8'),context,{filename:file});
  }
  const run = code => vm.runInContext(code,context);
  run('hydrateBuiltInChampionProfiles()');
  return {context,run,focus,attributes,...run('({renderChampionGrid,searchChampionPool,handleChampionPoolKeydown,selectChampionFromPool})')};
}

test('the initial picker leaves the full roster collapsed and search opens matching choices',()=>{
  const api=setup();
  api.renderChampionGrid();
  assert.equal(api.context.championGrid.hidden,true);
  assert.equal(api.context.championGrid.innerHTML,'');
  assert.equal(api.attributes['aria-expanded'],'false');
  assert.equal(api.context.toggleChampionPool.textContent,'Browse roster');
  api.context.champSearch.value='Gwen';
  api.searchChampionPool();
  assert.equal(api.context.championGrid.hidden,false);
  assert.equal(api.attributes['aria-expanded'],'true');
  assert.match(api.context.championGrid.innerHTML,/data-champion="Gwen"/);
  assert.doesNotMatch(api.context.championGrid.innerHTML,/data-champion="Ahri"/);
  assert.match(api.context.championPoolStatus.textContent,/1 champion\./);
  api.context.champSearch.value='no-such-champion-xyz';
  api.searchChampionPool();
  assert.match(api.context.championGrid.innerHTML,/No champions found/);
  assert.doesNotMatch(api.context.championGrid.innerHTML,/data-champion=/);
  api.context.champSearch.value='';
  api.searchChampionPool();
  assert.equal(api.context.championGrid.hidden,true);
});

test('role filtering and optional off-role choices still use the existing eligibility rules',()=>{
  const api=setup();
  api.run("activeRole='Top';championPoolExpanded=true");
  api.renderChampionGrid();
  const native=api.context.championGrid.innerHTML;
  assert.match(native,/data-champion="Jax" data-role="Top"/);
  assert.doesNotMatch(native,/data-champion="Jinx"/);
  const offRole=api.run("champions.find(champion=>!champion.roles.includes('Top')&&getRoleFit(champion,'Top').score>=0.3).name");
  api.context.champSearch.value=offRole;
  api.searchChampionPool();
  assert.doesNotMatch(api.context.championGrid.innerHTML,/data-champion=/);
  api.context.allowOffRolePicks.checked=true;
  api.renderChampionGrid();
  assert.match(api.context.championGrid.innerHTML,/data-role="Top"/);
  assert.match(api.context.championGrid.innerHTML,/off-role-note/);
  assert.match(api.context.championGrid.innerHTML,/data-details=/);
});

test('adding a result locks the chosen role and returns focus to the compact search',()=>{
  const api=setup();
  api.context.champSearch.value='Jax';
  api.searchChampionPool();
  api.selectChampionFromPool('Jax','Top');
  assert.equal(api.run('roleState.Top'),'Jax');
  assert.equal(api.run('favoriteState.Top'),'Jax');
  assert.equal(api.context.champSearch.value,'');
  assert.equal(api.context.championGrid.hidden,true);
  assert.deepEqual(api.focus,['search']);
  api.run('championPoolExpanded=true');
  api.renderChampionGrid();
  assert.match(api.context.championGrid.innerHTML,/Picked · Top/);
  const before=api.run('JSON.stringify({roleState,favoriteState,championPoolExpanded})');
  api.selectChampionFromPool('missing champion','Mid');
  assert.equal(api.run('JSON.stringify({roleState,favoriteState,championPoolExpanded})'),before);
});

test('keyboard browsing enters the results and Escape closes them without changing the draft',()=>{
  const api=setup();
  let prevented=0;
  const event=key=>({key,target:api.context.champSearch,preventDefault(){prevented++;}});
  api.handleChampionPoolKeydown(event('ArrowDown'));
  assert.equal(api.context.championGrid.hidden,false);
  assert.equal(api.focus.at(-1),'first result');
  api.handleChampionPoolKeydown({...event('Escape'),target:api.context.championGrid});
  assert.equal(api.context.championGrid.hidden,true);
  assert.equal(api.focus.at(-1),'search');
  assert.ok(api.run('Object.values(roleState).every(value=>value===null)'));
  assert.equal(prevented,2);
  api.context.champSearch.value='Jax';
  api.searchChampionPool();
  api.handleChampionPoolKeydown(event('Escape'));
  assert.equal(api.context.champSearch.value,'Jax');
  assert.equal(api.context.toggleChampionPool.textContent,'Show matches');
});
