# Champion class and playstyle guide

Reviewed 2026-12-01 for the 173-champion roster in Riot Data Dragon 16.23.1.

The Champions page combines Riot's broad tags with a more detailed playstyle
hierarchy. Its seven class filters contain eleven subclasses. Marksman and
Specialist are standalone types, giving thirteen leaf types in total.

| Class | Playstyle types | Main distinction |
|---|---|---|
| Tank | Vanguard, Warden | Starting fights or protecting allies from an approach |
| Fighter / Bruiser | Juggernaut, Diver | Durable close-range pressure or committing onto a target |
| Mage | Burst Mage, Battlemage, Artillery Mage | Short spell combos, sustained spells or long-range pressure |
| Marksman | Marksman | Repeated ranged attacks with careful spacing |
| Slayer | Assassin, Skirmisher / Duelist | Quick access and burst or sustained close-range damage |
| Controller | Enchanter, Catcher | Buffing and protecting allies or catching exposed enemies |
| Specialist | Specialist | Distinctive plans that extend beyond the other groups |

## Sources and interpretation

- [Riot's champion guide](https://support.riotgames.com/en-us/league-of-legends/gameplay/choosing-the-right-champion)
  describes the broad Assassin, Marksman, Fighter, Mage, Support and Tank tags.
- [Riot's discussion of fighter subclasses](https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-addressing-mythics/)
  discusses divers, juggernauts and skirmishers as groups with different needs.
- [League Wiki's class reference](https://wiki.leagueoflegends.com/en-us/Champion_classes)
  maintains the detailed hierarchy, including Controller, Slayer and Specialist.
  Its class lists and champion entries informed the explicit assignments.
- [Riot Data Dragon](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion.json)
  supplies the reviewed roster and broad tags. Individual champion files supply
  the kits used to check how an assignment fits the current champion.

These sources describe related classification systems. The refined assignments
are a reviewed browsing aid, not a live official Riot classification registry.
Champion kits can overlap several types or change with forms, builds and patches.
For example, Skarner is both Vanguard and Juggernaut; Lux is Burst and Artillery;
Ambessa is Diver and Skirmisher. A broad Riot tag may match a class without a
specific subtype assignment within that class.

## Behavior and ownership

- The Class row filters broad tags and the parents of assigned playstyle types.
- The Playstyle type row narrows the result within the selected class. All
  classes displays every subtype; Marksman and Specialist hide the extra row.
- Changing a filter clears the search and selects a profile in the resulting
  group. Search and Enter selection respect both active filters.
- Familiar aliases remain searchable, including Bruiser, Duelist, Support,
  Utility, Battle Mage and Warlock. The UI displays the canonical type names.
- Each of the 173 roster champions has at least one explicit assigned leaf type.
  The tests also reject assignment names absent from the roster. New champions
  require review before claiming full type coverage.

Hierarchy, definitions, sources and assignments live in `src/data/app-config.js`.
Resolution, aliases and search integration live in `src/core/utils.js`. The
class controls, source guide and champion profiles live in
`src/features/matchups.js`, with styles in `src/styles/matchups.css`.

When extending the taxonomy, read the current kit and published class reference,
retain any useful overlap, add an explicit assignment and update the review date.
Class labels describe play patterns and do not establish tier, role viability,
synergy or matchup superiority.
