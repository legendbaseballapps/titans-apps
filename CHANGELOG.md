# Legend Titans apps — change log

What changed, in what version, for all three iPad apps.

Two jobs, so every entry has two parts:

- **The headline** — one line you can read out, text to the staff, or paste into a group chat.
- **The detail** — what actually changed, for when something behaves differently than you remember.

**Where to find a version:** it's printed in each app's header, right after the app name. If it
shows two numbers in amber (`v23 ≠ v21`), that iPad downloaded an update but is still serving the
old one — tap the amber stamp to fix it.

---

## Where everything stands

| App | Source & folder | Live on GitHub Pages |
|---|---|---|
| **Bullpen Chart** | **v52** (Dec 28: the snowman set) | **v52 live Dec 28** (checked: the live app, sw.js, guide and templates match the repo). Before Jan 8: open it online on each iPad and check the header says v52. **v51 live Dec 2** (checked: the live index, sw.js and guide all say v51, with Go live in the app and the guide; v49 PitchSafe removed and v50 Pre-Game went live earlier the same day) | Real-iPad upload test **passed Oct 19** (practice pen stayed off the Sheet, real pen landed) |
| **Pitch Chart** (game) | **v39** (Dec 28: 8 and 9 on the call pad) | **v39 live Dec 28** (checked: the live app, sw.js and guide match the repo). Open it online on each iPad and check the header says v39. **v38 live** (Jim pushed it after Nov 13: the opponent dropdown always shows on Setup; with v37, the opponent list picked on Setup) |
| **Offense Chart** | **v57** (Dec 28: Seen before, pitchers by team and name) | **v57 live Dec 28** (checked: the live app, sw.js and guide match the repo). Open it online on each iPad and check the header says v57. **v56 live** (Jim pushed it after Nov 13: the opponent dropdown always shows on Setup; with v55, the opponent list picked on Setup) |
| **Receiver** | **receiver 4** | Redeploy as a new version of the same deployment (URL and key unchanged). Includes receiver 3 (game notes) |
| **Player cards** | **cards 4.7** (Dec 28: locations 8 and 9; `cards/`), **reflections 3** (`reflections/`, its own Apps Script project) | **cards 4.7 live Dec 28** (deployed with clasp as version 14, "Cards 4.7", on the same deployment, so the link is unchanged). **cards 4.6 live Dec 1** (deployed with clasp as version 13, "cards 4.6", on the same deployment, so the link is unchanged; it had been saved Nov 18 but the web app was still on version 12, "Cards 4.5", see below). A Winter Level flags every pitching coach. **reflections 3 live Nov 17** (shows Google's real reason on No access; Jim deployed it). **cards 4.5 deployed Nov 18** as a New version (Jim; pen cards read the new location numbers; game cards keep glove and unknown calls apart). Test mode. Next: the test-mode run; student emails requested from the school (head coach, Nov 18), parents reply only to opt out or ask for a copy; one delivery test to a school address; then `SEND_MODE` live before Jan 8 |
| **Demo page** | `demo/index.html` | **Rebuilt and pushed Dec 28** (its bullpen pen is on Compete; both games unchanged. `PEN=1 node tools/demo-build.js` rebuilds only the pen). **Rebuilt Nov 11, pushed by Jim Nov 18** (with the Players' session card, the group card and the run of show). Rebuild with `tools/demo-build.js`, then `LIVE=1`, then `tools/demo-page.py` |
| **Sample card page** | **sample 8** (Dec 28; `cards/sample.html`, `cards/sample-sw.js`) | **sample 8 live Dec 28.** **sample 7 pushed by Jim Nov 18** (the pen card's spot numbers, the middle snowman). Rebuild with `tools/cards/sample-page.js` |
| **Coaches dashboard** | **dashboard 2.2** (Dec 28: the snowman set). Before that, **dashboard 2.1** (Dec 2: Pre-Game → Live ABs on Winter), **dashboard 2.0** (`dashboard/Code.gs`, `Model.gs`, `Comments.gs`, `Dash.html`): the full dashboard (sandbox v36, real numbers), coach comments, GameChanger import | **dashboard 2.2 live Dec 28** (deployed with clasp as version 13, "Dashboard 2.2", on the same deployment, so the link is unchanged). **dashboard 2.1 live Dec 2** (Jim deployed it with clasp as version 12, "Dashboard 2.1", on the same deployment, so the link is unchanged; the deployment ID is in `dashboard/deploy-ids.txt` on the laptop). **dashboard 2.0.5 live** (checked Dec 1 with clasp: the deployment is on version 11, "Dashboard 2.0.5", and the live code matches the repo) (reflections fold: the newest is open, the rest one line each, plus Show N older). **2.0.4 live Nov 18** (Winter comment box for pitchers with no level, written by the pitching coaches). **2.0.3 live Nov 18** (pen reflections and pen notes on the player page). **2.0.2 live Nov 18** (pens-only pitchers with no Level show on Winter; No access says why). **dashboard 2.0.1 live Nov 16, rolled out to all 11 coaches Nov 18** (coach setup guide: `Claude outputs/dashboard-coach-setup/Coaches Dashboard Setup.pdf`; Jim deployed it; the /exec link shows the version in the footer and the coach's name). Comments spreadsheet set up. 2.0 was deployed first the same day and showed every page empty (see 2.0.1 below). To update later: paste the changed files, then Deploy > Manage deployments > edit > Version: **New version** (leaving the old number keeps the link on the old code) **dashboard 1.4 live Nov 13** (Jim deployed it and re-imported 2026). The Coaches tab header must read exactly `Google account` |
| **Dashboard sample page** | **dashboard sample 1** (`dashboard/sample.html`) | **Pushed by Jim Nov 18.** The 1.x one-page summary on a made-up season. Rebuild with `tools/dashboard/sample-page.js` |
| **Dashboard demo page** | **dashboard demo 1** (`dashboard/demo.html`, built from dashboard 2.1; rebuilt from 2.2 and pushed Dec 28) | **Pushed Dec 10, live** (checked: Pages serves it, and the demo page links to it). The whole dashboard on a made-up full 2027 season, every level; linked from the demo page. Rebuild with `tools/dashboard/demo-page.js` after any dashboard change |

**The site moved Oct 14, 2026** to the program-owned account: **legendbaseballapps.github.io/titans-apps** (repo transferred from vaughnzj, so the live files, including the real `roster.js`, moved as they were). Every iPad installs from the new link; History saved under the old address does not carry over. The Coach's Guides in the pending builds (bullpen v31, game v23, offense v42) carry the new address, so pushing those builds is what puts it on the iPads.

Verified live Oct 8 against the Pages URLs: bullpen v29, offense v40, game v18, and
`game/roster.js` serving the 66-player release stamped 2026-10-07 with no sample flag.

**All three apps read the roster**, so `roster.js` needs a copy in `bullpen/`, `offense/`
**and `game/`** — the same file, three times. A service worker can only cache files inside its own
folder, so one shared copy at the repo root would work online and vanish the moment an iPad lost
signal.

**Do not overwrite `bullpen/roster.js` or `offense/roster.js`.** The copies already live on GitHub
are the real 66-player release. The copy in the working folder is the 4-player SAMPLE. Push
`game/roster.js`, then copy one of the live files over it — or download a fresh `roster.js` out of
the Roster Manager and drop it into all three folders at once.

**No cache bump is needed for a roster change.** Since v28/v38 the roster is fetched from the
network first, so a corrected roster reaches every iPad on the next open with signal. A cache bump
is only for app code.

---

## Apps Script setup

### Tools find their files from the repo, not the old sandbox · Dec 1, 2026

**Headline:** the demo page builder and the Roster Manager tools no longer point at `/home/claude/...`, so they run on Jim's laptop.

- `tools/demo-page.py` reads and writes inside the repo from its own location, as UTF-8 (Windows would otherwise use cp1252). Run from another folder, it rebuilt `demo/index.html` with no content change.
- The Roster Manager suites (`excel-uploads.js`, `template-roundtrip.js`, `partial-updates.js`) and `make-fixtures.py` use `pgtest/` beside the repo (`C:\dev\pgtest`), as `tools/admin/README.txt` already laid out.
- `extract-names.py` and `make-template.py` read and write beside the repo by default, never inside it, because their files hold real names. `extract-names.py` takes `--spring`, `--fall` and `--out`.
- Checked: no old sandbox path left in `tools/`, every file passes a syntax check. The Roster Manager suites were not run: the Manager is not on this laptop yet, and `make-fixtures.py` needs `openpyxl`.

### The sweep is at zero; the card tests run on Windows · Dec 1, 2026

**Headline:** the sweep's 4 standing failures are fixed, so a red sweep means something again, and the card suites run on Jim's laptop.

- **Why they failed:** none was an app bug. The two "sample is called out" checks returned a miss whenever the roster was not a SAMPLE, so they could never pass on `main`. "order collapses" (Offense) and "tab: chart" (Bullpen) tapped controls that the Oct 20 "not ready" screen hides until Setup is done.
- **Now:** "sample warning is right" checks both ways (a sample must warn, the release must not). "order collapses" fills Setup again before tapping. "tab: chart (not ready)" expects the not-ready screen on an empty app. Sweep: 208 controls, no failures.
- **Broken on purpose, each caught (1 failure each):** the released roster's banner saying do not chart; a dead Lineup button; a not-ready screen that never shows. Apps restored after each.
- **Card tests:** `tools/cards/fixture-sheet.json` built with `node tools/cards/fixture.js`; `cards.js` 287 checks pass (Reflections read from `reflections/`). `mutate.js` now 52 of 52: one target spans two lines and never matched on a Windows (CRLF) checkout, so it reads the source with line endings normalised.
- **`.gitignore`:** the fixture is now ignored. It is rebuilt from the demo games and holds real roster names, so it must never be committed.

### clasp for every Apps Script project · Dec 1, 2026

**Headline:** the receiver, player cards, reflections and dashboard now push from the repo with clasp, and the live code was checked against the repo first: all four match.

- **Reflections moved** from `cards/Reflections.gs` to `reflections/Reflections.gs`. It was always its own Apps Script project (Titans Reflections), but `cards/.claspignore` pushes every `.gs`, so a push from `cards/` would have put it into Player Cards. Both files define `doGet`, so the player-card link could have served the Reflections page.
- **Manifests added:** `appsscript.json` in `receiver/`, `cards/`, `reflections/` and `dashboard/`, copied from the live projects. clasp will not push a folder without one. The receiver and cards run as the deployer, open to anyone; reflections and the dashboard run as the coach who opens them.
- **Check, Dec 1:** `clasp pull` of all four projects matches the repo file for file (line endings aside). Deployments: receiver on version 6, cards on 12 ("Cards 4.5", moved to 13 the same day, see cards 4.6), reflections on 3, dashboard on 11 ("Dashboard 2.0.5").
- `tools/cards/cards.js` and `tools/cards/mutate.js` read Reflections from the new folder.
- On this laptop PowerShell blocks `.ps1` scripts, so run `clasp.cmd` and `npm.cmd`, not `clasp` and `npm`.

---

## Demo page

### Dashboard demo: a full made-up season at every level · Dec 10, 2026

**Headline:** coaches can click through the whole dashboard on a finished 2027 season, every level, no sign-in, at legendbaseballapps.github.io/titans-apps/dashboard/demo.html (also linked from the demo page).

- **Why:** a coach asked for a demo version of the dashboard with a full season of stats at all levels loaded. The existing sample page is the one-page Program summary through Apr 17 only.
- **What it is:** `dashboard/demo.html`, made the same way as the other samples: the real dashboard code (`Code.gs`, `Model.gs`, `Comments.gs`, `Dash.html`, now dashboard 2.1) runs on the stand-in Apps Script runtime against a made-up season Sheet, and the page it serves is saved as one file. Every side, season, level, tab, player, scouting report and exit report works. The page is "today" May 16, 2027.
- **The season:** `tools/dashboard/season-gen.js` takes a new `{full: true}`, adding Apr 18 to May 15 to the four schedules: all 80 regular-season games (Varsity 23 from MaxPreps, JV and Freshman 19 from their .xlsx files, Sophomore 19 from its .docx). Winter pens, live ABs, GameChanger rows, reflections and comments come with it. Made-up players and opponents. Without `full` it makes exactly the same Sheet as before (checked byte for byte), so the other dashboard tests are unchanged.
- **Different from the live page:** a Demo banner, the viewer is "Demo Coach" on every level, no import link, and Save on a comment says it works on the live dashboard only. The footer reads "dashboard demo 1 (Dec 2026) · built from dashboard 2.1 (Dec 2026)".
- **Guards:** the build stops if a name from the released roster, a non-example.com address or an Apps Script/Sheet link is on the page. About 1 MB, because the whole season is inside it.
- **Demo page:** a "Coaches dashboard demo" card with a link to it (`tools/demo-page.tpl.html`, rebuilt with `tools/demo-page.py`; the demo data is unchanged).
- **Rebuild after any dashboard change:** `node tools/dashboard/demo-page.js`. `tools/dashboard/demo-check.js` fails if the file is out of date.
- **Tests:** new `tools/dashboard/demo-check.js`, 27 checks: up to date with the code, banner, no roster names (worked out again from `game/roster.js`), only example.com addresses, 80 games through May 15, the 150 counter, batters faced and plate appearances against sums from the rows, every view in Chromium with the network cut off (no script errors, no NaN/undefined), Save says live only, and no sideways scroll on a phone. Broken on purpose 4 ways, each caught: a roster name on the page, the banner removed, a roster name in the made-up season (the build refuses to write), Varsity one game short. Version audit, sweep (208, 0 failures), roster states, demo, model 88, dashboard 121, sample 19 and pages 64 all pass.

### Load the 7th inning · Nov 2, 2026

**Headline:** a second button on the demo page starts both games at the 7th, nobody out, so a room can chart a live at-bat together.

- Pitch Chart: Borcherding on to close it out, Gavin Hughes leading off, fastball selected. Offense Chart: Ryan Dieker up against Drew Lindqvist. Bullpen Chart gets the same 3 pens. All Practice.
- The full 7-inning game and its button are unchanged (`tools/demo-data.json` keeps `keys` as they were; the new set is `live`).
- Build: `LIVE=1 node tools/demo-build.js` (stops the same seeded games at the start of the 7th), then `python3 tools/demo-page.py`.
- Tests: `tools/demo-live-check.js` loads it, charts a 4-pitch strikeout in the Pitch Chart and a pitch in the Offense Chart; `tools/demo-check.js` still all ok.

## Coaches dashboard (Titans Coaches Dashboard)

### dashboard 2.2 · Dec 28, 2026
**Headline:** Winter reads the snowman set (bullpen v52): the week-to-week line and the leaderboard compare the 15-pitch core block.

- **The core block:** "The same 15 pitches, every pen" and the leaderboard's Execution and Fastball now count pitches 1 to 15 of the four winter routines instead of every wind-up pitch. The later routines have wind-up pitches outside the core, so the old rule would have compared different tests. A pitch counts when its number **and** its call match, so a changed call, a hand-built script or a Pre-Game pen never lands in it.
- **What that changes for two groups:** a **stretch-only** pitcher now has a core score (the same 15 calls from the stretch); under the old rule he had none. A **Pre-Game** pen still counts in every other Winter number, off-speed and the 4-pen minimum, but not in the core block, because its 15 calls are its own.
- **Situations:** 0-0 first-pitch strike and 3 balls, must strike are graded on the strike; 2 strikes, put-away on or next to the spot. The Winter table lists all 7 with the new calls.
- **The code 00:** the receiver stores anything that looks like a number as a number, so 00 reaches the Sheet as 0. The model reads it back as 00. No receiver change.
- **Pitch plan (Scouting):** 8 and 9 on the zone grid and in the call sheet. Spring calls to those two boxes in the Pitch Chart count there too.
- The cache key moved (m3), so the first open after the deploy builds fresh numbers.
- Tests: `model.js` checks the core block against the shipped `templates.js` and each new situation against the rows; the made-up season now reads its routines from `templates.js`.

### dashboard 2.1 · Dec 2, 2026
**Headline:** **Pre-Game → Live ABs** on Winter: a pitcher's Pre-Game pen next to his live ABs the same day, and the change between them.

- **Why:** Jim, Dec 2: winter workouts chart a Pre-Game pen and then live ABs, to see how a pitcher carries the pen into the at-bats. Bullpen v51's Go live sends both halves in one session; when a different iPad charts the at-bats they arrive as two sessions. Either way they are married up by **pitcher and date**.
- **Winter › Staff:** a **Pre-Game → Live ABs** card, one row per pitcher with at least one such day: days, Pre-Game execution, live execution on those days, the change in points, and the last day's change. Sorted best carry-over first. No days yet: it says how to get one.
- **His player page (Pitching):** the same pairing day by day under Winter to spring: date, Pre-Game, Live ABs, change, AO3+ points per at-bat.
- **The grade is the one already used everywhere:** on or next to the called spot; Glove and Unknown calls left out. Pre-Game pens also count as scripted pens in the rest of Winter (Jim: execution in those 15 pitches matters).
- **No model change:** the model already keeps a session's Script and Live pitches apart, so the pairing is done on the page. No cache-key change.
- Tests: `tools/dashboard/pregame.js` (a Go live session and a two-iPad day added to the made-up season, numbers checked against the rows).

### dashboard 2.0.5 · Nov 18, 2026

**Headline:** a player's reflections fold. The newest is open, the rest are one line each, and every one he has written is on his page.

- **Why:** Jim wanted more than 3 reflections without taking up the screen (mockup Nov 18).
- **How it reads:** the newest reflection is open. The next 4 show one line each: the event, date, feel, any arm flag, "bothering him" when he wrote something there, and the start of his Start answer. Tap a line to open it. Everything older sits under "Show N older". Pitching (pens and games) and hitting reflections both work this way.
- **Printing** a player page opens every fold first, so nothing is cut off.
- **Jim:** paste `dashboard/Code.gs` and `dashboard/Dash.html`, then Save. Deploy > Manage deployments > edit > **New version**. The footer reads dashboard 2.0.5. Includes 2.0.4, so if 2.0.4 isn't deployed yet, its steps apply too (paste Model.gs and Comments.gs, run setupComments).
- **Tests:** `pages.js` 64 checks. The 8 new ones fail on 2.0.4. Model, dashboard, import and sample checks all pass.

### dashboard 2.0.4 · Nov 18, 2026

**Headline:** pitchers with no level yet get a Winter comment box that the pitching coaches can write in. Nothing on the dashboard hints at the level a player will make.

- **Why:** after 2.0.3, Jim's test pitcher still had no comment box. Jim doesn't want a provisional Level on anyone before tryouts, since it could suggest a spring level.
- **Winter level (comments only):** a blank Level or a Level of "Winter" on the Players tab gives the pitcher a "Winter · pitching coaches" comment box. Winter never appears on the level pages, the level tabs or in any stat.
- **Who writes:** coaches whose Notify is Pitching or Both (or All). Level(s) doesn't matter. Every coach can read.
- **After tryouts:** once a pitcher gets a real Level, that level's box takes over. If a Winter comment was written, it stays on his page under it.
- **Comments spreadsheet:** `setupComments` adds a Winter tab, locked to the pitching coaches. Rerun it after a coach's Notify changes, the same as after a Level(s) change.
- **Jim:** paste `dashboard/Code.gs`, `dashboard/Model.gs`, `dashboard/Comments.gs` and `dashboard/Dash.html`, then Save. Run **setupComments** once. Deploy > Manage deployments > edit > **New version**. The footer reads dashboard 2.0.4. Includes 2.0.3.
- **Tests:** `pages.js` 56 checks. The 9 new ones fail on 2.0.3: Winter tab and its editors, a Hitting coach refused, a typed "Winter" never becomes a level, and the Winter box written and saved on the page. Model, dashboard, import and sample checks all pass.

### dashboard 2.0.3 · Nov 18, 2026

**Headline:** a pitcher's page shows his bullpen reflections and the coaches' pen notes, and coach comments no longer show an empty "coaches" box for a pitcher with no level.

- **Why:** Jim's test pen (Nov 18) showed on the dashboard after 2.0.2, but His Reflections said "None yet" though he had written one, the pen's coach note was nowhere, and Coach Comments showed a blank "coaches" box. 2.0 showed game reflections only and never read Bullpen_Notes.
- **Reflections:** pen reflections now show with game reflections, newest first, labelled "Bullpen · <routine>".
- **Winter work:** a Coach note column with the pen's To the pitcher note, and the Coach only note in grey italics.
- **Comments:** a pitcher with no level gets a note (comments open once his Level is filled in or he pitches in a game) in place of a box nobody can write in.
- **Jim:** paste `dashboard/Code.gs`, `dashboard/Model.gs` and `dashboard/Dash.html`, Save, Deploy > Manage deployments > edit > **New version**. Footer reads dashboard 2.0.3. Includes 2.0.2.
- **Tests:** `pages.js` 47 checks (3 new, all fail on 2.0.2); model, dashboard, import green.

### dashboard 2.0.2 · Nov 18, 2026

**Headline:** a pitcher with pens but no Level on the Players tab now shows on the Winter pages, and "No access" says what Google said.

- **Why:** Jim's test pen (Nov 18) filed and uploaded, the cards and reflections worked, but the pen was missing from the dashboard. The 2 test pitchers had no Level on the Players tab and no games, so 2.0 never gave them a line, and the Winter pages (which go by class) had nobody to show.
- **Fix:** every pitcher with pens gets a line; without a Level he shows on the Winter pages by class, and joins his level's pages once a Level is filled in or he pitches a game.
- **No access:** the box now adds "Google said: ..." (the same change as reflections 3), so an unticked permission box isn't mistaken for "not shared".
- **Jim:** paste `dashboard/Code.gs` and `dashboard/Dash.html`, Save, Deploy > Manage deployments > edit > **New version**. Model.gs and Comments.gs unchanged. Footer then reads dashboard 2.0.2. Filling in Level and Class on the Players tab is still worth doing: Level puts a pitcher on his team's pages before his first game.
- **Tests:** `pages.js` 44 checks (new: a pens-only pitcher with no Level is on the Winter staff and players pages; fails on 2.0.1); dashboard 121 with the new access message; model, import, mutation (15 of 15) green.

### dashboard 2.0.1 · Nov 16, 2026

**Headline:** fixes 2.0 showing every page empty. The footer read only "Coaches dashboard · every number from the 2027 season Sheet" (no version, no time read) and the bar said "Signed in with Google".

- **Cause:** 2.0 put the season's data into the page at a `<!--MODEL-->` marker. Apps Script removes HTML comments from a project's HTML file before it is served, so the marker was gone and the page drew with no data. The stand-in runtime kept comments, so the tests passed.
- **Fix:** the page is now an Apps Script template (`<?!= model ?>`), the standard way to hand a page its data. The stand-in runtime now drops HTML comments the way Google does, and `tools/dashboard/pages.js` checks that the footer shows the version and the time the Sheet was read and the bar shows the coach's name: run against 2.0 it fails exactly as the live page did.
- **Jim:** paste `dashboard/Code.gs` and `dashboard/Dash.html` over the same files in the project, Save, Deploy > Manage deployments > edit > New version. `Model.gs`, `Comments.gs` and the comments spreadsheet are unchanged; no need to run setupComments again.

### dashboard 2.0 · Nov 16, 2026

**Headline:** the full coaches' dashboard. Every screen from the design sandbox (v36), built as is, now drawing its numbers from the season Sheet: Pitching, Hitting and Defense; Winter (overview, staff, leaderboard, players) and Spring; Team, one page per player, Scouting with the pitch plans, combined exit reports, Who can pitch, and coach comments that save.

- **Why:** Jim, Nov 16: "I got feedback that the first pass at the dashboard was very good. Let's go ahead and build it." All of it at once, no changes.
- **Same project, same URL.** The default page is the new dashboard. `?p=summary` keeps the 1.x one-page Program summary (quick on a phone); `?p=import` is the GameChanger import, unchanged.
- **Where the numbers come from:** Game_Innings and Game_Pitches (spring pitching, execution, misses, mix by count, their hitters); Bullpen_Pitches (winter, by routine, delivery and situation, the leaderboard, the pitch plans); Offense_Pitches (hitting, quality at-bats by the Offense Chart's own rules, their pitchers); GameChanger (defense, OBP, SLG, stolen bases, 2026 baselines); Reflections (cards); Game_Notes and Offense_Notes. Rates come from season totals, never averages of percents. Glove and "? Not known" calls stay out of every execution number. Practice rows and uploads with no Records row never count.
- **Coach comments:** a separate spreadsheet, Titans Exit Comments 2027, one tab per level, each protected so only that level's coaches (Coaches tab) can write; every coach reads all of them. The page runs as the coach, so Google enforces it. A two-way player gets a Pitching and a Hitting comment.
- **Settings on Config (optional):** `Bullpen execution goal` 55, `Live AB execution goal` 50, `Game execution goal` 45, `Hitting goals start at PA` 5, and the CHSAA charts: `Varsity daily max` 110, `Varsity rest` "86=3, 61=2, 36=1, 1=0", `Varsity back-to-back` "35, 60, 1", and the same 3 for `Sub-varsity`. Blank keeps the bulletin's numbers.
- **Before any spring game** it opens on Winter; every page draws with an empty Sheet.
- **Not in the data, so not shown:** jersey numbers and coach notes on their hitters (the Pitch Chart doesn't export them; reads are worked out from the pitches); chances and errors by position (GameChanger gives season totals per player).
- **Jim, to put it live:** in the Titans Coaches Dashboard project, paste `dashboard/Code.gs` over Code.gs; File > New > Script file `Model` and paste `Model.gs`; File > New > Script file `Comments` and paste `Comments.gs`; File > New > HTML file `Dash` and paste `Dash.html`. Save. Select `setupComments` > Run (approve the prompt): it makes the comments spreadsheet, the 4 protected tabs, shares it with every coach, and saves `COMMENTS_SHEET_ID`. Run it again whenever the Coaches tab changes. Then Deploy > Manage deployments > edit > New version > Deploy (same URL).
- **Tests:** new `tools/dashboard/season-gen.js` (a whole made-up season in the receiver's exact columns), `tools/dashboard/model.js` (88 checks against sums worked out separately; 16 of 18 deliberate breaks caught, the 2 left change nothing on real data), `tools/dashboard/pages.js` (39 checks: every side, season, level, page, player, exit report, scouting report and plan opened in a browser, over 600 views, no script errors or NaN; key numbers against the rows; comments saved through the real `saveComment` with the level rule; phone width; an empty Sheet; 7 of 7 deliberate breaks of the page caught). Dashboard 121, import 81, import page 24, sample, mutation (15 of 15), upload 218 and cards 285 suites green.

### dashboard 1.4 · Nov 13, 2026

**Headline:** the import can put a player's 2 GameChanger rows on one level together. GameChanger listed Landon Lythgoe twice on 2026 Sophomore ("Lythgoe, Landon" #12 and "Lythgoe" #13, no first name), so 1.3 skipped #13 and his Sophomore baseline was missing those games.

- **Why:** Jim, Nov 13: #13 is Landon; "go ahead and combine."
- **Add to:** a row that waits for a pick now offers "Same player, listed twice in GameChanger: Add to Landon Lythgoe (#12)", listing the players already on that sheet. Saving writes **one** row: counts summed, both numbers kept ("12, 13"), and the rates worked out again (AVG, OBP, SLG, OPS, WHIP, fielding %, CS% from the counts; ERA weighted by innings, strike % by pitches and first-pitch strike % by batters faced, so GameChanger's own conventions hold). Picking the player himself for a second row is still refused, and the message now says to use Add to.
- **Change:** a remembered row (Linked, Not on roster, Skipped before) has a small Change list under it, so an answer saved earlier can be fixed. Only rows a coach changes are sent.
- **Per-level answers (a 1.3 bug):** GC_Links remembered one answer per name for every level, so "Lythgoe" (no first name) picked as Landon on JV and Skip on Sophomore in the same import kept whichever came last, and the next re-import would have skipped the other level. GC_Links now has **Season** and **Level** columns: an Add to, the answer for a duplicate row, a changed answer, and a name that got different answers on 2 levels are remembered for that season and level only, and win over the name answer. Everything else is remembered for the name, as before, so next season's names still match on their own. A 1.3 GC_Links tab gains the 2 columns on the next save; its rows are kept.
- **To fix Landon (Jim):** deploy 1.4, open `?p=import`, pick 2026 and the same workbook (or the Sophomore CSV). The second Lythgoe row on Sophomore (#13) will say Skipped before or Pick: choose **Add to Landon Lythgoe (#12)**. If the JV "Lythgoe" row also shows Skipped before, Change it to Landon Lythgoe. Import. Sophomore 2026 shows one row for Landon with numbers "12, 13".
- **Tests:** `tools/dashboard/gc-import.js` 81 checks (26 new: the Lythgoe case with made-up numbers, the rates, the 1.3 GC_Links state, per-level answers, 2027 not inheriting a 2026 add); new `tools/dashboard/import-page.js`, 24 checks in a browser at 1194 and 390 wide (picks with the mouse, what is sent, what is saved). 6 deliberate breaks of the new code all caught; dashboard 121, sample and mutation (15 of 15) suites unchanged and green.

### dashboard 1.3 · Nov 12, 2026

**Headline:** a GameChanger import page: upload a season's stats (one CSV per level, or a workbook with a sheet per level) and every player gets his season line, defense included, on a GameChanger tab in the season Sheet. First use: 2026 as the baseline for the 2027 exit reports.

- **Why:** Jim, Nov 12: defensive metrics for the exit reports come from GameChanger at every level (season totals are fine), and *"let's go ahead and import the 2026 season for a baseline."*
- **The page:** the overview footer links to it (`?p=import`). Pick the season and the file; the browser reads it (SheetJS 0.18.5 from cdnjs) and the dashboard shows every name: Matched, Linked before, Not on roster, Skipped, or **Pick**. Nothing saves until every Pick has an answer (a roster player, "Not on the roster", or "Skip this row"). "Mark the rest not on the roster" fills the remaining picks for graduated players.
- **Matching:** last + first name only (jersey numbers change between levels). Never guesses: a close spelling, an initial or a missing first name is *suggested*, never matched. Every pick is remembered on **GC_Links**, so next season the same names match on their own. A row with no name is skipped. Two rows on one level can't be the same player.
- **What's stored** (tab **GameChanger**, one row per player per level, plus a TEAM row per level from Totals): standard batting, standard pitching, fielding (TC, PO, A, E, FPCT, DP, TP), the catcher block (innings caught, PB, steals allowed, attempts, CS, CS%, pickoffs, CI) and innings at each position. Innings are stored as outs. GameChanger's QAB is left out on purpose: its definition isn't ours.
- **Reading GameChanger's files:** columns are read by name inside their Batting / Pitching / Fielding group (SB, CS, PIK and CI appear in more than one). Freshmen's sheet has its own order and "SB-ATT" as stolen-attempts ("13-18" = 18); Excel turned one "1-1" into the date Jan 1, which is read back as 1 attempt. "-", "N/A" and "0-0" are blank. Glossary rows are ignored.
- **Re-importing** a season replaces only that season's rows for the levels in the file. A season's import never touches another season.
- **Who:** coaches on the Coaches tab can preview; saving needs edit access to the season Sheet, and a view-only coach is told so.
- **Annual reset:** keep the **GameChanger** and **GC_Links** tabs when the next season's Sheet is made; they carry the year-over-year history.
- **Tests:** `tools/dashboard/gc-import.js`, 55 checks on made-up exports (no real player's stats in the repo). 9 of 10 deliberate breaks caught; the 10th made no difference. Dry run with the real 2026 workbook (kept out of the repo): 62 rows matched on their own, Jim's 5 links plus "Not on roster" for 11 graduated or departed players, 2 skipped (Varsity #8 with no name; a second Sophomore "Lythgoe" row with no first name, since Landon Lythgoe already has his own Sophomore row). 48 of the 66 rostered players get a 2026 line, 17 of them on 2 or more levels. Every row's position innings add up to its total, and PO + A + E = TC on every row. Driven end to end in a browser with the real file.

### dashboard 1.2 and the sample page · Nov 6, 2026

**Headline:** a link the head coach can open on any phone or laptop, no sign-in: the Program overview on a made-up 2027 season through Apr 17, so he can confirm it shows what he wants before real games start.

- `dashboard/sample.html` is made by the real `dashboard/Code.gs` on a stand-in Sheet: all 37 games on the real 2027 schedules through Apr 17, made up to look like a real mid-April (program 38 of 150, behind pace; Freshman ahead; a mix of met and not-yet goals). "Sample data" banner, no names, no Google calls, one file.
- dashboard 1.2: the cards now stack full width (the team shares no longer sit beside a long table with empty space under them), and the free-base battle shows the newest 10 games.
- Tests: `tools/dashboard/sample-check.js` (19 checks: every number on the sample worked out again from `tools/dashboard/sample-season.json`, banner, no names, laptop and phone with no sideways scroll); dashboard 121 checks, 15 of 15 caught.

### dashboard 1 · Nov 6, 2026

**Headline:** the dashboard's first page, the Program overview: the 150 free-base counter with its pace line, each team's share of 150, the free-base battle game by game, and the 9 program goals by level.

- **Counter:** each spring game saves its batters faced × that level's 2026 free-base rate (Varsity 17.9%, JV 20.3%, Sophomore 18.2%, Freshman 17.7%), minus the walks and hit batters given up. Same math as the player cards.
- **Pace:** each team's share (49, 43, 34, 24) × the part of its 2027 schedule already played (Varsity 23, JV 19, Sophomore 19, Freshman 19 regular-season games; scrimmages out). Shows ahead or behind. Playoff games still count toward 150.
- **Free-base battle:** every game with free bases, batters, saved, and a check at 3 or fewer (2026 averaged 5.3).
- **Goals table:** free bases, first-pitch strikes, strikes, strikeouts, strikeouts per walk, unearned runs, hard contact, WHIP and ERA for each level and the program, each with a check or an open ring.
- Config can change the 150, any 2026 rate, any share, each level's games scheduled, the 3-a-game budget and any goal. Practice rows and bullpens never count.
- Runs as the coach who opens it: the Sheet must be shared with him and he must be on the Coaches tab.
- Tests: `tools/dashboard/dashboard.js` (120 checks, every number worked out separately from the rows, the cards and the dashboard agree on the counter, laptop and phone widths with no sideways scroll); `tools/dashboard/mutate.js` (15 of 15 bugs caught).

## Player cards

### cards 4.7 and sample 8 · Dec 28, 2026

**Headline:** pen cards mark locations 8 (middle-in) and 9 (middle-away), for bullpen v52.

- The two boxes are labelled as called spots on the pen card's grid. Without this a put-away pitch was still graded, but its called spot had no label. Nothing else on any card changes.
- The sample card page is rebuilt as **sample 8**: its made-up pen is on Compete.
- Tests: a new check that every called spot is labelled on the grid.

### cards 4.6 · Nov 18, 2026

**Headline:** a reflection flag from a pitcher whose Level is "Winter" goes to every pitching coach, the same as a blank Level.

- **Why:** with dashboard 2.0.4, Jim can type Winter in Level until tryouts. Without this fix, a flag from that pitcher would reach only coaches whose Level(s) was All.
- **Jim:** paste `cards/Code.gs` and Save. The triggers run the saved code, so no new deployment is needed (the player page doesn't change).
- **Correction, Dec 1: a deployment WAS needed.** The flag email is sent by `saveReflection`, which the player's reflection page calls through `google.script.run`, and that runs the deployed version, not the saved code. From Nov 18 to Dec 1 the web app stayed on version 12 (4.5), so a flag from a Winter pitcher still went only to coaches whose Level(s) was All. Deployed Dec 1 as version 13 on the same deployment. Rule for cards: anything `saveReflection` or `doGet` reaches needs a new version deployed; only `runEvening`/`runMorning` run the saved code.
- **Tests:** `cards.js` 287 checks. The 2 new ones fail on 4.5.

### reflections 3 · Nov 17, 2026

**Headline:** the coaches' Reflections page now shows Google's own reason when it can't open the season Sheet, and the coach guide covers the cause Jim hit.

- **What happened:** Jim's Gmail got "No access: the season Sheet is not shared" although the Sheet was shared and the dashboard worked. Google's real message: "You do not have permission to call SpreadsheetApp.openById". When he first approved the page, Google's permission checkboxes were left unticked, and Google doesn't ask again on its own.
- **Fix (done Nov 17):** myaccount.google.com/connections > Titans Reflections > remove access, then open the link again and tick **Select all**.
- **Change:** the No access box adds "Google said: …" with the real message, and says "not shared" only when that's what Google said. Jim pasted it and deployed a New version Nov 17.
- **Coach guide** (`Coaches Dashboard Setup.pdf`): Step 3 says to tick Select all; a troubleshooting row covers this message for both pages.
- **Follow-up:** the dashboard's No access box should show Google's message the same way at its next update.


### cards 4.5 and sample 7 · Nov 13, 2026

**Headline:** pen cards use the new location numbers, and a pitcher's game card keeps the catcher's calls apart.

- **Pen cards:** the called spots on the grid carry the bullpen v45 numbers (the middle snowman). A pen filed by bullpen v44 or earlier is read through the old numbers, so its spots still land in the same boxes with the new labels.
- **Game cards (Pitch Chart v36):** *Hitting your spot* grades the dugout's calls only. A call read off the catcher's glove is shown on its own line (*On the catcher's glove: 5 of 7 on or next to the spot*), pitches with the call not known are counted and never graded, and the card says *Graded on 48 of 72 pitches*. A game the catcher called reads as not graded, not as a bad outing.
- **Tests:** `tools/cards/cards.js` 285 checks; `mutate.js` 52 of 52. Sample rebuilt as **sample 7**.

### cards 4.4 · Nov 13, 2026

**Headline:** a kid who pitches and hits in the same game gets 1 email with both cards and 1 page with 2 reflections, one for pitching and one for hitting, each saved and sent to its own coaches.

- **Why** (Jim, Nov 13): *"A player could have a great game on the mound and totally suck hitting and need to evaluate both."* Reflections stay separate; the delivery is bundled ("I like the bundle approach").
- **The email:** "Your game cards: at Ridgeview, Apr 6". The pitching card ("On the mound"), then the hitting card ("At the plate"), the Get back to green box once at the end, and a **Write your 2 reflections** button.
- **The page:** both cards, each followed by its own form ("Your pitching reflection" asks about his arm, "Your hitting reflection" about his body). He can send either first; the other stays open. Pre-pitch and reset questions on both (Jim: hitters have a pre-pitch and reset process too).
- **Reminder:** 1 for the pair a day later, naming what's missing ("your pitching and hitting reflections", or only the one he hasn't sent).
- **Flags:** a pitching reflection still goes to the pitching coaches, a hitting one to the hitting coaches.
- **Last time's START:** now comes back on the same side of his game only. A pitching START (pen or game) on his next pitching form, a hitting START on his next hitting form.
- **When it does NOT bundle:** a doubleheader against the same team on the same day (the 2 games can't be told apart), or when one chart uploads a day after the other card already went out. Those cards go on their own, as before.
- **Sheet:** a **Bundle** column on the Cards tab, added by the next run. Nothing to set up.
- **Tests:** `tools/cards/cards.js` 278 checks (51 new, two-way); `tools/cards/two-way-check.js` taps both forms on a phone-size browser (11 checks); `page-check.js` unchanged (25); `mutate.js` 49 of 49.

### cards 4.3 and sample 5 · Nov 12, 2026

**Headline:** the hitter card now tells contact from a swing and miss: in the zone, a dot for a foul or a ball in play, an X for a swing and miss, a ring for a pitch taken; and a new **Swing and miss** number, his misses out of all his swings.

- **Why:** the one suggestion from the players' session (Nov 12): the box showed swung or took, but a swing didn't say whether he made contact.
- **What:** `cards/Code.gs` hitter card only. The legend reads "● contact · ✖ swing and miss · ○ took · orange box = chased off the plate". The orange chased box is unchanged, so an X in an orange box is a chase he missed.
- **Color** (Jim: "Can those be color coded"): contact dot green `#1B7043`, swing and miss X red `#B83227`, take ring grey `#5A6781`, in the zone and in the legend; dots and rings drawn a little larger. Each color clears 4.5:1 on the white, grey and orange chase cells, and the shapes still differ, so color is never the only cue.
- **Red X on iPhone** (Jim: "The sample card doesn't show red X"): the heavy X (U+2716) is drawn as an emoji on iPhones, which ignores the color. Now U+2715 in heavy weight, which stays a plain red X. Sample rebuilt as **sample 6** so phones drop the cached copy.
- **Swing and miss tile** (Jim: yes): first in the Your swings row, "2 of 7" = misses of swings (fouls, balls in play, swings and misses). The row is now Swing and miss · Chased · Hit hard, with Strikeouts · Free bases on a second row so 5 fit on a phone.
- **Tests:** `tools/cards/cards.js` now counts every mark and the tile on 3 hitters' cards against the Sheet (224 checks); putting the old dot back fails 4, counting fouls as misses fails 3. `mutate.js` 42 of 42. Sample page rebuilt as sample 5. Jim: "add a few of each": on the sample only, the hitter's 2 fouls before 2 strikes become swings and misses (same counts and results), so his zone shows 2 ✖, 3 ● and 4 ○, and the tile reads 2 of 5. The test fixture is unchanged.

### cards 4.2, sample 4 and dashboard 1.1 · Nov 6, 2026

**Headline:** the met / not-yet markers are bold on the cards and the dashboard: a filled green circle with a white check, and a heavy navy ring (Jim: the light ring was still hard to read).

- Same 18 px size for both, so they line up in every row. Same look on the pitcher game card, the sample page and the dashboard's goals and free-base battle tables.
- Tests: cards 208 checks, 42 of 42 caught; dashboard 121 checks, 15 of 15 caught; page and sample checks pass.

### cards 4.1 and sample 3 · Nov 6, 2026

**Headline:** a missed goal on the pitcher game card now shows the same open ring as the deck and the dashboard; the old grey dot couldn't be seen (Jim: "I want everything to match").

- Met = green check, not yet = open blue ring. The key under the table names both.
- Goal labels now say "or more" / "or less" on every row (goal 60% or more, ERA goal 3.50 or less), the same wording as the dashboard.
- `cards/sample.html` rebuilt as sample 3.
- Tests: `tools/cards/cards.js` 208 checks; `tools/cards/mutate.js` 42 of 42 caught; page and sample checks pass.

### cards 4 and sample 2 · Nov 6, 2026

**Headline:** the cards now match the locked 2027 goals and the season review: Pitch Relentless, Get Back to Green, strikeouts per walk, and the program's 150 counter on every pitcher game card.

- Goals section renamed **Pitch Relentless: program goals**. The Deadly Sins line ends "get back to green and win the next one"; a clean game reads "None today. Pitch relentless."
- The mental game box is now **Get back to green** on every card. Same pre-pitch and reset steps; the yellow light adds "it happens to everyone."
- **Strikeouts per walk** (goal 2.0 or more) in the Season column of the pitcher game card, under ERA and WHIP. Walks only, no hit batters.
- **Program goal line** under the goals: "X of 150 free bases saved so far, N games in", counting every level's spring games up to that game. Team number only. Behind the 2026 rate it says so plainly.
- `cards/sample.html` rebuilt from cards 4 (sample 2), so the QR page at the Nov 12 meeting shows the new card.
- Tests: `tools/cards/cards.js` 204 checks (was 191); `tools/cards/mutate.js` 41 of 41 caught; page and sample checks pass.

### Sample card page · Nov 2, 2026

**Headline:** players scan one QR code at the meeting, pick pitcher or hitter, and see a real card and fill in a real reflection on their own phone.

- `cards/sample.html`: built by `tools/cards/sample-page.js` from the real `cards/Code.gs` on the stand-in Sheet, so the cards and form match what players will get. Made-up names (Jake Miller, Ryan Torres); the build stops if a roster name or a Google address shows up.
- Pitchers get a Bullpen card and a Game card (with the Deadly Sins) and the reflection; hitters get the hitter card and reflection. Sending shows "What your coaches see" on the phone, with the flag line at a 1 or 2. Nothing is saved or sent.
- One file, logo inside, no outside requests. `cards/sample-sw.js` keeps it working with no signal once it has loaded.
- Tests: `tools/cards/sample-check.js`, 17 checks at phone width, including offline reload.

### cards 3 · Oct 29, 2026

**Headline:** "Happy thought" is now "Positive thought" in the pre-pitch process, on the card and in the reflection question (Jim), to match the season review deck.

### cards 2 and reflections 2 · Oct 29, 2026

**Headline:** the cards now carry the pitcher mental game: every card shows the pre-pitch and reset processes, every reflection asks whether he used them, and each pitcher's game card counts his Deadly Sins.

- **Stay on green** box on every card (pen, pitcher game, hitter game): "Every pitch: Breathe · Focal point · Happy thought · Execute" and the yellow-light reset (step off, time limit, flush it, full pre-pitch process). Wording from the Titans Pitcher Mental Game training.
- **2 new reflection questions, required, pitchers and hitters:** "Pre-pitch process: Breathe, Focal point, Happy thought, Execute. How often did you run it?" (Every pitch / Most / Some / Rarely) and "When you hit a yellow light (squeezed, big hit, error), did you reset?" (Every time / Sometimes / No / No yellow lights). Saved as **PrePitch** and **Reset** on the Reflections tab; the columns are added on the first save, no setup run needed. Shown on his saved reflection, in the heads-up email and on the coaches' page (reflections 2).
- **The Deadly Sins** on the pitcher game card, the 5 the chart can count: leadoff free base, two-out free base, 4-pitch free base, 0-2 extra-base hit, 0-2 free base. The export lists at-bats by lineup spot, so the order inside each inning is rebuilt from the batting order (the inning starts with the spot after the last hitter of the inning before). Outs before each at-bat come from the results (DP = 2); a caught stealing or pickoff isn't seen, so a rare two-out free base can be missed. An IBB counts as a free base. Games with no innings get no section. Bad body language and fielding position stay with the coaches.
- Tests: `cards.js` 191 checks, `mutate.js` 37 of 37, `page-check.js` 25.

### cards 1 and reflections 1 · Oct 28, 2026

**Headline:** after every pen and game, each player gets his own card by email, writes a 2-minute reflection on his own page, and the coaches see it; a sore arm or a rough day emails the right coaches right away.

- `cards/Code.gs`, a new Apps Script project (Titans Player Cards) on the program account. Pen cards about 7 pm, game cards (pitchers and hitters) about 7 am, 1 reminder a day later. Each player's private page lists every card he has had, with his pen trend, and holds the reflection form: arm (or body) 1 to 5, how he feels about today 1 to 5, START, STOP, CONTINUE, and an optional "Anything bothering you?". The next card asks whether he did last time's START.
- Urgent heads-up: a 1 or 2, or a flag word, emails that level's pitching or hitting coaches (new **Notify** column on Coaches), or `ADMIN_EMAIL` if nobody matches.
- `cards/Reflections.gs`, a second small project (Titans Reflections): the coaches' page, newest first, filter by level, player and flagged, plus who hasn't reflected yet. Runs as the coach who opens it, so it needs both the Sheet shared with him and his account on Coaches.
- New tabs, made by `setup()`: Players (emails and Send yes/no, never in `roster.js`), Player_Links, Cards, Reflections.
- `SEND_MODE` off / test / live. Test sends every email to `TEST_TO`. Nothing filed before `CARDS_FROM` (the moment `setup()` ran) ever gets a card.
- Tests: `tools/cards/fixture.js` builds a stand-in Sheet through the real apps and receiver; `tools/cards/cards.js` (173 checks), `tools/cards/mutate.js` (27 of 27 bugs caught), `tools/cards/page-check.js` (24 checks in a browser at phone width). `tools/receiver/mock-gas.js` gained MailApp, HtmlService, ScriptApp, Session and UrlFetchApp stand-ins; `upload.js` still 215 of 215.

## Bullpen Chart

### v52 · Dec 28, 2026
**Headline:** **the snowman set.** Four new winter routines built on the middle column, two new locations (8 middle-in, 9 middle-away) and three new situations.

- **Why:** E-015. The old routines called the corners before 2 strikes; the approach is the middle column until 2 strikes, then the inner or outer third or the chase. Built from `Winter Bullpen Scripts 2027.xlsx` (Nov 17), call for call.
- **The routines**, in dropdown order: **Snowman Fastball & Change-up** (25, ID `FUNH8B`), **Breaking Ball & First Situations** (30, `FB4X7I`), **Inner & Outer Thirds** (30, `TSRQZE`), **Compete** (35, `AF3RK1`). They replace Fastball Command, Breaking Ball & Stretch, Holding Runners and Hitter's Counts. **Pre-Game** is unchanged.
- **The core block replaces the cumulative rule.** Pitches 1 to 15 are the same calls in the same order in all four (FB 1, 0, 4, then CH 4, 0, three of each, wind-up). Those 15 are what the dashboard and leaderboard compare week to week.
- **Locations 8 and 9:** the inner and outer thirds at the belt, on the Chart grid, the script's Location list, the freeform buttons and the Live AB pad, graded like the rest. 0 to 7 did not move, so nothing saved needs converting.
- **Situations:** 0-0 first-pitch strike (`00`), 3 balls, must strike (`3B`) and 2 strikes, put-away (`PA`), beside the four there were. The picker now lists them in at-bat order.
- **Fixed on the way:** the template loader capped a location at 7, which would have turned every 8 and 9 into Above the zone.
- **An iPad with an old routine loaded** keeps it, under its old name and ID, until someone loads a new one.
- **Needs dashboard 2.2 and cards 4.7** (above). No receiver change.
- **Unchanged:** charting, grading, Go live, the export's columns. The Pitch Chart's pad has no 8 or 9 printed on it; tapping those boxes is already the same call.

### v51 · Dec 2, 2026
**Headline:** **Go live.** A pitcher who has thrown his script (Pre-Game, say) can go straight into live at-bats on the same iPad, in the same session.

- **Why:** Jim, Dec 2: winter workouts will chart a pitcher's Pre-Game pen and then his live ABs, to see how he carries the pen into the at-bats. Pre-Game is never charted before a real game.
- **The button:** on the Chart, a scripted or freeform pitcher with at least one pitch charted has **Go live →** under the call. When his script is done, the Script complete card offers **Go live with him →** beside the next arm. Going live before the script is done asks first and says how many script pitches are left unthrown. Only that pitcher switches: the Live AB screen, the call pad, At-bat 1. Everyone else on the iPad stays on the script. Setup's Runs column follows (Live ABs).
- **Undo:** set Runs back to The script on Setup before his first live pitch, and he picks the script up where he left it.
- **Each pitch keeps its own mode.** The export's Mode now comes from the pitch: one charted in an at-bat is **Live**, one taken from the picker is **Freeform**, the rest **Script**. Through v50 it came from the pitcher's mode at export time, so switching Runs mid-session relabelled every earlier pitch (15 Pre-Game pitches went up as Live). Redoing a script pitch after going live grades it against the script again, not the pad.
- **Report:** a pitcher with both shows a **Script → Live** line on his card and in the text report: pitches and on-the-spot % for each half and the change in points.
- **Dashboard:** no receiver change. The dashboard already splits a session by Mode, so the same session arrives as a scripted pen and a live session with the same date; dashboard 2.1 pairs them (below).
- **Unchanged:** a pitcher who stays on one mode charts and exports exactly as before.

### v50 · Dec 2, 2026
**Headline:** a fifth routine, **Pre-Game**: the 15-pitch bullpen a pitcher throws before he starts a game.

- **Why:** Jim, Dec 2: script 5, called Pre-Game, 15 pitches. It counts toward his numbers like any pen (*"We want them to begin to learn that execution efficiency in that time matters a lot"*). The elevated pitch is up and middle, never up and away.
- **The shape:** fastball first, then find each secondary, then the stretch, then a pretend leadoff hitter, ending on a fastball. 1–5 FB wind-up (middle-down, then down & away and down & in twice each); 6–8 CH down & away, CH middle-down, CB down & away; 9 CB from the stretch below the zone; 10 FB stretch down & away with a runner on 1B; 11 FB slide step down & in with a runner on 2B; 12 CH stretch down & away; 13 FB middle-down (strike one); 14 CB below the zone, 2 strikes; 15 FB above the zone, 2 strikes (the same finish as the four weekly routines). 8 FB, 3 CH, 4 CB.
- **Not part of the weekly sequence.** The four winter routines stay cumulative (every call in week 1 is still in week 4). Pre-Game stands apart, so it does not carry their calls. Its name goes into the Template column, so the dashboard and a merged file can tell a pre-game pen from a practice pen.
- **Where:** `templates.js` (fifth in the dropdown, after Hitter's Counts). The guide's Templates section lists five. The sweep's template check expects five names.
- **Unchanged:** the four weekly routines, their codes and script IDs.

### v49 · Dec 2, 2026
**Headline:** PitchSafe is gone from the Bullpen Chart. We are not using it this season.

- **Why:** Jim, Dec 2: *"We will not be using PitchSafe this year."*
- **Setup:** the pitchers table loses its PitchSafe 0–100 column. It now reads Pitcher, Stretch only, Runs.
- **Chart, Report and History:** no PitchSafe pill on the pitcher, and no PitchSafe in the text report.
- **Export and upload:** the **PitchSafe** column is dropped. The receiver maps columns by name, so new sessions leave that column blank in the Sheet; rows already there keep their numbers. No receiver, card or dashboard change (none of them read it).
- **Sessions already on an iPad:** a number typed before v49 stays in the saved data but is no longer shown or sent. A filed session re-uploaded because its notes changed goes up without it.
- **Guide:** the Pitchers line and the "recorded, not enforced" note no longer mention PitchSafe. `templates.js` drops "against PitchSafe" from its warm-up note (comment only).
- **Unchanged:** the Pitch Chart and Offense Chart never had PitchSafe.

### v48 · Nov 16, 2026
**Headline:** Live ABs look and work like the Pitch Chart: one way to chart a live at-bat in both apps.

- **Why:** Jim, Nov 16, on v47: *"I don't know that I love how that was implemented in the bullpen chart. Can't we make it behave almost exactly like the pitch chart does so we don't have to learn two approaches?"* v47 had the Pitch Chart's rules but its own screen: one long stack, a small pad above, the location grid further down, results above the pad.
- **The screen, in a live AB:** the at-bat header (At-bat 3, the pitcher, + New AB) and a big count, then **1 · Pitch type (stays set)**, then **2 · Called spot** and **3 · Location** side by side and the same size, Glove and ? Not known under the pad, the Pitch Chart's hints under each. **End the at-bat** sits on the right like the Pitch Chart's, with the at-bat chips under it, then This pen, the pitch log and the notes. W/S/SS, the situation and velo stay (bullpen-only) under the steps.
- **Like the Pitch Chart:** each call in the at-bat stays marked on the pad with its pitch number and type (hollow; the next call dashed; glove calls dashed grey). The location grid shows **this at-bat's** pitches, numbered 1, 2, 3 with the type, colored by execution. Tapping an at-bat chip shows its pitches; a closed at-bat can't take a call.
- **Decisions (Jim, Nov 16):** the pad calls **only the 8 numbered boxes** (the other 17 drawn, dimmed); the results column has the Pitch Chart's result buttons only, **no** How it was hit / Hard contact / Where it went. The 18 results in its order, so **IBB** and **SF** (an out) are new; the export's ABResult carries them; no new columns.
- **Unchanged:** scripted and freeform pens keep their screen (the same controls move back). Data, grading and CallSource as v47.
- **Also:** below 900px wide the Chart no longer scrolls sideways (the single column was growing to the velo strip).
- **Tests:** `tools/live-calls.js` 37 checks (+9: the layout, the 18 results in order, pad marks and the per-at-bat grid, an old at-bat's pitches, a closed at-bat refusing a call, back to a scripted pen); 5 of 5 deliberate breaks of the layout code caught. Sweep: the result pad is 18, its Not known checks point at the new pad; its 4 standing failures are unchanged. Upload, cards (fixture rebuilt with v48), location-numbers (footer v48), swcache, consistency, contrast, header, reset, roster, summary and opponents suites pass.

### v47 · Nov 13, 2026
**Headline:** Live ABs get the Pitch Chart's call pad. Every pitch is called before it is charted, with Glove for the catcher's calls and ? Not known.

- **Why:** Jim, Nov 13: *"Don't we need the where the pitch was called grid in the bullpen app for the live ABs?"* Through v46 a live AB took its call from a row of 8 buttons that **stuck from pitch to pitch**, and a new arm started on **0 (Middle)**. A charter who never touched it graded every pitch against Middle, with nothing on screen to say so, and E-022's pitch plan weighs live ABs the same as pens.
- **The pad:** in Live ABs the Location row is replaced by the call pad: the catcher's view, In on the left, the same 5x5 and the same 0 to 7 as the Pitch Chart's pad and the script. Only the 8 numbered boxes can be called (the bullpen grades against its 8 locations); the other 17 are drawn, dimmed. Tap a number again to clear it.
- **Called every pitch:** the location grid refuses a live pitch until it is called (*Called spot needed*, the pad outlined, the call card says *tap the call on the pad first*). The call clears after each pitch; pitch type and W/S/SS stay set. A live session saved by v46 reopens with nothing called.
- **Glove:** the catcher is calling; stays on until turned off; the pad goes dashed. Graded, and marked Glove. **? Not known:** one pitch; charted, never graded (the old *no spot called*, renamed to match the Pitch Chart).
- **Export and upload:** a **CallSource** column, last: Coach (the pad, the script or freeform), Glove or Unknown, the same words as the Pitch Chart. A v46 live pitch with no spot reads Unknown. The receiver adds the column by name; no receiver change.
- **Unchanged:** scripted and freeform pens (freeform keeps its Location buttons and its sticky call); grading (Unknown is left out, never a miss).
- **Not yet:** pen cards and the dashboard count a Glove pitch as graded like any other. The Pitch Chart's game card keeps glove calls apart; doing the same on pen cards is a cards change, logged.
- **Tests:** new `tools/live-calls.js` (28 checks: the pad, the refusal, clearing, Glove, Not known, the report, the CSV, a v46 session, freeform untouched); 5 of 5 deliberate breaks caught. Sweep's live checks updated (*? Not known* replaces *no spot called*; its 4 standing failures unchanged). Upload suite 218 (+1: CallSource reaches the Sheet). `cards.js`: the location-number check now builds its own v44 pen instead of assuming the fixture was filed by v44 (the fixture is built by the current bullpen); 285 pass. `location-numbers.js` footer v47. swcache passes.

### v46 · Nov 13, 2026
**Headline:** Name the mound on Setup. The header shows it, and tapping it opens Setup.

- **Why:** Jim, Nov 13, moving the game apps' opponent to Setup: *"Everything that defines a game - other than the date picker - should be done in Setup."* The mound is the bullpen's version, so all 3 headers now read the same: the Date as the one input, then a read-out (Opponent or Mound) that opens Setup.
- **What:** **Mound** is the first field in **This session**, beside Who's charting. The header's Mound is text, updated as you type, faded *Set on Setup* if it is ever blank (a new iPad starts on Mound 1, as before). It still carries from one session to the next. Same id (`s-pad`), same export and upload: no data change.
- **Tests:** `tools/opponents.js` (bullpen section: header has only the date to type in, Mound in This session, live header, refresh, tap opens Setup); `location-numbers.js` footer now v46; upload, sweep, roster-states and swcache pass for the bullpen. Includes v45.

### v45 · Nov 13, 2026
**Headline:** The locations are the middle snowman now: 0 to 7, with 7, 1, 0, 4 and 6 straight down the middle.

- **Why:** Jim, Nov 13: *"We need to revisit our pitch location numbers relative to the middle snowman approach."*
- **The 8 (catcher's view, In on the left):** 0 Middle-middle · 1 Middle-up · 2 Up & in · 3 Down & in · 4 Middle-down · 5 Down & away · 6 Below the zone (the dirt) · 7 Up, above the zone.
- **Was:** 0 Middle, 1 Up above the zone, 2 Up & in, 3 Down & in, 4 Down & away, 5 Below & away. 1 and 4 are new boxes; old 1 is now 7, old 4 is 5, and old 5 (below & away) goes to 6, below the zone, the chase pitch it was.
- **Saved sessions move on their own:** anything on the iPad from v44 (the live session, filed sessions, the freeform and live pickers) converts once, the first time v45 opens. An untouched template stays that template.
- **The 4 routines** carry the new numbers, the same calls ("leave them for now", Jim; the pitching coaches finalize the scripts before Jan 8). New script IDs: Fastball Command **3G1CMX**, Breaking Ball & Stretch **7B354P**, Holding Runners **J68J7Z**, Hitter's Counts **8P0C46**.
- **Export:** CalledSpot is the new number and SpotName the new name. The Build column tells v44 rows (old numbers) from v45 rows.
- **Tests:** `tools/location-numbers.js` (39 checks, both apps), plus every app suite.

### v44 · Oct 22, 2026
**Headline:** Readability in light and dark mode, all 3 apps (Bullpen v44, Pitch Chart v34, Offense v51).

- **Why:** Jim, Oct 22: *"In the Pitch Chart app, the text for the Starting Pitcher dropdown is black and not
  readable. Fix it and evaluate the other two apps for similar issues."*
- **The reported bug:** a `<select>` does not inherit the page's text color, and the Pitch Chart only told
  inputs to. On a dark-mode iPad every Pitch Chart drop-down (starting pitcher, home or away, the lineup's
  Pos) drew black text on a dark box (1.3:1). All 3 apps now set selects and text areas to inherit.
- **Found by the new check, fixed in all 3:** the shared label grey was 2.6:1 on the grey panel band (now
  4.6:1, light and dark); dark-mode orange buttons and selected tabs had white text at 2.6:1 (now dark text,
  7:1, as the bullpen already did); pitch markers and bullpen pips had white text on the bright dark-mode
  colors (now dark text); the bullpen's PitchSafe boxes were white with light text in dark mode; navy used as a
  text color disappeared in dark mode (slot numbers, the NOW tag); faded hints (*stays set*, *catcher's view*)
  and the in-play pitch chips; header field labels lifted a little.
- **Tests:** new `tools/contrast.js` walks every visible piece of text and every control on every tab, in
  light and dark, and fails anything under 3:1. Before: 230 unreadable items; now 0. White on the Titans
  orange stays at 4.2:1 in light mode (bold capitals; darker would change the team color).

### v43 · Oct 20, 2026
**Headline:** Before Setup is done, the Chart tab opens to a **Not ready to chart yet** screen instead of
bouncing back to Setup. The same in all 3 apps (Bullpen v43, Pitch Chart v33, Offense v50).

- **Why:** Jim, Oct 20: *"It feels a little clumsy to not be able to select one of the tabs, but being able to
  select a tab and not do anything seems weird too."* He chose the screen that says what to do, with
  generic wording: *"Still Needed - Complete Setup"*.
- The screen: **Not ready to chart yet** / *Still needed: Complete Setup* / **← Back to Setup**. The Chart tab
  stays lit; the strip and the Lineup button stay hidden. Back to Setup lands on Setup with the Ready box
  amber and its full list of what is missing. Only before the first pitch, as before.
- Tests: `tools/consistency.js` 45 checks (the screen, its words, the lit tab and Back to Setup in all 3;
  proved by putting the old bounce back in one app); `header-finish.js` 87.

### v42 · Oct 20, 2026
**Headline:** The Chart tab waits for Setup, the same as the Pitch Chart and Offense Chart.

- **Why:** Jim, Oct 20: *"The Bullpen Chart lets me flip between Setup and Chart without entering any setup
  information, but the Pitch and Offensive charts do not."*
- Until the Ready box is green (at least 1 pitcher, and a script unless every arm is freeform or live), the
  Chart tab and a zone tap bring you back to Setup and the box turns amber. Only before the first pitch.
- The Ready box wording matches the others: *Not yet. Still needed: at least 1 pitcher.* Once the session
  is under way it says so and the button reads *Back to charting*.
- Tests: `tools/consistency.js` (44 checks) now checks the lock in all 3; `header-finish.js` 86.

### v41 · Oct 20, 2026
**Headline:** The arms on this mound move to the header strip, the same as the Pitch Chart's.

- **Why:** Bundle D of the consistency review. Jim approved the mockup and the 4 numbers (*"Those look
  right"*): one "who's pitching" strip in all 3 apps, the Pitch Chart's header row.
- **Tests:** `tools/consistency.js` (42 checks) now checks the strip in all 3: under the header, Chart tab
  only, the one throwing in white, 4 numbers in the same style. Proved by hiding it in one app.
- A chip per named arm (slot, name, pitches as *4 of 25* on a script; the one throwing in white; a finished
  card dimmed with a check), then 4 numbers for the one throwing: **Pitches**, **On the spot**,
  **Spot+close**, **Strikes**. Replaces the *Who's throwing* strip. Chart tab only.

### v40 · Oct 20, 2026
**Headline:** Bundle C: the bullpen moves onto the design the other 2 apps share.

- **Why:** Jim, Oct 20, after the consistency review (`claude/consistency-review.md`): *"All four bundles"*,
  pitch types *"FB CT SL CB CH SP"*, *"Next Hitter"*, Delete gone (*"we don't want to delete anything from the
  iPad"*), and the Offense Ready list. Bundle D (one "who's pitching" strip) is a mockup first.
- **Header:** the shared top bar. *LEGEND TITANS / Bullpen Chart · v40*, then **Date** and **Mound** (moved up
  from Setup, where the other 2 keep date and opponent), the 4 tabs, Guide and Finish & file.
- **Setup:** the Session panel is **This session** (who's charting and the practice switch).
- **Look:** the shared palette (navy, greens, reds, ambers), grey panel header bands, 10px corners, the shared
  button size, notice boxes, footer line; dark mode keeps working.
- **Wording:** pitch types **FB CT SL CB CH SP**, renumbered 1 to 6 in that order (scripts and exports store
  the letters, so nothing saved changes); *Go back* is **Undo last pitch**; offline wording matches.
- **Tests:** new `tools/consistency.js` (37 checks) reads the same thing out of all 3 apps and expects one
  answer: header, Setup order, notices, buttons, pitch-type order, Export, dialogs, Filed note, History,
  footer, title. Proved by drifting one app at a time. `tools/game-ready.js` gains `FILL_OFFENSE`.

### v39 · Oct 20, 2026
**Headline:** *Reset this session* becomes **Start over** (same behavior), with **Clear pitches** beside it.

- **Why:** Jim, Oct 20: *"Should we add the 'Reset this session' functionality to the pitch and offense
  charts? Would definitely be helpful in Practice mode."* He chose to offer both kinds of reset, and to
  make all 3 apps match.
- **Clear pitches** keeps everything on Setup and clears everything charted, so the same session can be
  charted again. **Start over** takes Setup back to blank. Both on the Setup tab, both ask first with the
  pitch count and point to Finish & file, neither touches History. Same pair, same place, all 3 apps.
- Tests: `tools/reset.js` (56 checks across the 3 apps), each app's clear proved by breaking it.
- Clear pitches keeps the script, template, names and modes; clears pitches, at-bats, call changes and
  notes, and gives the session a new id (a new session to the dashboard).

### v38 · Oct 20, 2026
**Headline:** The **Report tab is the Session summary**, the same as the Pitch Chart's Report tab (v28).
The separate *Session summary & notes* page is gone.

- **Why:** Jim, Oct 20: *"I think the more similar we can make the apps the easier the learning curve
  should be for new users."*
- **Report tab, top to bottom:** the summary header (mound, date, template, pitches, and an *in progress*
  pill), the mound leaderboard, every arm's card with his 2 notes as **editable boxes**, then Export
  (.csv and .txt) at the bottom. Notes typed here are the same notes as the Chart tab's boxes.
- **History > Summary** opens the same Report page for that filed session: *← History* at the top, its
  upload pill, History stays lit, only the 2 notes editable, and both Exports export **that** session.
  The Report tab button always returns to the session in progress.
- An arm with notes but no pitches still gets his card.
- Header order unchanged; it already matched the other 2 apps (Setup, Chart, Report, History, Guide,
  Finish & file).

### v37 · Oct 19, 2026
**Headline:** A **Session summary** for any session, today's or one in History, with the 2 notes under each
arm's numbers, and a note changed after the session is on the dashboard goes back up on its own.

- **Why:** Jim, Oct 19, after the Pitch Chart got its Game summary: *"Let's build it for both the bullpen
  and pitch chart apps."* Until now a filed session could only be exported; it could not be opened.
- **Open it:** *Session summary & notes* on the Report tab (this session), or **Summary** beside any session
  in History. Back returns to where you came from.
- **The page:** the Report tab's card for every arm who threw (the card code is now one function,
  `rptCard`, shared by both), with **To the pitcher** and **Coach only** editable underneath. Numbers are
  read-only.
- **Changed notes:** on a session already uploaded, an edit marks it `notesDirty`; History shows *notes
  waiting*; the next upload sends **only the notes** (`update: "notes"`) and the receiver replaces that
  session's note rows. On a session not yet uploaded, the first upload carries the new notes anyway.
- **Receiver 3** (`receiver/Code.gs`): game notes land on `Game_Notes`; an upload marked `update: "notes"`
  for a record already in **replaces** that record's note rows and touches nothing else (a notes update
  for a record not in yet is answered *try later*; any other update, or a notes update carrying anything
  but notes, is refused). Redeploy as a new version of the same deployment **before** pushing.
- **Tests:** new `tools/summary.js` (both apps, 28 checks); `tools/receiver/upload.js` (205) covers the
  notes re-send end to end and receiver 3's update rules. Each new guard proved by breaking it.

### v36 · Oct 19, 2026
**Headline:** Coach's comments split into **To the pitcher** and **Coach only**, and both go to the
dashboard with the session. First step of E-011, the player feedback loop.

- **Why:** Jim, Oct 19: *"Yes, comments should be split."* Players will get a pen card and their own page
  (E-011), so the app needs a note meant for the kid and one that never reaches him.
- **Chart tab:** the panel is now *Coach's notes* with 2 boxes. **To the pitcher** (he will read it) and
  **Coach only** (never shown to him). Comments typed before v36 were written for coaches, so they stay
  Coach only (`p.comments` keeps its meaning; the new field is `p.note`).
- **Report tab and .txt:** both notes, labelled.
- **Upload:** a second table, `notes`, one row per pitcher who threw or has a note: `SessionID`, `PitcherID`,
  `Pitcher`, `PitcherLast`, `PitcherFirst`, `Pitches`, `ToPitcher`, `CoachOnly`, `Practice`. Lands on
  `Bullpen_Notes`. Practice sessions are still never sent.
- **Receiver 2** (`receiver/Code.gs`): accepts the bullpen `notes` table, and makes a tab it needs on first
  use, so the season Sheet needs no second `setup()` run. **Redeploy it before pushing v36**: Deploy >
  Manage deployments > edit (pencil) > Version: New version > Deploy. Same URL, same key. If v36 goes out
  first, its uploads are refused (red line on History) and simply go through after the redeploy.
- **Tests:** `tools/receiver/upload.js` (162 checks) covers notes on a Sheet set up by receiver 1, the tab
  made on first use, formula-shaped notes staying text, and both notes reaching the Sheet in the right
  columns. Each new guard proved by breaking it.

### v35 · Oct 19, 2026
**Headline:** The end-of-pen card says **All Bullpens Complete** (Jim's wording), not *Everyone's done*.

- Text only: the card, the guide and `tools/header-finish.js`. v34 was already pushed with the old wording,
  so this is its own build; a cache bump is the only way an iPad that loaded v34 sees the change.

### v34 · Oct 19, 2026
**Headline:** **Finish & file** moves to the header, a **Ready to chart** box ends Setup, and the Chart tab
says **Everyone's done** when the whole mound has thrown the script.

- **Why:** Jim, after his first real-iPad pens (Oct 19): *"When I finish charting I'm unlikely to go back to
  the Setup page to finish and file so maybe there is a better location for that,"* and the header's
  Export button *"I don't think we are using that."* Since the upload, filing is what sends a session;
  exporting is a backup.
- **Header:** *Export now* is gone. **Finish & file** (orange) takes its place on every tab once a pitch is
  charted, and goes away after filing. It still asks before it files.
- **Fixed on the way:** the old *Done for today?* bar was meant to show on every tab, but it was only
  refreshed when Setup redrew, so in practice it appeared only after going back to Setup. Removed; the
  header button is refreshed on every save, so it cannot go stale.
- **Ready to chart** (Jim: *"there is nothing that says that it is ready to chart"*), at the bottom of
  Setup. Ready = at least 1 named pitcher, and a script loaded unless every pitcher is Freeform or Live ABs.
  Ready shows a green edge, a check and what is set (*1 pitcher · Fastball Command · 25 pitches*) and a
  **Start charting** button; not ready says what is missing and the button waits.
- **Everyone's done:** when every named pitcher has thrown the whole script, the call card says so, with a
  Finish & file button. Freeform and live pens have no end, so they use the header button.
- Export stays on the Report tab and beside every session in History.
- **Tests:** new `tools/header-finish.js` (all 3 apps, 42 checks), each new guard proved by breaking it.
  `tools/receiver/upload.js` now files through the header button.

### v33 · Oct 16, 2026
**Headline:** A pitcher who has finished his pen gets a **green check**, not a line through his name.

- **Why:** Jim, looking at the deck screenshot: the struck-through names read as *inactive*. They were
  finished arms. His call: *"How about a checkmark next to them when they are done and a dash (or
  nothing) if they haven't gone yet?"*
- **Done:** a green check before the name and a slightly greyer card. No strike-through, no fade, so it
  reads as finished rather than switched off. Still tappable to look back at his pen.
- **Not gone yet / in progress:** no mark. The card already says how many he has thrown, and a dash on
  every waiting arm was noise.
- The check is drawn by CSS (`::before`), so the name's text is unchanged for the tests and anything
  that reads it. The card also gets a *Finished his pen* tooltip.
- Same rule for who counts as finished as before (`pitcherDone`): every pitch in the script thrown.
  Freeform pens have no script, so nobody gets a check there.
- Upload, practice mode and everything else unchanged from v32.

### v32 · Oct 15, 2026
**Headline:** Filed pens go to the coaching dashboard on their own, a **Practice session** switch
keeps training pens out of it, and the red **Erase everything** button is switched off for the winter.

- **Upload on its own.** Every filed session is sent to the program's upload receiver (a Google Apps
  Script on the program account that writes into the season Sheet). It sends at filing, 600 ms after
  the app opens, when the iPad gets signal back, and when the app comes back to the front. Oldest
  first, one at a time, and it **stops at the first failure** so a dead connection is not hammered.
- **Never blocks.** Charting, filing and every tab work while a send is in flight. A send that takes
  longer than 20 seconds is abandoned and tried again next time.
- **Marked sent only on the receiver's ok.** A session is stamped `up` only when the receiver says it
  stored it (or already had it). Anything else leaves it queued with the reason. Sending the same
  session twice is harmless: the receiver ignores a RecordID it already has.
- **One status line on History** (*Every filed session is on the dashboard* / *2 sessions waiting
  to upload* / red if the receiver turned something away) and a pill per session: **on dashboard**,
  **waiting**, **practice**. The "unsent" export nag only shows on a build with upload switched off.
- **Practice session** switch on Setup. A practice pen charts and files like any other but is
  **never sent**. A bar on the Chart tab says it is on, it switches itself off at filing so the next
  pen is real, and the export carries a new `Practice` column.
- **Erase everything is off:** `var ALLOW_WIPE = false;`. Hidden, disabled, no handler. The control
  is still in the code, and the suite still proves it by serving the app with the switch forced on.
- **One config spot:** `UPLOAD_URL` and `UPLOAD_KEY`, just under `BUILD`. A blank URL means upload
  is off, the app says so on History, and the old export pills come back. **v32 ships with the real
  receiver's address and key** (deployed by Jim Oct 15 on the program account). The key is not a
  secret, it is in public app code by design; the receiver never returns data.
- **No test can reach the real receiver.** Every suite's browser is launched with Google's script
  hosts unresolvable, and the upload suite rewrites the address to its stand-in and refuses to serve
  the page if the real one survives. `version-audit.py` now checks the URL shape and the key length.
- **How it talks:** a plain-text POST with no custom headers, so the browser sends no preflight
  (Apps Script cannot answer one), following Apps Script's redirect to the reply.
- **Tests:** `tools/receiver/upload.js` (99 checks: the receiver on a stand-in Sheet that turns
  unguarded text into formulas and dates the way Sheets does, then the real app in Chromium against
  it on another origin: filing, practice, no signal, a lost reply, a refusal, a slow receiver, four
  mounds at once). The sweep gained the practice switch and the upload line.

### v31 · Oct 9, 2026
**Headline:** A red **Erase everything on this iPad** button, for testing. It deletes the session in
progress *and everything in History*, which nothing else in the app does.

- **Why:** Jim, testing through the back half of the season — *"if I am testing during a game
  between now and the winter I need to be able to clear and start over."* Every other control
  protects History on purpose; this is the one that does not, and it is the only one.
- **It names the cost before it does anything**, counted from what is actually there: the session in
  progress with its pitch count, how many filed sessions are in History, and **how many of those have
  never been exported** — the only genuinely unrecoverable part. It points at History's Export
  button as the way out, and **Cancel is the button it opens on**.
- **The roster is never touched.** It ships with the app, is read-only, and its storage key is
  *shared with the other two apps* — wiping it here would silently change their banners. Only this
  app's own keys go: `titans-bullpen-v1, titans-bullpen-archive-v1`.
- **It reloads rather than re-renders.** Half the app's state lives in module variables, and a
  render would write them straight back into the storage just emptied.
- Same control, same wording and same warning in all three apps, per the shared-ritual rule.

- **It has a switch, and the switch is the point.** Jim: *"Make this a feature that is easily
  turned on and off for testing purposes. It will NOT exist once we get to the real charting."*
  One line, `var ALLOW_WIPE = true;`, sitting **immediately above `BUILD`** — bumping the version
  is the one ritual that happens before every push, so the flag cannot ship without being read.
- **`false` hides the block, disables the button and never binds the handler.** Jim's call on the
  shape: *"Should just disable the button / and hide it."* Three independent reasons nothing
  happens, so none of them is load-bearing alone, and flipping back to `true` restores the control
  with nothing to put back. The suite proves **both positions** by serving the app with the flag
  actually flipped, rather than by reading the branch and believing it.
- **`tools/version-audit.py` shouts about it.** Any app with the flag on prints
  `!!! ERASE EVERYTHING IS ON` and a reminder, so the pre-push check surfaces it every time.

### v30 · Oct 9, 2026
**Headline:** The version number in the guide's footer was wrong, and had been for
twenty-one releases. Nothing else changed.

- It said **app v8** at the bottom of the guide while the top of the same page said
  **v29**. Two different version numbers on one page is the exact confusion the build
  stamp exists to prevent, so it is worth a release on its own.
- **Why it rotted:** `tools/version-audit.py` checked five version locations and the footer
  was not one of them. Every other location has a symptom when it goes wrong — the app nags,
  or a coach follows the wrong instructions. A footer nobody reads has no symptom at all, so
  nothing ever caught it. **It is the sixth location now**, and it was proved failable before
  being trusted.
- All three apps were stale in the same way at the same time: bullpen said v8, offense v27,
  the Pitch Chart v14. All three are fixed in one push.

### v29 · Oct 7, 2026
**Headline:** The roster list is folded away by default. The banner that tells you *which* roster
this iPad has is still right there — one tap opens the players when you want them.

- **Why.** 66 players is about 2,200 pixels of list, and it sat directly above **Pitchers on this
  mound** — roughly three screens of scrolling between the script and the panel you actually start
  a session with. You pick arms off a dropdown, so the list is reference, not the screen.
- **The banner stays visible.** That was the one thing worth arguing about: it is what catches a
  sample roster, a leftover local one or a stale iPad *before* a session, and a signal behind a tap
  is a signal nobody reads.
- **It opens itself when something is wrong.** Green banner → folded. Amber or red → already open,
  because the list is the next thing you want to see.
- The button says **Show all 66** so you know the size before you tap, and **Hide the roster** once
  it is open.
- Closed again every time the app opens — predictable rather than clever — but once you have
  tapped it open it stays open while you work, even as the screen redraws.

### v28 · Oct 7, 2026
**Headline:** Releasing a roster is now just dropping the file in and pushing. No version numbers
to bump, nothing to remember.

- `roster.js` is the **one file the app checks the server for first**, falling back to the copy it
  already has. Everything else is still cache-first, which is what makes the app open with no
  signal.
- **Why it changed.** A roster is data and changes far more often than the app does — jerseys in
  the spring, a kid added, a spelling fixed. Under the old rule every one of those was a code
  release with two version numbers to bump, and forgetting them failed *silently*: the server had
  the new roster, every iPad kept the old one, and nothing on screen said so.
- **It will not hang on bad wifi.** The network gets **2.5 seconds**, then the app serves the
  roster it already has and carries on. That matters more than it sounds: a gym wifi that accepts
  the connection and never answers would otherwise freeze the app on its own roster, before the
  first pitch. Measured: usable in **2.6s** against a server stalling for 6.
- A response that arrives after the app gave up is **not** saved. Storing it would mean the next
  session showed a roster this one declined to use.
- **Still bump the cache for an app change** — index.html, the guide, templates.js. That part is
  unchanged.

### v27 · Oct 7, 2026
**Headline:** Last and first name are separate now, which fixes a real bug: two players
with the same last name used to import as **one person**. On screen a player still reads as
just his last name — he only picks up an initial when there's a second one of him.

- **The bug.** Uploading a roster with a senior Dieker and a freshman Dieker produced **one**
  player. The second overwrote the first's class and throwing hand, the Roster Manager reported
  "1 updated" — indistinguishable from a normal re-upload — the duplicate guard said *"every name
  unique"*, and the release was not blocked. One kid's winter silently became another kid's.
  The guard could never have caught it: the collision happened during the import, before there
  were two rows to compare.
- **The fix.** Identity is now **last + first**. Two Diekers are two people with two IDs.
- **What you see on an iPad is unchanged for almost everybody:** a player reads as
  **"Dieker"**. He only becomes **"Dieker, T"** when somebody else on the roster shares that
  last name, and **"Dieker, Tom"** if the initial collides as well. Nothing to type, nothing to
  remember — and no more hand-typed "Dieker, T" baked into every export forever.
- **The roster read-out** on Setup gained a **Shows as** column, so you can see exactly what the
  app will print before you release.
- **Export is 37 columns** — `PitcherLast` and `PitcherFirst` added. `Pitcher` is still the
  display name, and it is now explicitly *for reading, not grouping*: it can change between
  releases when a brother joins. **Group on `PitcherID`.**
- A record from an older session is read as a last name, or split on a comma if it has one.
  Nothing guesses at "Tom Dieker" — the order would be a coin flip.

### v26 · Oct 7, 2026
**Headline:** The roster now ships with the app. You can read it on Setup; you can't change it.
Wrong or missing name — tell Jim and it's fixed in the next update.

- **The roster is a read-out.** No Add, no upload, no paste, no "move everyone up a class". The
  panel lists the released team — name, class, throws, bats — sorted seniors first.
- **Why it stopped being editable.** Every export joins on `PitcherID`. While each iPad kept its
  own roster, the same kid typed on two iPads got two different IDs, and his winter split into two
  pitchers the moment the files were stacked up. One released list is the fix, and it is the
  identity problem actually solved rather than deferred.
- **A banner says which roster this iPad has**, in four states:
  - Green **Released roster** with the release date — what you want.
  - Red **SAMPLE roster — not the real team** — the placeholder that ships until the first real
    roster is released. It *works*, which is the whole danger: nothing else would stop a coach
    charting an entire session against IDs that join up with nothing. The banner says so plainly.
  - Amber **Leftover local roster** — the iPad is still showing a list somebody typed into it
    before releases existed. It charts fine, but its IDs match nobody else's, so get that iPad
    onto the current version before the next session.
  - Red **No roster** — the build arrived without one.
- **Nothing you charted is affected by a roster change.** A session stores the name and hand it was
  charted under, so a filed bullpen still reads correctly years later. A pitcher who has since come
  off the roster keeps his name on the mound slot, marked *(not on the roster)*.
- A released roster is **never** copied into the iPad's own storage. That sounds like a detail; it's
  what stops a future build that shipped without `roster.js` from serving a frozen old release and
  looking exactly like a current one.
- `roster.js` joins `templates.js` in the service worker's file list, so the roster is there with
  no signal.

### v25 · Oct 7, 2026
**Headline:** Upload the roster as a .csv straight out of Excel. Plus two hidden ID columns in the
export so a merged season groups correctly.

- **Upload a .csv.** Header row in any order and any capitalisation (`Name, Class, Throws, Bats`),
  or no header with the name in the first column. Class accepts `Jr`, `Junior` or `11`. Commas
  inside a quoted name are handled — `"Hasche, J",Jr,R` lands as one person.
- Re-uploading a corrected file **updates and never duplicates**, so you can drop a fixed export
  straight over the top of the old roster.
- **Paste a list** stays for a handful of names, and is the fallback if a locked-down iPad refuses
  to open a file picker.
- **`SessionID` and `PitcherID`** on every exported row. You never see or type them. They exist
  because **a name is not a key**: two kids share a last name, a spelling gets corrected in
  February, and a merged season quietly becomes two people or one. Fixing a name does not change
  the ID. `SessionID` does the same for sessions — Mound + Date isn't unique, so a morning and an
  afternoon group on the same mound would otherwise merge into one.
- The export is now **35 columns**.

### v24 · Oct 7, 2026
**Headline:** Type the team once. One roster now backs the Bullpen Chart and the Offense Chart,
with class year and throwing arm on it, and you pick each arm for a session off a list instead of
typing a name.

- **A roster panel** on Setup, above the mound list. **Paste a list** is the fast way in — one per
  line, `Name` alone works, `Hasche, Jr, R` gives you class and throwing hand in either order. A
  name already on the roster is **updated, not duplicated**. Nobody types fifty kids on an iPad.
- **Shared between the Bullpen Chart and the Offense Chart.** They live on the same origin, so
  they read the same saved roster. Whatever the Offense Chart already had is adopted automatically —
  nothing to retype. Fixing a spelling once fixes it everywhere, including in sessions already filed.
  **The Pitch Chart is not wired in yet** — it still types our pitchers free-form. Same origin, so
  it's a small change, but it hasn't been made. *(Done in Pitch Chart v18, Oct 7.)*
- **Class** is Fr / So / Jr / Sr, a picked list. This is the field a peer comparison needs: a
  sophomore measured against sophomores says far more than one measured against the program.
  **Move everyone up a class** handles June. *(Changed Oct 7: the bump now removes graduating
  seniors — see **The roster** below.)*
- **Throws and Bats are separate fields.** One "hand" would have been wrong in one app or the
  other — plenty of kids throw right and hit left.
- **The mound list is one picker per slot.** Class and throwing hand print beside it as a read-out,
  because the roster owns them; two places to edit one fact is how they drift apart. A kid can only
  be on one slot per session, so a name already picked drops out of the other lists.
- **Jersey number is gone** from the bullpen. A bullpen needs a name. The export carries `Class`,
  `ClassName` and `Throws` where `Jersey` used to be.
- A pitcher charted before the roster existed keeps his name, marked **(not on the roster)**.
  Nothing already charted loses its owner.

**Not yet built, and worth knowing:** the peer comparison *report* can't live in the app. One iPad
only holds its own mound's sessions, so a ranking against the whole class would be computed from a
quarter of the data and look authoritative. The export now carries class on every row, so the
comparison is computable in Excel today and in the roll-up (E-005) when it exists.

### v23 · Oct 6, 2026
**Headline:** The Chart tab now moves to the next pitcher on its own when the one on screen
finishes his card.

- Setting a pitcher up on Setup never moved the Chart tab to him, so you could enter your second
  arm, tap Chart, and still be looking at the first one's finished card with nothing saying so.
- The pitcher strip at the top is now labelled **"Who's throwing — tap a name to switch."**
  Unlabelled it read like a header.
- A pitcher who has finished his card is **dimmed and struck through** on the strip.
- His card now carries a **"Vance is up →"** button. The old copy said "Next pitcher" and wasn't
  a button.
- Leaving the Chart tab and coming back moves to the first **named** pitcher with nothing charted.
  The five blank rows a fresh session ships with are skipped — they aren't people until you name
  them.
- If you tap a name yourself, that choice sticks. Going back to a finished pitcher to look at his
  zone is deliberate, so tabbing to Report and back won't steer you away.

### v22 · Oct 6, 2026
**Headline:** Live ABs. Set a pitcher to **Live ABs** on Setup and you can chart him facing hitters
— count, at-bat result and AO3+.

- A **count** at the top of the at-bat, worked out from where you plot each pitch. In the zone is a
  strike. Nothing to enter.
- **At-bat chips** across the top, one per AB, each with its result and pitch count. Tap one to fix
  a mis-tapped result.
- **Sixteen results**, the same list as the Pitch Chart. Tapping one closes the at-bat and opens
  the next, so the next hitter costs no extra tap. A closed at-bat refuses another pitch and says
  so rather than quietly appending.
- **The called spot is optional in here** — there's a `— no spot called` button. Those pitches are
  **left out of the execution numbers, not counted as misses.** A competitive inning where nobody
  called spots would otherwise read as the worst command of the winter. The KPI label says
  `Spot · of 12 graded` when some are ungraded, and the zone pip is outlined instead of coloured.
- **AO3+**, the same two-character code as the Pitch Chart and last winter's spreadsheet:
  `++` ahead and got the out (2 pts) · `+-` ahead, no out (1) · `-+` behind, got the out (1) ·
  `--` behind, no out (0). The report shows all four counts rather than one percentage.
- **Export:** `Mode=Live` plus four new columns — `AB`, `ABResult`, `ABOut`, `AO3plus`.
  `Result` (the execution grade) is now **blank** for an ungraded pitch where it used to say `Miss`.
- **Fixed:** a pitch with no called spot made the call card dereference a target that wasn't there
  and threw, which killed the whole render — the pitch went into the data and the screen froze with
  no error. Worst kind of bug; now guarded, with a test that goes red if it comes back.

### v21 · Oct 5, 2026
**Headline:** Four winter routines, a reset button, no more sample, and a build stamp you can tap
to fix a stuck update.

- **Four cumulative routines** in `templates.js` — Fastball Command (25), Breaking Ball & Stretch
  (30), Holding Runners (35), Hitter's Counts (40). Every call in week 1 is still in week 4, which
  is what makes a pitcher's week-over-week numbers comparable. See
  `claude/bullpen-winter-scripts.md`.
- **Situations are a picked list** — Runner on 1B, Runner on 2B, 2 strikes chase, 2-0 O/S strike —
  exported as both code and label. Typed notes never group in Excel.
- **Slide step (`SS`)** added to the delivery column; the header reads W/S/SS. `SS` not `SL`,
  because SL is already the Slider.
- **Script columns reordered** to W/S/SS · Pitch · Location · Situation, and *Spot* renamed
  *Location*.
- **The sample session was removed**, and old saved copies of it are discarded on load. Its
  hand-built script had a ScriptID matching no routine, so a coach running it broke the four-mound
  comparison silently.
- **Reset this session** added, with a confirmation that names the pitch count.
- **Fixed:** a stale cache could serve the old app forever. The amber build stamp is now a
  **button** — `v23 ≠ v21 · tap to fix` — that clears the saved copy and reloads, leaving your
  charted data alone.
- **Fixed:** every confirmation dialog was dead in the shared playground link (the sandbox has no
  native dialogs), so Finish & file, Delete and Reset did nothing there. Replaced with in-page
  confirms. They always worked on an installed iPad.

### v11–v20 · late Sept – Oct 5, 2026
Not logged at the time. This file starts here; earlier history is only in the conversation
transcripts. The headline for the stretch: **Finish & file plus a History tab** (so a second real
session became possible at all — before that the only reset lived inside the sample banner, which
disappeared the moment you cleared the sample), the velo strip, the called-spot grid and Chebyshev
execution grading.

---

## Pitch Chart (game)

### v39 · Dec 28, 2026
**Headline:** The call pad shows 8 (middle-in) and 9 (middle-away), the same numbers the bullpen uses.

- **Why:** the last piece of E-015. Bullpen v52 added the inner and outer thirds at the belt as locations 8 and 9; here the boxes worked but carried no number. "Fastball 8" is now one tap on the pitch type and one on the 8, in January and in April.
- **Unchanged:** what a call saves, how it is graded, the export. A game charted before v39 reads the same.
- **Tests:** `tools/location-numbers.js` checks one set of 10 numbers against both apps.

### v38 · Nov 13, 2026
**Headline:** The Opponent dropdown always shows on Setup. A game typed before the list opened with only a text box.

- **Why:** Jim, Nov 13: *"v55 doesn't show the opponent as a dropdown."* A game started before the list, with the opponent already typed, opened in Other team mode, and Other team **replaced** the dropdown with the text box. That was a leftover from when the picker sat in the header and only one control fit. Reproduced, then fixed.
- **What:** the dropdown always shows. Other team adds the text box **under** it with the typed name; picking a list team closes the box; emptying it closes it too. The header read-out is unchanged.
- **Tests:** `tools/opponents.js` 80 checks (+4: a typed game reopens with the dropdown on Other team and the name under it; picking a list team from there). Every suite passes; `swcache` passes.

### v37 · Nov 13, 2026
**Headline:** Pick the opponent from the list instead of typing it. Pull a lineup puts last time's game against that team first, even if it was typed differently.

- **Why:** E-012. Jim, Oct 28: *"I can pre-load the teams that we play so there won't be any issues with that."* Nov 13: the head coach says the 2027 schedules are final; *"Any reason we can't just build all of that?"*
- **The list:** `opponents.js`, the same file in `game/` and `offense/`: 19 teams from the 2027 schedules, each with a permanent **id**, a **name**, a **short** name for the header and **aka** spellings from our schedules (PONDO, T-RIDGE, CV, CHAP, CREEK, Regis, Valor, HRHS, DCHS). **Data, not code:** the worker asks the network first with the 2.5 second limit, exactly like `roster.js`, so editing the list needs no version bump. Add a team by copying a row with a new id; never change or reuse an id.
- **Setup, not the header** (Jim, Nov 13: *"Everything that defines a game - other than the date picker - should be done in Setup"*): the Opponent picker is the first field of **This game** on Setup, full width, full names A to Z. **Other team** at the bottom swaps it for a text box, for a tournament team; emptying the box brings the picker back. A typed name that is on the list (its name, short name or an aka, ignoring case, spaces and "HS") is filed as that team. The Ready box says *(not on the opponent list)* after a typed team, so Jim knows to add it, and now ends *"The date is at the top of the screen; everything else is here."*
- **The header** keeps an **Opponent** read-out in the same place: the team's short name (Highlands Rch), what was typed, or a faded *Set on Setup*. It updates as you type; hovering shows the full name; **tapping it opens Setup**. The date is the header's only input.
- **Matching:** a game keeps **opp** (the name, as before) and **oppId**. A game typed before the list ("Rock Canyon HS") still matches Rock Canyon, through the spellings.
- **Export and upload:** **OpponentID** is the last column, blank for a team not on the list. The receiver adds it by name; no receiver change.
- **No opponents.js:** the header is the old text box and nothing else changes.
- **Tests:** new `tools/opponents.js` (76 checks: the file, the picker on Setup, the header read-out and its tap, Other team, aka spellings, refresh, 1080 wide, no list, the Pull order, the export, and the bullpen's Mound); upload suite +2 (OpponentID reaches the Sheet). 7 deliberate breaks of the new code, all caught after adding 1 check. Expected test updates: OpponentID after Inning/Outs (`offense-innings.js`), on the notes table (`hitter-notes.js`), the off-list note in the Ready box (`header-finish.js`), the v37 footer (`location-numbers.js`). Every suite passes; the sweep's 4 standing failures are unchanged. `swcache` passes for both apps.
- **Pull a lineup:** games against the picked team come first, matched on the id.

### v36 · Nov 13, 2026
**Headline:** The call pad has the bullpen's numbers, and a Glove and a ? Not known button for when the catcher calls it.

- **Why:** Jim, Nov 13: *"I envision telling whomever is doing the charts what I called in the form of - fastball 1 location."* And: *"how we handle those if the catcher is calling pitches and we don't know exactly which location he calls."*
- **Numbers:** the 8 boxes the coaches call carry 0 to 7, the same boxes as bullpen v45. "Fastball 1" is one tap on FB and one on the 1. Every other box can still be called by tapping it.
- **Glove:** the catcher is calling and you can see where he set up. Turn Glove on and tap that box every pitch; it stays on until you turn it off, and between at-bats. Graded, but reported apart from the dugout's calls.
- **? Not known:** nobody saw the call. One tap answers one pitch. Counts for the pitch count, strikes and the result; never graded on execution. The called-spot rule from v35 still holds: a pitch needs a number, a glove spot or ?.
- **Report and export:** the card reads *1 of 1 landed on the spot or next to it. On the catcher's glove: 1 of 2 on or next to it. 1 pitch with the call not known, not graded.* The pitch log gets a **CallSource** column (Coach, Glove, Unknown); the receiver adds it to the Sheet by name.
- **Tests:** `tools/location-numbers.js`; every Pitch Chart suite passes.

### v35 · Nov 6, 2026
**Headline:** Every pitch needs a called spot now. Tap the call, then where it crossed.

- **Why:** Jim, Nov 6: *"I want the pitch called location to be required."* The execution ladder on the
  coaches dashboard grades bullpens, live ABs and games on the same rule (on the spot or next to it). The game
  step only means something if every pitch carries a call.
- **What changed:** a location tap with no call is refused. The hint under the location grid says *Tap the
  called spot first, then where it crossed*, and the call grid gets a red outline for 2 seconds. With a call
  set, the same tap logs the pitch as before and the call clears for the next pitch.
- **Hints:** the call grid reads *Tap what was called, every pitch*; the location grid reads *Call first, then
  where it crossed* until a call is set.
- **Unchanged:** grading (spot, close, miss), the export columns, the count. A no-pitch IBB still needs no call.
  Games filed before v35 keep their uncalled pitches, which stay out of the execution numbers.
- **Guide:** step 2 now says every pitch needs a call; the "skip it whenever you need to" line is gone.
- **Tests:** every test that taps the location grid now taps a call first. `tools/pa-guard.js` adds 5 checks:
  no call is refused, the hint says so, the call grid lights up, the tap works with a call, and the pitch
  carries it.

### v34 · Oct 22, 2026
**Headline:** Readability in light and dark mode, all 3 apps (Bullpen v44, Pitch Chart v34, Offense v51).

- **Why:** Jim, Oct 22: *"In the Pitch Chart app, the text for the Starting Pitcher dropdown is black and not
  readable. Fix it and evaluate the other two apps for similar issues."*
- **The reported bug:** a `<select>` does not inherit the page's text color, and the Pitch Chart only told
  inputs to. On a dark-mode iPad every Pitch Chart drop-down (starting pitcher, home or away, the lineup's
  Pos) drew black text on a dark box (1.3:1). All 3 apps now set selects and text areas to inherit.
- **Found by the new check, fixed in all 3:** the shared label grey was 2.6:1 on the grey panel band (now
  4.6:1, light and dark); dark-mode orange buttons and selected tabs had white text at 2.6:1 (now dark text,
  7:1, as the bullpen already did); pitch markers and bullpen pips had white text on the bright dark-mode
  colors (now dark text); the bullpen's PitchSafe boxes were white with light text in dark mode; navy used as a
  text color disappeared in dark mode (slot numbers, the NOW tag); faded hints (*stays set*, *catcher's view*)
  and the in-play pitch chips; header field labels lifted a little.
- **Tests:** new `tools/contrast.js` walks every visible piece of text and every control on every tab, in
  light and dark, and fails anything under 3:1. Before: 230 unreadable items; now 0. White on the Titans
  orange stays at 4.2:1 in light mode (bold capitals; darker would change the team color).

### v33 · Oct 20, 2026
**Headline:** Before Setup is done, the Chart tab opens to a **Not ready to chart yet** screen instead of
bouncing back to Setup. The same in all 3 apps (Bullpen v43, Pitch Chart v33, Offense v50).

- **Why:** Jim, Oct 20: *"It feels a little clumsy to not be able to select one of the tabs, but being able to
  select a tab and not do anything seems weird too."* He chose the screen that says what to do, with
  generic wording: *"Still Needed - Complete Setup"*.
- The screen: **Not ready to chart yet** / *Still needed: Complete Setup* / **← Back to Setup**. The Chart tab
  stays lit; the strip and the Lineup button stay hidden. Back to Setup lands on Setup with the Ready box
  amber and its full list of what is missing. Only before the first pitch, as before.
- Tests: `tools/consistency.js` 45 checks (the screen, its words, the lit tab and Back to Setup in all 3;
  proved by putting the old bounce back in one app); `header-finish.js` 87.

### v32 · Oct 20, 2026
**Headline:** Bundles A to C of the consistency review: bug fixes, one vocabulary, and the shared workflow.

- **Why:** Jim, Oct 20, after the consistency review (`claude/consistency-review.md`): *"All four bundles"*,
  pitch types *"FB CT SL CB CH SP"*, *"Next Hitter"*, Delete gone (*"we don't want to delete anything from the
  iPad"*), and the Offense Ready list. Bundle D (one "who's pitching" strip) is a mockup first.
- **Bugs:** the step label read 1, 2, 3, 3 (now 4 · What happened); the **storage check** the other 2 apps run
  was missing (*Storage not proven yet* until a close and reopen proves the iPad keeps data); with workers
  blocked it said *Saving an offline copy* forever (now *No offline copy*, in all 3).
- **Wording:** pitch types **FB CT SL CB CH SP**; **SF** added (an out, a fly, in play); **Next hitter**;
  title *Titans Pitch Chart*.
- **Workflow:** **Date is a date picker** that starts on today (stored 2026-10-20 style, like the bullpen);
  a **This game** panel under Level with **Who's charting** (goes to the dashboard as Coach), **Home or away**
  (in the export) and the practice switch; **Finish & file in the header only** (the Report button is gone);
  **Export game (.txt)** at the bottom of Report in the shared orange; a **Filed** note at the top of Setup;
  the charter carries over to the next game.
- **Look:** notices are the shared boxes; buttons and the dialog's main button match (orange); Setup, Report
  and History use the shared width; the live footer line; the long help paragraph on Report moved to the guide.
- **Tests:** new `tools/consistency.js` (37 checks) reads the same thing out of all 3 apps and expects one
  answer: header, Setup order, notices, buttons, pitch-type order, Export, dialogs, Filed note, History,
  footer, title. Proved by drifting one app at a time. `tools/game-ready.js` gains `FILL_OFFENSE`.

### v31 · Oct 20, 2026
**Headline:** **Clear pitches** and **Start over** on Setup replace *Discard this game* (bottom of the Report tab, tap twice).

- **Why:** Jim, Oct 20: *"Should we add the 'Reset this session' functionality to the pitch and offense
  charts? Would definitely be helpful in Practice mode."* He chose to offer both kinds of reset, and to
  make all 3 apps match.
- **Clear pitches** keeps everything on Setup and clears everything charted, so the same game can be
  charted again. **Start over** takes Setup back to blank. Both on the Setup tab, both ask first with the
  pitch count and point to Finish & file, neither touches History. Same pair, same place, all 3 apps.
- Tests: `tools/reset.js` (56 checks across the 3 apps), each app's clear proved by breaking it.
- Clear pitches also drops relievers, subs, innings, outs, notes and tags; the lineup, starter, level, date,
  opponent and practice switch stay. Start over keeps the starter (as filing does).

### v30 · Oct 20, 2026
**Headline:** The **starter is set on Setup only**. On the Chart tab his chip is a read-out (name and pitch
count, still tappable to put him back on the mound); relievers are added and picked on the chips.

- **Why:** Jim, Oct 20: *"Shouldn't we set our starting pitcher on the setup tab and then add relievers on
  the charting tab (with the starting still being visible)?"* In v29 the first chip was still a drop-down,
  so a mid-game tap could swap who started.
- The Setup picker (`#suPitcher`, `data-pick="0"`) is redrawn on every render, so it stays in step with the
  relievers already picked. An off-roster starter reads *Name (not on the roster)* on his chip.
- Tests point at the Setup picker for the starter; 2 new checks (the chip shows the name, and it is not a
  picker), proved by putting the drop-down back.

### v29 · Oct 20, 2026
**Headline:** Charting stays locked until **Setup is finished**, with a **Ready to chart** box on Setup like
the bullpen's.

- **Why:** Jim, Oct 20: *"I noticed in the pitch chart that I can begin charting pitches without finishing
  the setup process. Fix that."* Only the level was required before.
- **Required (Jim's list):** the level, the date, the opponent, the starting pitcher, and a **name and
  jersey number in every lineup spot** (9 by default, up to 12). Position stays optional.
- **Ready to chart box** at the bottom of Setup: lists what is still missing (*"Not yet. Still needed: the
  date, the opponent, 9 hitters' names and 9 jersey numbers"*), turns amber when someone tries to chart
  early, green when done (*"✓ Ready. JV · vs Ponderosa · 4-18 · Andrews starting · 9 hitters"*), and its
  **Start charting** button opens the Chart tab. It replaces *Done, start charting*.
- **Starting pitcher picker on Setup** (Our pitchers panel). Same pick as the first mound chip; relievers
  stay on the chips. The starter still carries over to the next game.
- **The lock is checked at the Chart tab, a zone tap, and a no-pitch IBB.** It applies only **before the
  game starts**: once a pitch or an IBB is in, a sub with no name yet or a cleared field never stops charting.
- Tests: `tools/game-ready.js` fills Setup for every suite that charts a game; `tools/header-finish.js`
  has 15 new lock checks, each proved by breaking the lock 3 ways.

### v28 · Oct 20, 2026
**Headline:** The Pitch Chart now navigates like the Offense Chart: **Setup, Chart, Report, History** tabs
in the header, with **Guide** and **Finish & file** to their right. The small AO3+/Mix/Game/History box under
the zone is gone; its contents have full pages.

- **Why:** Jim, Oct 20: *"I like the top bar of the Offense chart better than the Pitch Chart - the buttons
  off on the right. Make the consistent and in the same order"*, and the bottom box *"gets lost at the
  bottom."* Then: *"I want the apps to be as similar as possible so it is easy for someone to learn how to
  navigate."*
- **Header:** brand, Date, Opponent, Lineup; then the 4 tabs; then Guide and Finish & file. Same CSS and
  order as the Offense Chart, one row at iPad landscape width. The pitcher chips and live stats sit on a
  second row that shows only on the Chart tab. The old Setup button is gone (the Setup tab replaces it).
- **Report tab** (named to match the other 2 apps) is the Game summary for the game in progress: the arm
  cards and notes from v27, the inning ledger and each arm's line (IP, P/IP, ERA), AO3+ and Pitch mix side
  by side, the game note, Finish & file, Discard, and **Export game** at the very bottom.
- **A filed game** opened from History (**Summary**) shows the same page with *← History* at the top,
  the static innings table, and only the 2 notes editable. Its Export runs the filed game's export.
- **History tab:** the filed-games list, full width.
- Charting still needs a level: the Chart tab sends you to Setup until one is picked.

### v27 · Oct 19, 2026
**Headline:** A full-page **Game summary** for any game, with **To the pitcher** and **Coach only** notes for
every arm who entered, uploaded with the game and re-sent when a coach changes one.

- **Why:** E-011, the player feedback loop. Jim, Oct 19: the pitching coach writes the game notes the
  morning after, on his team's iPad (*"The pitching coach for each team will have to carry their iPad"*),
  and *"It's almost like we need a dedicated summary tab for each game."* Game cards go to players the next
  morning; anyone who enters the game gets one.
- **Open it:** *Game summary & notes* on the Game tab (the game in progress), or **Summary** beside any game
  in History (which could only export before). Back returns to charting, or to Setup when no level is
  picked (between games).
- **One card per arm who entered** (a pitch thrown or a batter faced): innings, pitches, batters, and the
  program-goal numbers as **counts** (first-pitch strikes, strikes, free bases, strikeouts, hard contact,
  execution against the called spot, AO3+), runs / earned, the miss read, then the 2 notes. An innings
  table below; Export at the bottom. Numbers are read-only.
- **Notes** live on each arm (`pitchers[i].note`, `.comments`), go into the text export, and **do not
  carry** to the next game with the staff.
- **Upload:** a `notes` table (stamped Level, Date, Opponent) lands on `Game_Notes`. A note changed after
  the game is on the dashboard sends only the notes, and History shows *notes waiting* until it lands.
- **Receiver 3** (`receiver/Code.gs`): game notes land on `Game_Notes`; an upload marked `update: "notes"`
  for a record already in **replaces** that record's note rows and touches nothing else (a notes update
  for a record not in yet is answered *try later*; any other update, or a notes update carrying anything
  but notes, is refused). Redeploy as a new version of the same deployment **before** pushing.
- **Tests:** `tools/summary.js`, `tools/receiver/upload.js`.

### v26 · Oct 19, 2026
**Headline:** **Finish & file** moves into the header; **Export** leaves it.

- **Why:** Jim, after his first real-iPad pens (Oct 19): *"When I finish charting I'm unlikely to go back to
  the Setup page to finish and file so maybe there is a better location for that,"* and the header's
  Export button *"I don't think we are using that."* Since the upload, filing is what sends a session;
  exporting is a backup.
- The header's Export button is replaced by **Finish & file** (orange), shown on every screen once a pitch
  is charted. It runs the same flow as the Game tab button: the open-inning prompt, then the confirm.
- Export stays on the **Game** tab (*Export game*) and beside every filed game in History.
- Same control and wording as the Bullpen Chart v34 and Offense Chart v46.
- **Tests:** the suites that read the export now open it from the Game tab; `tools/header-finish.js`.

### v25 · Oct 15, 2026
**Headline:** Every game needs its **level** before charting, and filed games go to the coaching
dashboard on their own: the pitch log and the inning log.

- **The level, required every game (Jim, Oct 15).** Varsity, JV, Sophomore or Freshman, picked at the
  top of Setup. It starts blank every game, **charting stays locked until it is picked**, and it goes back
  to blank when the game is filed. It can be changed any time before filing. It is what puts each game in
  the right level on the dashboard; the roster can't, because kids move between levels.
- **Dashboard upload**, the Bullpen Chart's engine and rules: sent at filing, on open, when signal comes
  back and when the app returns to the front; oldest first, one at a time, stop at the first failure;
  stamped uploaded only on the receiver's ok; never blocks anything. Same receiver and key as the bullpen,
  and the receiver needed **no change** (it maps columns by name).
- **Each game has a permanent id** (`rid`) so a retry can never double it in the Sheet.
- **Practice game** switch on Setup: charts and files normally, never sent, a bar while charting, off
  again after filing.
- **Never sent: games filed before this build.** They have no level, and on a testing iPad they are test
  games. History marks them *kept here*.
- **History:** one status line and a pill per game (on dashboard, waiting, practice, kept here). The old
  "export them" nag only shows when upload is off.
- **Erase everything is off** (`ALLOW_WIPE = false`).
- **What is sent:** the PITCH LOG and the INNING LOG, each row stamped with the game's `Level`, `Date`
  and `Opponent` so the Sheet reads on its own. Both blocks were lifted out of the text export into
  `pitchLogTable()` and `inningLogTable()`, which the export now prints and the upload sends: one source.
  The text export was checked byte-identical to v24 on the same game.
- **The lock is on the Setup screen:** the app opens there with no level; *Charting* refuses and the note
  turns amber; a zone tap is refused at the source too.
- **Tests:** `tools/receiver/upload.js` gained a Pitch Chart section (the lock, the level reaching
  `Records` and every row, the inning log, practice, pre-v25 games). Every existing suite now picks a
  level first, the way a charter would. Each new guard was proved by breaking it.

### v24 · Oct 15, 2026
**Headline:** An at-bat can't end without a pitch on the zone, and **IBB** records the no-pitch
intentional walk. Same rule as the Offense Chart v44.

- **Why:** Jim, testing v43: *"I can indicate an outcome of an at bat without ever selecting where the
  pitch was. We need to force that you can't advance to the next hitter without both the pitch
  type/location and result."* Pitch type is sticky, so a plotted pitch always carries one; the rule is
  "no result without a pitch".
- **3 guards:** the result buttons, the field / spray chart and the Next button all refuse until a pitch
  is on the zone. Next is guarded separately on purpose: a game already in progress from before this
  build can hold a pitchless result, which the result guard never sees.
- **IBB, the intentional walk, is the one exception** (Jim's call). High school allows one with no
  pitch thrown. It is a walk everywhere a walk counts, and it can also be tapped after a pitch or two.
- **Who an IBB is charged to.** Every at-bat is charged to the pitcher and inning of its first pitch, and
  a no-pitch IBB has none, so it is stamped with the pitcher and inning on screen when tapped
  (`ibbP`, `ibbInn`). It adds a batter faced and a BB to his line and a free base to the inning ledger,
  and is **not** counted as an at-bat done in 3 pitches or fewer: that is the coach's decision, not the
  pitcher's efficiency. Undo takes a mis-tapped one back.
- **Pitch log:** a no-pitch IBB gets one row with the pitch columns blank, so the log never drops a walk
  the pitcher line counts. The game row's BB total includes IBB.
- Not changed: the Pitch Chart has no SF (sac fly) result. That was added to the Offense Chart for
  quality at-bats only.
- **Tests:** new `tools/pa-guard.js` (both apps, 39 checks), every guard proved by removing it.

### v23 · Oct 9, 2026
**Headline:** A jersey number and a fielding position each belong to **one spot** in the lineup.
Put one on a second spot and the app puts it back and tells you where the other one is — **enter
it again and it stays.** Position is now a drop-down of the scorecard numbers.

- **Why:** Jim, on Setup — *"you can enter multiple players with the same number in the starting
  lineup; that isn't allowed, also, we need to make the position a dropdown (also unique values)."*
- **Refuse, then allow — and that shape is the whole feature.** Jim again: *"This can really only
  happen in the situation of a sub entering with the same number, so I guess we need to refuse but
  allow override."* So it is a speed bump, not a validator. The first attempt is put back and
  **named** — "#12 is already on spot 1 — enter it again to keep it" — and the second goes
  through. A hard block would have been the app refusing to chart a game that was actually
  happening.
- **Both spots then wear amber**, the same amber the inning ledger uses for "this needs you", so
  the duplicate is visible on the card rather than only in the moment you agreed to it.
- **A blank never collides with a blank.** Nine empty jersey cells are the normal state of a fresh
  card; a rule that fired there would fire on the first thing a scorer does.
- **Position is numbers, not `1B`/`2B`/`3B`.** Those three are already *at-bat results* on the pad
  two inches away, and this app has been bitten by a shared namespace before. The picker prints
  the abbreviation beside each number — `6 · SS` — so nobody is counting on their fingers. `DH` is
  on the list.
- **On the charting screen the position is a read-out**, not a picker. A `<select>` in that row
  would sit on top of the batter selector and eat the tap that picks the hitter — the row *is* the
  control.
- **The export gained two columns**, `Pos` and `PosName`, after `Hand`: the number to group a
  pivot on, the abbreviation to read in the cell. Thirty columns in the pitch log now.
- **Old games migrate.** Position used to be free text, so a filed game holds whatever was typed.
  `SS` and `rf` map onto `6` and `9`; anything the picker cannot show (`Rover`) is let go rather
  than kept as a value no drop-down will ever display.
- **Fixed on the way past:** `load()` ended with a leftover `p.v = 5` that overwrote the schema
  stamp it had just set, so a brand-new game was stamped 7 and *every game ever opened* was
  stamped back down to 5. Nothing reads the field yet — which is exactly why it sat there. The
  stamp now lives in one place, `SCHEMA`, and is written last, after every migration has run.
- **Checks:** nine new ones — the picker's values *and its labels*, the refusal and the spot it
  names, the override, the amber on both spots, blank-vs-blank, the read-only lineup cell, the two
  export columns, and the migration *read back off disk* rather than off the screen. Ten mutations
  run against them, all ten caught. Two of those checks were wrong first: one watched the Setup
  cell, which is repainted through `posNormal()` on every render and so reads correctly with the
  migration turned off entirely; the other counted amber flags to prove a blank is not a
  duplicate, and flags are computed by a different function from the one that decides a refusal.

### v22 · Oct 9, 2026
**Headline:** A red **Erase everything on this iPad** button, for testing. It deletes the game in
progress *and everything in History*, which nothing else in the app does.

- **Why:** Jim, testing through the back half of the season — *"if I am testing during a game
  between now and the winter I need to be able to clear and start over."* Every other control
  protects History on purpose; this is the one that does not, and it is the only one.
- **It names the cost before it does anything**, counted from what is actually there: the game in
  progress with its pitch count, how many filed games are in History, and **how many of those have
  never been exported** — the only genuinely unrecoverable part. It points at History's Export
  button as the way out, and **Cancel is the button it opens on**.
- **The roster is never touched.** It ships with the app, is read-only, and its storage key is
  *shared with the other two apps* — wiping it here would silently change their banners. Only this
  app's own keys go: `dugout-pitch-chart-v2, dugout-pitch-chart-archive-v1`.
- **It reloads rather than re-renders.** Half the app's state lives in module variables, and a
  render would write them straight back into the storage just emptied.
- Same control, same wording and same warning in all three apps, per the shared-ritual rule.

- **It has a switch, and the switch is the point.** Jim: *"Make this a feature that is easily
  turned on and off for testing purposes. It will NOT exist once we get to the real charting."*
  One line, `var ALLOW_WIPE = true;`, sitting **immediately above `BUILD`** — bumping the version
  is the one ritual that happens before every push, so the flag cannot ship without being read.
- **`false` hides the block, disables the button and never binds the handler.** Jim's call on the
  shape: *"Should just disable the button / and hide it."* Three independent reasons nothing
  happens, so none of them is load-bearing alone, and flipping back to `true` restores the control
  with nothing to put back. The suite proves **both positions** by serving the app with the flag
  actually flipped, rather than by reading the branch and believing it.
- **`tools/version-audit.py` shouts about it.** Any app with the flag on prints
  `!!! ERASE EVERYTHING IS ON` and a reminder, so the pre-push check surfaces it every time.

### v21 · Oct 9, 2026
**Headline:** The outs count themselves. Tap a strikeout or a ground out on the result pad and a
dot lights up — you no longer have to remember to tap the dots as well, and the third out opens
the inning prompt on its own.

- **Why:** the first person to use v19 charted three outs, saw no prompt, and reported the feature
  as broken. It wasn't — the dots were manual by design — but *"I charted three outs and nothing
  happened"* is indistinguishable from broken, and that is the only verdict that counts.
- **All nine out results advance the count**, `DP` by two. Jim's call, made knowing that two of
  them can be worth nothing.
- **The prompt waits for Next Batter.** The first cut of this opened it the moment the result was
  tapped, which on a batted ball lands on top of the spray chart the charter still has to tap —
  Jim, within the hour: *"it advances to the pop-up before I am able to enter in the spray chart."*
  A result tap is not the end of the at-bat; **Next Batter is**, and that is where the inning now
  ends. Tapping the third out **dot** still opens it immediately, because that gesture says *the
  inning is over* rather than saying what one at-bat did.
- **The two the app cannot judge**, both now named in the guide:
  - **A dropped third strike.** You tap `K`, the catcher doesn't hold it, the batter reaches. Still
    a strikeout for the pitcher — leave the result and tap the lit dot to take the out back off.
  - **A fielder's choice where nobody is retired.** Same fix.

  Everything else is honest: a muffed grounder or a dropped fly is scored `E`, not `GO` or `FO`.
- **The dots stay in charge.** They set the count directly, tapping the dot that already *is* the
  count takes it back one, and **undoing a result takes its out back off**. A prompt opened by a
  wrong count still has *Wrong — back to 2 outs*.
- **It moves by the difference, never by an increment.** Tapping `GO`, then `1B`, then `FO` on the
  same at-bat ends on **one** out, not three. Each at-bat records what it has already put on the
  board, so a result that is changed, undone or reclassified by a mod button moves the count by the
  delta. There is a sweep check for exactly that sequence.
- **`DP` is worth 2 in one place now.** `OUT_RESULT` said `DP:1` while two call sites carried their
  own `(result === "DP" ? 2 : 1)`. The map is the single source of truth, so the dots, the inning
  ledger and computed IP cannot disagree about a double play.
- **Removed on the way:** an inning guard inside the new code that nothing could reach — result
  edits are refused while reviewing, so an at-bat from a closed inning cannot be changed at all —
  and which sat *before* the add, so bumping the inning mid-at-bat silently stopped auto-advance.
  It prevented less than it broke. **A guard that cannot fire is the same mistake as a check that
  cannot fail.**

**AO3+ deliberately keeps the out.** A dropped third strike stays a plus even after you tap the
dot back off, and so does an all-safe FC. Jim's call: *"I'm ok with crediting an AO3+ out there.
The pitcher did their job."* It is the same principle as priority #3 in the review deck — the error
belongs to the defense, not to the arm.

So the two numbers answer different questions and **are not meant to reconcile**: the dots and IP
count outs that *happened*; AO3+ counts at-bats the pitcher *finished*. Anybody totalling strikeouts
against the inning log's `Outs` column will find a gap, and the gap is the point. Said plainly in
the guide for the same reason it is said here — otherwise the first person to notice it files it as
a bug.

This also retires the *K, reached* 17th result that was floated for it: the only thing left for it
to fix is the inning out count, which one tap on a dot already handles.

### v20 · Oct 9, 2026
**Headline:** The version number in the guide's footer was wrong, and had been for
five releases. Nothing else changed.

- It said **app v14** at the bottom of the guide while the top of the same page said
  **v19**. Two different version numbers on one page is the exact confusion the build
  stamp exists to prevent, so it is worth a release on its own.
- **Why it rotted:** `tools/version-audit.py` checked five version locations and the footer
  was not one of them. Every other location has a symptom when it goes wrong — the app nags,
  or a coach follows the wrong instructions. A footer nobody reads has no symptom at all, so
  nothing ever caught it. **It is the sixth location now**, and it was proved failable before
  being trusted.
- All three apps were stale in the same way at the same time: bullpen said v8, offense v27,
  the Pitch Chart v14. All three are fixed in one push.

### v19 · Oct 9, 2026
**Headline:** The app knows about innings. The third out stops you and asks how many runs scored
and how many were earned; **IP, R and ER are no longer typed in at the end** — they are computed,
or entered one inning at a time while you still remember the inning.

- **The third out opens a blocking prompt.** Jim's call, and the reason is the honest one: *"it will
  force that data to be entered and not forgotten."* A scoreless inning is **one tap** — `NO RUNS`
  — which is most innings. Runs are a tap on the number; **Earned pre-fills to match**, because
  most runs are earned, so the common case is tap-and-confirm. Earned can never exceed runs and the
  buttons above it go grey rather than disappearing.
- **More than one arm in the inning gets a row each,** with steppers, and **the list is built from
  who actually threw** — every pitch already carries its pitcher, so nobody chooses it. The inning
  total underneath is a read-out: it is the sum of the rows, so there is no second place a number
  can be typed and disagree with itself.
- **`Wrong — back to 2 outs` is not optional.** A blocking overlay with no exit is a trap, and the
  charter *will* tap to three outs mid-correction. It restores two outs, leaves the inning alone and
  writes nothing; escape and a tap outside the box do the same. There is a sweep check whose whole
  job is to never let that regress.
- **Games that end mid-inning still get asked.** Walk-off, run rule, time limit — the third out
  never comes, so `Finish & file` asks about the last inning first, headed *Final inning (partial)*.
  Cancelling files nothing.
- **The IP/R/ER card is gone from the Game tab,** replaced by two tables: an **inning ledger** at
  inning × pitcher (pitches, strike %, first-pitch strikes, free bases, R, ER) and **each arm's
  line** — IP, pitches, **P/IP**, R, ER and a 7-inning ERA. All computed. Fifteen hand-typed
  numbers became zero. Tap any ledger row to correct an inning after the game.
- **IP is outs ÷ 3** — the actual definition — with a `DP` counting two. **Known limit, and it is
  in the guide:** outs that are not plate appearances (caught stealing, a pickoff, a runner thrown
  out) are not captured, so IP can read a third low. The ledger shows the outs it has, so the gap is
  visible rather than silent, and for the record the scorebook wins.
- **Our R/ER and GameChanger's will differ, and we are not reconciling them.** Official scoring
  charges a run to whoever let the runner reach — a bookkeeping rule, applied by whoever has the
  iPad in the stands. The dugout coach watched it happen. Jim: *"In all likelihood the coach in the
  dugout tracking R/ER will do a better job than the parent in the stands, but I'll live with
  potential inconsistencies at this point."* So **GameChanger stays the official record** and
  **this app's number drives the analysis**. The guide says so plainly, or the first discrepancy
  anybody notices gets filed as a bug.
- **An inning closed with no runs entered shows amber,** the same nag as an unsent game in History.
  It should only be reachable through the escape hatch or a game charted on an older build. The
  inning being charted *right now* also has no entry and deliberately does **not** nag — it is not
  late, it is in progress.

**Export — this is a schema change.**

- The pitch log gains **`Inning`** as its first column, 27 → **28**.
- A fourth block, **`INNING LOG`**, one row per inning × pitcher: `Inning Partial Pitcher
  PitcherID PitcherLast PitcherFirst Pitches Strikes StrikePct FirstPitches FirstPitchStrikes
  BattersFaced Outs FreeBases K Hits Runs Earned Unearned`. Inning totals are a sum of these rows
  and a pitcher's game line is a sum of these rows, so both pivots are trivial and neither is
  stored twice. `Unearned` is computed. `PitcherID` carries through, so an inning row joins to the
  bullpen's winter files on the same key as everything else.
- The alternative — stamping `InnRuns`/`InnER` onto every pitch row — was rejected: it repeats one
  fact across twenty rows, and one hand-edit would silently disagree with the rest.
- **A blank `Runs`/`Earned` means that inning was never entered.** A zero means entered as none.
  Those must not look alike in a spreadsheet somebody is going to total.

**Schema `v:5` → `v:6`.** A game charted on an older build still opens, still charts on and still
exports — its existing pitches get **no inning rather than a guessed one**, so their `Inning` cell
is blank. A made-up inning is worse than an empty cell. There is a sweep check that boots the app
with a v5 game seeded in storage.

**Three bits of dead weight went with it:** the `.iphead`/`.iprow` styles, the `#ipRows` entry in
the return-key chains (the app has no text field outside the lineup now), and `n1()`, which existed
only to render a possibly-blank typed number.

**One collision worth recording:** the first draft styled the steppers as `.step`. The charting
panel already has four `<span class="lbl step">` section labels, and a bare `.step` rule would have
made every one of them a flex container with a gap — a visual regression on the main screen,
nowhere near the feature. Renamed `.instep`. Check the class name against the file before taking it.

### v18 · Oct 7, 2026
**Headline:** You pick your pitchers off the roster now instead of typing their names — and the
sample game is gone, so the app opens ready to chart. The app is now just **Pitch Chart**.

- **Renamed from "Dugout Pitch Chart" to "Pitch Chart."** The header, the home-screen name and the
  guide already said Pitch Chart; the page title, the landing page and the install prompt still
  said Dugout. Now they all agree.
- **Two things the rename deliberately did NOT touch.** The saved game and the filed History live
  under storage keys that still read `dugout-pitch-chart-…`. Those are addresses, not labels —
  renaming one doesn't move anything, it points the app at an empty slot, so every iPad would
  silently lose its game in progress and its whole History on first open. Nobody ever sees them.
- An already-installed home-screen icon **keeps whatever name it was given.** iOS doesn't rename
  an installed app when the manifest changes. If a coach's icon says Dugout Pitch Chart he can
  rename it by long-pressing it, or just leave it — nothing is wrong with it.

- **The mound chips are drop-downs.** Tap the chip, pick the arm; his class and throwing hand come
  with him. A pitcher already on another chip drops off the list, so the same kid can't be charted
  twice in one game.
- **Roster-only, on purpose.** There is no name field to fall back on. With the whole roster in the
  app there is nothing a typed name can do except spell somebody wrong, and a misspelling is how a
  pitcher's winter work stops lining up with his spring.
- **The export carries `PitcherID`,** plus `PitcherLast`, `PitcherFirst`, `Class`, `ClassName` and
  `Throws`. `Pitcher` is still there but it is the display label — group a season roll-up on
  `PitcherID`, which is the same ID the bullpen chart files. This is the join that answers *does
  what we build in January show up in April*, and until now it needed spellings matched by hand.
- **An `Our pitchers` panel on Setup** says which roster this iPad is holding — green for the real
  release, red for the SAMPLE, amber for a leftover from another app, red for none at all. Same
  four states and the same wording as the other two apps.
- **A pitcher dropped from a later roster keeps his name and his pitches.** His chip reads
  *"Dieker (not on the roster)"* and the export still carries his ID, so the session still joins up
  with the work he did while he was on it.
- **The sample game is gone.** It opens on a clean game that saves from the first pitch. A saved
  sample left on an iPad that never tapped *Start real game* is discarded rather than loaded. Same
  call as the bullpen in v21 and the Offense Chart in v40, same reason: a released roster
  demonstrates the app better than invented names, and the sample was the thing standing between
  opening the app and charting.
- The guide gained a section on all of this, and the two places it still claimed the next game
  overwrites the last one — untrue since History was added in v16 — are fixed.

### v17 · Oct 5, 2026
**Headline:** Enter the other team's lineup before first pitch, and pull it forward from the last
time you played them — scouting notes and tags included.

- A **pre-game setup screen** for their lineup: spot, hitter, jersey, position, bats. Add or remove
  spots, so the second meeting can carry an extra kid.
- **Pull a lineup** from a filed game — games against the same opponent are offered first.
- **Carried reads.** Tags, position and notes follow a hitter forward and are labelled
  *"Reads carried in from Northview, 4/18. Check them against what you see today"* on screen and in
  the export. An unlabelled carried read is indistinguishable from something somebody watched that
  afternoon.
- **Fixed:** a second function had been given a name already in use, so the **batter read panel had
  been blank for several releases** — the read line, the mini zone and the header all silently
  stopped drawing while the panel still appeared. Renamed, and the sweep now refuses duplicate
  top-level function names.

### v16 · Oct 5, 2026
**Headline:** Record the pitch that was *called*, not just the one that was thrown.

- A **5×5 called-spot grid** matching the location grid tap for tap, so you can separate a pitcher
  who executed a bad call from one who missed a good one.
- Grading is the bullpen's, unchanged — `0 = spot`, `1 = close`, `≥2 = miss` — so pen and game
  numbers are comparable without a conversion.
- **Hard contact:** a one-tap "he squared it up" flag on any ball in play.
- **A colour key** under CATCHER'S VIEW in both grids. The pitch-type colours meant nothing to
  anyone who hadn't built the app.
- **Export:** `CalledRow`, `CalledCol`, `Execution`, `MissV`, `MissH`, `HardContact`.
- Skipping the called spot grades as **ungraded**, not as a miss.
- **Finish & file + History**, same as the other two apps.
- **Fixed:** a silent `G = emptyGame()` in the render error handler meant any render error
  anywhere would wipe the game with no message.

### v1–v15 · Sept – Oct 5, 2026
Not logged at the time.

---

## Offense Chart

### v57 · Dec 28, 2026
**Headline:** Pick a team we've faced and its pitchers are listed, one tap each. Two Smiths from different schools are now two pitchers.

- **Why:** E-025, the second time we see a team. Until now a coach added a row, tapped Pull and found the pitcher, once per pitcher.
- **Seen before:** once the opponent is picked, **Their pitchers** on Setup opens with every pitcher of theirs charted on that iPad (hand, games, pitches). The first tap fills the empty starter panel, each tap after that adds a reliever, and a check means he's already in. His hand, number, notes and tags come with him, the same as Pull; no pitch data does. A panel somebody has started is never overwritten. A team we haven't faced shows nothing.
- **One pitcher per team and name:** Pull, History and **What is coming** on the Chart tab used to match on the name alone, so a Smith at one school added his pitches to a Smith at another. They now match on the team and the name. "Rock Canyon HS" typed last spring still counts as Rock Canyon. History shows the team on each name chip and in the table.
- **Unchanged:** the export and upload. Games already filed need nothing done to them.
- **Still true:** each iPad only knows the games filed on it (each level keeps its iPad all season).
- **Tests:** `tools/opponents.js` 99 checks. Four suites (`opponents`, `go-live`, `live-calls`, `offense-innings`) opened the apps with the live receiver reachable. The made-up games in `opponents.js` did try to upload, and the receiver refuses them because their IDs are too short, so none could be filed. All four now block Google, and `opponents.js` proves the block holds.

### v56 · Nov 13, 2026
**Headline:** The Opponent dropdown always shows on Setup. A game typed before the list opened with only a text box.

- **Why:** Jim, Nov 13: *"v55 doesn't show the opponent as a dropdown."* A game started before the list, with the opponent already typed, opened in Other team mode, and Other team **replaced** the dropdown with the text box. That was a leftover from when the picker sat in the header and only one control fit. Reproduced, then fixed.
- **What:** the dropdown always shows. Other team adds the text box **under** it with the typed name; picking a list team closes the box; emptying it closes it too. The header read-out is unchanged.
- **Tests:** `tools/opponents.js` 80 checks (+4: a typed game reopens with the dropdown on Other team and the name under it; picking a list team from there). Every suite passes; `swcache` passes.

### v55 · Nov 13, 2026
**Headline:** Pick the opponent from the list instead of typing it. Pull a pitcher lists that team's pitchers first.

- **Why:** E-012. Jim, Oct 28: *"I can pre-load the teams that we play so there won't be any issues with that."* Nov 13: the head coach says the 2027 schedules are final; *"Any reason we can't just build all of that?"*
- **The list:** `opponents.js`, the same file in `game/` and `offense/`: 19 teams from the 2027 schedules, each with a permanent **id**, a **name**, a **short** name for the header and **aka** spellings from our schedules (PONDO, T-RIDGE, CV, CHAP, CREEK, Regis, Valor, HRHS, DCHS). **Data, not code:** the worker asks the network first with the 2.5 second limit, exactly like `roster.js`, so editing the list needs no version bump. Add a team by copying a row with a new id; never change or reuse an id.
- **Setup, not the header** (Jim, Nov 13: *"Everything that defines a game - other than the date picker - should be done in Setup"*): the Opponent picker is the first field of **This game** on Setup, full width, full names A to Z. **Other team** at the bottom swaps it for a text box, for a tournament team; emptying the box brings the picker back. A typed name that is on the list (its name, short name or an aka, ignoring case, spaces and "HS") is filed as that team. The Ready box says *(not on the opponent list)* after a typed team, so Jim knows to add it, and now ends *"The date is at the top of the screen; everything else is here."*
- **The header** keeps an **Opponent** read-out in the same place: the team's short name (Highlands Rch), what was typed, or a faded *Set on Setup*. It updates as you type; hovering shows the full name; **tapping it opens Setup**. The date is the header's only input.
- **Matching:** a game keeps **opp** (the name, as before) and **oppId**. A game typed before the list ("Rock Canyon HS") still matches Rock Canyon, through the spellings.
- **Export and upload:** **OpponentID** is the last column, blank for a team not on the list. The receiver adds it by name; no receiver change.
- **No opponents.js:** the header is the old text box and nothing else changes.
- **Tests:** new `tools/opponents.js` (76 checks: the file, the picker on Setup, the header read-out and its tap, Other team, aka spellings, refresh, 1080 wide, no list, the Pull order, the export, and the bullpen's Mound); upload suite +2 (OpponentID reaches the Sheet). 7 deliberate breaks of the new code, all caught after adding 1 check. Expected test updates: OpponentID after Inning/Outs (`offense-innings.js`), on the notes table (`hitter-notes.js`), the off-list note in the Ready box (`header-finish.js`), the v37 footer (`location-numbers.js`). Every suite passes; the sweep's 4 standing failures are unchanged. `swcache` passes for both apps.
- **Pull a pitcher:** pitchers we charted against the picked team come first, then the rest by pitches seen. (The History tab's scouting list is unchanged: it still pools a pitcher by name.)
- **Dropdowns show their arrow** on Setup (Opponent, Home or away). Without it the picker looked like a text box.

### v54 · Nov 12, 2026
**Headline:** On a laptop or projector the Chart screen now fills the screen like the Pitch Chart. iPads look the same as before.

- **Why:** Jim, Nov 12, before the players' session: on his computer the Pitch Chart stretched to fill the screen but
  the Offense Chart did not. *"Let's make the change so it look right on the laptop and projector screens."*
- **What:** only on screens wider than 1400px (no iPad reaches that; the biggest is 1366 in landscape) and only on the
  Chart tab. The page drops its 1340px cap, the lineup column is 210px, the location zone grows with the screen's height
  (310px up to 500px, so the What happened buttons stay in view), the field is up to 440px, and the pitch type buttons
  stretch across their row.
- **Unchanged:** every iPad size, the other tabs, and all data. CSS only.

### v53 · Nov 11, 2026
**Headline:** Outs and the inning, the same as the Pitch Chart. The dots fill from the result; the inning rolls at the third out.

- **Why:** Jim, Nov 11: *"Let's add the outs and inning to the offense chart."* It gives the dashboard situational
  hitting (2-out at-bats, leading off an inning), their starter the 2nd and 3rd time through by inning, and it lets
  the app enforce the quality at-bat rule that a moved runner only counts with fewer than 2 outs.
- **Where:** out dots and an **Inn** box with **−** and **+**, in the hitter strip beside the count. Same controls and
  look as the Pitch Chart's count bar.
- **Outs come from the result**, the Pitch Chart's table: K, Kc, GO, FO, LO, PO, FC, SAC, SF add 1; DP adds 2; hits,
  walks, HBP and errors add none. Changing or undoing a result moves the dots back by what that at-bat added, so a
  tapped dot is never counted twice.
- **A dot tap** is for an out the result can't see (caught stealing, pickoff, out on the bases). If the hitter at the
  plate hasn't seen a pitch, he takes the new outs; a 3rd out then rolls the inning right away.
- **The inning rolls at Next hitter** after the third out, so the spray and how it was hit can still be finished. The
  button reads **End the inning** until then. No runs prompt: the Offense Chart doesn't keep the score.
- **− / +** fix the inning and start it at 0 outs; a hitter with no pitch yet moves with it.
- **Moved a runner** is dimmed and refuses a tap when he came up with 2 outs, and the quality at-bat line ignores a
  stray flag there.
- **Each at-bat is stamped** with the inning and the outs when he came up, at creation, never recomputed. Reviewing an
  earlier at-bat shows his inning and outs, and the review bar says them.
- **Export and upload:** 2 new columns, **Inning** and **Outs** (when the at-bat began), at the END so nothing reading by
  position moves. Blank on games charted before v53, never a made-up 0. The receiver adds new columns by name; no
  receiver change. This is the export change the Mar 1 freeze allows.
- **A game in progress at the upgrade** opens at inning 1, 0 outs; fix it with **+**.
- **Guide:** a new "Outs and the inning" section; "Things it doesn't do" no longer says outs and innings.
- **Demo page rebuilt** with v53: the 7th-inning load now opens the Offense Chart at **Inn 7, nobody out**, Dieker up. Every
  pitch is the same, so the Chart This Inning answer keys still hold (checked: Lindqvist 39, the 4 hitter cards
  unchanged). **Push the demo page and offense v53 together**: the old demo would open v53 at inning 1.
- **Tests:** new `tools/offense-innings.js`, 51 checks (outs from results, undo, DP, the moved-runner rule, the roll,
  dot taps, − / +, reviewing, refresh, export, a new game). Broken 4 ways on purpose; every break caught. Every other
  suite unchanged and green (sweep keeps its 4 old sample-roster misses).

### v52 · Oct 26, 2026
**Headline:** Hitter cards with To the hitter / Coach only notes, and a filed game opens from History.

- **Why:** Jim showed the apps to players Oct 26: *"They loved the idea we have for emailing out post-performance
  evaluation forms. The hitters want it too."* The head coach approved collecting emails; the hitting coach writes the
  notes; cards go the next morning (E-011).
- **Report > Hitter cards** (a chip beside At the plate): one card per hitter who came up, in batting order. His line,
  quality at-bats with the reasons, pitches per at-bat, chased out of the zone, hard contact, strikeouts, free bases,
  as counts. Under them, **To the hitter** (he reads it) and **Coach only** (he never does), saved as typed, keyed by
  roster id (`O.hnotes`).
- **History > Summary** opens a filed game on the same Report page, with *← History*, History lit; pitches read-only,
  notes editable. Export there exports that game. Same pattern as the Pitch Chart and Bullpen.
- **Upload:** a `notes` table (Level, Date, Opponent, HitterID, Hitter, HitterLast, HitterFirst, Spot, PA, Pitches,
  ToHitter, CoachOnly, Practice) to `Offense_Notes`. A note changed on a game already up sets `notesDirty`, the pill says
  *notes waiting*, and the next upload sends only the notes (`update: "notes"`), which receiver 4 swaps in.
- **Fixed on the way:** `HitterLast` and `HitterFirst` were blank on every exported row since the roster pickers came
  in, because `manPerson()` dropped them. Now stamped, and older at-bats fill them from the roster by id.
- Clear pitches also clears the hitter notes.
- **Receiver 4:** `offense` may send `notes` (to `Offense_Notes`, made on first use).
- Tests: new `tools/hitter-notes.js` (58 checks, light and dark); upload suite 215 (offense notes stored, a notes-only
  re-send replaces that game's rows); every other suite unchanged. The re-send queue, the notes in the first upload
  and the dirty flag were each broken on purpose and caught.

### v51 · Oct 22, 2026
**Headline:** Readability in light and dark mode, all 3 apps (Bullpen v44, Pitch Chart v34, Offense v51).

- **Why:** Jim, Oct 22: *"In the Pitch Chart app, the text for the Starting Pitcher dropdown is black and not
  readable. Fix it and evaluate the other two apps for similar issues."*
- **The reported bug:** a `<select>` does not inherit the page's text color, and the Pitch Chart only told
  inputs to. On a dark-mode iPad every Pitch Chart drop-down (starting pitcher, home or away, the lineup's
  Pos) drew black text on a dark box (1.3:1). All 3 apps now set selects and text areas to inherit.
- **Found by the new check, fixed in all 3:** the shared label grey was 2.6:1 on the grey panel band (now
  4.6:1, light and dark); dark-mode orange buttons and selected tabs had white text at 2.6:1 (now dark text,
  7:1, as the bullpen already did); pitch markers and bullpen pips had white text on the bright dark-mode
  colors (now dark text); the bullpen's PitchSafe boxes were white with light text in dark mode; navy used as a
  text color disappeared in dark mode (slot numbers, the NOW tag); faded hints (*stays set*, *catcher's view*)
  and the in-play pitch chips; header field labels lifted a little.
- **Tests:** new `tools/contrast.js` walks every visible piece of text and every control on every tab, in
  light and dark, and fails anything under 3:1. Before: 230 unreadable items; now 0. White on the Titans
  orange stays at 4.2:1 in light mode (bold capitals; darker would change the team color).

### v50 · Oct 20, 2026
**Headline:** Before Setup is done, the Chart tab opens to a **Not ready to chart yet** screen instead of
bouncing back to Setup. The same in all 3 apps (Bullpen v43, Pitch Chart v33, Offense v50).

- **Why:** Jim, Oct 20: *"It feels a little clumsy to not be able to select one of the tabs, but being able to
  select a tab and not do anything seems weird too."* He chose the screen that says what to do, with
  generic wording: *"Still Needed - Complete Setup"*.
- The screen: **Not ready to chart yet** / *Still needed: Complete Setup* / **← Back to Setup**. The Chart tab
  stays lit; the strip and the Lineup button stay hidden. Back to Setup lands on Setup with the Ready box
  amber and its full list of what is missing. Only before the first pitch, as before.
- Tests: `tools/consistency.js` 45 checks (the screen, its words, the lit tab and Back to Setup in all 3;
  proved by putting the old bounce back in one app); `header-finish.js` 87.

### v49 · Oct 20, 2026
**Headline:** Their pitchers move to the header strip, the same as the Pitch Chart's.

- **Why:** Bundle D of the consistency review. Jim approved the mockup and the 4 numbers (*"Those look
  right"*): one "who's pitching" strip in all 3 apps, the Pitch Chart's header row.
- **Tests:** `tools/consistency.js` (42 checks) now checks the strip in all 3: under the header, Chart tab
  only, the one throwing in white, 4 numbers in the same style. Proved by hiding it in one app.
- A chip per pitcher (*Their starter* / *Relief 1*, name and hand, pitches; the one on the mound in white) and
  **+ Reliever**, then 4 numbers for him: **Pitches**, **Strike %**, **1st-pitch strike**, **Our whiff %**.
  Replaces the *On the mound* panel. Chart tab only.

### v48 · Oct 20, 2026
**Headline:** Bundles A to C: the **Ready to chart** lock, the shared Setup order, and History without Delete.

- **Why:** Jim, Oct 20, after the consistency review (`claude/consistency-review.md`): *"All four bundles"*,
  pitch types *"FB CT SL CB CH SP"*, *"Next Hitter"*, Delete gone (*"we don't want to delete anything from the
  iPad"*), and the Offense Ready list. Bundle D (one "who's pitching" strip) is a mockup first.
- **Ready to chart** (the Pitch Chart's box and lock): the level, the date, the opponent, **their starter**,
  and a hitter in **every spot of our lineup**. Checked at the Chart tab, a pitch, and a no-pitch IBB, only
  before the game starts.
- **Setup order:** Level, **This game** (who's charting, home or away, practice), lineup and their pitchers,
  roster, Ready to chart, **Start over** in its own panel at the bottom.
- **Finish & file in the header only** (the Setup button and the History button are gone); **Export pitch log
  (.csv)** at the bottom of Report; a **Filed** note at the top of Setup.
- **History:** the filed list comes first; **no Delete** (Jim: nothing gets deleted from the iPad); upload
  pills in the shared condensed caps.
- **Also:** pitch types **FB CT SL CB CH SP**; the date is a picker on today; the Lineup button only shows on
  the Chart tab; shared width, buttons and panel labels; offline wording matches.
- **Tests:** new `tools/consistency.js` (37 checks) reads the same thing out of all 3 apps and expects one
  answer: header, Setup order, notices, buttons, pitch-type order, Export, dialogs, Filed note, History,
  footer, title. Proved by drifting one app at a time. `tools/game-ready.js` gains `FILL_OFFENSE`.

### v47 · Oct 20, 2026
**Headline:** **Clear pitches** and **Start over** on Setup. Before this the only way to clear a practice game was to file it.

- **Why:** Jim, Oct 20: *"Should we add the 'Reset this session' functionality to the pitch and offense
  charts? Would definitely be helpful in Practice mode."* He chose to offer both kinds of reset, and to
  make all 3 apps match.
- **Clear pitches** keeps everything on Setup and clears everything charted, so the same game can be
  charted again. **Start over** takes Setup back to blank. Both on the Setup tab, both ask first with the
  pitch count and point to Finish & file, neither touches History. Same pair, same place, all 3 apps.
- Tests: `tools/reset.js` (56 checks across the 3 apps), each app's clear proved by breaking it.
- Clear pitches keeps level, date, opponent, our lineup and their pitchers; drops subs and every at-bat.
  Start over keeps our lineup and the charter's name (as filing does).

### v46 · Oct 19, 2026
**Headline:** **Finish & file** moves into the header; **Export** moves to Setup.

- **Why:** Jim, after his first real-iPad pens (Oct 19): *"When I finish charting I'm unlikely to go back to
  the Setup page to finish and file so maybe there is a better location for that,"* and the header's
  Export button *"I don't think we are using that."* Since the upload, filing is what sends a session;
  exporting is a backup.
- The header's Export button is replaced by **Finish & file** (orange), on every tab once a pitch is
  charted. Same confirm as the Setup button, which stays.
- **Export this game (.csv)** now sits on Setup beside Finish & file (same `btnExport` id), and every
  filed game keeps its own Export in History.
- Same control and wording as the Bullpen Chart v34 and Pitch Chart v26.
- **Tests:** `tools/header-finish.js`.

### v45 · Oct 15, 2026
**Headline:** Every game needs its **level** before charting, and filed games go to the coaching
dashboard on their own.

- **The level, required every game (Jim, Oct 15).** Varsity, JV, Sophomore or Freshman, picked at the
  top of Setup. It starts blank every game, **charting stays locked until it is picked**, and it goes back
  to blank when the game is filed. It can be changed any time before filing. It is what puts each game in
  the right level on the dashboard; the roster can't, because kids move between levels.
- **Dashboard upload**, the Bullpen Chart's engine and rules: sent at filing, on open, when signal comes
  back and when the app returns to the front; oldest first, one at a time, stop at the first failure;
  stamped uploaded only on the receiver's ok; never blocks anything. Same receiver and key as the bullpen,
  and the receiver needed **no change** (it maps columns by name).
- **Each game has a permanent id** (`rid`) so a retry can never double it in the Sheet.
- **Practice game** switch on Setup: charts and files normally, never sent, a bar while charting, off
  again after filing.
- **Never sent: games filed before this build.** They have no level, and on a testing iPad they are test
  games. History marks them *kept here*.
- **History:** one status line and a pill per game (on dashboard, waiting, practice, kept here). The old
  "export them" nag only shows when upload is off.
- **Erase everything is off** (`ALLOW_WIPE = false`).
- **What is sent:** the same rows as the CSV export, built once by `tableOf()` and used by both. The CSV
  gains two columns at the end, `Level` and `Practice`; every other column is unchanged (checked
  byte-identical to v44 apart from those two).
- **The lock is the Chart tab:** a game with no level opens on Setup, the Chart tab sends you back there
  with an amber note, and a pitch is refused at the source too.
- **Tests:** an Offense Chart section in `tools/receiver/upload.js` (the lock, the level reaching
  `Records` and every row, practice, pre-v45 games, no signal then signal). Each new guard was proved by
  breaking it.

### v44 · Oct 15, 2026
**Headline:** An at-bat can't end without a pitch on the grid, and **IBB** records the no-pitch
intentional walk.

- **Why:** Jim, testing v43: *"I can indicate an outcome of an at bat without ever selecting where the
  pitch was. We need to force that you can't advance to the next hitter without both the pitch
  type/location and result."* Pitch type is sticky, so a plotted pitch always carries one; the rule is
  "no result without a pitch".
- **3 guards:** the result buttons, the field / spray chart and the Next button all refuse until a pitch
  is on the zone. Next is guarded separately on purpose: a game already in progress from before this
  build can hold a pitchless result, which the result guard never sees.
- **IBB, the intentional walk, is the one exception** (Jim's call). High school allows one with no
  pitch thrown. It is a walk everywhere a walk counts, and it can also be tapped after a pitch or two.
- **IBB in the numbers:** a walk in the hitters' BB column and a quality at-bat (the walk rule). The dot in
  the lineup reads as on base.
- **Export:** a no-pitch IBB gets one row with the pitch columns blank and the count 0-0, so the export
  never drops a walk the report counts. Before v44 a pitchless PA was skipped by the export; any old one
  still is, except an IBB.
- **Tests:** new `tools/pa-guard.js` (both apps, 39 checks), every guard proved by removing it. The QAB
  suite still passes unchanged.

### v43 · Oct 15, 2026
**Headline:** **Quality at-bats**, by the program's own definition. The app works out whether each
at-bat was a QAB and why, from what is already charted plus two new optional taps.

- **The definition (Jim, Oct 15).** A QAB is any one of: a hit; a line drive, even if caught; a walk;
  HBP; a sac bunt or sac fly; a run scoring on his ball in play; 7 or more pitches; moving a runner into
  scoring position with fewer than 2 outs; a ball in play with 2 strikes. Reaching on an error is not a
  QAB by itself. Any run counts (RBI, error, FC, DP). A moved runner counts even if the hitter is out.
- **Not GameChanger's QAB.** GC has one with different rules (6+ pitches, extra-base hits, hard-hit
  balls, no HBP or line-drive outs). The numbers will not match, and should not be compared.
- **SF is a new result**, beside SAC. SAC is now specifically the sac bunt (it already implied a
  ground ball); SF implies a fly ball. Both buttons have a tooltip with the full name.
- **2 chips under Hard contact: Run scored and Moved a runner.** Shown only once the ball is in play,
  because the app cannot see runners or the scoreboard. Off unless tapped. They clear themselves if the
  at-bat stops being a ball in play (undo, or the last pitch re-marked as a whiff), and the app refuses
  them on a strikeout or walk rather than store a fact the rules ignore.
- **A live line under the chips:** *Quality at-bat · moved a runner, 2-strike contact*, or *Not a
  quality at-bat*. The charter never decides it.
- **Report:** a **Quality at-bats** panel on the At the plate view (total, percentage, and how many
  at-bats each rule caught) and a **QAB** column in Our hitters ("3 of 4").
- **Export:** two columns appended at the end, `RunScored` and `MovedRunner`: Y or N on the last row of
  an at-bat put in play, blank on every other row. Every older column keeps its position. **There is no
  QAB column on purpose:** the export carries the facts and the dashboard applies the rules, so a change
  to the definition recalculates every past game.
- **Older games** read as no run scored and no runner moved, because those facts were never asked.
- **Tests:** new `tools/qab.js`, 59 checks: all 9 rules on hand-built at-bats, Jim's 3 rulings, the
  not-a-QAB side, the chips on the real Chart tab, the report and the export columns. Proved failable
  by breaking 5 rules one at a time. It also checks the app's own "Something went wrong" banner, because
  render() catches its errors: a clash with a local variable named `inPlay` hid the chips during this
  build without ever reaching the browser's error log.

### v42 · Oct 9, 2026
**Headline:** A red **Erase everything on this iPad** button, for testing. It also fixes a warning
that was quietly weaker in this app than in the other two. It deletes the game in
progress *and everything in History*, which nothing else in the app does.

- **Why:** Jim, testing through the back half of the season — *"if I am testing during a game
  between now and the winter I need to be able to clear and start over."* Every other control
  protects History on purpose; this is the one that does not, and it is the only one.
- **It names the cost before it does anything**, counted from what is actually there: the game in
  progress with its pitch count, how many filed games are in History, and **how many of those have
  never been exported** — the only genuinely unrecoverable part. It points at History's Export
  button as the way out, and **Cancel is the button it opens on**.
- **The roster is never touched.** It ships with the app, is read-only, and its storage key is
  *shared with the other two apps* — wiping it here would silently change their banners. Only this
  app's own keys go: `titans-offense-v1, titans-offense-archive-v1, titans-offense-lineup-v1`.
- **It reloads rather than re-renders.** Half the app's state lives in module variables, and a
  render would write them straight back into the storage just emptied.
- Same control, same wording and same warning in all three apps, per the shared-ritual rule.

- **It has a switch, and the switch is the point.** Jim: *"Make this a feature that is easily
  turned on and off for testing purposes. It will NOT exist once we get to the real charting."*
  One line, `var ALLOW_WIPE = true;`, sitting **immediately above `BUILD`** — bumping the version
  is the one ritual that happens before every push, so the flag cannot ship without being read.
- **`false` hides the block, disables the button and never binds the handler.** Jim's call on the
  shape: *"Should just disable the button / and hide it."* Three independent reasons nothing
  happens, so none of them is load-bearing alone, and flipping back to `true` restores the control
  with nothing to put back. The suite proves **both positions** by serving the app with the flag
  actually flipped, rather than by reading the branch and believing it.
- **`tools/version-audit.py` shouts about it.** Any app with the flag on prints
  `!!! ERASE EVERYTHING IS ON` and a reminder, so the pre-push check surfaces it every time.

- **Fixed, and found by the test rather than by reading:** this app's erase warning never told you
  that filed games had **never been exported** — the one genuinely unrecoverable part. It called
  `unsentCount()`, which is the bullpen's and the game's name for that count and **does not exist
  here**, inside a `try/catch`. The `ReferenceError` was swallowed and the count silently stayed 0.
  Two filed games that had never left the iPad, and the control that destroys them said nothing.
  It counts `A.filter(g => g.sent === false)` now, like the History nag already did.
- **Why it hid:** the warning test only ever saw the *empty-History* branch, because a fresh test
  page has nothing filed — and that branch happens to contain the word "History" too, so the check
  looked like it was reading the real wording. The suite now seeds two unexported records with
  `addInitScript` before the app boots, so the branch a charter actually sees is the branch tested.
  **A check that only ever renders the empty state is testing the empty state.**

### v41 · Oct 9, 2026
**Headline:** The version number in the guide's footer was wrong, and had been for
thirteen releases. Nothing else changed.

- It said **app v27** at the bottom of the guide while the top of the same page said
  **v40**. Two different version numbers on one page is the exact confusion the build
  stamp exists to prevent, so it is worth a release on its own.
- **Why it rotted:** `tools/version-audit.py` checked five version locations and the footer
  was not one of them. Every other location has a symptom when it goes wrong — the app nags,
  or a coach follows the wrong instructions. A footer nobody reads has no symptom at all, so
  nothing ever caught it. **It is the sixth location now**, and it was proved failable before
  being trusted.
- All three apps were stale in the same way at the same time: bullpen said v8, offense v27,
  the Pitch Chart v14. All three are fixed in one push.

### v40 · Oct 7, 2026
**Headline:** Fixed — picking a name in a lineup spot now stays picked. And the sample game is
gone, so the app opens ready to chart with last game's order already in it.

- **The lineup bug.** Tap a spot's drop-down on Setup, pick a kid, and he snapped straight back to
  *— pick —*. The counter also sat on *0 of 9 set* no matter what you picked, and the rule that
  stops the same kid being put in two spots had quietly stopped working.

  What happened: in **v31** a lineup spot stopped being one player and became a list, so that a
  pinch hitter could not inherit the starter's at-bats. The migration moved the old field into the
  new list correctly — but three places that *read* it were never updated, and had been reading a
  field that nothing has written since. It rendered perfectly and was wrong. There is now one
  function that answers "who is the starter in this spot", all three call it, and the sweep has a
  new kind of check — *a choice survives the redraw* — in all three apps, because every check it
  had only ever proved a control **changed** something, not that the change **stuck**.

- **The sample game is gone.** It opens on a clean game with **last game's batting order already
  loaded**, which is the one thing the sample was genuinely useful for showing. A saved sample on
  an iPad that never tapped *Start a real game* is discarded rather than loaded.
- **History is the real archive, full stop.** It used to fall back to a demo archive whenever the
  sample was loaded and nothing had been filed, which meant the History tab, the carried reads
  *and* the Pull button could all have been reading invented games.
- Worth saying plainly: the sample is part of why the lineup bug lived as long as it did. A spot
  holding a **typed** name — the sample's shape — went through different code than a roster pick,
  so the broken path was never the one on screen when the app opened.

### v39 · Oct 7, 2026
**Headline:** Same as the bullpen — the roster list is folded away, the banner stays.

- On this screen the roster was pushing **Our lineup** off the bottom, which is the panel that
  actually gets set before a game.
- Same rules: banner always visible, folded when the roster is fine, already open when it isn't,
  and the button names the count.

### v38 · Oct 7, 2026
**Headline:** Same as the bullpen — a new roster reaches the app with no version bump.

- `roster.js` is checked on the server first with a 2.5-second budget, then falls back to the
  cached copy. Everything else stays cache-first.
- Verified against this app too: new roster picked up with no bump, app code still served from
  cache, opens offline with the server stopped, and opens in under 3s against a 6-second stall.

### v37 · Oct 7, 2026
**Headline:** Same as the bullpen — last and first name split apart, so two players with the
same last name are two people. A hitter still reads as just his last name unless there's a
second one of him.

- The **Titans roster** read-out shows `Last, First` and the derived **Shows as** label beside it.
- **Export** gained `HitterLast`, `HitterFirst` and `HitterID`. `Hitter` remains the display
  name — for reading, not grouping, since it changes when a same-surname player joins. **Group
  on `HitterID`.**
- Those three are stamped onto the plate appearance when it's created, same as the name already
  was, so a filed game still reads correctly after the roster changes.

### v36 · Oct 7, 2026
**Headline:** The roster now ships with the app, same as the Bullpen Chart. Read-only on the iPad;
Jim releases changes with the update.

- **The Titans roster panel is a read-out** — name, number, class, and which way he bats *and*
  throws, sorted seniors first. The *+ Add player* button is gone, and so is editing a row.
- **The lineup still picks off it**, exactly as before. Nothing about setting a lineup changed.
- **Same four-state banner** as the bullpen: green *Released roster* with the date, red *SAMPLE
  roster — not the real team* for the placeholder that ships until the first real release, amber
  *Leftover local roster* for an iPad still on its own list, red *No roster* if the build arrived
  without one.
- Anything typed into this app before is still shown and still usable — labelled as leftover — until
  the iPad picks up the update.
- `roster.js` is in the service worker's file list, so it's there with no signal.

### v35 · Oct 7, 2026
**Headline:** The roster is now the shared one, with class year and a separate Throws column.

- Reads and writes the same saved roster as the other two apps. Your existing roster was carried
  over automatically on first open.
- **Class** (Fr/So/Jr/Sr) and **Throws** added. Throws is separate from Bats on purpose — the
  bullpen needs the arm, this app needs the bat, and a kid can be left-handed at one and not the
  other.
- Nothing else changed. The lineup, subs, pitcher tags and the count grid all behave as they did.

### v34 · Oct 6, 2026
**Headline:** A pitcher's tags now sit on the **WHAT TO EXPECT** header, in the game report as well
as in History.

- Moved the tag chips onto the panel header next to his name — they *are* what to expect. Notes and
  provenance sit on a thin line underneath; a sentence in a header line wrecks the wrap.
- The same header appears on the **Report** tab during a game, for whoever is on the mound.
- Wording now distinguishes the two cases: History says **"Last written down Northview, 4/18"**;
  the live report says **"Reads carried in from Northview, 4/18 — check them against today."**

### v33 · Oct 6, 2026
**Headline:** The History tab shows the tags and notes you've put on a pitcher, read-only.

- Under **Scouting a pitcher**: his tags, your notes, and which game they came from.
- A **Reads** column in the *Pitchers we have seen* table does the same at a glance for everybody.
- Read-only on purpose. If a tag could be set in two places there'd be no answer to which copy is
  current — entry stays on Setup.

### v32 · Oct 6, 2026
**Headline:** Tag and take notes on the other team's pitcher, and pull him forward the second time
you face him.

- **Seven tags** per pitcher: POUNDS, WILD, FPS, BB-STR, NO GIVE, RUNNABLE, QUICK — all of them
  things that change what a hitter does in the box.
- **POUNDS, WILD and FPS light up on their own** from the charted pitches once there's enough to
  mean something, and are drawn dashed with a dot so nobody mistakes them for somebody's judgement.
  One tap overrules off, a second claims it as yours, a third releases it back. **Your tap always
  wins.**
- POUNDS and WILD are opposites; turning one on turns the other off.
- **A notes box** per pitcher, free-form.
- **Pull** — pick him out of the list of everyone you've charted and his hand, number, notes and
  your tags come back. Pitch data is never copied; today starts clean. Only his most recent look
  comes across.
- **Export:** `PitcherTags`, `PitcherNotes`, `PitcherCarried`. A detected tag carries a `*`.

### v31 · Oct 5, 2026
**Headline:** Pinch hitters and re-entries, and a Lineup column you can collapse.

- A lineup spot now holds **every man who has occupied it**, so a pinch hitter can't inherit the
  starter's at-bats and an NFHS re-entry isn't a second person.
- A sub picker with **"Back in"** for a re-entry and **"From the roster"** for a new man.
- **AB dots** per spot in the Lineup column — the count of plate appearances told you nothing;
  0-for-3 and 3-for-3 looked identical.
- `◀ Lineup` collapses the column during an at-bat, in the same place as the Pitch Chart's.
- **Fixed:** the export resolved each hitter at export time, so **one pinch hitter moved a
  starter's whole line.** Identity is now stamped on the plate appearance when it's created. This
  was the worst correctness bug in the app.

### v29 and earlier · Oct 1–5, 2026
Not logged at the time. The app was built Oct 1 and the headline for that stretch is the
**"What to expect" count grid** — all twelve counts, the most common pitch in each, split by
batter hand — plus the archive, the umpire map and the spray chart. See
`claude/offense-chart-app.md`, which documents the whole app rather than its history.

---

## The roster

Not an app version, but it ships the same way and belongs in the same log.

**The master roster is read-only on the iPads.** It ships as `roster.js` next to each app, the way
`templates.js` already does, and nothing in any app can change it. Jim edits it in the **Roster
Manager** and releases a new file.

**The Roster Manager is not in this repo** — it's `Software\Titans Roster Manager.html`, one folder up
from `titans-apps`, opened by double-clicking it. It is deliberately not on the Pages site: there,
any coach who found the URL could generate a `roster.js`, which contradicts the roster being
released rather than edited, and gives them a file they can't deploy. One copy only — a second,
private web copy was deleted Oct 7 after it fell two versions behind unnoticed.

**Why read-only, and why it ships with the app:** four iPads each keeping their own roster drift
apart within a week, and worse, each device mints its own `PitcherID` — so the same kid gets four
different IDs and a merged season is back to matching on names. A shipped file gives every mound
the same IDs for the same people, which is the identity problem actually solved rather than
deferred.

**Releasing a roster — three steps, no version numbers** *(since Bullpen v28 / Offense v38)*:

1. Edit in the Roster Manager and download `roster.js`.
2. Drop it into `bullpen/`, `offense/` **and** `game/` in the repo and push. All three, every
   time: a folder that gets missed keeps the roster it already had, says so only in its own
   banner, and its exports stop joining to the other two.
3. Add a line to the table below saying what changed and why.

That's it. The apps check the server for `roster.js` before falling back to their saved copy, so a
new one lands the next time an iPad opens with signal. **No cache bump, no build number.**

*An iPad that has been offline since before the release keeps the roster it had, says so in the
banner, and picks the new one up the first time it opens with signal.*

**Bumping the cache is still required for an APP change** — `index.html`, `guide.html`,
`templates.js`. Those are code and stay cache-first. Five things move together there; see
*Keeping this up to date* at the bottom.

**The IDs are permanent.** The Roster Manager loads the released file first and only mints an ID
for a name it has never seen. Regenerating one orphans every export already collected under the
old value, so the tool refuses to release a file with a duplicate name or a blank row — those are
the two ways a roster silently becomes two people or one.

### Last name and first name are separate

**Changed Oct 7, 2026**, because that is how a program roster is actually kept in Excel — and
because asking the question turned up a live data-loss bug.

**What was wrong.** The roster had one `name` field, and the importer matched on it. Upload a
spreadsheet containing two players who share a last name and you got **one player**: the second
overwrote the first, the tool said "1 updated", the duplicate-name guard reported *"every name
unique"*, and nothing blocked the release. Verified by test before fixing.

**What it is now.** Identity is the **pair**. `roster.js` carries `last` and `first`; `name` is
**derived** and the apps recompute it on load rather than trusting the file.

**The display rule**, in one place, byte-identical in the Roster Manager and all three apps:

| Situation | Shows as |
|---|---|
| Only one Dieker on the roster | `Dieker` |
| Two Diekers, different initials | `Dieker, T` and `Dieker, J` |
| Two Diekers, both T (Tom and Tim) | `Dieker, Tom` and `Dieker, Tim` |
| Same first *and* last name | **Blocked** — the release refuses it |

A player's label can therefore change when a brother joins. That is the trade for never having to
hand-type a disambiguation, and it is why the exports carry the stable fields as well: **`Pitcher`
and `Hitter` are for reading, `PitcherID` and `HitterID` are for grouping.**

**Timing mattered.** Nothing real had been released, so no IDs were in the wild and no exports
referenced any names. In February this would have meant reconciling IDs against files already
collected.

**Also fixed in passing:** the Roster Manager's redraw-on-blur handler still keyed on the old
`name` field, so a typed last name never refreshed the Shows-as column or the flags — a true
duplicate sat there unflagged. Both halves of the name are wired now.

### A later upload fills in what you did not know yet

The season order is **names first, the rest as you learn it** — Jim won't know spring jerseys until
spring. Uploading a file later works the way you'd want, and it is tested:

- **Every ID survives.** A name already on the roster is matched on last + first and *updated*, so
  nothing already charted or exported is orphaned.
- **A column the file does not contain is left alone.** A jersey-only file with no Class column
  cannot wipe the class years typed in between. Verified: 78 players in, classes and throwing hands
  set by hand, a 7-player jersey file uploaded, all 78 IDs identical and every hand-set value intact.
- **A column the file *does* contain wins.** A jersey in the new file overwrites an old one — which
  is what makes a correction possible.
- Leading zeros survive, so `05` stays `05`.

**The one thing to be careful about: the match key is the name.** Correct a spelling *in the Roster
Manager*, where the ID comes forward. If you instead upload a file with the corrected spelling, that
is a name the tool has never seen and it mints a **new** ID.

### The June bump graduates seniors off the roster

**Move everyone up a class** moves Fr → So → Jr → Sr **and removes the seniors.** A player with no
class set is left alone.

Jim's call, and the reasoning is worth keeping: a graduated senior has no relevance going forward,
and **every export already carries his name, class, throwing hand and the rest on the row** — so
last winter's files still read correctly without him, all the analysis still works, and the roster
file doesn't carry four years of alumni into the mound picker.

What it costs, knowingly:

- **This is the only irreversible thing the tool does.** An ID removed here is gone. A name re-added
  later is a name the tool has never seen, so it mints a **new** ID that joins to none of his old
  files. So: take the **.csv backup** before a bump if you want a record of who left.
- The confirmation **names every player coming off** before it does anything, and the result line
  lists them again so you can paste them into the roster table below.
- **A session already charted against a removed player keeps his name**, marked *(not on the
  roster)* on the mound slot. Nothing charted loses its owner.

**The order matters and is tested.** The seniors are removed *before* the classes are bumped. Do it
the other way round and this year's juniors become seniors and are then swept out in the same pass
— a kid deleted from the roster for having been promoted. `tadmin` has a check that goes red if the
order is ever flipped back.

### Roster releases

| Date | Players | What changed |
|---|---|---|
| 2026-10-07 | — | *No real roster released yet.* Each app ships a **sample** `roster.js` so it has something to read; it flags itself and the app shows a red **SAMPLE roster — not the real team** banner telling coaches not to chart against it. The first real release goes on the next line. |

---

## Keeping this up to date

Add an entry **in the same pass that bumps the version** — it's part of shipping, not paperwork
afterwards. **Six** places move together (`index.html`'s `BUILD`, `sw.js`'s `CACHE`, the guide's
`App v__` line, the version inside the guide's "Which version am I on?" callout, **the guide's own
footer**, and this file — both its standings table and a new entry). The footer was the one nobody
was checking, and it had gone stale in all three apps at once; `version-audit.py` covers it now. All three apps list `roster.js` in `sw.js`; the bullpen
also lists `templates.js`.

**`BUILD` and `CACHE` must match exactly.** The app compares the number baked into `index.html`
against the cache name it is being served from, so bumping one without the other shows a permanent
amber `v27 ≠ v28 · tap to fix` on every iPad that tapping cannot clear.

**Before you push, run the test scripts** — the sweep alone is not enough:

```
python3 tools/version-audit.py   # all five version locations, all three apps
cd titans-apps && python3 -m http.server 8807 &
node tools/sweep.js              # every control still does something
node tools/roster-states.js      # the four roster states, in all three apps
```

`sweep.js` stays green through a bug that silently breaks roster identity, which is exactly why
`roster-states.js` exists. After touching any `sw.js`, also run `tools/swcache/` — once per app.
Every check in all of them has been proved to fail by reintroducing the bug it covers.

Write the **headline** for a coach who has never seen the code: what he can now do, or what stopped
being wrong. Put the version numbers and column names in the detail bullets underneath.

**Say when something is a fix, and say what it did.** "Fixed the render" tells a coach nothing;
"a pitch with no called spot froze the screen with no error" tells him why his iPad behaved that
way last Tuesday, and whether his data from that day is any good.
