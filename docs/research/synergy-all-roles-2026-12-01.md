# All-lane synergy source review, 2026-12-01

Reviewed against Riot Data Dragon 16.23.1. The 311 earlier plans are preserved. This review adds 254 explicit pairs and 149 ability records, giving 565 pairs and 455 referenced abilities.

## Changed coverage requirement

The previous audit required one playable partner somewhere outside an anchor’s role. It left 417 of the 865 champion-to-target-role cells empty. Ahri, for example, had only an Elise link. The new audit requires a reviewed partner for each champion in every target role. A matrix cell is used when the anchor occupies another slot.

The app starts on All roles, presents separate Top, Jungle, Mid, ADC and Support groups, and supports focusing a single role. Each group removes its own outgoing pick before querying the remaining teammates. The sole Ahri in Mid therefore supplies Top, Jungle, ADC and Support plans. Her own Mid replacement needs another teammate to establish research context. The same kit links remain available if Ahri is assigned to another slot.

## Research method and evidence

Named pair plans were authored from the current official champion kits. Each new record links both champions’ component abilities, identifies the interaction, gives the execution sequence and retains failure conditions. Common opening-control patterns share wording, with a champion-specific follow-up and limits. They are stored as explicit records in `src/data/team-synergies.js`. No runtime trait match creates or qualifies an unreviewed pair.

The review covers targeted roots, body-slam stuns, flag-and-drag knock-ups, one-target confinement, line charms, arrow catches and marked-target roots. These create specific windows for delayed spells, skillshots, attacks, shields or follow-up control. New general follow-up plans have authored priority 3, after the previous priorities. A component match supports the mechanics. It does not measure a pair win rate, guarantee a kill or prove a full squad optimal.

- Required tooltips retain conditional mechanics, including Aatrox Q areas, Camille’s second Q timing, Brand’s pre-applied Blaze, Kha’Zix isolation, Sett’s Grit and two-sided stun, and other previously retained stack or mark conditions.
- Shyvana uses current Emberstrike and Molten Burst. K’Sante W distinguishes normal and All Out forms. Rengar’s Ferocity, Gnar’s transformation, Kled’s mounted kit and Aphelios’s available weapons remain conditional.
- Ashe’s stun does not directly enable Yasuo R. Samira still needs S Style. Cassiopeia needs poison, Irelia needs her own mark, Jhin needs allied damage before W and Vayne needs three hits on the same target.
- Moving effects can spoil aim. Charms, knockbacks, pulls and arena walls retain positioning limits. Delayed channels, traps, roots and projectile returns keep their timing requirements. Mordekaiser’s separate realm ends shared follow-up.
- These cross-lane interactions apply when champions meet in a roam, skirmish, objective fight or teamfight. They are not an assumption of constant shared-lane presence.

Sources are Riot’s [current version catalogue](https://ddragon.leagueoflegends.com/api/versions.json) and the exact versioned champion files linked below. The live audit compares all 455 referenced names, descriptions and required tooltips. Its patch assertion remains enforced.

## Ahri example

| Target role | Reviewed partners |
|---|---|
| Top | Maokai, Camille |
| Jungle | Elise, Maokai, Vi |
| Mid | Seraphine |
| ADC | Ashe, Jhin, Seraphine |
| Support | Maokai, Camille, Ashe, Seraphine, Leona |

Mid is relevant when Ahri occupies another slot. Her own sole Mid pick cannot supply synergy for replacing herself.

## Addition inventory

| Pair | Referenced component abilities |
|---|---|
| Aatrox + Maokai | [Aatrox Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aatrox.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Aatrox + Seraphine | [Aatrox Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aatrox.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ahri + Maokai | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Ahri + Camille | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Camille R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Camille.json) |
| Ahri + Vi | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Vi R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vi.json) |
| Ahri + Ashe | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Ahri + Jhin | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Jhin W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json) |
| Ahri + Seraphine | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ahri + Leona | [Ahri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ahri.json), [Leona Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json) |
| Akali + Maokai | [Akali E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Akali.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Akali + Ashe | [Akali E/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Akali.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Akshan + Gragas | [Akshan Q/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Akshan.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Akshan + Ashe | [Akshan Q/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Akshan.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Alistar + Maokai | [Alistar Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Alistar.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Alistar + Seraphine | [Alistar Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Alistar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ambessa + Ashe | [Ambessa P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ambessa.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Anivia + Seraphine | [Anivia Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Anivia.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Annie + Maokai | [Annie P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Annie.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Annie + Seraphine | [Annie P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Annie.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Aphelios + Gragas | [Aphelios P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aphelios.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Aphelios + Seraphine | [Aphelios P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aphelios.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ashe + Maokai | [Ashe P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Aurelion Sol + Seraphine | [Aurelion Sol Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/AurelionSol.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Aurora + Gragas | [Aurora Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aurora.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Aurora + Seraphine | [Aurora Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Aurora.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Azir + Maokai | [Azir Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Azir.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Bard + Maokai | [Bard Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Bard.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Bard + Seraphine | [Bard Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Bard.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Bel'Veth + Maokai | [Bel'Veth Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Belveth.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Blitzcrank + Gragas | [Blitzcrank Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Blitzcrank.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Brand + Seraphine | [Brand P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Brand.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Braum + Seraphine | [Braum P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Braum.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Briar + Maokai | [Briar W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Briar.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Briar + Seraphine | [Briar W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Briar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Caitlyn + Maokai | [Caitlyn W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Caitlyn.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Camille + Ashe | [Camille Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Camille.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Cassiopeia + Seraphine | [Cassiopeia Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Cassiopeia.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Cho'Gath + Maokai | [Cho'Gath Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Chogath.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Corki + Jarvan IV | [Corki Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Corki.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Corki + Seraphine | [Corki Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Corki.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Darius + Ashe | [Darius Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Darius.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Diana + Ashe | [Diana Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Diana.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Dr. Mundo + Maokai | [Dr. Mundo Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/DrMundo.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Dr. Mundo + Seraphine | [Dr. Mundo Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/DrMundo.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Draven + Jarvan IV | [Draven Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Draven.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Draven + Seraphine | [Draven Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Draven.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ekko + Gragas | [Ekko W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ekko.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Ekko + Ashe | [Ekko W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ekko.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Elise + Maokai | [Elise E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Elise.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Elise + Seraphine | [Elise E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Elise.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Evelynn + Maokai | [Evelynn W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Evelynn.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Evelynn + Ashe | [Evelynn W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Evelynn.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Ezreal + Jarvan IV | [Ezreal W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ezreal.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Ezreal + Ashe | [Ezreal W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ezreal.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Fiddlesticks + Maokai | [Fiddlesticks W/R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fiddlesticks.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Fiddlesticks + Seraphine | [Fiddlesticks W/R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fiddlesticks.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Fiora + Pantheon | [Fiora P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fiora.json), [Pantheon W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pantheon.json) |
| Fiora + Ashe | [Fiora P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fiora.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Fizz + Maokai | [Fizz R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fizz.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Fizz + Ashe | [Fizz R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Fizz.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Galio + Ashe | [Galio E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Galio.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Gangplank + Seraphine | [Gangplank E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gangplank.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Garen + Maokai | [Garen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Garen.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Gnar + Maokai | [Gnar P/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gnar.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Gnar + Seraphine | [Gnar P/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gnar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Gragas + Maokai | [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Graves + Maokai | [Graves P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Graves.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Graves + Seraphine | [Graves P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Graves.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Gwen + Maokai | [Gwen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gwen.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Gwen + Seraphine | [Gwen Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gwen.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Hecarim + Jarvan IV | [Hecarim Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Hecarim.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Hecarim + Ashe | [Hecarim Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Hecarim.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Heimerdinger + Seraphine | [Heimerdinger Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Heimerdinger.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Hwei + Seraphine | [Hwei P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Hwei.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Illaoi + Seraphine | [Illaoi E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Illaoi.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Irelia + Seraphine | [Irelia E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Irelia.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Janna + Jarvan IV | [Janna E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Janna.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Jax + Seraphine | [Jax P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jax.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Jayce + Maokai | [Jayce Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jayce.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Jayce + Ashe | [Jayce Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jayce.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Jhin + Maokai | [Jhin W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Jinx + Maokai | [Jinx Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Jinx + Seraphine | [Jinx Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jinx.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| K'Sante + Maokai | [K'Sante Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/KSante.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| K'Sante + Seraphine | [K'Sante Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/KSante.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kalista + Jarvan IV | [Kalista P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kalista.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Kalista + Seraphine | [Kalista P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kalista.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Karthus + Ashe | [Karthus Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Karthus.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Kassadin + Seraphine | [Kassadin R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kassadin.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Katarina + Maokai | [Katarina Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Katarina.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Katarina + Seraphine | [Katarina Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Katarina.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kayle + Maokai | [Kayle P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kayle.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Kayle + Seraphine | [Kayle P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kayle.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kayn + Maokai | [Kayn Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kayn.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Kayn + Seraphine | [Kayn Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kayn.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kennen + Seraphine | [Kennen P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kennen.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kha'Zix + Maokai | [Kha'Zix Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Khazix.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Kha'Zix + Ashe | [Kha'Zix Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Khazix.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Kindred + Maokai | [Kindred Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kindred.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Kindred + Seraphine | [Kindred Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kindred.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Kled + Maokai | [Kled P/Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kled.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Kled + Ashe | [Kled P/Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Kled.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Kog'Maw + Jarvan IV | [Kog'Maw W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/KogMaw.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Kog'Maw + Seraphine | [Kog'Maw W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/KogMaw.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| LeBlanc + Maokai | [LeBlanc E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leblanc.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| LeBlanc + Seraphine | [LeBlanc E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leblanc.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Lee Sin + Maokai | [Lee Sin Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/LeeSin.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Leona + Maokai | [Leona P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Leona + Seraphine | [Leona P/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Leona.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Lillia + Maokai | [Lillia W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lillia.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Lillia + Seraphine | [Lillia W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lillia.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Lissandra + Maokai | [Lissandra W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lissandra.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Locke + Ashe | [Locke Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Locke + Jhin | [Locke Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Locke.json), [Jhin W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Jhin.json) |
| Lucian + Maokai | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Lucian + Ashe | [Lucian P/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lucian.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Lux + Maokai | [Lux Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Lux.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Malphite + Maokai | [Malphite R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Malphite.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Malzahar + Maokai | [Malzahar E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Malzahar.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Malzahar + Seraphine | [Malzahar E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Malzahar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Master Yi + Seraphine | [Master Yi Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MasterYi.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Mel + Maokai | [Mel Q/E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Mel.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Mel + Seraphine | [Mel Q/E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Mel.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Mordekaiser + Seraphine | [Mordekaiser Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Mordekaiser.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Morgana + Maokai | [Morgana Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Morgana.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Naafiri + Gragas | [Naafiri Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Naafiri.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Naafiri + Seraphine | [Naafiri Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Naafiri.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Nasus + Maokai | [Nasus Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nasus.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nautilus + Seraphine | [Nautilus P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nautilus.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Neeko + Maokai | [Neeko E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Neeko.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nidalee + Maokai | [Nidalee Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nidalee.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nilah + Maokai | [Nilah Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nilah.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nilah + Seraphine | [Nilah Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nilah.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Nocturne + Maokai | [Nocturne E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nocturne.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nocturne + Ashe | [Nocturne E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nocturne.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Nunu & Willump + Maokai | [Nunu & Willump E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nunu.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Nunu & Willump + Seraphine | [Nunu & Willump E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Nunu.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Olaf + Ashe | [Olaf Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Olaf.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Orianna + Ashe | [Orianna Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Orianna.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Ornn + Maokai | [Ornn Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ornn.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Pantheon + Seraphine | [Pantheon W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pantheon.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Poppy + Seraphine | [Poppy E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Poppy.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Pyke + Maokai | [Pyke Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pyke.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Pyke + Ashe | [Pyke Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pyke.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Qiyana + Seraphine | [Qiyana Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Qiyana.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Quinn + Gragas | [Quinn Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Quinn.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Quinn + Ashe | [Quinn Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Quinn.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Rakan + Maokai | [Rakan W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rakan.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Rammus + Maokai | [Rammus E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rammus.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Rammus + Seraphine | [Rammus E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rammus.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Rek'Sai + Maokai | [Rek'Sai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/RekSai.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Rell + Maokai | [Rell W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rell.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Renata Glasc + Seraphine | [Renata Glasc Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Renata.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Renekton + Seraphine | [Renekton W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Renekton.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Rengar + Seraphine | [Rengar Q/E/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Rengar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Riven + Maokai | [Riven Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Riven.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Riven + Seraphine | [Riven Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Riven.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ryze + Maokai | [Ryze E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ryze.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Ryze + Seraphine | [Ryze E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ryze.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Samira + Pantheon | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json), [Pantheon W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Pantheon.json) |
| Samira + Ashe | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Samira + Seraphine | [Samira P/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Samira.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Senna + Maokai | [Senna W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Senna.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Senna + Seraphine | [Senna W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Senna.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Seraphine + Maokai | [Seraphine E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Sett + Maokai | [Sett E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sett.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Sett + Seraphine | [Sett E/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sett.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Shaco + Gragas | [Shaco W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shaco.json), [Gragas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Gragas.json) |
| Shaco + Ashe | [Shaco W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shaco.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Shen + Ashe | [Shen E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shen.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Shyvana + Maokai | [Shyvana E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shyvana.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Shyvana + Seraphine | [Shyvana E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Shyvana.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Singed + Maokai | [Singed Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Singed.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Singed + Ashe | [Singed Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Singed.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Sion + Maokai | [Sion Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sion.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Sivir + Maokai | [Sivir W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sivir.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Sivir + Seraphine | [Sivir W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sivir.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Skarner + Maokai | [Skarner Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Skarner.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Skarner + Seraphine | [Skarner Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Skarner.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Smolder + Maokai | [Smolder Q/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Smolder.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Smolder + Seraphine | [Smolder Q/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Smolder.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Sona + Maokai | [Sona Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sona.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Sona + Seraphine | [Sona Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sona.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Soraka + Maokai | [Soraka Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Soraka.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Soraka + Seraphine | [Soraka Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Soraka.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Swain + Seraphine | [Swain E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Swain.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Sylas + Seraphine | [Sylas E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Sylas.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Syndra + Maokai | [Syndra Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Syndra.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Syndra + Seraphine | [Syndra Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Syndra.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Tahm Kench + Maokai | [Tahm Kench Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/TahmKench.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Tahm Kench + Seraphine | [Tahm Kench Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/TahmKench.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Taliyah + Maokai | [Taliyah W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taliyah.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Taliyah + Ashe | [Taliyah W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taliyah.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Talon + Maokai | [Talon W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Talon.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Talon + Seraphine | [Talon W/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Talon.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Taric + Seraphine | [Taric W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Taric.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Teemo + Maokai | [Teemo Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Teemo.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Teemo + Ashe | [Teemo Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Teemo.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Thresh + Maokai | [Thresh Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Thresh.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Thresh + Seraphine | [Thresh Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Thresh.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Tristana + Jarvan IV | [Tristana Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Tristana.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Tristana + Seraphine | [Tristana Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Tristana.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Trundle + Seraphine | [Trundle Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Trundle.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Tryndamere + Seraphine | [Tryndamere E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Tryndamere.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Twisted Fate + Seraphine | [Twisted Fate W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/TwistedFate.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Twitch + Maokai | [Twitch R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Twitch.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Twitch + Seraphine | [Twitch R/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Twitch.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Udyr + Maokai | [Udyr E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Udyr.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Udyr + Ashe | [Udyr E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Udyr.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Urgot + Maokai | [Urgot E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Urgot.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Urgot + Seraphine | [Urgot E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Urgot.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Varus + Maokai | [Varus Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Varus.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Varus + Seraphine | [Varus Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Varus.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Vayne + Maokai | [Vayne W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vayne.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Vayne + Seraphine | [Vayne W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vayne.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Veigar + Maokai | [Veigar W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Veigar.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Veigar + Seraphine | [Veigar W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Veigar.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Vel'Koz + Maokai | [Vel'Koz Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Velkoz.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Vel'Koz + Ashe | [Vel'Koz Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Velkoz.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Vex + Maokai | [Vex E/R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vex.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Vex + Seraphine | [Vex E/R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vex.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Vi + Maokai | [Vi Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vi.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Viego + Seraphine | [Viego W/Q/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Viego.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Viktor + Seraphine | [Viktor E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Viktor.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Vladimir + Seraphine | [Vladimir R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Vladimir.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Volibear + Maokai | [Volibear Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Volibear.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Volibear + Seraphine | [Volibear Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Volibear.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Warwick + Maokai | [Warwick Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Warwick.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Warwick + Ashe | [Warwick Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Warwick.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Wukong + Maokai | [Wukong E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/MonkeyKing.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Xayah + Jarvan IV | [Xayah Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Xayah.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Xayah + Seraphine | [Xayah Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Xayah.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Xerath + Maokai | [Xerath E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Xerath.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Xerath + Seraphine | [Xerath E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Xerath.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Xin Zhao + Maokai | [Xin Zhao W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/XinZhao.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Yasuo + Ashe | [Yasuo Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yasuo.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Yone + Seraphine | [Yone Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yone.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Yorick + Maokai | [Yorick E/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yorick.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Yorick + Ashe | [Yorick E/W/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yorick.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Yunara + Jarvan IV | [Yunara Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yunara.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Yunara + Seraphine | [Yunara Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yunara.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Yuumi + Maokai | [Yuumi Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yuumi.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Yuumi + Seraphine | [Yuumi Q/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Yuumi.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Zaahen + Seraphine | [Zaahen Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zaahen.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Zac + Maokai | [Zac E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zac.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Zed + Maokai | [Zed Q/W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zed.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Zed + Seraphine | [Zed Q/W/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zed.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Zeri + Jarvan IV | [Zeri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zeri.json), [Jarvan IV Q/E/R](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/JarvanIV.json) |
| Zeri + Seraphine | [Zeri Q/E](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zeri.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Ziggs + Maokai | [Ziggs Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ziggs.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Ziggs + Seraphine | [Ziggs Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ziggs.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |
| Zilean + Ashe | [Zilean Q/W](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zilean.json), [Ashe R/P](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Ashe.json) |
| Zoe + Maokai | [Zoe E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zoe.json), [Maokai W/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Maokai.json) |
| Zoe + Seraphine | [Zoe E/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Zoe.json), [Seraphine R/Q](https://ddragon.leagueoflegends.com/cdn/16.23.1/data/en_US/champion/Seraphine.json) |

## Validation

`node --test tests/*.test.cjs` queries every champion against each of the five target roles, verifies Ahri in Mid and another slot, and checks grouped rendering, selected/excluded champions, replacements, expansion resets, source drift and no-filler behavior alongside existing regressions.

`node scripts/check-team-synergy.cjs --live --write-audit` must report 173 champions with all-role partners and 865/865 covered cells for this reviewed roster. The matrix shows actual native-role partners. A changed source can reduce runtime coverage; the app withholds those plans. Unknown future champions need review before a full-coverage claim can be restored.
