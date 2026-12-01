# Synergy source review, 2026-12-01

This records the first expansion to 311 pairs. The later
[all-lane source review](synergy-all-roles-2026-12-01.md) extends the library to
565 pairs and checks every champion against all five target roles.

Riot Data Dragon 16.23.1; retrieved 2026-12-01T10:53:25.261Z.

## Scope and method

This review adds 116 explicit pair plans involving 78 champions. The library now contains 311 pairs and 306 ability records.

The current version was checked against [Riot's version catalogue](https://ddragon.leagueoflegends.com/api/versions.json). All 173 individual champion files were retrieved from Riot's versioned English Data Dragon endpoint. The 239 previously referenced ability names, descriptions and retained tooltips matched the current sources. Their plans were retained. The expansion adds 67 ability records, with new plans written around the component mechanics.

Each addition was checked for two real distinct champions, references belonging to those champions, a specific interaction, execution order and a failure condition. Duplicate unordered pairs were rejected. Every new Sejuani E partner was checked to be melee in the current kit data. Tooltips were retained when a short description omits a required mechanic. `src/data/team-synergies.js` contains the full authored explanations, play instructions, limits and source text.

## Conditions retained in the plans

- **Locke** needs actual attacks after his entry. His attack-speed window uses health; support protection does not grant control immunity. His current attack range is 125, supporting the reviewed Sejuani melee interaction.
- **Lucian** uses his current passive's allied heal, shield and nearby immobilization triggers. These additions reference that passive rather than relying on an old enchanter rule of thumb.
- **Kai'Sa** needs Plasma on an in-range target for Killer Instinct. Allied immobilization can supply the mark. Rell's knock-up or stun provides the reviewed setup; her drag alone is not presented as a guaranteed substitute.
- **Sejuani** needs nearby allied melee attacks to apply Frost, and four stacks for E. Ranged allies and allied spells alone do not satisfy that condition.
- **Seraphine** needs to be shielded before casting W for the shield-based heal. Beat Drop upgrades only if the target is already slowed or immobilized when it hits.
- **Samira** distinguishes ordinary immobilization follow-up from airborne extension. Her ultimate still requires S Style. Taric's delayed invulnerability does not prevent an interruption by crowd control.
- **Amumu** must apply Curse before the relevant magic damage. Curse does not provide Cassiopeia's poison. Control and damage windows remain finite.
- **Miss Fortune, Orianna and delayed protection** retain channel interruption, Ball distance, displacement direction, arrival delay and target-escape limits.

The plans are tactical analysis of sourced mechanics. No duo win-rate dataset, rank-specific advantage or optimized full-team win rate was measured. Shared tags alone cannot qualify a suggestion. Selected champions, native roles, changed mechanics and outgoing-role replacements still pass through the research gate.

## Addition inventory

Each row links the component champion files. Ability letters identify the exact records used in that pair. Goals affect the ordering of eligible plans.

| Pair | Component abilities | Goals |
|---|---|---|
| Locke + Braum | [Locke W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json) | protect, early |
| Locke + Sejuani | [Locke W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Sejuani E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json) | early, teamfight |
| Locke + Nautilus | [Locke Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Nautilus P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nautilus.json) | pick, early |
| Locke + Leona | [Locke Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Leona Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | early, pick |
| Locke + Maokai | [Locke Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) | pick, protect |
| Locke + Jarvan IV | [Locke W/Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Jarvan IV E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) | early, teamfight |
| Locke + Shen | [Locke E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Shen R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json) | protect, pick |
| Locke + Galio | [Locke E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Galio R/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json) | teamfight, pick |
| Locke + Janna | [Locke W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Janna E/Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Janna.json) | protect, scaling |
| Locke + Nami | [Locke Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Nami E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nami.json) | early, protect |
| Locke + Milio | [Locke W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Milio W/E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json) | protect, scaling |
| Locke + Renata Glasc | [Locke W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Renata Glasc P/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Renata.json) | early, protect |
| Locke + Ivern | [Locke Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | pick, protect |
| Locke + Zilean | [Locke E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Zilean E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zilean.json) | pick, protect |
| Lucian + Milio | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json) | early, protect |
| Lucian + Lulu | [Lucian P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Lulu E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json) | early, protect |
| Lucian + Janna | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Janna E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Janna.json) | early, protect |
| Lucian + Karma | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Karma E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Karma.json) | early, pick |
| Lucian + Sona | [Lucian P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Sona W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sona.json) | protect, scaling |
| Lucian + Leona | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Leona E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | early, pick |
| Lucian + Rell | [Lucian P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json); [Rell W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rell.json) | early, teamfight |
| Garen + Zilean | [Garen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Garen.json); [Zilean E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zilean.json) | pick, protect |
| Garen + Ivern | [Garen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Garen.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | early, protect |
| Garen + Orianna | [Garen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Garen.json); [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json) | teamfight, pick |
| Darius + Ivern | [Darius Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Darius.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | early, protect |
| Darius + Zilean | [Darius P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Darius.json); [Zilean E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zilean.json) | early, protect |
| Darius + Renata Glasc | [Darius P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Darius.json); [Renata Glasc W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Renata.json) | early, protect |
| Nasus + Zilean | [Nasus Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nasus.json); [Zilean E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zilean.json) | scaling, protect |
| Nasus + Ivern | [Nasus Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nasus.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | scaling, protect |
| Kai'Sa + Vi | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Vi Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vi.json) | pick, early |
| Kai'Sa + Amumu | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Amumu Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json) | teamfight, pick |
| Kai'Sa + Sejuani | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Sejuani Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json) | pick, teamfight |
| Kai'Sa + Rell | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Rell W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rell.json) | teamfight, pick |
| Kai'Sa + Alistar | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Alistar Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Alistar.json) | early, pick |
| Kai'Sa + Rakan | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Rakan W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rakan.json) | teamfight, pick |
| Kai'Sa + Ashe | [Kai'Sa P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kaisa.json); [Ashe R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) | pick, scaling |
| Miss Fortune + Zyra | [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json); [Zyra E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zyra.json) | teamfight, pick |
| Miss Fortune + Lissandra | [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json); [Lissandra W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lissandra.json) | teamfight, pick |
| Miss Fortune + Kennen | [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json); [Kennen P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kennen.json) | teamfight |
| Miss Fortune + Rumble | [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json); [Rumble R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rumble.json) | teamfight, pick |
| Miss Fortune + Jarvan IV | [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json); [Jarvan IV R/Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) | teamfight |
| Vladimir + Miss Fortune | [Vladimir R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vladimir.json); [Miss Fortune R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MissFortune.json) | teamfight |
| Vladimir + Kennen | [Vladimir R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vladimir.json); [Kennen R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kennen.json) | teamfight |
| Vladimir + Rumble | [Vladimir R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vladimir.json); [Rumble R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rumble.json) | teamfight |
| Vladimir + Diana | [Vladimir R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vladimir.json); [Diana R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Diana.json) | teamfight |
| Amumu + Brand | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Brand P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Brand.json) | teamfight |
| Amumu + Zyra | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Zyra E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zyra.json) | teamfight |
| Amumu + Cassiopeia | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Cassiopeia Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Cassiopeia.json) | teamfight, scaling |
| Amumu + Anivia | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Anivia R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Anivia.json) | teamfight, scaling |
| Amumu + Orianna | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json) | teamfight |
| Amumu + Viktor | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Viktor E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Viktor.json) | teamfight, scaling |
| Amumu + Malzahar | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Malzahar E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Malzahar.json) | pick, teamfight |
| Amumu + Rumble | [Amumu P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json); [Rumble Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rumble.json) | teamfight |
| Caitlyn + Leona | [Caitlyn W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Caitlyn.json); [Leona Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | early, pick |
| Caitlyn + Neeko | [Caitlyn W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Caitlyn.json); [Neeko E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Neeko.json) | early, pick |
| Caitlyn + Seraphine | [Caitlyn W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Caitlyn.json); [Seraphine E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) | pick, teamfight |
| Jhin + Morgana | [Jhin W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json); [Morgana Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Morgana.json) | pick |
| Jhin + Nami | [Jhin W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json); [Nami Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nami.json) | early, pick |
| Jhin + Xerath | [Jhin W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json); [Xerath Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Xerath.json) | pick |
| Samira + Rell | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json); [Rell W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rell.json) | teamfight, early |
| Samira + Leona | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json); [Leona Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | early, teamfight |
| Samira + Nautilus | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json); [Nautilus P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nautilus.json) | early, teamfight |
| Samira + Amumu | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json); [Amumu Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Amumu.json) | teamfight |
| Lulu + Aphelios | [Lulu W/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json); [Aphelios P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aphelios.json) | protect, scaling |
| Lulu + Ashe | [Lulu W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json); [Ashe P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) | protect, scaling |
| Lulu + Kindred | [Lulu W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json); [Kindred E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kindred.json) | early, protect |
| Lulu + Kalista | [Lulu W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json); [Kalista P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kalista.json) | early, protect |
| Lulu + Tristana | [Lulu W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json); [Tristana Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Tristana.json) | early, protect |
| Milio + Caitlyn | [Milio W/E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Caitlyn P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Caitlyn.json) | protect, pick |
| Milio + Aphelios | [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Aphelios P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aphelios.json) | protect, scaling |
| Milio + Ashe | [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Ashe P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) | protect, scaling |
| Milio + Draven | [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Draven Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Draven.json) | early, protect |
| Milio + Varus | [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Varus W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Varus.json) | protect, scaling |
| Milio + Sivir | [Milio W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Milio.json); [Sivir W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sivir.json) | protect, teamfight |
| Braum + Aphelios | [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json); [Aphelios P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aphelios.json) | protect, early |
| Braum + Kalista | [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json); [Kalista P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kalista.json) | early, protect |
| Braum + Vayne | [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json); [Vayne W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vayne.json) | protect, scaling |
| Braum + Yunara | [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json); [Yunara Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yunara.json) | protect, scaling |
| Sejuani + Olaf | [Sejuani E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json); [Olaf P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Olaf.json) | early, teamfight |
| Sejuani + Master Yi | [Sejuani E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json); [Master Yi P/E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MasterYi.json) | early, scaling |
| Sejuani + Viego | [Sejuani E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json); [Viego Q/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Viego.json) | early, pick |
| Sejuani + Ambessa | [Sejuani E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sejuani.json); [Ambessa P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ambessa.json) | early, teamfight |
| Orianna + Hecarim | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Hecarim R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Hecarim.json) | teamfight |
| Orianna + Pantheon | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Pantheon W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pantheon.json) | pick, early |
| Orianna + Alistar | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Alistar Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Alistar.json) | teamfight |
| Orianna + Leona | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Leona E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | pick, teamfight |
| Orianna + Renekton | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Renekton E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Renekton.json) | early, teamfight |
| Orianna + Camille | [Orianna E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json); [Camille E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Camille.json) | pick, teamfight |
| Galio + Malphite | [Galio R/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json); [Malphite R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Malphite.json) | teamfight |
| Galio + Diana | [Galio R/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json); [Diana E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Diana.json) | teamfight |
| Galio + Wukong | [Galio R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json); [Wukong E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MonkeyKing.json) | teamfight |
| Galio + Rakan | [Galio R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json); [Rakan W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rakan.json) | teamfight, pick |
| Shen + Master Yi | [Shen R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json); [Master Yi Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MasterYi.json) | protect, scaling |
| Shen + Olaf | [Shen R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json); [Olaf R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Olaf.json) | early, protect |
| Shen + Briar | [Shen R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json); [Briar W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Briar.json) | early, protect |
| Shen + Tryndamere | [Shen R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json); [Tryndamere E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Tryndamere.json) | protect, scaling |
| Jinx + Nami | [Jinx E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Nami Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nami.json) | early, protect |
| Jinx + Leona | [Jinx E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Leona E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) | early, pick |
| Jinx + Nautilus | [Jinx E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Nautilus P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nautilus.json) | early, pick |
| Jinx + Rakan | [Jinx Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Rakan W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rakan.json) | teamfight, pick |
| Jinx + Taric | [Jinx Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Taric W/R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taric.json) | protect, scaling |
| Jinx + Sona | [Jinx E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Sona W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sona.json) | protect, scaling |
| Jinx + Ivern | [Jinx Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | protect, scaling |
| Seraphine + Lulu | [Seraphine W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Lulu E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json) | protect, teamfight |
| Seraphine + Karma | [Seraphine W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Karma E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Karma.json) | protect, teamfight |
| Seraphine + Lux | [Seraphine W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Lux W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lux.json) | protect, teamfight |
| Seraphine + Janna | [Seraphine W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Janna E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Janna.json) | protect, teamfight |
| Seraphine + Ivern | [Seraphine W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Ivern E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | protect, pick |
| Seraphine + Nami | [Seraphine E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json); [Nami Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nami.json) | pick, teamfight |
| Locke + Taric | [Locke W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json); [Taric W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taric.json) | protect, teamfight |
| Samira + Taric | [Samira R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json); [Taric W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taric.json) | protect, teamfight |
| Fiora + Ivern | [Fiora P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fiora.json); [Ivern Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ivern.json) | early, protect |
| Jax + Lulu | [Jax P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jax.json); [Lulu W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lulu.json) | protect, scaling |
| Irelia + Nami | [Irelia Q/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Irelia.json); [Nami E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nami.json) | early, protect |
| Heimerdinger + Zyra | [Heimerdinger Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Heimerdinger.json); [Zyra E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zyra.json) | pick, teamfight |
| Kassadin + Nautilus | [Kassadin R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kassadin.json); [Nautilus P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nautilus.json) | pick, scaling |

## Revalidation

`node scripts/check-team-synergy.cjs --live --write-audit` compares all referenced names, descriptions and required tooltips with official current data and regenerates partner counts. A new patch requires manual review before the version can advance. Runtime drift suppresses affected plans; unavailable live data retains a dated-source label.

`node --test tests/*.test.cjs` exercises pair integrity, no-filler eligibility, expanded browsing, role replacements, goal changes, conditional mechanics and drift, alongside the existing draft, matchup and rune checks.
