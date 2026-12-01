// Curated composition plans and alternatives. These are tactical templates, not measured team win rates.
const pairSynergies = [
  [
    "Malphite",
    "Orianna",
    "Malphite brings the ball into a clean Shockwave setup."
  ],
  [
    "Malphite",
    "Miss Fortune",
    "Unstoppable Force holds targets for Bullet Time."
  ],
  [
    "Amumu",
    "Miss Fortune",
    "Curse of the Sad Mummy gives Miss Fortune a safe ultimate window."
  ],
  [
    "Jarvan IV",
    "Orianna",
    "Jarvan traps grouped enemies for a ball delivery combo."
  ],
  [
    "Leona",
    "Miss Fortune",
    "Leona keeps enemies still while Bullet Time channels."
  ],
  [
    "Nautilus",
    "Jinx",
    "Reliable lockdown helps Jinx get the first reset."
  ],
  [
    "Lulu",
    "Jinx",
    "Lulu covers Jinx while she scales into teamfights."
  ],
  [
    "Janna",
    "Jinx",
    "Janna disengage buys Jinx the space she needs."
  ],
  [
    "Ashe",
    "Twisted Fate",
    "Double global pick tools make side-lane catches simple."
  ],
  [
    "Nocturne",
    "Twisted Fate",
    "Paranoia plus Destiny creates scary map pressure."
  ],
  [
    "Shen",
    "Nocturne",
    "Shen can follow Nocturne dives with Stand United."
  ],
  [
    "Caitlyn",
    "Lux",
    "Long range trap-and-binding pressure wins lane and sieges."
  ],
  [
    "Ezreal",
    "Lux",
    "Double poke softens targets before objectives."
  ],
  [
    "Sejuani",
    "Darius",
    "Melee pressure helps Sejuani stack her passive in skirmishes."
  ]
];

const premadeComps = [
  {
    "id": "wombo-combo",
    "name": "AoE Wombo Combo",
    "category": "Teamfight",
    "difficulty": "Beginner",
    "tier": "Best beginner 5v5",
    "summary": "Layer large area-of-effect ultimates onto one clear engage.",
    "bestWhen": "Your team wants simple objective fights and the enemy has several immobile or short-range champions.",
    "needs": "Ultimate cooldown tracking, grouped objective setup, and one player calling the first engage.",
    "picks": {
      "Top": "Malphite",
      "Jungle": "Amumu",
      "Mid": "Orianna",
      "ADC": "Miss Fortune",
      "Support": "Leona"
    },
    "pros": [
      "Extremely clear 5v5 win condition.",
      "Multiple champions can start the fight.",
      "Mixed damage makes defensive itemization awkward."
    ],
    "cons": [
      "Much weaker while major ultimates are unavailable.",
      "Can waste every cooldown on the same target.",
      "Side-lane pressure and disengage are limited."
    ],
    "phases": {
      "early": "Play stable lanes and protect Amumu from early invades. Do not force low-value fights before the team has its key ultimates.",
      "mid": "Group first around dragons and narrow jungle entrances. Put Orianna's ball on Malphite or Amumu, then let Miss Fortune ult after enemies are locked down.",
      "late": "Control vision and threaten a flank instead of walking directly at the enemy. Layer engage spells one after another so the enemy cannot escape between them."
    },
    "rule": "The first engage creates the opening; the follow-up ultimates actually win the fight.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Malphite",
        "to": "Ornn",
        "why": "Adds a staged front-line engage instead of Malphite’s immediate landing."
      },
      {
        "role": "Jungle",
        "from": "Amumu",
        "to": "Jarvan IV",
        "why": "Adds a flag-and-drag entry and arena, with an escape and wall-management risk."
      },
      {
        "role": "Mid",
        "from": "Orianna",
        "to": "Diana",
        "why": "Adds close-range area pressure while removing Orianna’s ranged Ball control."
      },
      {
        "role": "ADC",
        "from": "Miss Fortune",
        "to": "Seraphine",
        "why": "Adds a line charm and spell follow-up instead of a Bullet Time channel."
      },
      {
        "role": "Support",
        "from": "Leona",
        "to": "Rell",
        "why": "Adds a group entry with a different approach and interruption risk."
      }
    ]
  },
  {
    "id": "protect-jinx",
    "name": "Protect the Hypercarry",
    "category": "Protect",
    "difficulty": "Beginner",
    "tier": "Best scaling shell",
    "summary": "Build a durable shell around one scaling reset carry.",
    "bestWhen": "Your ADC is comfortable carrying late fights and the enemy has dive threats that must cross your frontline.",
    "needs": "Patience before two items, disciplined front-to-back spacing, and peel cooldowns saved for the real threat.",
    "picks": {
      "Top": "Shen",
      "Jungle": "Maokai",
      "Mid": "Orianna",
      "ADC": "Jinx",
      "Support": "Lulu"
    },
    "pros": [
      "Exceptional peel and front-to-back fighting.",
      "Strong late-game scaling and reset potential.",
      "Shen can protect Jinx or join fights from a side lane."
    ],
    "cons": [
      "Early damage can feel low before Jinx has items.",
      "The team becomes much weaker if Jinx is caught first.",
      "Poor target selection can split protection across too many allies."
    ],
    "phases": {
      "early": "Prioritize safe farm for Jinx and avoid unnecessary bot-lane all-ins. Maokai should cover vulnerable lanes and Shen should watch for defensive ultimate opportunities.",
      "mid": "Move as a group around Jinx when contesting objectives. Maokai controls entrances while Orianna and Lulu save shields and crowd control for enemy divers.",
      "late": "Fight front-to-back and hit the nearest safe target. Spend Shen, Lulu, and Orianna protection to keep Jinx alive until the first reset changes the fight."
    },
    "rule": "Do not chase away from Jinx; make the enemy cross the whole team to reach her.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Shen",
        "to": "Ornn",
        "why": "Adds a durable engage role while removing Shen’s global shield."
      },
      {
        "role": "Jungle",
        "from": "Maokai",
        "to": "Sejuani",
        "why": "Adds a direct front-line catch while changing the root setup."
      },
      {
        "role": "Mid",
        "from": "Orianna",
        "to": "Karma",
        "why": "Adds movement and shields while giving up Shockwave’s grouping."
      },
      {
        "role": "ADC",
        "from": "Jinx",
        "to": "Aphelios",
        "why": "Uses current weapon and ammunition windows instead of Jinx resets."
      },
      {
        "role": "Support",
        "from": "Lulu",
        "to": "Janna",
        "why": "Adds stronger disengage while removing Lulu’s targeted attack-speed buff."
      }
    ]
  },
  {
    "id": "global-pick",
    "name": "Global Pick Squad",
    "category": "Pick",
    "difficulty": "Intermediate",
    "tier": "Best map pressure",
    "summary": "Use global pressure and reliable crowd control to create unfair fights.",
    "bestWhen": "The enemy splits side waves carelessly or your team can track flashes and punish isolated targets.",
    "needs": "Vision denial, side-wave control, and everyone collapsing on the same target instead of chasing separate kills.",
    "picks": {
      "Top": "Shen",
      "Jungle": "Nocturne",
      "Mid": "Twisted Fate",
      "ADC": "Ashe",
      "Support": "Nautilus"
    },
    "pros": [
      "Excellent at catching isolated enemies.",
      "Strong side-lane and cross-map pressure.",
      "Several reliable tools identify one target for the team."
    ],
    "cons": [
      "Less comfortable in a fair front-to-back 5v5.",
      "Requires vision and coordinated target selection.",
      "Loses value when the enemy stays grouped and plays patiently."
    ],
    "phases": {
      "early": "Keep lanes healthy and communicate which enemy has no flash. Twisted Fate and Nocturne should reach level six without taking desperate early fights.",
      "mid": "Push side waves, remove vision, and use Ashe arrow or Nautilus ultimate to begin a numbers advantage. Shen, Nocturne, and Twisted Fate can collapse from multiple angles.",
      "late": "Avoid blind 5v5 engages into a prepared team. Use darkness, vision denial, and side-wave pressure to isolate one target before Baron or Elder."
    },
    "rule": "One caught enemy is an objective; do not keep chasing after the advantage is secured.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Shen",
        "to": "Camille",
        "why": "Adds side pressure and confinement while removing Shen’s global protection."
      },
      {
        "role": "Jungle",
        "from": "Nocturne",
        "to": "Vi",
        "why": "Adds a direct target call but removes Nocturne’s darkness."
      },
      {
        "role": "Mid",
        "from": "Twisted Fate",
        "to": "Ahri",
        "why": "Adds mobile catches while giving up Twisted Fate’s long map arrival."
      },
      {
        "role": "ADC",
        "from": "Ashe",
        "to": "Jhin",
        "why": "Adds a marked-target root while removing Ashe’s long-range stun."
      },
      {
        "role": "Support",
        "from": "Nautilus",
        "to": "Leona",
        "why": "Adds a close stun chain in place of Nautilus’s targeted knock-up."
      }
    ]
  },
  {
    "id": "siege-net",
    "name": "Siege and Traps",
    "category": "Poke",
    "difficulty": "Intermediate",
    "tier": "Best tower setup",
    "summary": "Arrive first, control space, and damage enemies before they can engage.",
    "bestWhen": "You have winning lanes or reliable wave priority and want to turn that tempo into towers and dragons.",
    "needs": "First move to objectives, trap lines before fights start, and restraint when enemies are already losing health.",
    "picks": {
      "Top": "Ornn",
      "Jungle": "Jarvan IV",
      "Mid": "Lux",
      "ADC": "Caitlyn",
      "Support": "Morgana"
    },
    "pros": [
      "Strong range, wave clear, and objective setup.",
      "Caitlyn traps and Lux bindings make narrow entrances dangerous.",
      "Ornn provides the frontline and late-game insurance."
    ],
    "cons": [
      "Vulnerable when caught before setting up the area.",
      "Jarvan can trap teammates in a bad fight if he commits too early.",
      "Needs patience; forced tower dives are often unnecessary."
    ],
    "phases": {
      "early": "Use Caitlyn and Morgana lane pressure to gain priority without overextending. Lux clears safely while Jarvan plays toward lanes that can follow his early engage.",
      "mid": "Reach objectives first, place traps and bindings across entrances, and let Ornn threaten anyone who walks forward. Take towers after the enemy has already lost health.",
      "late": "Protect the siege formation and avoid entering dark jungle corridors. Poke first, then use Ornn or Jarvan only when a damaged target can be finished."
    },
    "rule": "The team wins before the full fight by controlling space and lowering health bars.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Ornn",
        "to": "Gragas",
        "why": "Adds flexible displacement while giving up Ornn’s later upgrades."
      },
      {
        "role": "Jungle",
        "from": "Jarvan IV",
        "to": "Maokai",
        "why": "Adds a targeted root and a sturdier retreat line."
      },
      {
        "role": "Mid",
        "from": "Lux",
        "to": "Xerath",
        "why": "Adds artillery reach but removes Lux’s binding and ally shield."
      },
      {
        "role": "ADC",
        "from": "Caitlyn",
        "to": "Ezreal",
        "why": "Adds a safer retreat blink while reducing trap-based tower pressure."
      },
      {
        "role": "Support",
        "from": "Morgana",
        "to": "Zyra",
        "why": "Adds roots and prepared plant pressure while removing Black Shield."
      }
    ]
  },
  {
    "id": "simple-engage",
    "name": "Reliable Engage Core",
    "category": "Beginner",
    "difficulty": "Beginner",
    "tier": "Best low-elo starter",
    "summary": "A forgiving team with obvious buttons, durable champions, and reliable crowd control.",
    "bestWhen": "Your group needs clear jobs, simple target selection, and champions that still function after small mistakes.",
    "needs": "One target call, grouped follow-up, and patience to wait for key engage cooldowns.",
    "picks": {
      "Top": "Garen",
      "Jungle": "Amumu",
      "Mid": "Annie",
      "ADC": "Ashe",
      "Support": "Leona"
    },
    "pros": [
      "Every player has a straightforward job.",
      "Reliable crowd control makes target selection obvious.",
      "Durable frontline forgives small positioning mistakes."
    ],
    "cons": [
      "Short range makes disciplined poke teams difficult.",
      "Engages are predictable when flash and ultimates are down.",
      "The team can overcommit by running at the first visible enemy."
    ],
    "phases": {
      "early": "Farm safely, track Annie's stun, and let Leona or Amumu start only when nearby teammates can follow. Ashe should use slows to extend good trades rather than force every fight.",
      "mid": "Group around the first completed items and contest objectives with vision. Pick one target, chain crowd control, then take the nearest objective instead of scattering.",
      "late": "Stay together and protect Ashe from flanks. Amumu or Leona starts, Annie adds burst, and Garen prevents enemies from freely reaching the backline."
    },
    "rule": "Choose one target together; five simple decisions beat five separate clever ones.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Garen",
        "to": "Malphite",
        "why": "Adds a direct area engage while changing Garen’s melee pressure."
      },
      {
        "role": "Jungle",
        "from": "Amumu",
        "to": "Sejuani",
        "why": "Adds a targeted long-range catch instead of Amumu’s area stun."
      },
      {
        "role": "Mid",
        "from": "Annie",
        "to": "Lux",
        "why": "Adds a ranged binding while removing Annie’s prepared stun."
      },
      {
        "role": "ADC",
        "from": "Ashe",
        "to": "Miss Fortune",
        "why": "Adds a cone channel with a separate interruption risk."
      },
      {
        "role": "Support",
        "from": "Leona",
        "to": "Nautilus",
        "why": "Adds a targeted ultimate and an attack root in place of Leona’s chain."
      }
    ]
  },
  {
    "id": "front-to-back",
    "name": "Front-to-Back Fortress",
    "category": "Teamfight",
    "difficulty": "Beginner",
    "tier": "Best standard fight",
    "summary": "Two tanks hold the line while Jinx deals damage from a protected backline.",
    "bestWhen": "The enemy must walk into you and your ADC can safely hit the nearest target.",
    "needs": "A stable formation, flank control, and carries who resist chasing past the frontline.",
    "picks": {
      "Top": "Ornn",
      "Jungle": "Sejuani",
      "Mid": "Annie",
      "ADC": "Jinx",
      "Support": "Janna"
    },
    "pros": [
      "Very durable frontline and excellent disengage.",
      "Strong scaling through Ornn upgrades and Jinx damage.",
      "Easy formation to understand in teamfights."
    ],
    "cons": [
      "Early objective damage and lane pressure can be modest.",
      "Jinx remains the main sustained damage source.",
      "Chasing breaks the formation that makes the comp strong."
    ],
    "phases": {
      "early": "Accept a calm early game and avoid losing too much health before objectives. Sejuani should play around lanes that can help stack her crowd control.",
      "mid": "Group in a clear formation with Ornn and Sejuani in front. Annie threatens burst on anyone who crosses the frontline while Janna protects Jinx.",
      "late": "Do not dive past the enemy tanks. Hit the nearest safe target, deny flanks, and let Jinx's range and resets carry extended fights."
    },
    "rule": "Your formation is a resource; keep the tanks in front and Jinx behind them.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Ornn",
        "to": "Sion",
        "why": "Adds a durable approach with a charged control window."
      },
      {
        "role": "Jungle",
        "from": "Sejuani",
        "to": "Maokai",
        "why": "Adds a targeted root and a broader defensive approach."
      },
      {
        "role": "Mid",
        "from": "Annie",
        "to": "Orianna",
        "why": "Adds Ball positioning and shields while changing the burst cue."
      },
      {
        "role": "ADC",
        "from": "Jinx",
        "to": "Ashe",
        "why": "Adds a stun opening and slowing attacks instead of Jinx’s reset pattern."
      },
      {
        "role": "Support",
        "from": "Janna",
        "to": "Braum",
        "why": "Adds projectile interception while giving up Janna’s knockback reset."
      }
    ]
  },
  {
    "id": "anti-dive",
    "name": "Anti-Dive Shelter",
    "category": "Protect",
    "difficulty": "Intermediate",
    "tier": "Best answer to assassins",
    "summary": "Invite the enemy forward, stop their dive, and win the second half of the fight.",
    "bestWhen": "The enemy draft relies on assassins, divers, or one explosive engage to reach your carries.",
    "needs": "Defensive cooldown discipline and enough poke/wave clear to avoid being forced into bad starts.",
    "picks": {
      "Top": "Shen",
      "Jungle": "Maokai",
      "Mid": "Annie",
      "ADC": "Ezreal",
      "Support": "Janna"
    },
    "pros": [
      "Difficult for assassins and divers to reach the backline.",
      "Ezreal remains safe while the team controls space.",
      "Strong counter-engage and defensive crowd control."
    ],
    "cons": [
      "Can struggle to force fights against patient opponents.",
      "Tower damage and sustained front-to-back damage are modest.",
      "Using defensive spells too early leaves a later opening."
    ],
    "phases": {
      "early": "Keep lanes stable and deny easy snowballs. Maokai covers river entrances while Ezreal and Janna avoid committing to risky extended trades.",
      "mid": "Poke around objectives and make the enemy spend mobility to reach you. Counter with Maokai, Annie, Janna, and Shen after the dive has committed.",
      "late": "Hold formation and wait for the enemy's key threat to enter. Layer defensive crowd control, save the carry, then chase only after the dive tools are gone."
    },
    "rule": "The enemy's first move is the signal; your counter-engage is the winning move.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Shen",
        "to": "Poppy",
        "why": "Adds relevant dash interruption while removing Shen’s global shield."
      },
      {
        "role": "Jungle",
        "from": "Maokai",
        "to": "Sejuani",
        "why": "Adds a front-line stun route with a different control sequence."
      },
      {
        "role": "Mid",
        "from": "Annie",
        "to": "Lissandra",
        "why": "Adds a close defensive stop while removing Annie’s pet follow-up."
      },
      {
        "role": "ADC",
        "from": "Ezreal",
        "to": "Xayah",
        "why": "Adds feather-based self-peel while giving up Ezreal’s blink."
      },
      {
        "role": "Support",
        "from": "Janna",
        "to": "Braum",
        "why": "Adds directional projectile cover instead of Janna’s disengage channel."
      }
    ]
  },
  {
    "id": "catch-reset",
    "name": "Catch into Reset",
    "category": "Pick",
    "difficulty": "Intermediate",
    "tier": "Best snowball pick",
    "summary": "Catch one target with reliable crowd control, then let Jinx clean up the fight.",
    "bestWhen": "The enemy face-checks fog, lacks cleanse tools, or has fragile carries that can be locked down.",
    "needs": "Vision pockets, burst on the first target, and immediate objective conversion after the catch.",
    "picks": {
      "Top": "Darius",
      "Jungle": "Jarvan IV",
      "Mid": "Ahri",
      "ADC": "Jinx",
      "Support": "Nautilus"
    },
    "pros": [
      "Many ways to lock down one exposed target.",
      "Strong early and mid-game skirmishing.",
      "One takedown can activate Jinx and turn into a full team wipe."
    ],
    "cons": [
      "Limited protection if enemies reach Jinx cleanly.",
      "Darius can be kited by long-range teams.",
      "A failed catch may leave the team without an escape plan."
    ],
    "phases": {
      "early": "Use Darius lane pressure and Jarvan's early movement to create small advantages. Ahri and Nautilus should hold crowd control until an enemy movement spell is used.",
      "mid": "Control vision near objectives and threaten a hook, charm, or Jarvan engage. Focus the trapped target so Jinx receives her first reset immediately.",
      "late": "Avoid long front-to-back fights against heavier scaling. Find a flank or isolated target, burst them quickly, and use Jinx's speed to finish or disengage."
    },
    "rule": "The first takedown is more important than reaching the enemy carry immediately.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Darius",
        "to": "Camille",
        "why": "Adds confinement and side pressure with a more committed entry."
      },
      {
        "role": "Jungle",
        "from": "Jarvan IV",
        "to": "Vi",
        "why": "Adds a direct target call with less area confinement."
      },
      {
        "role": "Mid",
        "from": "Ahri",
        "to": "Lissandra",
        "why": "Adds a close-range stop while removing Ahri’s retreat dashes."
      },
      {
        "role": "ADC",
        "from": "Jinx",
        "to": "Jhin",
        "why": "Adds a ranged root follow-up but changes the reset carry role."
      },
      {
        "role": "Support",
        "from": "Nautilus",
        "to": "Rakan",
        "why": "Adds a mobile entry and return path instead of a targeted ultimate."
      }
    ]
  },
  {
    "id": "dive-reset",
    "name": "Dive and Reset",
    "category": "Dive",
    "difficulty": "Advanced",
    "tier": "Best backline access",
    "summary": "Collapse onto the enemy backline fast, then use resets and follow-up shields to keep the dive alive.",
    "bestWhen": "The enemy carries are immobile, their peel is thin, or your team can coordinate one explosive flank.",
    "needs": "Synchronized engage timing, flank vision, and no trickling in after the first diver commits.",
    "picks": {
      "Top": "Camille",
      "Jungle": "Nocturne",
      "Mid": "Galio",
      "ADC": "Kai'Sa",
      "Support": "Rakan"
    },
    "pros": [
      "Threatens carries from multiple angles.",
      "Galio and Rakan add follow-up protection after the first dive.",
      "Kai'Sa can join the same target instead of playing a slow front-to-back fight."
    ],
    "cons": [
      "Very punishable if engage and follow-up arrive at different times.",
      "Can struggle into heavy disengage and point-click peel.",
      "Needs flank setup rather than random mid-lane starts."
    ],
    "phases": {
      "early": "Stabilize lanes and track enemy flashes. Nocturne should path toward lanes with setup while Camille avoids wasting health before level-six windows.",
      "mid": "Use side pressure to pull the enemy apart, then dive the exposed carry with Nocturne, Galio, Rakan, and Kai'Sa arriving together.",
      "late": "Do not start through the enemy frontline. Threaten fog and side angles, force defensive cooldowns, then commit only when the backline path is real."
    },
    "rule": "Dive is a timing test: first entry, follow-up crowd control, and damage must land as one play.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Camille",
        "to": "Malphite",
        "why": "Adds an area knock-up in place of single-target confinement."
      },
      {
        "role": "Jungle",
        "from": "Nocturne",
        "to": "Diana",
        "why": "Adds a close group pull while removing Nocturne’s darkness."
      },
      {
        "role": "Mid",
        "from": "Galio",
        "to": "Locke",
        "why": "Adds a committed attack window while removing Galio’s delayed arrival."
      },
      {
        "role": "ADC",
        "from": "Kai'Sa",
        "to": "Samira",
        "why": "Adds a close Style sequence with its own ultimate condition."
      },
      {
        "role": "Support",
        "from": "Rakan",
        "to": "Alistar",
        "why": "Adds a knock-up and durable entry with displacement direction to manage."
      }
    ]
  },
  {
    "id": "one-three-one",
    "name": "1-3-1 Side Pressure",
    "category": "Split",
    "difficulty": "Advanced",
    "tier": "Best side-lane map comp",
    "summary": "Win through side-lane pressure, global collapses, and forcing the enemy to answer too many lanes.",
    "bestWhen": "Your side-laners win isolated lanes and the enemy team wants slow grouped fights.",
    "needs": "Strong wave discipline, map awareness, and no unnecessary 5v5s while side pressure is building.",
    "picks": {
      "Top": "Fiora",
      "Jungle": "Nocturne",
      "Mid": "Twisted Fate",
      "ADC": "Ezreal",
      "Support": "Janna"
    },
    "pros": [
      "Excellent side-lane threat with Fiora and Twisted Fate.",
      "Nocturne turns split pressure into sudden numbers advantages.",
      "Ezreal and Janna can safely hold mid while side lanes work."
    ],
    "cons": [
      "Weak if the team groups mid and ignores side-wave assignments.",
      "Requires clean vision because isolated champions can be collapsed on.",
      "Objective starts are risky if side waves are not already winning."
    ],
    "phases": {
      "early": "Keep lanes healthy and collect safe farm. The goal is not constant fighting; it is reaching side-lane assignments with enough map tools online.",
      "mid": "Send Fiora and Twisted Fate to side lanes while Ezreal and Janna hold mid. Use Nocturne ultimate when the enemy overcommits to one side.",
      "late": "Pressure two lanes before Baron or Elder. If the enemy sends one answer, threaten the collapse; if they group, take towers and jungle camps."
    },
    "rule": "Side pressure is only real when mid is safe and the side waves force expensive enemy answers.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Fiora",
        "to": "Jax",
        "why": "Uses consecutive attacks and timed defense instead of vital positioning."
      },
      {
        "role": "Jungle",
        "from": "Nocturne",
        "to": "Ivern",
        "why": "Adds repeated protection while removing Nocturne’s global pursuit."
      },
      {
        "role": "Mid",
        "from": "Twisted Fate",
        "to": "Ryze",
        "why": "Adds repeated spell and wave pressure with a different rotation tool."
      },
      {
        "role": "ADC",
        "from": "Ezreal",
        "to": "Sivir",
        "why": "Adds central wave pressure while giving up Ezreal’s blink."
      },
      {
        "role": "Support",
        "from": "Janna",
        "to": "Karma",
        "why": "Adds shields and speed while changing the disengage pattern."
      }
    ]
  },
  {
    "id": "early-skirmish",
    "name": "Early Skirmish Snowball",
    "category": "Early",
    "difficulty": "Intermediate",
    "tier": "Best tempo snowball",
    "summary": "Win lanes and river fights early, then convert the lead before scaling comps stabilize.",
    "bestWhen": "Your team is confident fighting early and the enemy draft needs time to scale.",
    "needs": "Fast resets, river vision, and discipline to cash out kills into dragons, towers, and Herald.",
    "picks": {
      "Top": "Renekton",
      "Jungle": "Lee Sin",
      "Mid": "Ahri",
      "ADC": "Draven",
      "Support": "Nautilus"
    },
    "pros": [
      "Strong early lanes and river priority.",
      "Many tools to start short skirmishes before the enemy is ready.",
      "Can break the game open through bot lane and first objectives."
    ],
    "cons": [
      "Falls off if early kills do not become structures or objectives.",
      "Can over-force when the enemy survives the first few plays.",
      "Needs confident execution from the jungle and bot lane."
    ],
    "phases": {
      "early": "Fight for level and wave advantages. Lee Sin should path toward lanes with crowd control, and bot lane should convert hooks into Draven cash-outs.",
      "mid": "Use the gold lead to invade, take towers, and force dragon fights while the enemy carries are still behind.",
      "late": "If the game slows down, play for picks and flanks rather than honest front-to-back fights into stronger scaling."
    },
    "rule": "Kills are only good if they become tempo; spend the lead before the enemy reaches item breakpoints.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Renekton",
        "to": "Pantheon",
        "why": "Adds a direct target stun while changing the Fury-based lane plan."
      },
      {
        "role": "Jungle",
        "from": "Lee Sin",
        "to": "Xin Zhao",
        "why": "Adds a more direct attack sequence in place of Lee Sin’s movement choices."
      },
      {
        "role": "Mid",
        "from": "Ahri",
        "to": "Lissandra",
        "why": "Adds a close control window while removing Ahri’s ranged chase."
      },
      {
        "role": "ADC",
        "from": "Draven",
        "to": "Lucian",
        "why": "Adds shorter spell-and-attack trades rather than axe management."
      },
      {
        "role": "Support",
        "from": "Nautilus",
        "to": "Leona",
        "why": "Adds a direct stun chain with a more committed approach."
      }
    ]
  },
  {
    "id": "objective-zone",
    "name": "Objective Zone Control",
    "category": "Control",
    "difficulty": "Intermediate",
    "tier": "Best dragon and Baron setup",
    "summary": "Own the space around objectives with tanks, zone control, safe DPS, and layered counter-engage.",
    "bestWhen": "Your team can arrive first and the enemy has to walk through narrow entrances.",
    "needs": "Vision setup before spawn timers and patience to fight inside controlled terrain.",
    "picks": {
      "Top": "Ornn",
      "Jungle": "Maokai",
      "Mid": "Viktor",
      "ADC": "Xayah",
      "Support": "Rakan"
    },
    "pros": [
      "Excellent control of choke points and river entrances.",
      "Xayah and Rakan give strong safety plus engage/counter-engage.",
      "Ornn and Maokai make face-checking extremely dangerous."
    ],
    "cons": [
      "Less explosive if the team arrives late to objectives.",
      "Can be split apart by strong side-lane pressure.",
      "Needs carries to stay inside the controlled zone instead of chasing."
    ],
    "phases": {
      "early": "Farm toward stable first items and protect vision around river. Do not trade too much health right before dragon spawns.",
      "mid": "Move first, place saplings and control wards, then make the enemy walk into Viktor, Maokai, Ornn, and Xayah feathers.",
      "late": "Set up Baron and Elder early. If the enemy face-checks, engage; if they wait, use zone control to secure the objective."
    },
    "rule": "This comp wins the area before it wins the fight; arrive first or slow down.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Ornn",
        "to": "Poppy",
        "why": "Adds dash interruption while removing Ornn’s staged engage."
      },
      {
        "role": "Jungle",
        "from": "Maokai",
        "to": "Taliyah",
        "why": "Adds stone-field and shove positioning while removing a tank front line."
      },
      {
        "role": "Mid",
        "from": "Viktor",
        "to": "Anivia",
        "why": "Adds wall and storm placement in place of Viktor’s laser route."
      },
      {
        "role": "ADC",
        "from": "Xayah",
        "to": "Varus",
        "why": "Adds a root opening while changing the feather-based damage area."
      },
      {
        "role": "Support",
        "from": "Rakan",
        "to": "Zyra",
        "why": "Adds prepared roots and plants while removing Rakan’s return mobility."
      }
    ]
  },
  {
    "id": "catch-and-collapse",
    "name": "Catch and Collapse",
    "category": "Pick",
    "difficulty": "Intermediate",
    "tier": "Layered target control",
    "summary": "Stop one exposed target, then collapse with a controlled follow-up.",
    "bestWhen": "Your group wants clear target calls and can move together through warded river routes.",
    "needs": "A shared target call, staggered crowd control and a safe route out after the first catch.",
    "picks": {
      "Top": "Camille",
      "Jungle": "Vi",
      "Mid": "Lissandra",
      "ADC": "Jhin",
      "Support": "Rakan"
    },
    "pros": [
      "Several distinct ways to catch one target.",
      "Jhin can follow a damaging catch from a protected firing line.",
      "Camille supplies side pressure between grouped objectives."
    ],
    "cons": [
      "A failed first catch leaves limited sustained frontline.",
      "Long entries can outrun the damage players.",
      "Lissandra’s self-cast ultimate protects her instead of stunning the enemy."
    ],
    "phases": {
      "early": "Use Lissandra’s control and the bot lane’s setup to support Vi’s nearby ganks. Keep Camille’s lane stable before asking for a long roam.",
      "mid": "Push the nearest wave, clear vision and call one target before Vi or Camille commits. Stagger Lissandra’s next stop and Jhin W after the first control.",
      "late": "Threaten side pressure without abandoning objective vision. Catch an exposed target, then take the objective instead of pursuing a second fight through darkness."
    },
    "rule": "A catch only helps when the damage players are in range to follow.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Camille",
        "to": "Shen",
        "why": "Adds global protection and a safer side lane, with less single-target confinement."
      },
      {
        "role": "Jungle",
        "from": "Vi",
        "to": "Maokai",
        "why": "Adds a root and defensive front line, with less direct backline access."
      },
      {
        "role": "Mid",
        "from": "Lissandra",
        "to": "Ahri",
        "why": "Adds mobile catches while giving up Lissandra’s targeted ultimate stop."
      },
      {
        "role": "ADC",
        "from": "Jhin",
        "to": "Ashe",
        "why": "Adds an arrow opening and slowing attacks, with a different attack rhythm."
      },
      {
        "role": "Support",
        "from": "Rakan",
        "to": "Leona",
        "why": "Adds a direct stun chain, with less freedom to disengage after entering."
      }
    ]
  },
  {
    "id": "locke-escort",
    "name": "Soul Ignition Escort",
    "category": "Protect",
    "difficulty": "Intermediate",
    "tier": "Locke carry core",
    "summary": "Give Locke control and protection for a committed attack window.",
    "bestWhen": "Your Mid player wants Locke and the group is willing to protect a melee damage window.",
    "needs": "Health-cost awareness, shield timing and nearby follow-up instead of five separate dives.",
    "picks": {
      "Top": "Shen",
      "Jungle": "Ivern",
      "Mid": "Locke",
      "ADC": "Ashe",
      "Support": "Lulu"
    },
    "pros": [
      "Shen, Ivern and Lulu offer several forms of protection.",
      "Ashe and Ivern give clear targets for Locke’s nails.",
      "A ranged ADC remains available when Locke cannot enter."
    ],
    "cons": [
      "Protection has range and timing limits.",
      "Locke can leave the shields and the rest of the team behind.",
      "The group needs patience before committing its damage and defensive spells."
    ],
    "phases": {
      "early": "Let Locke establish safe trades before spending health on long fights. Ivern should work with nearby lane priority, while Shen watches for a useful defensive arrival.",
      "mid": "Start from a landed root or arrow. Shield Locke before his attack window and keep Ashe behind the front line rather than walking her into the dive.",
      "late": "Track the enemy interruption tools before Locke enters. Keep a second defensive spell for the return threat and stop chasing when the protection window ends."
    },
    "rule": "Protection should cover the real attack window, not arrive after it ends.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Shen",
        "to": "Ornn",
        "why": "Adds a durable objective front line but removes Shen’s global shield."
      },
      {
        "role": "Jungle",
        "from": "Ivern",
        "to": "Sejuani",
        "why": "Adds melee Frost setup but removes Ivern’s regular shield."
      },
      {
        "role": "Mid",
        "from": "Locke",
        "to": "Sylas",
        "why": "Offers a different melee magic-damage threat with his own entry conditions."
      },
      {
        "role": "ADC",
        "from": "Ashe",
        "to": "Jhin",
        "why": "Adds a marked-target root but gives up Ashe’s arrow opening."
      },
      {
        "role": "Support",
        "from": "Lulu",
        "to": "Taric",
        "why": "Adds delayed invulnerability that requires an earlier timing call."
      }
    ]
  },
  {
    "id": "knockup-relay",
    "name": "Knock-Up Relay",
    "category": "Teamfight",
    "difficulty": "Advanced",
    "tier": "Airborne follow-up",
    "summary": "Use a confirmed airborne window before committing Yasuo and the close-range damage.",
    "bestWhen": "Your Mid and bot players know their entry conditions and the team can coordinate short control windows.",
    "needs": "Actual knock-up hits, ultimate readiness and enough discipline to avoid spending everything on one tank.",
    "picks": {
      "Top": "Malphite",
      "Jungle": "Diana",
      "Mid": "Yasuo",
      "ADC": "Samira",
      "Support": "Alistar"
    },
    "pros": [
      "Multiple airborne setups are available.",
      "A single entry can bring several area-damage tools into range.",
      "Alistar can hold a separate defensive control window."
    ],
    "cons": [
      "Damage players must enter close range.",
      "A missed opening leaves an exposed formation.",
      "Samira still needs Style and Yasuo still needs a real airborne target."
    ],
    "phases": {
      "early": "Respect lanes before the key spells are ready. Plan Diana’s path around lanes that can move rather than forcing early fights because of the eventual combo.",
      "mid": "Call one airborne entry, confirm it hits and let Yasuo follow within range. Samira builds her own Style while the group checks remaining enemy interruptions.",
      "late": "Use flanks and vision to choose a valuable group. Keep a second control spell for enemies who avoid the first entry instead of overlapping every ultimate."
    },
    "rule": "A stun or slow alone does not replace the airborne condition.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Malphite",
        "to": "Ornn",
        "why": "Adds a staged ram engage instead of Malphite’s immediate landing."
      },
      {
        "role": "Jungle",
        "from": "Diana",
        "to": "Gragas",
        "why": "Adds displacement choices that require careful direction calls."
      },
      {
        "role": "Mid",
        "from": "Yasuo",
        "to": "Orianna",
        "why": "Uses Ball delivery and Shockwave instead of Yasuo’s airborne requirement."
      },
      {
        "role": "ADC",
        "from": "Samira",
        "to": "Jinx",
        "why": "Adds a ranged cleanup option but removes Samira’s close-range Style sequence."
      },
      {
        "role": "Support",
        "from": "Alistar",
        "to": "Rakan",
        "why": "Adds a mobile entry and retreat, with less persistent frontline presence."
      }
    ]
  },
  {
    "id": "sustain-kite",
    "name": "Shield and Sustain",
    "category": "Protect",
    "difficulty": "Intermediate",
    "tier": "Extended fight shell",
    "summary": "Keep moving, cover the return damage and win useful repeated attack windows.",
    "bestWhen": "Your carries prefer sustained fights and the enemy has a visible approach rather than several hidden flanks.",
    "needs": "Spacing, mana management and defensive spells held for the threat that actually reaches a carry.",
    "picks": {
      "Top": "Gwen",
      "Jungle": "Ivern",
      "Mid": "Karma",
      "ADC": "Zeri",
      "Support": "Milio"
    },
    "pros": [
      "Several shields and movement tools support extended trades.",
      "Gwen offers a side-lane damage threat.",
      "Zeri can keep a ranged damage route when Gwen cannot enter."
    ],
    "cons": [
      "A hard engage is harder to force.",
      "A prepared flank can bypass the intended formation.",
      "Healing and shielding cannot replace damage uptime or safe positioning."
    ],
    "phases": {
      "early": "Take short trades around available protection and avoid forcing fights without a clear exit. Ivern should cover the lanes that need time to scale.",
      "mid": "Move together through warded entrances and chip the first target in reach. Keep enough shielding for the return engage instead of spending every spell to advance.",
      "late": "Let the enemy spend entry tools before extending the chase. Gwen and Zeri should keep separate safe damage angles while the support group maintains useful range."
    },
    "rule": "Only extend the trade while the next protection window and escape route remain available.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Gwen",
        "to": "Shen",
        "why": "Adds global protection and a tank role, with less side-lane damage."
      },
      {
        "role": "Jungle",
        "from": "Ivern",
        "to": "Maokai",
        "why": "Adds a direct root and front line, with less repeated shielding."
      },
      {
        "role": "Mid",
        "from": "Karma",
        "to": "Seraphine",
        "why": "Adds area control and team protection, with different spell timing."
      },
      {
        "role": "ADC",
        "from": "Zeri",
        "to": "Xayah",
        "why": "Adds feather-based self-peel, with less pursuit mobility."
      },
      {
        "role": "Support",
        "from": "Milio",
        "to": "Lulu",
        "why": "Adds attack-speed and targeted protection instead of Milio’s range zone."
      }
    ]
  },
  {
    "id": "artillery-screen",
    "name": "Long-Range Artillery",
    "category": "Poke",
    "difficulty": "Advanced",
    "tier": "Range and retreat",
    "summary": "Threaten a protected firing lane and leave before the enemy can force a close fight.",
    "bestWhen": "The team can arrive first, land ranged spells and keep a clear retreat path.",
    "needs": "Flank vision, patient spell timing and a front line that protects the firing position.",
    "picks": {
      "Top": "Jayce",
      "Jungle": "Maokai",
      "Mid": "Xerath",
      "ADC": "Ezreal",
      "Support": "Janna"
    },
    "pros": [
      "Several ranged damage lines soften an objective approach.",
      "Maokai and Janna can interrupt a direct advance.",
      "Ezreal offers a more independent retreat than an immobile ADC."
    ],
    "cons": [
      "Skillshots and safe spacing carry much of the execution burden.",
      "A fast flank can bypass the range advantage.",
      "Starting an objective while enemies are healthy can trap the backline."
    ],
    "phases": {
      "early": "Keep Jayce and Xerath’s mana and wave positions useful. Maokai should punish clear setups rather than assume every ranged lane can immediately collapse.",
      "mid": "Set vision before the objective and fire from a common safe line. Maokai covers the approach while Janna holds a defensive response.",
      "late": "Poke before committing to a major objective. If the enemy reaches the firing line with its main tools available, reset the formation rather than standing still for one more spell."
    },
    "rule": "Range is useful only while the team can still retreat.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Jayce",
        "to": "Ornn",
        "why": "Adds a sturdier front line while reducing long-range lane pressure."
      },
      {
        "role": "Jungle",
        "from": "Maokai",
        "to": "Gragas",
        "why": "Adds a flexible stun and disengage, with displacement timing to manage."
      },
      {
        "role": "Mid",
        "from": "Xerath",
        "to": "Zoe",
        "why": "Adds a bubble and delayed poke, with sleep and wake-up timing to coordinate."
      },
      {
        "role": "ADC",
        "from": "Ezreal",
        "to": "Varus",
        "why": "Adds ranged pressure and a root while giving up Ezreal’s blink."
      },
      {
        "role": "Support",
        "from": "Janna",
        "to": "Karma",
        "why": "Adds shields and speed while giving up Janna’s knockback reset."
      }
    ]
  },
  {
    "id": "ranged-tempo",
    "name": "Ranged Siege Tempo",
    "category": "Poke",
    "difficulty": "Advanced",
    "tier": "Lane priority pressure",
    "summary": "Turn early lane access into controlled tower and objective approaches.",
    "bestWhen": "Your group can manage waves and move first without confusing pressure with a forced dive.",
    "needs": "Coordinated recalls, warded flanks and enough restraint to leave after gaining a wave or tower advantage.",
    "picks": {
      "Top": "Kennen",
      "Jungle": "Elise",
      "Mid": "Hwei",
      "ADC": "Caitlyn",
      "Support": "Lux"
    },
    "pros": [
      "Several lanes can contribute ranged pressure.",
      "Bindings and traps can punish a predictable entrance.",
      "Elise can work around a prepared wave and nearby follow-up."
    ],
    "cons": [
      "The base team has a thin durable front line.",
      "Losing wave control makes the formation harder to establish.",
      "A failed dive can spend the lead the composition depends on."
    ],
    "phases": {
      "early": "Use ranged trades to prepare healthy waves and clear recall timings. Elise should approach a lane with an actual setup rather than enter a losing wave alone.",
      "mid": "Move first to an objective or tower and establish the binding and trap line. Kennen holds a flank threat without abandoning the group’s escape.",
      "late": "Keep vision before advancing and avoid blind face-checks. Take a ranged opening, then disengage if the enemy closes before enough damage lands."
    },
    "rule": "Spend lane priority on a prepared area, not an unplanned dive.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Kennen",
        "to": "Ornn",
        "why": "Adds a stable tank role with less ranged lane pressure."
      },
      {
        "role": "Jungle",
        "from": "Elise",
        "to": "Maokai",
        "why": "Adds a direct root and more durable setup at the cost of Elise’s two-form burst."
      },
      {
        "role": "Mid",
        "from": "Hwei",
        "to": "Ahri",
        "why": "Adds catch mobility while giving up Hwei’s broad area spell selection."
      },
      {
        "role": "ADC",
        "from": "Caitlyn",
        "to": "Ezreal",
        "why": "Adds a retreat blink but reduces trap-based tower pressure."
      },
      {
        "role": "Support",
        "from": "Lux",
        "to": "Morgana",
        "why": "Adds a long binding and magic shield in place of Lux’s burst line."
      }
    ]
  },
  {
    "id": "isolation-hunters",
    "name": "Isolation Hunters",
    "category": "Pick",
    "difficulty": "Advanced",
    "tier": "Fog-side catches",
    "summary": "Catch a separated target while keeping an escape route for the damage players.",
    "bestWhen": "The enemy leaves gaps in its formation and your group can move through controlled vision.",
    "needs": "Vision pockets, patient target selection and a decision to leave when the enemy regroups.",
    "picks": {
      "Top": "Maokai",
      "Jungle": "Kha'Zix",
      "Mid": "LeBlanc",
      "ADC": "Kai'Sa",
      "Support": "Pyke"
    },
    "pros": [
      "Several damage players can approach from different angles.",
      "Maokai supplies a readable root setup.",
      "The team can threaten catches without committing every player at once."
    ],
    "cons": [
      "A catch does not automatically create Kha’Zix isolation.",
      "Grouped tanks and defensive tools can deny a quick finish.",
      "A failed pursuit can expose several fragile champions."
    ],
    "phases": {
      "early": "Keep lane health and vision useful for nearby skirmishes. Kha’Zix should check isolation and lane support instead of assuming every river duel is favorable.",
      "mid": "Push a wave, remove vision and hold a route back before looking for a separated enemy. Focus the same target and leave if its teammates arrive first.",
      "late": "Use side waves to create information and space. Take a clean catch when available, then convert it into an objective instead of forcing a blind chase."
    },
    "rule": "If the enemy regroups before the damage lands, reset the hunt.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Maokai",
        "to": "Shen",
        "why": "Adds a global shield while giving up Maokai’s targeted root."
      },
      {
        "role": "Jungle",
        "from": "Kha'Zix",
        "to": "Elise",
        "why": "Adds a Cocoon setup instead of relying on isolation windows."
      },
      {
        "role": "Mid",
        "from": "LeBlanc",
        "to": "Akali",
        "why": "Adds a close-range burst route while giving up LeBlanc’s tether control."
      },
      {
        "role": "ADC",
        "from": "Kai'Sa",
        "to": "Jhin",
        "why": "Adds a ranged marked-target root but gives up Kai’Sa’s landing choice."
      },
      {
        "role": "Support",
        "from": "Pyke",
        "to": "Morgana",
        "why": "Adds a binding and magic shield but gives up Pyke’s roaming execute threat."
      }
    ]
  },
  {
    "id": "tank-breakers",
    "name": "Tank Breakers",
    "category": "Scaling",
    "difficulty": "Advanced",
    "tier": "Sustained damage core",
    "summary": "Protect the attack and spell windows needed to damage a durable front line.",
    "bestWhen": "The enemy has several durable targets and your carries can maintain repeated damage safely.",
    "needs": "A stable formation, enough time for carries to develop and control saved for the approaching threat.",
    "picks": {
      "Top": "Gwen",
      "Jungle": "Vi",
      "Mid": "Cassiopeia",
      "ADC": "Kog'Maw",
      "Support": "Braum"
    },
    "pros": [
      "Several distinct sustained damage patterns are available.",
      "Braum can cover a direct approach while the carries attack.",
      "Vi supplies a target call when a reachable enemy must be stopped."
    ],
    "cons": [
      "The backline has limited escape mobility.",
      "Cassiopeia needs poison, mana and safe casting range.",
      "A fast flank can end the damage window before it develops."
    ],
    "phases": {
      "early": "Protect the farming lanes and avoid trading away too much health before an objective. Vi should start only when the nearby damage players can actually follow.",
      "mid": "Fight around a defended approach rather than chasing into the enemy backline. Apply Cassiopeia’s poison and let Kog’Maw attack a safe target during his active range window.",
      "late": "Keep Gwen’s entry separate from the ranged carries’ firing line. Save control for the enemy that reaches the backline and stop advancing when the protection is spent."
    },
    "rule": "Repeated damage needs repeated access to the target.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Gwen",
        "to": "Ornn",
        "why": "Adds a durable engage role while giving up Gwen’s sustained side damage."
      },
      {
        "role": "Jungle",
        "from": "Vi",
        "to": "Maokai",
        "why": "Adds a root and defensive front line, with less direct target pursuit."
      },
      {
        "role": "Mid",
        "from": "Cassiopeia",
        "to": "Azir",
        "why": "Uses soldier placement instead of Cassiopeia’s poison sequence."
      },
      {
        "role": "ADC",
        "from": "Kog'Maw",
        "to": "Vayne",
        "why": "Adds Tumble and a three-hit pattern, with shorter initial reach."
      },
      {
        "role": "Support",
        "from": "Braum",
        "to": "Lulu",
        "why": "Adds carry buffs while giving up Braum’s projectile interception."
      }
    ]
  },
  {
    "id": "duelist-rotation",
    "name": "Side-Lane Duelists",
    "category": "Split",
    "difficulty": "Advanced",
    "tier": "Side pressure and retreat",
    "summary": "Use a strong side threat while the central group clears and avoids a bad engage.",
    "bestWhen": "Your side-lane players can read rotations and the central group can refuse unnecessary fights.",
    "needs": "Wave timing, retreat vision and clear calls about when the side player can join.",
    "picks": {
      "Top": "Jax",
      "Jungle": "Nocturne",
      "Mid": "Ryze",
      "ADC": "Ezreal",
      "Support": "Bard"
    },
    "pros": [
      "Jax can threaten a side lane while Ryze manages another wave.",
      "Nocturne can help punish a separated answer.",
      "Ezreal gives the central group a useful retreat tool."
    ],
    "cons": [
      "The central group has little durable front line.",
      "A caught side player can give away a major objective.",
      "Bard’s stasis can also delay allied damage if timing is unclear."
    ],
    "phases": {
      "early": "Build stable lane states and track enemy jungle paths. Avoid asking the side players to abandon large waves for an uncertain early fight.",
      "mid": "Place Jax on a useful side wave while the central group clears and watches retreat routes. Collapse only when the numbers and arrival times support it.",
      "late": "Prepare the side wave before Baron or Elder pressure. Trade an appropriate map objective or collapse together instead of starting three unrelated fights."
    },
    "rule": "Side pressure works only while the central group can stay alive.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Jax",
        "to": "Tryndamere",
        "why": "Uses a short survival window instead of Jax’s timed attack denial."
      },
      {
        "role": "Jungle",
        "from": "Nocturne",
        "to": "Maokai",
        "why": "Adds a steadier central front line while reducing global pursuit."
      },
      {
        "role": "Mid",
        "from": "Ryze",
        "to": "Twisted Fate",
        "why": "Adds a map arrival tool in place of Ryze’s spell sequence."
      },
      {
        "role": "ADC",
        "from": "Ezreal",
        "to": "Xayah",
        "why": "Adds defensive feather play while giving up Ezreal’s long retreat blink."
      },
      {
        "role": "Support",
        "from": "Bard",
        "to": "Janna",
        "why": "Adds clearer disengage while removing Bard’s roaming stasis choices."
      }
    ]
  },
  {
    "id": "fog-ambush",
    "name": "Fog and Ambush",
    "category": "Teamfight",
    "difficulty": "Advanced",
    "tier": "Hidden entry setup",
    "summary": "Prepare vision and an entry angle before revealing the area-damage follow-up.",
    "bestWhen": "The enemy must approach an objective through routes your team can ward and control first.",
    "needs": "Vision denial, patience before entry and explicit calls about channel and control timing.",
    "picks": {
      "Top": "Kennen",
      "Jungle": "Fiddlesticks",
      "Mid": "Neeko",
      "ADC": "Miss Fortune",
      "Support": "Rell"
    },
    "pros": [
      "Several area-damage tools can punish a grouped approach.",
      "Rell supplies a visible follow-up after the hidden threat is revealed.",
      "Miss Fortune can contribute from behind the entry."
    ],
    "cons": [
      "A visible or interrupted Fiddlesticks entry loses important value.",
      "The formation is vulnerable if caught before setting up.",
      "Miss Fortune still needs protection while channeling."
    ],
    "phases": {
      "early": "Keep waves and river entrances safe while the team reaches its main spells. Do not assume the eventual combo makes an early invade favorable.",
      "mid": "Arrive first, check wards and prepare Fiddlesticks’ real entry route. Layer the next control window after the first hit instead of spending every spell simultaneously.",
      "late": "Threaten more than one approach without leaving the ranged carry alone. If the hidden entry is revealed, reset the angle rather than forcing the same path."
    },
    "rule": "The setup begins with vision, before the first damage spell.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Kennen",
        "to": "Malphite",
        "why": "Adds a direct airborne entry while reducing Kennen’s repeated area damage."
      },
      {
        "role": "Jungle",
        "from": "Fiddlesticks",
        "to": "Nocturne",
        "why": "Uses a targeted dive route instead of Fiddlesticks’ hidden channel."
      },
      {
        "role": "Mid",
        "from": "Neeko",
        "to": "Orianna",
        "why": "Adds Ball-centered follow-up that needs carrier and leash awareness."
      },
      {
        "role": "ADC",
        "from": "Miss Fortune",
        "to": "Seraphine",
        "why": "Adds a line charm and spell damage while reducing sustained attacks."
      },
      {
        "role": "Support",
        "from": "Rell",
        "to": "Rakan",
        "why": "Adds a mobile opening and retreat instead of Rell’s armored entry."
      }
    ]
  },
  {
    "id": "terrain-traps",
    "name": "Terrain Traps",
    "category": "Control",
    "difficulty": "Advanced",
    "tier": "Choke and path control",
    "summary": "Prepare walls and damage zones so the enemy must choose a costly approach.",
    "bestWhen": "Your team can reach an objective early and the enemy relies on predictable movement routes.",
    "needs": "Terrain awareness, a planned retreat path and care not to block allies with your own walls.",
    "picks": {
      "Top": "Poppy",
      "Jungle": "Taliyah",
      "Mid": "Anivia",
      "ADC": "Varus",
      "Support": "Zyra"
    },
    "pros": [
      "Several areas can make a narrow entrance difficult to cross.",
      "Poppy can interrupt relevant dash approaches.",
      "Varus supplies a ranged catch cue before the full area fight."
    ],
    "cons": [
      "A late arrival leaves little time to establish the area.",
      "Enemy flanks can bypass the prepared entrance.",
      "Poor wall or displacement direction can obstruct allied follow-up."
    ],
    "phases": {
      "early": "Use stable wave positions and nearby control to support Taliyah’s path. Avoid assuming every dash matchup is automatically favorable.",
      "mid": "Set vision before the objective, prepare Anivia’s storm position and choose a useful shove direction for Taliyah’s field. Keep Poppy near the route the enemy must cross.",
      "late": "Defend more than one entrance and leave a route out for the carries. Reset the formation if the enemy approaches from outside the prepared zones."
    },
    "rule": "Your terrain must restrict the enemy more than it restricts your own team.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Poppy",
        "to": "Maokai",
        "why": "Adds a targeted root while giving up Poppy’s dash interruption."
      },
      {
        "role": "Jungle",
        "from": "Taliyah",
        "to": "Gragas",
        "why": "Adds a stun and displacement but removes the stone-field setup."
      },
      {
        "role": "Mid",
        "from": "Anivia",
        "to": "Azir",
        "why": "Uses soldier positioning instead of Anivia’s wall and storm."
      },
      {
        "role": "ADC",
        "from": "Varus",
        "to": "Caitlyn",
        "why": "Adds prepared trap lines while giving up Varus’s ultimate root."
      },
      {
        "role": "Support",
        "from": "Zyra",
        "to": "Braum",
        "why": "Adds projectile cover while reducing plant and root pressure."
      }
    ]
  },
  {
    "id": "reset-skirmish",
    "name": "Reset Skirmish",
    "category": "Skirmish",
    "difficulty": "Advanced",
    "tier": "First takedown follow-up",
    "summary": "Create one controlled takedown opportunity, then reassess the next target.",
    "bestWhen": "Your damage players can recognize a real follow-up window and stop when it disappears.",
    "needs": "Focused damage, cooldown awareness and a clear distinction between a useful reset and an unsafe chase.",
    "picks": {
      "Top": "Aatrox",
      "Jungle": "Viego",
      "Mid": "Ahri",
      "ADC": "Tristana",
      "Support": "Seraphine"
    },
    "pros": [
      "Several champions can continue a fight after a useful takedown.",
      "Ahri and Seraphine provide a readable catch route.",
      "Tristana remains a ranged damage source when melee access is unsafe."
    ],
    "cons": [
      "The first takedown is conditional rather than guaranteed.",
      "Viego’s available kit changes during possession.",
      "Aatrox entering alone can separate the front and back of the team."
    ],
    "phases": {
      "early": "Use nearby lane control for small skirmishes and preserve a route out. Do not trade waves away just to start a fight before the setup is ready.",
      "mid": "Catch a reachable target and focus the same damage window. Call which cooldown or possession is actually available before continuing.",
      "late": "Keep the ranged players behind the initial entry. After a takedown, check enemy control and teammate health again instead of automatically chasing the next health bar."
    },
    "rule": "A reset is a new decision, not an instruction to keep diving.",
    "alternatives": [
      {
        "role": "Top",
        "from": "Aatrox",
        "to": "Maokai",
        "why": "Adds a clearer durable catch role while giving up Aatrox’s attack sustain."
      },
      {
        "role": "Jungle",
        "from": "Viego",
        "to": "Vi",
        "why": "Adds a direct target call instead of Viego’s possession-based follow-up."
      },
      {
        "role": "Mid",
        "from": "Ahri",
        "to": "Locke",
        "why": "Adds a committed attack threat while removing Ahri’s ranged Charm cue."
      },
      {
        "role": "ADC",
        "from": "Tristana",
        "to": "Jinx",
        "why": "Adds ranged cleanup but gives up Tristana’s jump choices."
      },
      {
        "role": "Support",
        "from": "Seraphine",
        "to": "Taric",
        "why": "Adds delayed linked protection that requires an earlier timing call."
      }
    ]
  }
];

const premadeCompVariants = {
  "wombo-combo": [
    {
      "id": "jarvan-ball-delivery",
      "name": "Jarvan Ball Delivery",
      "summary": "A faster engage version that starts fights earlier and traps enemies for Orianna and Miss Fortune.",
      "bestWhen": "Pick it when your jungler wants early agency and the enemy backline has limited dashes.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Jarvan IV",
        "Mid": "Orianna",
        "ADC": "Miss Fortune",
        "Support": "Nautilus"
      }
    },
    {
      "id": "double-mage-layer",
      "name": "Double Mage Layer",
      "summary": "Trades some hard lock-down for more zone damage and safer objective control.",
      "bestWhen": "Pick it when your mid prefers Viktor or the enemy must walk through narrow river entrances.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Amumu",
        "Mid": "Viktor",
        "ADC": "Miss Fortune",
        "Support": "Leona"
      }
    },
    {
      "id": "wombo-burning-arena",
      "name": "Burning Arena",
      "summary": "Rumble and Jarvan add a damage route through a confined area.",
      "bestWhen": "Use it when the team can coordinate the arena and burning line.",
      "picks": {
        "Top": "Rumble",
        "Jungle": "Jarvan IV",
        "Mid": "Orianna",
        "ADC": "Miss Fortune",
        "Support": "Rell"
      }
    },
    {
      "id": "wombo-encore",
      "name": "Encore and Feathers",
      "summary": "Seraphine and Xayah add a different ranged follow-up behind the entry.",
      "bestWhen": "Use it when the damage players prefer spell and feather positioning.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Amumu",
        "Mid": "Seraphine",
        "ADC": "Xayah",
        "Support": "Rakan"
      }
    }
  ],
  "protect-jinx": [
    {
      "id": "maximum-peel",
      "name": "Maximum Peel",
      "summary": "Adds more disengage and shielding so Jinx survives heavy dive attempts.",
      "bestWhen": "Pick it into assassins, divers, and teams that must reach Jinx to win.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Sejuani",
        "Mid": "Orianna",
        "ADC": "Jinx",
        "Support": "Janna"
      }
    },
    {
      "id": "kog-lulu-scaling",
      "name": "Kog'Maw Scaling Shell",
      "summary": "A pure late-game damage version built around range, shields, and front-to-back patience.",
      "bestWhen": "Pick it when your ADC plays hypercarries and lanes can survive without forcing early fights.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Orianna",
        "ADC": "Kog'Maw",
        "Support": "Lulu"
      }
    },
    {
      "id": "protect-aphelios",
      "name": "Weapon Escort",
      "summary": "Aphelios plays around current weapons behind several defensive tools.",
      "bestWhen": "Use it when the ADC can call its weapon and ammunition window.",
      "picks": {
        "Top": "K'Sante",
        "Jungle": "Ivern",
        "Mid": "Seraphine",
        "ADC": "Aphelios",
        "Support": "Milio"
      }
    },
    {
      "id": "protect-zeri",
      "name": "Moving Carry",
      "summary": "Zeri adds a mobile sustained damage route to the protection shell.",
      "bestWhen": "Use it when the ADC can kite without leaving shield range.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Maokai",
        "Mid": "Karma",
        "ADC": "Zeri",
        "Support": "Lulu"
      }
    }
  ],
  "global-pick": [
    {
      "id": "long-range-catch",
      "name": "Long-Range Catch",
      "summary": "Keeps the global pressure but adds more pick threat from fog with Varus and Leona.",
      "bestWhen": "Pick it when the enemy has fragile carries and poor cleanse or spell-shield options.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Nocturne",
        "Mid": "Twisted Fate",
        "ADC": "Varus",
        "Support": "Leona"
      }
    },
    {
      "id": "assassin-collapse",
      "name": "Assassin Collapse",
      "summary": "Turns the pick comp into a higher-damage collapse pattern around Nocturne and Ahri.",
      "bestWhen": "Pick it when your group can track side waves and delete one target before a 5v5 starts.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Nocturne",
        "Mid": "Ahri",
        "ADC": "Ashe",
        "Support": "Nautilus"
      }
    },
    {
      "id": "global-hero-entry",
      "name": "Heroic Arrival",
      "summary": "Galio follows the committed ally with a delayed landing.",
      "bestWhen": "Use it when the team can call the arrival area before committing.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Nocturne",
        "Mid": "Galio",
        "ADC": "Ashe",
        "Support": "Rakan"
      }
    },
    {
      "id": "global-root-chain",
      "name": "Rooted Rotation",
      "summary": "Maokai and Morgana add a more direct catch route around the map threat.",
      "bestWhen": "Use it when the group wants a clearer front line between roams.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Nocturne",
        "Mid": "Twisted Fate",
        "ADC": "Jhin",
        "Support": "Morgana"
      }
    }
  ],
  "siege-net": [
    {
      "id": "double-poke",
      "name": "Double Poke Siege",
      "summary": "More range and poke damage for teams that want to win before the enemy can hard engage.",
      "bestWhen": "Pick it when your carries are comfortable spacing and your team can arrive first.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Lux",
        "ADC": "Ezreal",
        "Support": "Karma"
      }
    },
    {
      "id": "trap-lane-pressure",
      "name": "Trap Lane Pressure",
      "summary": "Maxes out bot-lane tower pressure with Caitlyn plus Lux and a stable frontline.",
      "bestWhen": "Pick it when bot lane can win push and your team wants plates into dragon control.",
      "picks": {
        "Top": "K'Sante",
        "Jungle": "Jarvan IV",
        "Mid": "Orianna",
        "ADC": "Caitlyn",
        "Support": "Lux"
      }
    },
    {
      "id": "siege-artillery",
      "name": "Artillery Siege",
      "summary": "Jayce and Xerath add ranged pressure behind Maokai’s setup.",
      "bestWhen": "Use it when the group can hold a safe firing line.",
      "picks": {
        "Top": "Jayce",
        "Jungle": "Maokai",
        "Mid": "Xerath",
        "ADC": "Caitlyn",
        "Support": "Karma"
      }
    },
    {
      "id": "siege-demolition",
      "name": "Demolition Siege",
      "summary": "Ziggs adds wave and tower pressure after a catch creates space.",
      "bestWhen": "Use it when the team can convert a health advantage into structures.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Sejuani",
        "Mid": "Ziggs",
        "ADC": "Jhin",
        "Support": "Lux"
      }
    }
  ],
  "simple-engage": [
    {
      "id": "extra-forgiving-frontline",
      "name": "Extra Forgiving Frontline",
      "summary": "Keeps simple buttons but adds more tankiness for newer groups learning grouped fights.",
      "bestWhen": "Pick it when your team tends to overstep and needs durability to survive mistakes.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Sejuani",
        "Mid": "Annie",
        "ADC": "Ashe",
        "Support": "Nautilus"
      }
    },
    {
      "id": "beginner-reset-carry",
      "name": "Beginner Reset Carry",
      "summary": "Swaps Ashe control for Jinx cleanup so one good engage can snowball the whole fight.",
      "bestWhen": "Pick it when your ADC is comfortable farming safely and following crowd control.",
      "picks": {
        "Top": "Garen",
        "Jungle": "Amumu",
        "Mid": "Annie",
        "ADC": "Jinx",
        "Support": "Leona"
      }
    },
    {
      "id": "simple-cone-followup",
      "name": "Cone Follow-Up",
      "summary": "Miss Fortune follows a durable and readable opening.",
      "bestWhen": "Use it when the ADC wants an obvious channel cue.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Amumu",
        "Mid": "Annie",
        "ADC": "Miss Fortune",
        "Support": "Nautilus"
      }
    },
    {
      "id": "simple-arrow-line",
      "name": "Arrow Line",
      "summary": "Ashe and Lux supply a ranged target cue before the melee follow-up.",
      "bestWhen": "Use it when the group needs a simpler call from behind the front line.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Xin Zhao",
        "Mid": "Lux",
        "ADC": "Ashe",
        "Support": "Braum"
      }
    }
  ],
  "front-to-back": [
    {
      "id": "aphelios-fortress",
      "name": "Aphelios Fortress",
      "summary": "A harder-scaling front-to-back setup with more late-game carry ceiling.",
      "bestWhen": "Pick it when your ADC can pilot Aphelios and the team will protect formation.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Sejuani",
        "Mid": "Viktor",
        "ADC": "Aphelios",
        "Support": "Lulu"
      }
    },
    {
      "id": "xayah-counter-engage",
      "name": "Xayah Counter-Engage",
      "summary": "Adds safer self-peel and stronger punish against enemy dive attempts.",
      "bestWhen": "Pick it when the enemy has divers but still needs to fight through your frontline.",
      "picks": {
        "Top": "K'Sante",
        "Jungle": "Maokai",
        "Mid": "Orianna",
        "ADC": "Xayah",
        "Support": "Rakan"
      }
    },
    {
      "id": "fortress-braum",
      "name": "Braum Firing Line",
      "summary": "Braum covers direct projectile approaches around the attack window.",
      "bestWhen": "Use it when the group can keep the carries behind the front line.",
      "picks": {
        "Top": "Sion",
        "Jungle": "Maokai",
        "Mid": "Viktor",
        "ADC": "Aphelios",
        "Support": "Braum"
      }
    },
    {
      "id": "fortress-double-shield",
      "name": "Double Shield Fortress",
      "summary": "Ivern and Lulu reinforce a Jinx-centered formation.",
      "bestWhen": "Use it when the team needs repeated protection rather than a second hard entry.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Ivern",
        "Mid": "Seraphine",
        "ADC": "Jinx",
        "Support": "Lulu"
      }
    }
  ],
  "anti-dive": [
    {
      "id": "anti-assassin-hypercarry",
      "name": "Anti-Assassin Hypercarry",
      "summary": "Turns the shelter into a stronger late-game carry shell if your ADC can scale safely.",
      "bestWhen": "Pick it when the enemy has burst threats but not enough sustained damage to kill tanks twice.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Sejuani",
        "Mid": "Lissandra",
        "ADC": "Jinx",
        "Support": "Lulu"
      }
    },
    {
      "id": "disengage-poke",
      "name": "Disengage Poke",
      "summary": "Kites dive with range, slows, and disengage instead of trying to hard force fights.",
      "bestWhen": "Pick it when the enemy engage is predictable and your team can play patiently around cooldowns.",
      "picks": {
        "Top": "Gragas",
        "Jungle": "Maokai",
        "Mid": "Lux",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    },
    {
      "id": "shelter-dash-denial",
      "name": "Dash Denial",
      "summary": "Poppy and Xayah add tools against an approaching dive.",
      "bestWhen": "Use it when the enemy’s important entries include stoppable dashes.",
      "picks": {
        "Top": "Poppy",
        "Jungle": "Maokai",
        "Mid": "Lissandra",
        "ADC": "Xayah",
        "Support": "Braum"
      }
    },
    {
      "id": "shelter-moving-carry",
      "name": "Moving Shelter",
      "summary": "Sivir and Milio support a retreating formation.",
      "bestWhen": "Use it when the team wants a clearer route out before re-entering.",
      "picks": {
        "Top": "Gragas",
        "Jungle": "Sejuani",
        "Mid": "Orianna",
        "ADC": "Sivir",
        "Support": "Milio"
      }
    }
  ],
  "catch-reset": [
    {
      "id": "samira-chain-cc",
      "name": "Samira Chain CC",
      "summary": "A more explosive version that turns one hook or knock-up into a fast all-in.",
      "bestWhen": "Pick it when bot lane wants to fight early and your support can start decisively.",
      "picks": {
        "Top": "Darius",
        "Jungle": "Jarvan IV",
        "Mid": "Ahri",
        "ADC": "Samira",
        "Support": "Nautilus"
      }
    },
    {
      "id": "vi-caitlyn-pick",
      "name": "Vi Caitlyn Pick",
      "summary": "Point-click engage plus trap follow-up makes priority targets easier to lock down.",
      "bestWhen": "Pick it when one enemy carry is the whole game plan and must be removed first.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Vi",
        "Mid": "Ahri",
        "ADC": "Caitlyn",
        "Support": "Morgana"
      }
    },
    {
      "id": "catch-jhin",
      "name": "Marked Target",
      "summary": "Jhin follows a damaged target with a marked-target root.",
      "bestWhen": "Use it when ranged follow-up is more useful than immediate reset attacks.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Elise",
        "Mid": "Ahri",
        "ADC": "Jhin",
        "Support": "Leona"
      }
    },
    {
      "id": "catch-protected-reset",
      "name": "Protected Reset",
      "summary": "Shen and Renata cover a more committed Jinx follow-up.",
      "bestWhen": "Use it when the group can coordinate a realistic takedown window.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Vi",
        "Mid": "Lissandra",
        "ADC": "Jinx",
        "Support": "Renata Glasc"
      }
    }
  ],
  "dive-reset": [
    {
      "id": "yasuo-dive",
      "name": "Knock-Up Dive",
      "summary": "A Yasuo version with several airborne setups for a coordinated backline entry.",
      "bestWhen": "Pick it when your mid likes Yasuo and top or support can reliably start the airborne chain.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Nocturne",
        "Mid": "Yasuo",
        "ADC": "Kai'Sa",
        "Support": "Rakan"
      }
    },
    {
      "id": "vi-galio-lock",
      "name": "Vi Galio Lock",
      "summary": "A direct target entry that concentrates follow-up control on one carry.",
      "bestWhen": "Pick it when the enemy carry has mobility but cannot survive layered single-target engage.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Vi",
        "Mid": "Galio",
        "ADC": "Samira",
        "Support": "Rakan"
      }
    },
    {
      "id": "dive-storm-entry",
      "name": "Storm Entry",
      "summary": "Kennen and Jarvan add a grouped entry for Galio to follow.",
      "bestWhen": "Use it when the team can coordinate the landing area.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Jarvan IV",
        "Mid": "Galio",
        "ADC": "Kai'Sa",
        "Support": "Rell"
      }
    },
    {
      "id": "dive-locke",
      "name": "Shielded Soul Dive",
      "summary": "Locke and Samira commit with Shen and Taric timing around the entry.",
      "bestWhen": "Use it when the damage players can call their attack and Style windows.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Nocturne",
        "Mid": "Locke",
        "ADC": "Samira",
        "Support": "Taric"
      }
    }
  ],
  "one-three-one": [
    {
      "id": "tryndamere-side-pressure",
      "name": "Tryndamere Side Pressure",
      "summary": "A simpler side-lane version that wins through towers, rotations, and forced answers.",
      "bestWhen": "Pick it when your top wants pure side pressure and the team can avoid random mid fights.",
      "picks": {
        "Top": "Tryndamere",
        "Jungle": "Nocturne",
        "Mid": "Twisted Fate",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    },
    {
      "id": "camille-pick-sides",
      "name": "Camille Pick Sides",
      "summary": "Adds stronger side-lane confinement to create clearer catch windows.",
      "bestWhen": "Pick it when the enemy sends one squishy answer to side lanes or lacks cleanse tools.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Nocturne",
        "Mid": "Ahri",
        "ADC": "Ashe",
        "Support": "Morgana"
      }
    },
    {
      "id": "sides-jax",
      "name": "Jax Side Pressure",
      "summary": "Jax threatens a side while Karma and Ivern cover the central group.",
      "bestWhen": "Use it when the group can avoid a fight while its side wave develops.",
      "picks": {
        "Top": "Jax",
        "Jungle": "Ivern",
        "Mid": "Ryze",
        "ADC": "Sivir",
        "Support": "Karma"
      }
    },
    {
      "id": "sides-gwen",
      "name": "One-Side Pressure",
      "summary": "Gwen handles the side threat while the remaining group holds a safer center.",
      "bestWhen": "Use it when the team is more comfortable with one main side lane.",
      "picks": {
        "Top": "Gwen",
        "Jungle": "Maokai",
        "Mid": "Ahri",
        "ADC": "Ezreal",
        "Support": "Bard"
      }
    }
  ],
  "early-skirmish": [
    {
      "id": "xin-draven-tempo",
      "name": "Xin Draven Tempo",
      "summary": "A lower-complexity early brawl setup with direct fights and strong river control.",
      "bestWhen": "Pick it when your jungler wants simple dueling and bot lane can convert early kills.",
      "picks": {
        "Top": "Darius",
        "Jungle": "Xin Zhao",
        "Mid": "Annie",
        "ADC": "Draven",
        "Support": "Nautilus"
      }
    },
    {
      "id": "elise-dive-snowball",
      "name": "Elise Dive Snowball",
      "summary": "A sharper tower-dive version for ending lanes early before scaling comps stabilize.",
      "bestWhen": "Pick it when your group can coordinate stacked waves, dives, and quick resets.",
      "picks": {
        "Top": "Renekton",
        "Jungle": "Elise",
        "Mid": "Ahri",
        "ADC": "Caitlyn",
        "Support": "Leona"
      }
    },
    {
      "id": "early-kalista",
      "name": "Spear Commitment",
      "summary": "Kalista and Nautilus add a committed bot-lane attack window.",
      "bestWhen": "Use it when the bot duo can coordinate attack spacing and an engage call.",
      "picks": {
        "Top": "Renekton",
        "Jungle": "Elise",
        "Mid": "Lissandra",
        "ADC": "Kalista",
        "Support": "Nautilus"
      }
    },
    {
      "id": "early-lucian",
      "name": "Short Trade Tempo",
      "summary": "Lucian and Nami support shorter coordinated trading windows.",
      "bestWhen": "Use it when bot lane can time the buff before the actual damage.",
      "picks": {
        "Top": "Pantheon",
        "Jungle": "Xin Zhao",
        "Mid": "Ahri",
        "ADC": "Lucian",
        "Support": "Nami"
      }
    }
  ],
  "objective-zone": [
    {
      "id": "azir-xayah-zone",
      "name": "Azir Xayah Zone",
      "summary": "More late-game zone control with Azir soldiers and Xayah feathers around objectives.",
      "bestWhen": "Pick it when your team can scale and the enemy must walk into river to contest.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Azir",
        "ADC": "Xayah",
        "Support": "Rakan"
      }
    },
    {
      "id": "anivia-choke-control",
      "name": "Anivia Choke Control",
      "summary": "Locks down narrow entrances with walls, saplings, and layered area denial.",
      "bestWhen": "Pick it when the enemy lacks side pressure and must approach through predictable paths.",
      "picks": {
        "Top": "K'Sante",
        "Jungle": "Maokai",
        "Mid": "Anivia",
        "ADC": "Varus",
        "Support": "Braum"
      }
    },
    {
      "id": "zone-paint",
      "name": "Painted Entrance",
      "summary": "Taliyah and Hwei add several ways to cover a prepared route.",
      "bestWhen": "Use it when the team can arrive before the enemy and choose the right spell.",
      "picks": {
        "Top": "Poppy",
        "Jungle": "Taliyah",
        "Mid": "Hwei",
        "ADC": "Varus",
        "Support": "Zyra"
      }
    },
    {
      "id": "zone-reset-line",
      "name": "Protected Objective Line",
      "summary": "Ivern and Janna give Jinx room behind Viktor’s area pressure.",
      "bestWhen": "Use it when the group wants a safer ranged damage formation.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Ivern",
        "Mid": "Viktor",
        "ADC": "Jinx",
        "Support": "Janna"
      }
    }
  ],
  "catch-and-collapse": [
    {
      "id": "collapse-arrow",
      "name": "Arrow First",
      "summary": "Trades the Jhin follow-up for Ashe’s long-range opening.",
      "bestWhen": "Use it when the team wants the ADC to start catches from safety.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Vi",
        "Mid": "Ahri",
        "ADC": "Ashe",
        "Support": "Leona"
      }
    },
    {
      "id": "collapse-trap",
      "name": "Trap Follow-Up",
      "summary": "Neeko and Caitlyn add root and trap placement after a confirmed catch.",
      "bestWhen": "Use it when bot lane can hold priority and prepare objective entrances.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Elise",
        "Mid": "Neeko",
        "ADC": "Caitlyn",
        "Support": "Morgana"
      }
    },
    {
      "id": "collapse-protected",
      "name": "Protected Charm",
      "summary": "Adds a sturdier front line and ranged shielding around a catch.",
      "bestWhen": "Use it when a fragile dive core would be punished.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Ahri",
        "ADC": "Jhin",
        "Support": "Karma"
      }
    },
    {
      "id": "collapse-encore",
      "name": "Encore Collapse",
      "summary": "Seraphine supplies an area follow-up while Nautilus starts a readable catch.",
      "bestWhen": "Use it when the group prefers objective fights to long side-lane chases.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Vi",
        "Mid": "Twisted Fate",
        "ADC": "Seraphine",
        "Support": "Nautilus"
      }
    }
  ],
  "locke-escort": [
    {
      "id": "locke-frost",
      "name": "Frost Escort",
      "summary": "Adds Sejuani’s melee Frost interaction and Braum’s marked-target attacks.",
      "bestWhen": "Use it when Locke can remain close enough to both front-line partners.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Sejuani",
        "Mid": "Locke",
        "ADC": "Jinx",
        "Support": "Braum"
      }
    },
    {
      "id": "locke-radiance",
      "name": "Radiant Entry",
      "summary": "Taric supplies delayed protection while Maokai sets the target.",
      "bestWhen": "Use it when the group can call the entry before enemy damage arrives.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Locke",
        "ADC": "Ashe",
        "Support": "Taric"
      }
    },
    {
      "id": "locke-bailout",
      "name": "Bailout Window",
      "summary": "Renata supports a committed attack attempt with a conditional rescue.",
      "bestWhen": "Use it when the team can maintain contact with a realistic takedown target.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Ivern",
        "Mid": "Locke",
        "ADC": "Xayah",
        "Support": "Renata Glasc"
      }
    },
    {
      "id": "locke-catch",
      "name": "Nails after the Catch",
      "summary": "Trades some shielding for several clear nail setups.",
      "bestWhen": "Use it when the enemy offers exposed targets that the whole group can reach.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Maokai",
        "Mid": "Locke",
        "ADC": "Jhin",
        "Support": "Nautilus"
      }
    }
  ],
  "knockup-relay": [
    {
      "id": "relay-jinx",
      "name": "Ranged Cleanup",
      "summary": "Jinx supplies a ranged damage option behind the airborne core.",
      "bestWhen": "Use it when a second melee carry would make the team too committed.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Diana",
        "Mid": "Yasuo",
        "ADC": "Jinx",
        "Support": "Rakan"
      }
    },
    {
      "id": "relay-gragas",
      "name": "Gragas Delivery",
      "summary": "Gragas adds a flexible entry and disengage angle.",
      "bestWhen": "Use it when the jungler is comfortable choosing displacement directions.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Gragas",
        "Mid": "Yasuo",
        "ADC": "Samira",
        "Support": "Alistar"
      }
    },
    {
      "id": "relay-orianna",
      "name": "Ball Relay",
      "summary": "Orianna replaces Yasuo for a Ball-centered follow-up.",
      "bestWhen": "Use it when the Mid player prefers a ranged mage and can track the carrier.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Diana",
        "Mid": "Orianna",
        "ADC": "Xayah",
        "Support": "Rakan"
      }
    },
    {
      "id": "relay-frontline",
      "name": "Patient Relay",
      "summary": "Sejuani and Ornn add a sturdier approach around Yasuo.",
      "bestWhen": "Use it when the team needs more time to set up before committing.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Sejuani",
        "Mid": "Yasuo",
        "ADC": "Ashe",
        "Support": "Alistar"
      }
    }
  ],
  "sustain-kite": [
    {
      "id": "sustain-lucian",
      "name": "Short Trade Sustain",
      "summary": "Lucian uses shields for shorter passive-driven trades.",
      "bestWhen": "Use it when the bot player prefers immediate trading to a long scaling lane.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Ivern",
        "Mid": "Karma",
        "ADC": "Lucian",
        "Support": "Milio"
      }
    },
    {
      "id": "sustain-kog",
      "name": "Stationary Carry Shell",
      "summary": "Kog’Maw and Lulu trade mobility for a protected attack window.",
      "bestWhen": "Use it when the group can hold a formation around one immobile carry.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Ivern",
        "Mid": "Seraphine",
        "ADC": "Kog'Maw",
        "Support": "Lulu"
      }
    },
    {
      "id": "sustain-xayah",
      "name": "Counter-Entry Sustain",
      "summary": "Xayah and Janna preserve a defensive damage route.",
      "bestWhen": "Use it when the enemy has divers that must cross the team.",
      "picks": {
        "Top": "Gwen",
        "Jungle": "Maokai",
        "Mid": "Karma",
        "ADC": "Xayah",
        "Support": "Janna"
      }
    },
    {
      "id": "sustain-aphelios",
      "name": "Weapon Window",
      "summary": "Aphelios plays around current weapons behind several shields.",
      "bestWhen": "Use it when the ADC can call useful weapon and ammunition windows.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Ivern",
        "Mid": "Orianna",
        "ADC": "Aphelios",
        "Support": "Milio"
      }
    }
  ],
  "artillery-screen": [
    {
      "id": "artillery-hwei",
      "name": "Painted Choke",
      "summary": "Hwei adds several area-control choices around the firing line.",
      "bestWhen": "Use it when the Mid player can select the right spell for each approach.",
      "picks": {
        "Top": "Jayce",
        "Jungle": "Maokai",
        "Mid": "Hwei",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    },
    {
      "id": "artillery-varus",
      "name": "Arrow Battery",
      "summary": "Varus adds another ranged spell line and a root opening.",
      "bestWhen": "Use it when the ADC is comfortable giving up Ezreal’s escape.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Xerath",
        "ADC": "Varus",
        "Support": "Karma"
      }
    },
    {
      "id": "artillery-lux",
      "name": "Binding Battery",
      "summary": "Lux adds a clear catch cue alongside Caitlyn’s trap setup.",
      "bestWhen": "Use it when bot lane can establish the area before enemies arrive.",
      "picks": {
        "Top": "Jayce",
        "Jungle": "Gragas",
        "Mid": "Lux",
        "ADC": "Caitlyn",
        "Support": "Morgana"
      }
    },
    {
      "id": "artillery-ziggs",
      "name": "Tower Battery",
      "summary": "Ziggs adds wave and tower pressure after the poke creates space.",
      "bestWhen": "Use it when the group can convert health advantages into structures.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Ziggs",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    }
  ],
  "ranged-tempo": [
    {
      "id": "tempo-frontline",
      "name": "Frontline Tempo",
      "summary": "A tank top and Maokai make the setup less fragile.",
      "bestWhen": "Use it when the group needs a safer objective approach.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Hwei",
        "ADC": "Caitlyn",
        "Support": "Lux"
      }
    },
    {
      "id": "tempo-draven",
      "name": "Cash-In Tempo",
      "summary": "Draven and Nautilus turn the bot lane toward direct fighting.",
      "bestWhen": "Use it when bot lane can coordinate its early attack windows.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Elise",
        "Mid": "Ahri",
        "ADC": "Draven",
        "Support": "Nautilus"
      }
    },
    {
      "id": "tempo-jayce",
      "name": "Two Siege Lanes",
      "summary": "Jayce and Lux push the composition further toward ranged pressure.",
      "bestWhen": "Use it when the team can protect two vulnerable ranged lanes.",
      "picks": {
        "Top": "Jayce",
        "Jungle": "Elise",
        "Mid": "Lux",
        "ADC": "Caitlyn",
        "Support": "Morgana"
      }
    },
    {
      "id": "tempo-safe",
      "name": "Safe Reset Tempo",
      "summary": "Ezreal and Karma add a more forgiving route out after the first trade.",
      "bestWhen": "Use it when reliable retreat matters more than maximum tower pressure.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Maokai",
        "Mid": "Hwei",
        "ADC": "Ezreal",
        "Support": "Karma"
      }
    }
  ],
  "isolation-hunters": [
    {
      "id": "hunters-charm",
      "name": "Charm Hunters",
      "summary": "Ahri trades LeBlanc’s chain route for a clear Charm cue.",
      "bestWhen": "Use it when the group wants a more readable first stop.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Kha'Zix",
        "Mid": "Ahri",
        "ADC": "Kai'Sa",
        "Support": "Pyke"
      }
    },
    {
      "id": "hunters-spear",
      "name": "Spear Hunters",
      "summary": "Nidalee adds ranged damage before a possible close follow-up.",
      "bestWhen": "Use it when the jungler can land spears without forcing a cougar entry.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Nidalee",
        "Mid": "Ahri",
        "ADC": "Jhin",
        "Support": "Morgana"
      }
    },
    {
      "id": "hunters-protected",
      "name": "Protected Hunt",
      "summary": "Shen and Janna keep a stronger route out of a failed catch.",
      "bestWhen": "Use it when the enemy can turn quickly after the first entry.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Kha'Zix",
        "Mid": "Ahri",
        "ADC": "Ashe",
        "Support": "Janna"
      }
    },
    {
      "id": "hunters-root",
      "name": "Root and Volley",
      "summary": "Elise and Varus add another controlled ranged catch route.",
      "bestWhen": "Use it when the group prefers a stopped target to a long flank.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Elise",
        "Mid": "LeBlanc",
        "ADC": "Varus",
        "Support": "Pyke"
      }
    }
  ],
  "tank-breakers": [
    {
      "id": "breakers-tank-shell",
      "name": "Tank Shell",
      "summary": "Ornn and Lulu exchange Gwen’s side damage for a steadier backline shell.",
      "bestWhen": "Use it when protecting Kog’Maw matters more than a second melee threat.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Vi",
        "Mid": "Cassiopeia",
        "ADC": "Kog'Maw",
        "Support": "Lulu"
      }
    },
    {
      "id": "breakers-vayne",
      "name": "Mobile Three-Hit",
      "summary": "Vayne offers a different attack pattern and short repositioning tool.",
      "bestWhen": "Use it when the ADC is comfortable maintaining one target for Silver Bolts.",
      "picks": {
        "Top": "Gwen",
        "Jungle": "Maokai",
        "Mid": "Cassiopeia",
        "ADC": "Vayne",
        "Support": "Braum"
      }
    },
    {
      "id": "breakers-varus",
      "name": "Blight Window",
      "summary": "Varus adds Blight-based follow-up and a root opening.",
      "bestWhen": "Use it when the ADC can manage attack stacks and the chosen build’s range.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Vi",
        "Mid": "Cassiopeia",
        "ADC": "Varus",
        "Support": "Lulu"
      }
    },
    {
      "id": "breakers-azir",
      "name": "Soldier Line",
      "summary": "Azir trades the poison sequence for soldier positioning.",
      "bestWhen": "Use it when Mid prefers a ranged formation and can keep soldiers in the fight.",
      "picks": {
        "Top": "Gwen",
        "Jungle": "Sejuani",
        "Mid": "Azir",
        "ADC": "Kog'Maw",
        "Support": "Braum"
      }
    }
  ],
  "duelist-rotation": [
    {
      "id": "duelist-fiora",
      "name": "Vital Pressure",
      "summary": "Fiora replaces Jax with a vital-based side-lane plan.",
      "bestWhen": "Use it when Top knows the matchup and the team can buy time.",
      "picks": {
        "Top": "Fiora",
        "Jungle": "Nocturne",
        "Mid": "Ryze",
        "ADC": "Ezreal",
        "Support": "Bard"
      }
    },
    {
      "id": "duelist-global",
      "name": "Global Cover",
      "summary": "Shen and Twisted Fate add more ways to answer a map play.",
      "bestWhen": "Use it when the group prefers coordinated arrivals to isolated duels.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Nocturne",
        "Mid": "Twisted Fate",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    },
    {
      "id": "duelist-camille",
      "name": "Confined Catch",
      "summary": "Camille and Ahri turn side pressure toward a short catch.",
      "bestWhen": "Use it when an exposed side-lane answer can be reached by both damage players.",
      "picks": {
        "Top": "Camille",
        "Jungle": "Nocturne",
        "Mid": "Ahri",
        "ADC": "Ashe",
        "Support": "Morgana"
      }
    },
    {
      "id": "duelist-safer-mid",
      "name": "Safer Middle Group",
      "summary": "Maokai and Karma give the central group a sturdier retreat.",
      "bestWhen": "Use it when the team is losing too much before the side wave matters.",
      "picks": {
        "Top": "Jax",
        "Jungle": "Maokai",
        "Mid": "Karma",
        "ADC": "Ezreal",
        "Support": "Janna"
      }
    }
  ],
  "fog-ambush": [
    {
      "id": "fog-frontline",
      "name": "Frontline Ambush",
      "summary": "Maokai offers a more durable approach around the hidden entry.",
      "bestWhen": "Use it when the enemy can catch Kennen before the flank is ready.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Fiddlesticks",
        "Mid": "Neeko",
        "ADC": "Miss Fortune",
        "Support": "Rell"
      }
    },
    {
      "id": "fog-ball",
      "name": "Ball Ambush",
      "summary": "Orianna adds Ball placement and a timed Shockwave follow-up.",
      "bestWhen": "Use it when Mid can track the carrier’s position during entry.",
      "picks": {
        "Top": "Malphite",
        "Jungle": "Fiddlesticks",
        "Mid": "Orianna",
        "ADC": "Miss Fortune",
        "Support": "Rakan"
      }
    },
    {
      "id": "fog-darkness",
      "name": "Darkness Entry",
      "summary": "Nocturne replaces the hidden channel with a committed target approach.",
      "bestWhen": "Use it when the team can identify one reachable priority target.",
      "picks": {
        "Top": "Kennen",
        "Jungle": "Nocturne",
        "Mid": "Neeko",
        "ADC": "Kai'Sa",
        "Support": "Rell"
      }
    },
    {
      "id": "fog-encore",
      "name": "Encore Ambush",
      "summary": "Seraphine adds a ranged charm and another area follow-up.",
      "bestWhen": "Use it when the group wants a clearer ranged cue before committing.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Fiddlesticks",
        "Mid": "Neeko",
        "ADC": "Seraphine",
        "Support": "Rakan"
      }
    }
  ],
  "terrain-traps": [
    {
      "id": "terrain-maokai",
      "name": "Rooted Entrance",
      "summary": "Maokai trades dash interruption for a targeted root and durable approach.",
      "bestWhen": "Use it when a simpler catch is more useful than a specific dash denial.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Taliyah",
        "Mid": "Anivia",
        "ADC": "Varus",
        "Support": "Braum"
      }
    },
    {
      "id": "terrain-traps",
      "name": "Trap Corridor",
      "summary": "Caitlyn and Lux add another trap-and-binding route.",
      "bestWhen": "Use it when the team can establish a firing line before enemies enter.",
      "picks": {
        "Top": "Poppy",
        "Jungle": "Maokai",
        "Mid": "Anivia",
        "ADC": "Caitlyn",
        "Support": "Lux"
      }
    },
    {
      "id": "terrain-rumble",
      "name": "Burning Route",
      "summary": "Rumble adds a burning retreat line instead of Anivia’s wall and storm.",
      "bestWhen": "Use it when the enemy must cross a predictable corridor.",
      "picks": {
        "Top": "Poppy",
        "Jungle": "Taliyah",
        "Mid": "Rumble",
        "ADC": "Jhin",
        "Support": "Zyra"
      }
    },
    {
      "id": "terrain-soldiers",
      "name": "Soldier Perimeter",
      "summary": "Azir and Xayah defend a prepared soldier-and-feather area.",
      "bestWhen": "Use it when the carries are comfortable maintaining their own zone positions.",
      "picks": {
        "Top": "Ornn",
        "Jungle": "Maokai",
        "Mid": "Azir",
        "ADC": "Xayah",
        "Support": "Braum"
      }
    }
  ],
  "reset-skirmish": [
    {
      "id": "reset-jinx",
      "name": "Ranged Reset",
      "summary": "Jinx supplies a ranged takedown follow-up behind Maokai’s setup.",
      "bestWhen": "Use it when the group needs a clearer front-to-back formation.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Viego",
        "Mid": "Ahri",
        "ADC": "Jinx",
        "Support": "Seraphine"
      }
    },
    {
      "id": "reset-locke",
      "name": "Soul Follow-Up",
      "summary": "Locke trades Charm for a protected attack commitment.",
      "bestWhen": "Use it when Mid wants Locke and the group can time shields before his entry.",
      "picks": {
        "Top": "Shen",
        "Jungle": "Viego",
        "Mid": "Locke",
        "ADC": "Tristana",
        "Support": "Lulu"
      }
    },
    {
      "id": "reset-katarina",
      "name": "Dagger Follow-Up",
      "summary": "Katarina adds a close-range dagger route with a higher interruption burden.",
      "bestWhen": "Use it when the Mid player knows when the enemy’s stops have been spent.",
      "picks": {
        "Top": "Maokai",
        "Jungle": "Viego",
        "Mid": "Katarina",
        "ADC": "Xayah",
        "Support": "Rakan"
      }
    },
    {
      "id": "reset-renata",
      "name": "Bailout Follow-Up",
      "summary": "Renata adds a conditional rescue around the real takedown window.",
      "bestWhen": "Use it when the team can keep attacking a reachable target through the delay.",
      "picks": {
        "Top": "Aatrox",
        "Jungle": "Viego",
        "Mid": "Ahri",
        "ADC": "Tristana",
        "Support": "Renata Glasc"
      }
    }
  ]
};

const favoriteCompProfiles = [
  {
    "id": "balanced",
    "name": "Balanced",
    "description": "Covers the basic needs without leaning too hard into one plan.",
    "weights": {
      "engage": 1,
      "frontline": 1.1,
      "damage": 1.1,
      "pick": 0.8,
      "poke": 0.7,
      "peel": 1,
      "scaling": 0.9
    },
    "tags": []
  },
  {
    "id": "teamfight",
    "name": "Teamfight",
    "description": "Adds reliable initiation and area damage for grouped objective fights.",
    "weights": {
      "engage": 1.5,
      "frontline": 1.2,
      "damage": 1.2,
      "pick": 0.6,
      "poke": 0.5,
      "peel": 0.8,
      "scaling": 0.9
    },
    "tags": [
      "engage",
      "wombo",
      "aoe",
      "lockdown"
    ]
  },
  {
    "id": "protect",
    "name": "Safe Scaling",
    "description": "Builds a sturdier formation with peel and late-game insurance.",
    "weights": {
      "engage": 0.7,
      "frontline": 1.25,
      "damage": 0.9,
      "pick": 0.5,
      "poke": 0.6,
      "peel": 1.55,
      "scaling": 1.35
    },
    "tags": [
      "peel",
      "shield",
      "frontline",
      "scaling",
      "disengage"
    ]
  }
];

const squadStyleProfiles = {
  "wombo-combo": {
    "goal": "teamfight",
    "plan": "Start with crowd control, then layer area damage while enemies are grouped."
  },
  "protect-jinx": {
    "goal": "protect",
    "plan": "Keep the carries behind a frontline. Save shields and control for anyone diving them."
  },
  "global-pick": {
    "goal": "pick",
    "plan": "Find an isolated enemy, arrive together, then turn the catch into an objective."
  },
  "siege-net": {
    "goal": "pick",
    "plan": "Push first, chip enemies from range, and use catches to open a safe path to towers."
  },
  "simple-engage": {
    "goal": "teamfight",
    "plan": "Follow one clear engage call. Chain control on the same target and move to an objective."
  },
  "front-to-back": {
    "goal": "protect",
    "plan": "Let the frontline hold space while the carries hit the nearest safe target."
  },
  "anti-dive": {
    "goal": "protect",
    "plan": "Hold your defensive spells. Stop the enemy dive, then punish their spent cooldowns."
  },
  "catch-reset": {
    "goal": "pick",
    "plan": "Catch one enemy, focus them together, then use the opening to keep the fight moving."
  },
  "dive-reset": {
    "goal": "early",
    "plan": "Choose one backline target and enter together. Keep enough protection for your follow-up damage."
  },
  "one-three-one": {
    "goal": "scaling",
    "plan": "Pressure side lanes while the middle group clears safely. Collapse when an enemy overcommits."
  },
  "early-skirmish": {
    "goal": "early",
    "plan": "Move with lane priority, take small fights together, and spend the lead on objectives."
  },
  "objective-zone": {
    "goal": "teamfight",
    "plan": "Arrive early, control the entrances, and make enemies walk into your damage and crowd control."
  },
  "catch-and-collapse": {
    "goal": "pick",
    "plan": "A catch only helps when the damage players are in range to follow."
  },
  "locke-escort": {
    "goal": "protect",
    "plan": "Protection should cover the real attack window, not arrive after it ends."
  },
  "knockup-relay": {
    "goal": "teamfight",
    "plan": "A stun or slow alone does not replace the airborne condition."
  },
  "sustain-kite": {
    "goal": "protect",
    "plan": "Only extend the trade while the next protection window and escape route remain available."
  },
  "artillery-screen": {
    "goal": "pick",
    "plan": "Range is useful only while the team can still retreat."
  },
  "ranged-tempo": {
    "goal": "early",
    "plan": "Spend lane priority on a prepared area, not an unplanned dive."
  },
  "isolation-hunters": {
    "goal": "pick",
    "plan": "If the enemy regroups before the damage lands, reset the hunt."
  },
  "tank-breakers": {
    "goal": "scaling",
    "plan": "Repeated damage needs repeated access to the target."
  },
  "duelist-rotation": {
    "goal": "scaling",
    "plan": "Side pressure works only while the central group can stay alive."
  },
  "fog-ambush": {
    "goal": "teamfight",
    "plan": "The setup begins with vision, before the first damage spell."
  },
  "terrain-traps": {
    "goal": "teamfight",
    "plan": "Your terrain must restrict the enemy more than it restricts your own team."
  },
  "reset-skirmish": {
    "goal": "early",
    "plan": "A reset is a new decision, not an instruction to keep diving."
  }
};
