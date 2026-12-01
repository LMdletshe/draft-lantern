# Premade composition library

Reviewed catalogue update: 2026-12-01. The library contains 24 base templates,
96 named variations and 120 single-role swaps, using 96 distinct champions.
Every template offers four complete variations and one alternative for each of
Top, Jungle, Mid, ADC and Support.

## Choosing a team

Filter by comp type, then compare the goal, required setup, strengths, risks
and game-stage plan. Each variation includes a full five-role roster and a
short explanation of when to choose it. Flexible swaps describe the trade-off
for changing just one role in the base team. A swap loads that full base team
with its named replacement; it does not stack several alternatives together.

Load into builder, Load variation and Use swap replace the current five picks
and clear its locked core. To keep your own champions instead, select them in
Team Builder, choose the matching comp style and use Build squad. Squad search
adapts the template, variations and role-swap pool around the locked champions.
It labels usable reviewed pairings separately from template-role contributions.
Ahri and Locke are examples, rather than requirements for other styles.

## Catalogue

| Template | Type | Named variations |
| --- | --- | --- |
| AoE Wombo Combo | Teamfight | Jarvan Ball Delivery; Double Mage Layer; Burning Arena; Encore and Feathers |
| Protect the Hypercarry | Protect | Maximum Peel; Kog'Maw Scaling Shell; Weapon Escort; Moving Carry |
| Global Pick Squad | Pick | Long-Range Catch; Assassin Collapse; Heroic Arrival; Rooted Rotation |
| Siege and Traps | Poke | Double Poke Siege; Trap Lane Pressure; Artillery Siege; Demolition Siege |
| Reliable Engage Core | Beginner | Extra Forgiving Frontline; Beginner Reset Carry; Cone Follow-Up; Arrow Line |
| Front-to-Back Fortress | Teamfight | Aphelios Fortress; Xayah Counter-Engage; Braum Firing Line; Double Shield Fortress |
| Anti-Dive Shelter | Protect | Anti-Assassin Hypercarry; Disengage Poke; Dash Denial; Moving Shelter |
| Catch into Reset | Pick | Samira Chain CC; Vi Caitlyn Pick; Marked Target; Protected Reset |
| Dive and Reset | Dive | Knock-Up Dive; Vi Galio Lock; Storm Entry; Shielded Soul Dive |
| 1-3-1 Side Pressure | Split | Tryndamere Side Pressure; Camille Pick Sides; Jax Side Pressure; One-Side Pressure |
| Early Skirmish Snowball | Early | Xin Draven Tempo; Elise Dive Snowball; Spear Commitment; Short Trade Tempo |
| Objective Zone Control | Control | Azir Xayah Zone; Anivia Choke Control; Painted Entrance; Protected Objective Line |
| Catch and Collapse | Pick | Arrow First; Trap Follow-Up; Protected Charm; Encore Collapse |
| Soul Ignition Escort | Protect | Frost Escort; Radiant Entry; Bailout Window; Nails after the Catch |
| Knock-Up Relay | Teamfight | Ranged Cleanup; Gragas Delivery; Ball Relay; Patient Relay |
| Shield and Sustain | Protect | Short Trade Sustain; Stationary Carry Shell; Counter-Entry Sustain; Weapon Window |
| Long-Range Artillery | Poke | Painted Choke; Arrow Battery; Binding Battery; Tower Battery |
| Ranged Siege Tempo | Poke | Frontline Tempo; Cash-In Tempo; Two Siege Lanes; Safe Reset Tempo |
| Isolation Hunters | Pick | Charm Hunters; Spear Hunters; Protected Hunt; Root and Volley |
| Tank Breakers | Scaling | Tank Shell; Mobile Three-Hit; Blight Window; Soldier Line |
| Side-Lane Duelists | Split | Vital Pressure; Global Cover; Confined Catch; Safer Middle Group |
| Fog and Ambush | Teamfight | Frontline Ambush; Ball Ambush; Darkness Entry; Encore Ambush |
| Terrain Traps | Control | Rooted Entrance; Trap Corridor; Burning Route; Soldier Perimeter |
| Reset Skirmish | Skirmish | Ranged Reset; Soul Follow-Up; Dagger Follow-Up; Bailout Follow-Up |

## Evidence and scope

Templates are curated tactical plans. Champion abilities, native role support
and practical control, positioning and damage patterns inform the lineups.
Their style labels and modeled scores are not measured team win rates or
current professional-draft rankings. A template's inclusion does not certify
every possible pair in its roster as a reviewed synergy.

The separate [team synergy research standard](TEAM_SYNERGY_RESEARCH.md) governs
pair-level sources, execution conditions and source-drift checks. It retains
565 reviewed pairs and 455 ability records for patch 16.23.1. Those links can
contribute to an adapted squad only while their evidence is usable.
The [champion class guide](champion-classes.md) explains overlapping class types.

Plans keep important conditions explicit: Yasuo needs an airborne target,
Samira still needs Style, a caught target is not automatically isolated for
Kha'Zix, a revealed Fiddlesticks entry can lose its fear setup, and a takedown
does not guarantee a safe continuation. Positioning, cooldowns, items, matchups
and player execution can change which lineup is appropriate.

## Maintenance and validation

Catalogue data lives in src/data/compositions.js. Keep existing template IDs
stable because the squad-style picker uses them. Rendering and full-lineup
resolution belong in src/features/premade-comps.js, with delegated click wiring
in src/core/app.js. Feature styles belong in src/styles/premade.css.

Before changing draft state, the loader requires five real, distinct champions
in their supported native roles. Unknown variations, malformed swap indices,
invalid replacements and partial rosters leave the existing draft and locks
unchanged. This guard applies to base teams, variations and swaps.

Run node --test tests/*.test.cjs and node scripts/build-site.cjs. The premade
regression tests validate all 240 loadable lineups, unique IDs, per-role swaps,
trade-off copy, category filtering and loading/failure behavior. The squad
tests exercise all 24 styles around multiple locked champions. Recheck the
live synergy sources separately with node scripts/check-team-synergy.cjs --live.
Inspect desktop and mobile loading flows before publishing.
