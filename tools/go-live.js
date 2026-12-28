/* Go live in the Bullpen Chart (v51, Dec 2, 2026).

       cd titans-apps && python -m http.server 8807 &
       node tools/go-live.js

   Jim, Dec 2: winter workouts chart a pitcher's Pre-Game pen and then his live ABs,
   to see how he carries the pen into the at-bats. Go live switches one pitcher from
   the script to Live ABs mid-session. Through v50 the export took Mode from the
   pitcher's mode at export time, so switching relabelled his whole pen as Live.
   Checks: the button appears and where, the switch, the other arm untouched, the
   export's per-pitch Mode, the report's Script -> Live line, a redo of a script pitch
   after going live, going live early (asks first, Cancel does nothing), the undo, and
   a Runs switch on Setup labelling correctly. */
"use strict";
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:8807";
const KEY = "titans-bullpen-v1";
let fails = 0, checks = 0;
function is(name, got, want) {
  checks++;
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fails++;
  console.log((ok ? "  ok   " : "  MISS ") + name.padEnd(66) + JSON.stringify(got) + (ok ? "" : "  (expected " + JSON.stringify(want) + ")"));
}
/* Pre-Game's 15 targets, and where each spot sits on the 5x5 */
const PRE = [4, 5, 3, 5, 3, 5, 4, 5, 6, 5, 3, 5, 4, 6, 7];
const AT = {0: [2, 2], 1: [1, 2], 2: [1, 1], 3: [3, 1], 4: [3, 2], 5: [3, 3], 6: [4, 2], 7: [0, 2]};

async function open(b, arms) {
  const ctx = await b.newContext({viewport: {width: 1180, height: 900}, serviceWorkers: "block", acceptDownloads: true});
  const pg = await ctx.newPage();
  pg.errs = [];
  pg.on("pageerror", e => pg.errs.push(e.message));
  await pg.goto(BASE + "/bullpen/index.html");
  await pg.waitForTimeout(300);
  await pg.evaluate(n => {
    for (let i = 0; i < n; i++) {
      const q = document.querySelectorAll('#rosterTbl select[data-f="rid"]')[i];
      q.value = window.TITANS_ROSTER[i].id;
      q.dispatchEvent(new Event("input", {bubbles: true})); q.dispatchEvent(new Event("change", {bubbles: true}));
    }
  }, arms);
  await pg.selectOption("#tplPick", {label: "Pre-Game"});
  await pg.click("#tplLoad");
  await pg.waitForTimeout(100);
  await pg.click("#tab-chart");
  await pg.waitForTimeout(150);
  pg.ctx = ctx;
  return pg;
}
const zone = (pg, r, c) => pg.click('#zone button[data-r="' + r + '"][data-c="' + c + '"]');
const onTarget = (pg, k) => zone(pg, AT[PRE[k]][0], AT[PRE[k]][1]);
const store = pg => pg.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
const has = (pg, sel) => pg.evaluate(s => { const e = document.querySelector(s); return !!(e && e.offsetParent); }, sel);
async function csv(pg) {
  await pg.click("#tab-report");
  const dl = await Promise.all([pg.waitForEvent("download", {timeout: 5000}).catch(() => null), pg.click("#expCsv")]);
  if (!dl[0]) return null;
  /* quoted fields: "2 strikes, chase" has a comma in it */
  const cells = l => { const o = []; let f = "", q = false;
    for (let i = 0; i < l.length; i++) { const ch = l[i];
      if (q) { if (ch === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (ch === '"') q = false; else f += ch; }
      else if (ch === '"') q = true; else if (ch === ",") { o.push(f); f = ""; } else f += ch; }
    o.push(f); return o; };
  const rows = require("fs").readFileSync(await dl[0].path(), "utf8").trim().split(/\r?\n/).map(cells);
  const h = rows[0], col = n => rows.slice(1).map(r => r[h.indexOf(n)]);
  return {mode: col("Mode"), res: col("Result"), cs: col("CallSource"), ab: col("AB"), who: col("PitcherID")};
}

(async () => {
  const b = await chromium.launch({args: ["--host-resolver-rules=MAP script.google.com ~NOTFOUND, MAP *.googleusercontent.com ~NOTFOUND", "--no-proxy-server"]});

  console.log("BULLPEN v51 · GO LIVE AFTER THE PRE-GAME PEN");
  let pg = await open(b, 2);
  is("no Go live before his first pitch", await has(pg, "#goLive"), false);
  await onTarget(pg, 0);
  is("after pitch 1: Go live under the call", await has(pg, "#goLive"), true);
  for (let k = 1; k < 15; k++) await onTarget(pg, k);
  is("15 thrown: Script complete", await pg.evaluate(() => /Script complete/.test(document.getElementById("call").textContent)), true);
  is("  offers the next arm AND Go live with him", [await has(pg, "#nextArm"), await has(pg, "#goLiveDone")], [true, true]);
  await pg.click("#goLiveDone");
  await pg.waitForTimeout(150);
  let st = await store(pg);
  is("he is live; the second arm is still on the script", st.pitchers.slice(0, 2).map(p => p.mode), ["live", "script"]);
  is("  the Live AB screen is up (pad shown, script call hidden)", [await has(pg, "#lvPad"), await pg.evaluate(() => document.getElementById("call").classList.contains("lvgone"))], [true, true]);
  is("  and nothing is called yet", await pg.evaluate(() => document.querySelectorAll("#lvPad button.on").length), 0);
  for (let k = 0; k < 3; k++) { await pg.click('#lvPad button[data-lc="5"]'); await zone(pg, 2, 2); }
  st = await store(pg);
  is("15 script pitches + 3 live: only the live ones are in an at-bat", st.pitchers[0].pitches.map(x => x.ab == null ? "s" : "L" + x.ab).join(""), "s".repeat(15) + "L0L0L0");

  console.log("\nTHE EXPORT: EACH PITCH KEEPS ITS OWN MODE");
  let e = await csv(pg);
  if (e) {
    is("Mode: 15 Script then 3 Live", e.mode.join(" "), Array(15).fill("Script").concat(["Live", "Live", "Live"]).join(" "));
    is("  the pen graded against Pre-Game, the at-bats against the pad", e.res.join(" "), Array(15).fill("Spot").concat(["Close", "Close", "Close"]).join(" "));
    is("  AB only on the live rows", e.ab.join(""), "111");
    is("  all Coach calls", [...new Set(e.cs)], ["Coach"]);
  } else is("Export pitch log (.csv) downloads a file", false, true);

  console.log("\nTHE REPORT");
  is("his card: Script -> Live line", await pg.evaluate(() => (document.querySelector("#rpt .golive") || {}).textContent || ""),
     "Went live at pitch 16. Pre-Game 15 pitches, 100% on the spot → Live 3 pitches, 0% on the spot (-100 pts)");
  is("  only on his card (the other arm threw nothing)", await pg.evaluate(() => document.querySelectorAll("#rpt .golive").length), 1);

  console.log("\nA SCRIPT PITCH REDONE AFTER GOING LIVE");
  await pg.click("#tab-chart");
  await pg.click('#log button[data-i="0"]');
  await zone(pg, 2, 2);
  st = await store(pg);
  const p0 = st.pitchers[0].pitches[0];
  is("pitch 1 still a script pitch, against its script spot (4)", [p0.ab == null, !!p0.free, p0.spot, p0.r, p0.c], [true, false, 4, 2, 2]);
  is("  and still 18 pitches", st.pitchers[0].pitches.length, 18);
  is("no page errors", pg.errs, []);
  await pg.ctx.close();

  console.log("\nGOING LIVE EARLY");
  pg = await open(b, 1);
  await onTarget(pg, 0); await onTarget(pg, 1);
  await pg.click("#goLive");
  is("it asks first, and says what won't be thrown", await pg.evaluate(() => (document.querySelector(".askwrap p") || {}).textContent || ""),
     "Go live with " + await pg.evaluate(() => window.TITANS_ROSTER[0].name) + " now? 13 script pitches are not thrown. The 2 he threw stay as script.");
  await pg.click(".askwrap [data-no]");
  is("Cancel: still on the script, pitch 3 of 15 up", [(await store(pg)).pitchers[0].mode, await pg.evaluate(() => /pitch 3 of 15/.test(document.getElementById("call").textContent))], ["script", true]);
  await pg.click("#goLive");
  await pg.click(".askwrap [data-yes]");
  is("Go live: he is live", (await store(pg)).pitchers[0].mode, "live");

  console.log("\nTHE UNDO: RUNS BACK TO THE SCRIPT BEFORE A LIVE PITCH");
  await pg.click("#tab-setup");
  await pg.evaluate(() => { const s = document.querySelectorAll('[data-f="mode"]')[0]; s.value = "script"; s.dispatchEvent(new Event("input", {bubbles: true})); });
  await pg.click("#tab-chart");
  is("he picks the script up at pitch 3 of 15", await pg.evaluate(() => /pitch 3 of 15/.test(document.getElementById("call").textContent)), true);
  is("no page errors", pg.errs, []);
  await pg.ctx.close();

  console.log("\nRUNS SWITCHED ON SETUP MID-SESSION (the v50 mislabel)");
  pg = await open(b, 1);
  await onTarget(pg, 0); await onTarget(pg, 1);
  await pg.click("#tab-setup");
  await pg.evaluate(() => { const s = document.querySelectorAll('[data-f="mode"]')[0]; s.value = "live"; s.dispatchEvent(new Event("input", {bubbles: true})); });
  await pg.click("#tab-chart");
  await pg.click('#lvPad button[data-lc="5"]'); await zone(pg, 3, 3);
  e = await csv(pg);
  is("Mode: Script, Script, Live (through v50: Live, Live, Live)", e ? e.mode.join(" ") : null, "Script Script Live");
  is("no page errors", pg.errs, []);
  await pg.ctx.close();

  await b.close();
  console.log("\n" + checks + " checks, " + (fails ? fails + " FAILED" : "all good"));
  process.exit(fails ? 1 : 0);
})();
