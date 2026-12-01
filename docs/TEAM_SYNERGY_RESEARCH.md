# Team Builder synergy research

Reviewed 2026-12-01 against live Riot Data Dragon **16.23.1**: **565 champion
pairs, all 173 champions, 455 referenced abilities**. Each champion has a usable
partner in every target role, covering **865 champion-to-role cells**. All **263
supported champion-role combinations** retain partners across the other lanes. Full records and official
source URLs live in `src/data/team-synergies.js`.

## Shortlist contract

- Start on **All roles**, grouping Top, Jungle, Mid, ADC and Support suggestions.
  The role selector can focus one lane. Adding a first champion retains all-role
  browsing, and resets or loading a premade squad return to All roles.
- Show up to three picks per displayed role initially. The button expands to six
  per role, then all qualifying reviewed candidates, then collapses to three. It appears only
  when more than three distinct candidates qualify. Draft, role, goal and
  loaded-source changes reset the list to three.
- A candidate must have a supported native role and at least one reviewed
  interaction with a selected teammate who will remain in the draft.
- Exclude already selected champions. For a replacement, remove the outgoing
  champion from the synergy context before evaluating candidates.
- Fewer than three or six is valid. An empty team asks for a first pick;
  an unreviewed combination gets an explicit empty state and manual pool access.
- Changed referenced ability names, descriptions or required tooltips withhold
  the affected plan. Missing live data is labeled a dated reference, never a
  verified current kit. Selected tooltips are retained when their short
  descriptions omit the required mechanic, such as Sejuani's allied melee
  stacking, Xayah's Rakan buff, Kai'Sa's Plasma requirement, Samira's Style
  requirement or Seraphine's upgraded control on slowed enemies.

## Research standard and ranking

Each pair identifies the component abilities, a concrete interaction, an
execution sequence and a failure condition. Examples are an airborne effect
enabling Yasuo R, a carrier delivering Orianna's Ball, a root setting up
Caitlyn's trap, or Braum marks being completed by Jinx's attacks. Shared tags
alone cannot qualify a candidate.

Eligible candidates are ordered by distinct researched teammates, interactions
matching the chosen goal, authored interaction priority, then the existing
modeled composition fit and a stable name tie-break. The visible number is a
shortlist position, not a win probability or evidence percentage. The broader
fit model remains available under its own disclosure on each card.

Official abilities support the mechanics. The combination plan and order are
authored tactical analysis; no duo win-rate dataset, rank-specific advantage,
full-team optimality, or guarantee of winning is established. Enemy draft,
champion familiarity, resources, positioning and execution still matter.

## Coverage limits

Every reviewed champion has a researched native-role partner in each of Top,
Jungle, Mid, ADC and Support. The anchor can occupy any other slot, including an
off-role slot, without losing its kit interactions. The complete five-column
matrix, partner counts and examples are in `TEAM_SYNERGY_COVERAGE.md`.

The former audit counted a champion as covered after finding a partner in any
other role. That did not prove all-lane coverage. The audit now checks all 865
champion-to-target-role cells, and tests execute the actual recommendation query
for each cell. A source change can reduce that coverage.
Coverage includes knock-up follow-up, Ball delivery, Bullet Time setup,
Sejuani melee skirmishes, repeated-attack protection, selected bot-lane chains,
Kalista's bound ally, Galio/Shen dive follow-up and Nilah healing interactions.
It also covers poison-assisted Twin Fang, terrain-dependent control, delayed
protection, sleep/stasis timing and targeted catches. Every arbitrary pair is
not covered, and not every open role has three or six suitable choices.
Already selected partners are excluded. A replacement is researched against the
remaining four slots. If the sole anchor already occupies the requested role,
its own synergy is excluded and the UI explains that another teammate is needed
to research replacements. Source drift, excluded picks or a new unreviewed
champion can leave no eligible suggestion. Do not add a pair merely
to meet a quota; review its actual mechanics first.

The December review adds 116 explicit plans across 78 champions, including
more partners around Locke, current Lucian passive triggers, Kai'Sa Plasma
follow-up, area-damage setup, protected attack windows, Seraphine pre-shield
healing and additional melee Frost partners. All 239 previous ability records
matched the current sources. The expansion introduces 67 additional ability
records. See [the source review](research/synergies-2026-12-01.md) for the
addition inventory and condition checks. For example, Jinx had 12 qualifying
Support options and Locke had 13 at that stage of the review.

The subsequent all-lane review adds 254 explicit pair plans and 149 ability
records. It reviews named control, spell, attack and protection sequences,
including form, stack, mark, timing and positioning conditions. Existing 311
plans are preserved, and new follow-up plans rank after the earlier authored
priorities. Ahri Mid now has Maokai or Camille Top, Elise/Maokai/Vi Jungle,
Ashe/Jhin/Seraphine ADC, and several Support choices. These are roaming,
skirmish or teamfight connections and do not imply that champions in different
lanes are together at every stage of the game. See the
[all-lane source review](research/synergy-all-roles-2026-12-01.md).

The next-pick strip uses this research gate. Full squads adapt the selected
Premade Comps template, its named variations and role swaps around the locked
champions. Squad search considers all remaining role orders, retains a bounded
set of candidate teams, and ranks template fit, usable reviewed links, the
chosen goal and modeled team balance. The default uses native roles. Enabling
off-role picks allows plausible alternatives with a role-fit score of at least
0.58. Selected champions keep their assigned roles.

An added squad pick comes from the template's role pool or a usable reviewed
pairing with a teammate. The result shows concrete reviewed connections and
labels other contributions as template roles. A template role can remain
available when a pair's evidence needs review, with that pair omitted from the
research count and source panels. These squads combine curated composition
plans and authored analysis. They do not establish a measured full-team win rate.
Changing locks, style, role settings or loaded Riot data clears stale suggestions.
Loading a squad preserves the original locked core. Draft Room suggestions,
broad draft warnings and the templates retain their modeled/curated scope.

## Validation

`node --test tests/*.test.cjs` checks research structure, browsing limits and deduplication,
no-filler behavior, selected/excluded picks, goal changes, changed mechanics,
dated sources, multi-partner ranking, replacements and expansion resets,
alongside existing matchup/rune regression tests. Live source comparison
checks all 455 reviewed ability records against Data Dragon 16.23.1.

`tests/draft-planner.test.cjs` checks the Locke-in-Mid example, all 24 comp
styles with multiple locked champions, native-role eligibility, distinct picks,
source drift, stale actions and loading a squad while preserving its core.
`tests/premade-comps.test.cjs` validates all base teams, 96 variations and
120 role swaps against the native-role roster, verifies full-team loading,
and checks that invalid actions preserve the existing draft and locked core.

Run `node scripts/check-team-synergy.cjs --live --write-audit` to check source
names, descriptions and required tooltips against official data, verify role
coverage, and regenerate the human-readable audit. A new patch requires explicit
review; the script does not generate new pairings from tags or fill quotas.
