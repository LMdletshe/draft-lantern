const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');

function setup() {
  const context = vm.createContext({ console });
  ['src/data/app-config.js','src/data/champions.js','src/data/roster-snapshot.js','src/data/compositions.js',
    'src/data/team-synergies.js','src/core/state.js','src/core/utils.js','src/features/team-builder.js',
    'src/features/draft-analysis.js','src/features/favorite-builder.js','src/features/team-synergy.js',
    'src/features/recommendations.js','src/features/matchups.js'].forEach(file => vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file}));
  vm.runInContext('hydrateBuiltInChampionProfiles()',context);
  return { context, ...vm.runInContext('({ teamSynergyResearch, champions, roles, getChampion, inspectSynergyRule, getTeamSynergyShortlist, getResearchedTeamRecommendations, getRecommendationGroups, getTeamSynergyCoverage, renderSynergyEvidence })',context) };
}

test('every pair has distinct real champions, reviewed ability sources, a plan and limits', () => {
  const api = setup(); const ids = new Set(); const pairs = new Set();
  for (const rule of api.teamSynergyResearch.rules) {
    assert.ok(!ids.has(rule.id)); ids.add(rule.id);
    const pair = [...rule.champions].sort().join('|');
    assert.ok(!pairs.has(pair), pair); pairs.add(pair);
    assert.equal(new Set(rule.champions).size,2);
    rule.champions.forEach(name => assert.ok(api.getChampion(name),name));
    assert.ok(rule.why && rule.play && rule.risk && rule.goals.length);
    assert.ok(rule.refs.length >= 2);
    for (const name of rule.champions) assert.ok(rule.refs.some(ref=>api.teamSynergyResearch.abilities[ref]?.champion===name));
    for (const ref of rule.refs) assert.ok(api.teamSynergyResearch.abilities[ref].source.startsWith(
      `https://ddragon.leagueoflegends.com/cdn/${api.teamSynergyResearch.patch}/data/en_US/champion/`));
    assert.equal(api.inspectSynergyRule(rule).usable,true,rule.id);
  }
});

test('Jinx starts with three native support picks and can browse every reviewed option', () => {
  const api = setup(); const team = [api.getChampion('Jinx')];
  assert.equal(api.getTeamSynergyShortlist(team,'Support').length,3);
  const available = api.getResearchedTeamRecommendations(team,'Support').length;
  assert.ok(available > 6);
  for (const limit of [6,12,100]) {
    const picks = api.getTeamSynergyShortlist(team,'Support',{limit});
    assert.equal(picks.length,Math.min(limit,available));
    assert.equal(new Set(picks.map(p=>p.candidate.name)).size,picks.length);
    picks.forEach(p=>assert.ok(p.candidate.roles.includes('Support') && p.links.length));
  }
});

test('sparse, unknown and empty teams never get generic filler', () => {
  const api = setup();
  // Retain exactly one real reviewed link to exercise a genuinely sparse library.
  vm.runInContext("teamSynergyResearch.rules = [teamSynergyResearch.rules.find(rule=>rule.champions.includes('Akali') && rule.champions.some(name=>getChampion(name).roles.includes('Support')))]",api.context);
  const sparse = api.getTeamSynergyShortlist([api.getChampion('Akali')],'Support',{limit:100});
  assert.equal(sparse.length,1);
  assert.ok(sparse[0].links.every(link=>link.rule.champions.includes('Akali')));
  assert.equal(api.getTeamSynergyShortlist([{name:'Unreviewed future champion'}],'Support').length,0);
  assert.equal(api.getTeamSynergyShortlist([],'Support').length,0);
});

test('selected and excluded champions cannot appear, and goal changes retain research gating', () => {
  const api = setup(); const team = [api.getChampion('Jinx'),api.getChampion('Lulu')];
  for (const goalId of ['balanced','teamfight','protect','early','scaling','pick']) {
    const picks = api.getResearchedTeamRecommendations(team,'Support',{goalId,excludedNames:new Set(['Milio'])});
    assert.ok(picks.length);
    for (const pick of picks) {
      assert.ok(!['Jinx','Lulu','Milio'].includes(pick.candidate.name));
      assert.ok(pick.links.every(link=>team.some(t=>t.name===link.ally.name)));
    }
  }
});

test('changed or missing research references suppress affected suggestions', () => {
  const api = setup();
  vm.runInContext("getChampion('Lulu').official.spells[1].description='Changed mechanic'",api.context);
  assert.ok(!api.getResearchedTeamRecommendations([api.getChampion('Jinx')],'Support').some(p=>p.candidate.name==='Lulu'));
  vm.runInContext("delete teamSynergyResearch.abilities['Milio:W']",api.context);
  assert.ok(!api.getResearchedTeamRecommendations([api.getChampion('Jinx')],'Support').some(p=>p.candidate.name==='Milio'));
});

test('mechanics sourced from tooltips also require review when the tooltip changes', () => {
  const api = setup();
  const rule = api.teamSynergyResearch.rules.find(r=>r.id==='sejuani-darius');
  vm.runInContext("getChampion('Sejuani').official.spells[2].tooltip='Allied attacks no longer stack Frost'",api.context);
  assert.equal(api.inspectSynergyRule(rule).usable,false);
});

test('offline sources are dated and missing live kits cannot be called checked', () => {
  const api = setup(); const rule = api.teamSynergyResearch.rules.find(r=>r.id==='lulu-jinx');
  let link = api.getResearchedTeamRecommendations([api.getChampion('Jinx')],'Support').find(p=>p.candidate.name==='Lulu').links[0];
  assert.match(api.renderSynergyEvidence(link),/Dated ability reference/);
  vm.runInContext("riotData.status='ready'; riotData.version=teamSynergyResearch.patch; getChampion('Lulu').official.spells=[]",api.context);
  assert.equal(api.inspectSynergyRule(rule).status,'reviewed-snapshot');
});

test('multiple researched teammates rank above a single partner without duplicate picks', () => {
  const api = setup();
  const picks = api.getResearchedTeamRecommendations([api.getChampion('Jinx'),api.getChampion("Kog'Maw")],'Support');
  assert.equal(picks[0].partners,2);
  const firstSingle = picks.findIndex(p=>p.partners===1);
  assert.ok(firstSingle > 0);
  assert.ok(picks.slice(0,firstSingle).every(p=>p.partners===2));
});

test('replacing a role discards outgoing synergy and changing draft resets expansion', () => {
  const api = setup();
  const available = api.getResearchedTeamRecommendations([api.getChampion('Jinx')],'Support').length;
  vm.runInContext(`
    var recommendRole={value:'Support',innerHTML:''}, recommendGoal={value:'balanced'};
    var recommendMore={hidden:false,setAttribute(){},textContent:''};
    var recommendationStatus={textContent:''}, teamSynergyCoverage={textContent:''}, recommendations={innerHTML:''};
    roleState.ADC='Jinx'; renderRecommendations();
    expandSynergySuggestions();
  `,api.context);
  assert.equal(vm.runInContext("(recommendations.innerHTML.match(/class=\"recommendation-card\"/g)||[]).length",api.context),6);
  assert.match(vm.runInContext('recommendMore.textContent',api.context),/Show all reviewed picks/);
  vm.runInContext('expandSynergySuggestions()',api.context);
  assert.equal(vm.runInContext("(recommendations.innerHTML.match(/class=\"recommendation-card\"/g)||[]).length",api.context),available);
  vm.runInContext('expandSynergySuggestions()',api.context);
  assert.equal(vm.runInContext('synergySuggestionLimit',api.context),3);
  vm.runInContext("expandSynergySuggestions(); recommendGoal.value='protect'; renderRecommendations()",api.context);
  assert.equal(vm.runInContext('synergySuggestionLimit',api.context),3);
  vm.runInContext("expandSynergySuggestions(); roleState.ADC='Ahri'; renderRecommendations()",api.context);
  assert.equal(vm.runInContext('synergySuggestionLimit',api.context),3);
  assert.match(vm.runInContext('recommendationStatus.textContent',api.context),/qualifying Support picks/);
  vm.runInContext("roleState.ADC=null; roleState.Top='Garen'; roleState.Mid='Orianna'; recommendRole.value='Mid'; renderRecommendations()",api.context);
  // Every replacement connection must be to Garen, never outgoing Orianna.
  assert.match(vm.runInContext('recommendations.innerHTML',api.context),/With Garen/);
  assert.doesNotMatch(vm.runInContext('recommendations.innerHTML',api.context),/With Orianna|data-recommend="Orianna"/);
  assert.match(vm.runInContext('recommendationStatus.textContent',api.context),/to replace Orianna/);
  vm.runInContext("roleState.Top=null; renderRecommendations()",api.context);
  assert.doesNotMatch(vm.runInContext('recommendations.innerHTML',api.context),/class="recommendation-card"/);
  assert.match(vm.runInContext('recommendationStatus.textContent',api.context),/Orianna already occupies Mid/);
});

test('every current champion has usable native partners in each target role', () => {
  const api = setup();
  const coverage = api.getTeamSynergyCoverage();
  assert.equal(coverage.allRolesChampionsCovered,173);
  assert.equal(coverage.targetRolesTotal,865);
  assert.equal(coverage.targetRolesCovered,coverage.targetRolesTotal);
  for (const anchor of api.champions) for (const role of api.roles) {
    const picks = api.getResearchedTeamRecommendations([anchor],role);
    assert.ok(picks.length,`${anchor.name} -> ${role}`);
    assert.equal(new Set(picks.map(p=>p.candidate.name)).size,picks.length);
    for (const pick of picks) {
      assert.ok(pick.candidate.roles.includes(role));
      assert.ok(pick.candidate.name !== anchor.name);
      assert.ok(pick.links.every(link=>link.ally.name===anchor.name && link.inspection.usable));
    }
  }
});

test('Ahri Mid has partners in all four other lanes and off-role anchors retain the same research', () => {
  const api = setup();
  vm.runInContext("roleState.Mid='Ahri'",api.context);
  const groups = api.getRecommendationGroups();
  for (const [role,name] of [['Top','Camille'],['Jungle','Vi'],['ADC','Ashe'],['Support','Leona']]) {
    assert.ok(groups.find(group=>group.role===role).picks.some(pick=>pick.candidate.name===name),role);
  }
  assert.equal(groups.find(group=>group.role==='Mid').picks.length,0);
  vm.runInContext("roleState.Mid=null; roleState.Top='Ahri'",api.context);
  const offRole = api.getRecommendationGroups();
  assert.equal(offRole.find(group=>group.role==='Top').picks.length,0);
  for (const role of ['Jungle','Mid','ADC','Support']) assert.ok(offRole.find(group=>group.role===role).picks.length,role);
});

test('all-role rendering starts automatically and labels occupied roles without self-synergy', () => {
  const api = setup();
  vm.runInContext(`
    var recommendRole={value:'',innerHTML:''}, recommendGoal={value:'balanced'};
    var recommendMore={hidden:false,setAttribute(){},textContent:''};
    var recommendationStatus={textContent:''}, teamSynergyCoverage={textContent:''}, recommendations={innerHTML:''};
    roleState.Mid='Ahri'; renderRecommendations();
  `,api.context);
  assert.equal(vm.runInContext('recommendRole.value',api.context),'All');
  assert.equal((vm.runInContext('recommendations.innerHTML',api.context).match(/data-synergy-role=/g)||[]).length,5);
  assert.match(vm.runInContext('recommendations.innerHTML',api.context),/Ahri already occupies Mid/);
  assert.match(vm.runInContext('recommendationStatus.textContent',api.context),/across 4 roles/);
  assert.doesNotMatch(vm.runInContext('recommendations.innerHTML',api.context),/data-recommend="Ahri"/);
  vm.runInContext("recommendRole.value='ADC'; renderRecommendations()",api.context);
  assert.equal((vm.runInContext('recommendations.innerHTML',api.context).match(/data-synergy-role=/g)||[]).length,1);
  assert.match(vm.runInContext('recommendations.innerHTML',api.context),/data-synergy-role="ADC"/);
});

test('all-role coverage declines when a required catch needs review', () => {
  const api = setup();
  vm.runInContext("getChampion('Seraphine').official.spells[3].description='Changed charm mechanic'",api.context);
  const coverage = api.getTeamSynergyCoverage();
  assert.ok(coverage.targetRolesCovered<coverage.targetRolesTotal);
  assert.ok(coverage.allRolesChampionsCovered<coverage.championsTotal);
});

test('every champion and every supported role has a playable researched partner', () => {
  const api = setup();
  const coverage = api.getTeamSynergyCoverage();
  assert.equal(coverage.championsTotal,173);
  assert.equal(coverage.championsCovered,coverage.championsTotal);
  assert.equal(coverage.rolesTotal,263);
  assert.equal(coverage.rolesCovered,coverage.rolesTotal);
  assert.equal(coverage.pairs,api.teamSynergyResearch.rules.length);
  for (const anchor of api.champions) for (const anchorRole of anchor.roles) {
    vm.runInContext('roles.forEach(role=>roleState[role]=null)',api.context);
    vm.runInContext(`roleState[${JSON.stringify(anchorRole)}]=${JSON.stringify(anchor.name)}`,api.context);
    const groups = api.getRecommendationGroups();
    for (const group of groups) {
      if (group.role===anchorRole) {
        assert.equal(group.picks.length,0);
        continue;
      }
      assert.ok(group.picks.length,`${anchor.name} as ${anchorRole} -> ${group.role}`);
      group.picks.forEach(p=>assert.ok(p.candidate.name!==anchor.name && p.candidate.roles.includes(group.role)));
    }
  }
});

test('all-role expansion applies its limit to each lane instead of sharing one global cap', () => {
  const api = setup();
  vm.runInContext(`
    var recommendRole={value:'All',innerHTML:''}, recommendGoal={value:'balanced'};
    var recommendMore={hidden:false,setAttribute(){},textContent:''};
    var recommendationStatus={textContent:''}, teamSynergyCoverage={textContent:''}, recommendations={innerHTML:''};
    roleState.ADC='Jinx'; renderRecommendations();
  `,api.context);
  const groups = api.getRecommendationGroups();
  const count = () => vm.runInContext('(recommendations.innerHTML.match(/class="recommendation-card"/g)||[]).length',api.context);
  assert.equal(count(),groups.reduce((sum,group)=>sum+Math.min(3,group.picks.length),0));
  vm.runInContext('expandSynergySuggestions()',api.context);
  assert.equal(count(),groups.reduce((sum,group)=>sum+Math.min(6,group.picks.length),0));
  vm.runInContext('expandSynergySuggestions()',api.context);
  assert.equal(count(),groups.reduce((sum,group)=>sum+group.picks.length,0));
  vm.runInContext("recommendGoal.value='pick'; renderRecommendations()",api.context);
  assert.equal(vm.runInContext('synergySuggestionLimit',api.context),3);
});

test('coverage falls when research becomes unusable or an unreviewed champion appears', () => {
  const api = setup();
  vm.runInContext("getChampion('Garen').official.spells[0].description='Changed movement and silence'",api.context);
  let coverage = api.getTeamSynergyCoverage();
  assert.ok(coverage.championsCovered<coverage.championsTotal);
  assert.ok(coverage.rolesCovered<coverage.rolesTotal);
  vm.runInContext("champions.push({name:'Unreviewed future champion',roles:['Mid']})",api.context);
  coverage = api.getTeamSynergyCoverage();
  assert.equal(coverage.championsTotal,174);
  assert.ok(coverage.championsCovered<174);
  assert.equal(api.getTeamSynergyShortlist([api.getChampion('Unreviewed future champion')],'Support').length,0);
});

test('full-roster plans preserve important form, timing and damage limitations', () => {
  const api = setup(); const find=id=>api.teamSynergyResearch.rules.find(r=>r.id===id);
  assert.ok(find('naafiri-shen').refs.includes('Naafiri:R'));
  assert.ok(!find('naafiri-shen').refs.includes('Naafiri:W'));
  assert.match(find('samira-alistar').risk,/slow alone/);
  assert.match(find('kindred-taric').risk,/Both teams/);
  assert.match(find('bard-caitlyn').risk,/cannot be damaged during stasis/);
  assert.match(find('mel-nidalee').play,/center/);
  assert.match(find('shaco-lux').why,/already armed/);
  assert.match(find('seraphine-ashe').risk,/already slowed/);
  assert.match(find('mordekaiser-jarvaniv').risk,/Realm of Death separates/);
  assert.ok(api.teamSynergyResearch.abilities['Karma:Q'].tooltip);
  assert.ok(api.teamSynergyResearch.abilities['Xayah:W'].tooltip);
});

test('expanded Locke, Lucian and control follow-ups keep their actual mechanic conditions', () => {
  const api = setup(); const find=id=>api.teamSynergyResearch.rules.find(r=>r.id===id);
  const supports = api.getResearchedTeamRecommendations([api.getChampion('Locke')],'Support');
  for (const name of ['Braum','Leona','Nami','Janna','Taric']) assert.ok(supports.some(p=>p.candidate.name===name),name);
  assert.ok(api.getResearchedTeamRecommendations([api.getChampion('Locke')],'Jungle').some(p=>p.candidate.name==='Sejuani'));
  assert.ok(find('lucian-milio').refs.includes('Lucian:P'));
  assert.match(api.teamSynergyResearch.abilities['Lucian:P'].description,/healed or shielded/);
  assert.match(find('seraphine-lux').play,/before pressing Surround Sound/);
  assert.match(find('samira-taric').risk,/Invulnerability does not stop enemy crowd control/);
  assert.match(api.teamSynergyResearch.abilities["Kai'Sa:R"].tooltip,/Plasma/);
  assert.match(api.teamSynergyResearch.abilities['Samira:R'].tooltip,/rating is S/);
  assert.match(api.teamSynergyResearch.abilities['Sejuani:E'].tooltip,/melee/i);
});

test('changed conditional control suppresses new plans that require its tooltip', () => {
  const api = setup(); const find=id=>api.teamSynergyResearch.rules.find(r=>r.id===id);
  const rule = find('seraphine-nami');
  assert.equal(api.inspectSynergyRule(rule).usable,true);
  vm.runInContext("getChampion('Seraphine').official.spells[2].tooltip='Changed slow, root and stun conditions'",api.context);
  assert.equal(api.inspectSynergyRule(rule).usable,false);
  assert.ok(!api.getResearchedTeamRecommendations([api.getChampion('Seraphine')],'Support').some(p=>p.links.some(link=>link.rule.id===rule.id)));
});
