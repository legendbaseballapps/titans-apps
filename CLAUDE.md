# Legend Titans coaching apps

Three offline iPad apps (Bullpen Chart, Pitch Chart, Offense Chart) served from GitHub Pages, plus three Google Apps Script projects (receiver, player cards + reflections, coaches dashboard) that read and write the season Sheet.

- Live site: https://legendbaseballapps.github.io/titans-apps/ (repo `legendbaseballapps/titans-apps`, branch `main`, Pages from `/`)
- Owner account for everything: legendbaseballapps@gmail.com
- Jim is the only developer and the only person who deploys. Coaches install from the Pages site.
- `README.txt` is the coach-facing and setup manual. `CHANGELOG.md` holds the "Where everything stands" table, which is the source of truth for what version is where. Read that table before changing anything.

## Layout

| Folder | What it is | Ships via |
|---|---|---|
| `bullpen/`, `game/`, `offense/` | The three PWAs: `index.html`, `guide.html`, `sw.js`, `manifest.webmanifest`, icons, `roster.js` | git push → Pages |
| `bullpen/templates.js` | Weekly bullpen scripts | git push → Pages (needs cache bump) |
| `game/opponents.js`, `offense/opponents.js` | Opponent lists | git push → Pages |
| `receiver/` | Upload receiver, Apps Script web app | clasp |
| `cards/` | Player cards (`Code.gs`), Apps Script. `sample.html`/`sample-sw.js`/`lt-logo.png`/`sample-qr.png` are Pages files, not Apps Script | clasp for `.gs`, git push for the rest |
| `reflections/` | Coaches' Reflections page (`Reflections.gs`), its own Apps Script project (Titans Reflections) | clasp |
| `dashboard/` | Coaches dashboard, Apps Script (`Code.gs`, `Model.gs`, `Comments.gs`, `Dash.html`). `sample.html` and `demo.html` are Pages files, built by `tools/dashboard/sample-page.js` and `demo-page.js` | clasp for the script files, git push for `sample.html` and `demo.html` |
| `demo/` | Demo page and players' session material | git push → Pages |
| `tools/` | Test suites and build scripts. Never shipped to an iPad, but they are in the public repo | — |

The Roster Manager is deliberately NOT in this repo. It lives one folder up, beside the repo, at `C:\dev\Titans Roster Manager.html`, with `Titans Roster 2026-2027.xlsx` and `Titans-Roster-Template.xlsx` next to it (moved from OneDrive Dec 1, 2026). The OneDrive copies in `...\Titans\Program\Software\` are kept as Jim's backup only, because `C:\dev` is not backed up: never edit them, and after a roster change remind Jim to copy the workbook and the Manager back there. Do not add it here and do not recreate it as a web page. Those workbooks hold real names, so they never go in the repo either.

**Background notes live in `notes/`** (gitignored, never pushed: they name real players and carry 2026 stats). Start with `notes/README.md`. The enhancement log is `notes/enhancement-log.md` (E-001 to E-015) plus `notes/enhancement-log-e016-on.md` (E-016 on, and status changes to the older entries); new entries go in the second file, numbered one past its last entry (check its summary table; `notes/README.md` names the next number). Version numbers in the notes go stale; the CHANGELOG standings table wins. `C:\dev` is not backed up, so remind Jim to copy `notes/` to OneDrive after changing it.

## Rules that are not negotiable

### An app change moves six places together
For each of `bullpen`, `game`, `offense`:
1. `<app>/index.html`: the BUILD line near the top of its script
2. `<app>/sw.js`: the CACHE version (`titans-<app>-vN`)
3. `<app>/guide.html`: the "App v__" line under the title
4. `<app>/guide.html`: the version in the "Which version am I on?" callout
5. `<app>/guide.html`: the "app v__" in the footer at the bottom
6. `CHANGELOG.md`: the standings table AND a new entry (headline line + detail)

1 and 2 must match exactly, or every iPad shows a permanent amber "vX ≠ vY" that tapping cannot clear. Any change to `index.html`, `guide.html` or `templates.js` needs the cache bump, or iPads keep serving the old copy. Write the CHANGELOG entry first.

### Roster changes do NOT bump the cache
`roster.js` is fetched network-first. The same file goes into all three of `bullpen/`, `game/`, `offense/`, every time. Check with `md5sum */roster.js` that all three match before pushing. Add a line to the roster table in `CHANGELOG.md`. Never commit a SAMPLE roster (a 4-player file with a sample flag) over the live 66-player release. The live copies on `main` are the real release.

### Before every push to main
Run, from the repo root, and stop if anything is red:
```
python tools/version-audit.py       # all six version spots agree, all three apps
python -m http.server 8807 &        # then:
node tools/sweep.js                  # every control still does something
node tools/roster-states.js          # the four roster states in all three apps
```
After touching any `sw.js`, also run `tools/swcache/` once per app (see `tools/swcache/README.txt`). Roster Manager suites: `tools/admin/README.txt`. Card and dashboard changes: run the matching `tools/cards/*-check.js` and `tools/dashboard/*-check.js` (after any dashboard change, rebuild `dashboard/demo.html` with `node tools/dashboard/demo-page.js`, or `demo-check.js` goes red); receiver changes: `node tools/receiver/upload.js` (runs the real `receiver/Code.gs` on the stand-in runtime in `tools/receiver/mock-gas.js`).

Every check has been broken on purpose once and watched go red. When adding a check, do the same: a check that cannot fail is worse than none.

### Apps Script deploys (clasp)
- Each of `receiver/`, `cards/`, `reflections/`, `dashboard/` has its own `.clasp.json` (script ID), `.claspignore` and `appsscript.json` (the live manifest; clasp will not push without it), so only that project's script files are pushed. One folder per Apps Script project: never put two projects' `.gs` files in one folder. On Jim's laptop run `clasp.cmd`, not `clasp` (PowerShell blocks `.ps1` scripts). `.clasp.json` and `deploy-ids.txt` are gitignored because the repo is public; they live only on Jim's laptop. `clasp push` updates the code; web apps also need `clasp deploy -i <deploymentId>` to keep the same URL. Never create a new deployment for the receiver or dashboard: that changes the URL the apps and coaches use.
- The season Sheet ID lives in Script properties as `SEASON_SHEET_ID`, not in code. Do not hard-code it.
- After any Apps Script deploy, update that row of the CHANGELOG standings table.

### Data and privacy
- Players see only their own numbers; parents get no player cards. Team aggregates and program goals are fine to show players.
- This repo is PUBLIC. `roster.js` (names, class, jersey) is the only real player data in it, because the apps need it offline. Add no other real player data, and no emails, upload keys, deployment IDs or Sheet IDs, to committed files. Test fixtures use invented names.

## Working style
- Jim reviews diffs before anything is pushed. Show the diff and the test results, then push only when he says to.
- Commit messages: one plain line saying what changed and which app/version, e.g. `bullpen v49: stretch-only toggle on the script editor`.
- Apps must keep working fully offline. Any change that adds a network dependency to an app is a bug.
