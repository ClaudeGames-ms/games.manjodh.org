# Replay hooks: the "kick" behind "one more run" (16 Dec 2026)

Prepared for Manjodh. Evidence quality is marked: **[S]** sourced, **[T]** third-party or secondary figure, **[E]** my estimate or inference.

## The answer

The kick is not one mechanic. It is a loop: a **short run**, a **visible measure of how well you did** (score, crowd size, combo), a **near-miss or "almost" feeling** at the end, and a **concrete next step** (upgrade, unlock, personal best) that makes the next run feel better before it starts. Games that stack growth, risk-reward and a visible next unlock (Mob Control, Hill Climb Racing, Vampire Survivors-likes, Block Blast) dominate download and engagement charts. Games that give the player one fixed skill test with no escalation (a timing pour, a daily logic puzzle) do not. Shaadi Dash had growth, risk and escalation. Seating and Golgappa Rush had none of the three **[E]**. Desi Trucker already has the skeleton (near-miss combo, docking stars, truck payment, truck-art unlocks). The gap is making each run end on a visible "almost", and making the next unlock obvious at the moment of failure.

Evidence is thin on per-game retention: publishers rarely release it, and the numbers below are mostly installs and third-party estimates. The mechanism evidence (psychology, GDC talks) is stronger than the per-game numbers.

## Benchmarks for context

Pooled mobile medians (GameAnalytics 2025): D1 about 22%, D7 about 3.4-3.9%, D30 about 0.7-0.8%; top 10% reach roughly D1 40%, D7 12%, D30 4% **[T]**. Hyper-casual, per Mistplay as relayed by Segwise: D1 29.3%, D7 5.9%, D30 1.4% **[T]** ([GameAnalytics summary](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game), [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies)). Sources disagree, so treat them as ranges. A browser game has no install funnel, so D1 is mostly a "comes back via bookmark or share" number; these are a loose target only.

## Top replay games: hook and numbers

| Game | The replay hook | Numbers (and confidence) |
|---|---|---|
| Traffic Rider / Traffic Racer | Close-pass bonus above 100 km/h, opposite-lane and wheelie bonuses pay score and cash, which buys bikes | 100M+ installs each-ish ([AppBrain](https://www.appbrain.com/dev/skgames/), [App Store](https://apps.apple.com/tr/app/traffic-rider/id951744068?l=tr)) **[T]**. No chained combo documented; only separate bonuses |
| Hill Climb Racing 1/2 | Two-button physics, fuel runs out, coins buy engine/tires, so each run goes visibly farther | 100M downloads by Oct 2013; 2.5B installs across the series ([Wikipedia](https://www.wikipedia.org/wiki/Hill_Climb_Racing), [PocketGamer.biz](https://www.pocketgamer.biz/fingersoft-otto-simola-hill-climb-racing-2-10-years/)) **[S/T]**. "One more run" framing is my inference |
| Indian Bikes Driving 3D | Free-roam sandbox, cheat codes spawn bikes, cars, helicopters (discovery plus comedy) | "100M+ downloads" claimed by guide sites only ([Croma](https://www.croma.com/unboxed/indian-bike-driving-3d-cheat-codes), [Escapist](https://www.escapistmagazine.com/indian-bikes-driving-3d-codes/)) **[T, weak]**; codes vary by list |
| Subway Surfers | Endless run, instant restart, near-miss dodging, collections | 4B downloads, 20M+ DAU, 150M MAU (SYBO, March 2023) ([PocketGamer.biz](https://www.pocketgamer.biz/subway-surfers-hits-4bn-downloads/)) **[S]**. Missions/streaks not confirmed in my sources |
| Mob Control | Shoot through multiplier gates to grow a crowd, crush enemy bases | $200M+ annual run-rate (Voodoo, [source](https://voodoo.io/news/inside-voodoo-s-hit-the-story-of-mob-control-s-200m-rise)) **[S]**; 300M+ installs from an analytics blog ([Udonis](https://www.blog.udonis.co/mobile-marketing/mobile-games/mob-control)) **[T]**. Voodoo credits adding a casual-style metagame ([PocketGamer.biz](https://www.pocketgamer.biz/comment-and-opinion/79857/mob-control-hybridising-a-hypercasual-hit/)) |
| Count Masters | Crowd runner, gates multiply the group | Installs conflict: 35.8M vs 100M+ listings ([App Store](https://apps.apple.com/app/id1568245971)) **[T, weak]** |
| Hole.io | Swallow objects, grow the hole, bigger hole eats bigger things | 100M+ downloads listed ([Wikipedia](https://en.wikipedia.org/wiki/Hole.io)) **[T]** |
| Block Blast | Place three pieces, clear lines, combo streaks; game ends when no space | #1 downloaded game 2024 and 2025; studio claims 70M DAU, trackers show about 35M; D1/D7/D30 reported as 26.7/13.4/7.1 in one source and 26.1/4.1/1.1 in another ([Mobilegamer.biz](https://mobilegamer.biz/block-blast-maker-hungry-studio-a-b-tested-its-way-to-the-top-of-the-charts/), [Udonis](https://www.blog.udonis.co/statistics/block-blast)) **[T, conflicting]**. Heavy paid acquisition and A/B tested ads |
| Vampire Survivors-likes | 15-30 min runs, auto-attack, builds form in minutes, chest-opening slot-machine reveal, meta unlocks so failed runs still pay | No sales total found. Megabonk sold 1M in two weeks ([Notebookcheck](https://www.notebookcheck.net/Vampire-Survivors-esque-indie-Reverse-Bullet-Hell-Game-Megabonk-Sells-1-Million-Copies-in-Just-Two-Weeks.1132354.0.html)) **[T]** |
| Pizza Ready / My Perfect Hotel (arcade idle) | You physically carry items, each upgrade is visible in the scene, income compounds | Pizza Ready 263M lifetime downloads (H1 2025 report, Supercent, not Voodoo); My Perfect Hotel 50M+ ([MAF](https://maf.ad/en/blog/arcade-idle-genre/), [Udonis](https://blog.udonis.co/mobile-marketing/mobile-games/my-perfect-hotel)) **[T]**. No retention data found |
| Bus Simulator Indonesia | Players make and share custom liveries (PNG upload in the garage) | Active community livery scene ([VCGamers](https://www.vcgamers.com/news/en/livery-bus-simulator)); no download or retention numbers found **[evidence thin]** |
| Stumble Guys, Smash Karts, Drive Mad / Moto X3M | Physics comedy, instant restart, short sessions | **Not researched** within budget; no figures |

## Mechanism catalogue

1. **Near-miss and risk-reward multipliers.** Clark et al. (2009, Neuron) found slot-machine near-misses were rated less pleasant than full misses yet raised the urge to keep playing, activated win-related striatum and insula, and worked more strongly when the player felt in control ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2658737), [Cambridge](https://cam.ac.uk/node/25799)). Small study (15 people) but replicated in regular gamblers. For games: the control caveat matters. A near-miss you earned by skill (a close pass) is the safest version.
2. **"Almost won" loss framing.** Same research: the end screen should show how close you were ("42 m short of your best", "one star away") rather than just "game over". Applies to score thresholds and unlock bars.
3. **Visible next unlock / goal gradient.** Effort accelerates as a goal nears (Kivetz et al. 2006, café loyalty cards) and pre-filled progress raises completion, 34% vs 19% in a car-wash field test (Nunes and Drèze 2006) ([Columbia](https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf), [USC](https://msbfile03.usc.edu/digitalmeasures/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf)). These are marketing studies, not games; transfer is my inference. Practical: always show a bar to the next thing, and start it partly full.
4. **Short runs, instant restart.** "The faster a player can get back into the action after a loss, the more likely they go for one more run" ([G2A roundup](https://www.g2a.com/news/features/20-best-one-more-run-games-endless-replayability/)) **[T, weak source]**. Vampire Survivors-likes and Subway Surfers both rely on it. Zero loading, one-tap retry.
5. **Upgrade loops that make the next run measurably better.** Hill Climb Racing's fuel/engine/coins loop; roguelite meta progression where even failed runs pay out. Caveat: meta progression that trivialises skill is criticised by players ([bugnet](https://bugnet.io/blog/how-to-design-a-roguelite-meta-progression)).
6. **Growth fantasy.** Mob Control, Count Masters, Hole.io: you start small and the screen fills with your success. The visible growth is the reward. Evidence is commercial (installs and revenue) rather than experimental.
7. **Variable rewards and loot.** Chest openings in Vampire Survivors are explicitly compared to gacha reveals ([Epic](https://store.epicgames.com/news/vampire-survivors-built-genre-autoshooter-bullet-heaven)). Unpredictable payout size is the classic variable-ratio driver.
8. **Juice / game feel.** Screenshake, particles, sound, haptics make an identical action feel better ("Juice it or Lose it", GDC Europe 2012; Vlambeer's "Art of Screenshake", 2013) ([GDC Vault](https://gdcvault.com/play/1016789/Juice-It-or-Lose)). Block Blast credits sound and haptics ([Udonis](https://www.blog.udonis.co/statistics/block-blast)).
9. **Physics comedy and destruction.** Ragdoll crashes make failure entertaining, so restart feels like "watch that again". Supported by game popularity (Hill Climb, Moto X3M) but I found no formal source **[E]**.
10. **Emergent chaos from systemic NPCs.** NPCs that interact with each other and with you create stories no level designer wrote (Indian Bikes Driving 3D's sandbox; Traffic Rider's traffic). **[E]**, no source.
11. **Cosmetics and self-expression.** Bus Simulator Indonesia's livery sharing makes the vehicle yours and creates a user-generated content economy. Thin evidence on retention effect.
12. **Streaks and score-chase.** Streaks (daily rewards) and personal bests give a reason to return daily. No sources found in this pass; widely used, effect size unverified **[evidence thin]**.

**Why timing and puzzle games feel boring in comparison [E]:** low agency (one input, one correct answer), no escalation (round 10 equals round 1), no growth (nothing visible accumulates), no surprise (no variance in outcomes). Block Blast avoids this because pieces are random, combos escalate, and the board state is yours.

## Diagnosis: Shaadi Dash vs Seating vs Golgappa Rush [E]

| Mechanism | Shaadi Dash | Rishtedaar Seating | Golgappa Rush |
|---|---|---|---|
| Growth fantasy | Mob grows with every relative | None | None |
| Risk-reward | Grab shagun near relatives versus getting caught | None | One timing window |
| Escalation | More relatives, bigger mob, harder routes | Same puzzle shape daily | Same pour each round |
| Agency | Continuous steering | One-shot placement | One input (hold/release) |
| Instant restart / short run | Yes | Daily, one attempt | Short but static |
| Surprise / emergent | Mob behaviour varies | Deterministic | Deterministic |
| Next unlock visible | Weak (add one) | No | No |

Shaadi Dash combines growth, risk and continuous control, the same triad as Mob Control and Count Masters. The other two test the same skill once at a fixed difficulty with no accumulating state. A daily puzzle also removes "one more run" by design (one attempt per day), so it is unfit for this hook; it needs a streak or share hook instead. Note this is a retrospective inference from your own play impressions, not measured data.

## Checklist for Desi Trucker, most impactful first

Each is browser-friendly (TypeScript, Canvas or Three.js).

1. **End-of-run "almost" screen.** Show the run result against your personal best and the next truck-art or truck-payment threshold ("Rs 340 short of the Jingle Bell kit"). Needs one results panel and localStorage.
2. **Always-visible next-unlock bar, pre-filled.** On the HUD and results screen, show progress to the next unlock; give a first-run head start (endowed progress).
3. **Retry in one tap, under one second.** Reset state in place, no reload, no menu. Keep runs 60-120 s.
4. **Near-miss combo that decays, not resets.** Close pass at speed raises a multiplier; it bleeds over about 3 s. Rendered as a big on-screen counter plus a pitch-rising sound.
5. **Make each upgrade measurable next run.** Tangible effects: fuel +20%, handling, brake. Show the old and new number on the upgrade screen. Cap at 4-5 stats to keep it readable.
6. **Truck payment as a rising stake.** The EMI is the "risk" that raises each run's meaning. Show "this run covers 62% of this week's EMI" as the goal gradient.
7. **Juice pass on the near-miss and docking moments.** Camera shake, whoosh sound, horn honk, star pop, slow-mo 80 ms on a very close pass. A day of work, large feel gain.
8. **Truck-art unlock ceremony with variable reward.** Random pick among a few designs on level-up (chest-style reveal), plus a live preview of the truck.
9. **Systemic NPC chaos.** Autos, buses and cows that react to each other and to your horn so no two runs match. Moderate cost.
10. **Daily streak with a small bonus plus a shareable score card.** Low effort; effect size unverified, so keep it light.

## Six new desi game concepts (original genre-level ideas)

Build size is an estimate **[E]**: S = a few days, M = 1-2 weeks, L = 3+ weeks of solo work.

1. **Chai Tapri Tycoon** (idle-arcade). *Pitch:* you run a roadside tea stall and drag between stove, cups and customers; it grows into a chain.
   - Core loop: carry cups, serve a queue, collect cash, buy the next visible stall upgrade (more stoves, a helper, a bench).
   - Kick: visible next unlock, upgrade loop, growth fantasy.
   - Comparable: Pizza Ready, 263M lifetime downloads **[T]** (arcade idle genre; no retention data found).
   - 2D Canvas; Size: M.
2. **Jugaad Hill Climb** (physics). *Pitch:* drive a patched-up tractor or tempo over broken village roads, with fuel as the clock.
   - Core loop: drive until fuel out, collect cash, upgrade engine/tyres/jugaad parts, go farther.
   - Kick: physics comedy, upgrade loop, score-chase.
   - Comparable: Hill Climb Racing, 2.5B series installs **[S/T]**.
   - 2D Canvas with simple custom physics; Size: M.
3. **Kabaadi Hole** (growth). *Pitch:* you are a sinkhole in a scrap market; swallow rickshaw parts, then whole stalls.
   - Core loop: 90 s timer, swallow things smaller than you, grow, finish with a size rank, upgrade speed/start size.
   - Kick: growth fantasy, short runs with instant restart, visible next unlock.
   - Comparable: Hole.io, 100M+ downloads listed **[T]**.
   - Three.js top-down or 2D; Size: S-M.
4. **Akhara Survivors** (auto-battler). *Pitch:* a pehelwan auto-fights waves in a mela; pick one of three upgrades each level.
   - Core loop: 5-8 min run, collect XP, choose upgrades, open a loot chest, evolve a move; coins unlock new wrestlers.
   - Kick: variable rewards, short runs with meta unlocks, emergent chaos from swarms.
   - Comparable: Megabonk, 1M copies in two weeks **[T]**; Vampire Survivors has no total in my sources.
   - 2D Canvas (many sprites, needs pooling); Size: L.
5. **Auto Rickshaw Surfer** (lane dodger). *Pitch:* thread a rickshaw through Delhi traffic to reach passengers fast.
   - Core loop: dodge in three lanes, near-miss adds tip multiplier, pick up passengers, upgrade horn/shocks, daily route streak.
   - Kick: near-miss multiplier, short runs, streaks. Share a vehicle theme with Desi Trucker, but different camera and scale.
   - Comparable: Subway Surfers, 4B downloads, 20M+ DAU **[S]**; Traffic Rider 100M+ **[T]**.
   - 2.5D Canvas or Three.js; Size: M.
6. **Rangoli Blast** (puzzle with escalation). *Pitch:* fit pieces into a rangoli grid; each cleared line lights a colour and a festival-lamp combo meter.
   - Core loop: place three pieces, clear lines, chain combos, chase high score; unlock new rangoli themes.
   - Kick: score-chase, escalating combos, variable (random) pieces.
   - Comparable: Block Blast, #1 downloads 2024-25 **[T]**, retention figures conflict.
   - 2D Canvas; Size: S.

## Where the evidence is thin

- Per-game retention for nearly everything here (publishers do not release it); Stumble Guys, Smash Karts, Drive Mad and Moto X3M were not researched.
- Install counts are mostly from listings and analytics blogs and some conflict (Count Masters, Block Blast).
- Physics comedy, systemic NPC chaos, cosmetics and streaks have no formal source here; they are my inference from game popularity.
- The goal-gradient and near-miss studies come from loyalty cards and slot machines, not casual games. The diagnosis of Shaadi Dash vs the other two is my reading, not tested.
- Deconstructor of Fun was not located in this pass, though it is the right place to look next for hybrid-casual breakdowns.
