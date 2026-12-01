# Draft Lantern File Structure

Draft Lantern is a static browser app. Files are grouped by runtime responsibility so related changes stay local and the app can still deploy without a build step.

## Current layout

```text
index.html
api/
  riot-player.js          # Optional server-side Riot API proxy, not exposed in the current UI
src/
  data/
    app-config.js          # Roles, scoring keys, trait groups, class hierarchy, assignments and review sources
    champions.js           # Hand-curated champion starter pool
    roster-snapshot.js      # Complete reviewed Riot roster/kit fallback for offline startup
    compositions.js        # Pair synergies, comp templates, variations and squad style profiles
    team-synergies.js      # Reviewed pair plans and their official ability evidence
    runes.js               # Dated Riot rune catalogue fallback
    counter-matchups.js     # Directed role-specific counter research and full rune plans
    counter-roster.js       # Explicit full-roster research additions and shared page selections
    counter-options.js      # Additional authored choices enforcing three native picks per lane
    ability-evidence.js     # Reviewed official ability descriptions and source URLs
  core/
    state.js               # Mutable app state
    dom.js                 # Shared DOM references
    utils.js               # Escaping, class resolution/search, champion hydration and Data Dragon loading
    app.js                 # Bootstrap, view switching, event listeners, initial render calls
  features/
    team-builder.js        # Champion grid, draft slots, role selection, reset/select/clear actions
    draft-analysis.js      # Team scores, warnings, comp identity, game plan rendering
    recommendations.js     # All-role groups, per-role replacement context, browsing and next-pick scoring
    favorite-builder.js    # Locked-core controls and template-based squad search
    team-synergy.js         # Reviewed-pair eligibility, source drift checks and ability evidence rendering
    premade-comps.js       # Premade comp list/detail rendering and loading
    matchups.js            # Counter finder, champion explorer, champion dialog, general draft scoring
    tier-list.js           # Role tier scoring, role tabs and the standalone Tier List view
    counter-evidence.js    # Shared exact-pair queries, kit review checks, interaction rendering
    runes.js               # Researched rune pages, catalogue refresh, legality/effect checks
    persistence.js         # Saved drafts and share links
    draft-room.js          # Guided two-team draft room and comparison view
    learn.js               # How-to-play tab controller
  guides/
    top-lane-theory.js
    jungle-theory.js
    mid-lane-theory.js
    adc-theory.js
    support-theory.js
    team-theory.js
  styles/
    styles.css             # Global shell, team builder, recommendations, warnings
    team-builder.css       # Compact champion picker and draft layout breakpoints
    premade.css            # Premade comp styles
    matchups.css           # Champion explorer, matchups, and champion dialog
    tier-list.css          # Tier List page, role filters and ranking rows
    draft-room.css         # Two-team draft room and comparison styles
    learn.css              # How-to-play styles
    responsive.css         # Shared breakpoints and mobile overrides
docs/
  file-structure.md
  counter-research.md       # Evidence boundaries, coverage, and manual review workflow
  counter-coverage.md       # Generated audit table for every supported champion-role pair
  champion-classes.md       # Class hierarchy, aliases, sources and assignment review rules
  TEAM_SYNERGY_RESEARCH.md  # Pair research standard and recommendation eligibility
  TEAM_SYNERGY_COVERAGE.md  # Generated five-role partner matrix for every champion
scripts/
  check-counter-coverage.cjs # Offline/live coverage audit; never rewrites evidence
  check-team-synergy.cjs    # Offline/live source checks and per-role partner coverage
tests/
  runes.test.cjs            # Directed pairing, role filtering, kit changes, rune legality/effects, offline cases
  team-synergy.test.cjs     # Pair integrity, conditional mechanics, browsing, drift and no-filler behavior
  draft-planner.test.cjs    # Tier filters, champion classes, locked cores and template squads
```

## Script order

`index.html` intentionally loads plain browser scripts in dependency order:

1. `src/data/app-config.js`
2. `src/data/champions.js` and `roster-snapshot.js`
3. `src/data/compositions.js` and `team-synergies.js`
4. `src/data/runes.js`, `counter-matchups.js`, `counter-roster.js`, `counter-options.js`, and `ability-evidence.js`
5. `src/core/state.js`, `dom.js`, and `utils.js`
6. Feature modules, with `counter-evidence.js` before `runes.js` and `matchups.js`, and `tier-list.js` before `matchups.js`
7. `src/core/app.js`
8. Learning guide modules and optional feature extensions

Do not convert files to ES modules unless the deployment model is changed deliberately. The current app works as a no-build static site.

## Ownership rules

- Put static role, trait, and general scoring config in `src/data/app-config.js`.
- Put researched champion-pair interactions and their rune plans in
  `src/data/counter-matchups.js`, `counter-roster.js`, and `counter-options.js`; record reviewed ability facts in
  `src/data/ability-evidence.js`. Generic trait scores must not manufacture an
  exact-counter entry or rune page.
- Put hand-curated champion entries in `src/data/champions.js`.
- Put best-comp templates, variations, and pair/favorite composition data in `src/data/compositions.js`.
- Put shared helpers and Data Dragon roster/kit hydration in `src/core/utils.js`.
- Put feature-specific rendering and behavior in the matching `src/features` file.
- Team Builder uses a full-width draft with a collapsible champion search above it. Picker rendering and keyboard behavior belong in `src/features/team-builder.js`, disclosure state in `src/core/state.js`, and styles in `src/styles/team-builder.css`. Search and role selection open results; adding a pick closes them and returns focus to search. Arrow Down enters results and Escape closes them. Keep native/off-role eligibility and locked-core behavior intact; tests are in `tests/champion-picker.test.cjs`.
- Reviewed synergy groups start on All roles. Each target role must remove its own outgoing pick before researching replacements. Keep candidate eligibility and source-drift checks in `src/features/team-synergy.js`, and validate every champion-to-target-role cell in `scripts/check-team-synergy.cjs`.
- Keep reviewed rune identities/effects in `src/data/runes.js` and rune page
  validation/rendering in `src/features/runes.js`. Both counter views must use
  `src/features/counter-evidence.js` for the same directed pairing and role.
- Keep `src/core/app.js` small. It should wire events, switch views, and start the app.
- Tier List is the default first view. Keep its role filters independent of Team Builder and Champion Explorer filters. Selecting a tier entry opens the Champions view.
- Class hierarchy, explicit playstyle assignments, aliases and review sources live in `src/data/app-config.js`. Shared class resolution and search text live in `src/core/utils.js`. Parent/type controls, the source guide and profiles belong in `src/features/matchups.js`.
- Full-squad generation belongs in `src/features/favorite-builder.js`. Reuse the actual Premade Comps rosters and variants, preserve locked roles, avoid duplicate champions, and disclose template roles alongside usable reviewed pairings.
- The premade catalogue belongs in `src/data/compositions.js`: 24 templates, four named variations per template and one explained swap per role. Loading is owned by `src/features/premade-comps.js`; resolve and validate the full lineup before changing draft state. Keep trade-offs in the catalogue and test native roles, unique champions and invalid actions in `tests/premade-comps.test.cjs`. See `docs/PREMADE_COMPOSITIONS.md` for the library contract.
- Put static guide content in `src/guides`; each guide should render only its own role or topic.
- Keep general UI styles in `src/styles/styles.css`; feature-specific styles belong in their matching stylesheet.
- Keep responsive overrides in `src/styles/responsive.css` unless they only affect one isolated feature.
- Avoid embedding a feature inside an unrelated guide file.

## Next cleanup targets

- Split the large guide controller `src/features/learn.js` into role-guide data and rendering helpers.
- Add a simple browser smoke test that clicks each main tab and checks for console errors.
