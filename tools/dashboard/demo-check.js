/* Checks dashboard/demo.html, the whole dashboard on a made-up finished 2027 season (Dec 10, 2026).

     cd titans-apps && node tools/dashboard/demo-check.js [screenshot-folder]

   - The file on disk is exactly what tools/dashboard/demo-page.js builds now (so a dashboard change that
     wasn't rebuilt into the demo fails here).
   - Demo banner; no Google links; only example.com addresses; no name from the released roster
     (worked out here again, not by trusting the builder's guard).
   - All 80 games are in it, through May 15, and every level's season is complete.
   - The 150 counter, batters faced and plate appearances match sums worked out here from the rows.
   - In Chromium with the network cut off: every side, season, level, tab and player opens with no script
     error and no NaN/undefined; Save on a comment says it only works on the live dashboard; a phone
     doesn't scroll sideways. */
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { build } = require("./demo-page");

const ROOT = path.join(__dirname, "..", "..");
const FILE = path.join(ROOT, "dashboard", "demo.html");
const SHOTS = process.argv[2] || "";
const html = fs.readFileSync(FILE, "utf8");
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; if (fail < 40) console.log("FAIL " + m); } }
function eq(a, b, m) { ok(a === b, m + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

/* ---------------------------------------------------------------- the file */
const { html: fresh, G } = build();
ok(fresh === html.replace(/\r\n/g, "\n") || fresh === html, "dashboard/demo.html is up to date with the dashboard code (rebuild with tools/dashboard/demo-page.js)");
ok(/^<!-- dashboard demo \d+ /.test(html), "version line at the top");
ok(/<span class="sample">Demo<\/span> A made-up 2027 season/.test(html), "Demo banner");
ok(!/script\.google\.com|googleusercontent|docs\.google\.com/.test(html), "no Apps Script or Sheet links");
const addrs = (html.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).filter((a) => !/@example\.com$/.test(a));
eq(addrs.join(","), "", "only example.com addresses");
const roster = fs.readFileSync(path.join(ROOT, "game", "roster.js"), "utf8");
const pairs = [...roster.matchAll(/\{id:"[^"]+", last:"([^"]+)"\s*, first:"([^"]+)"/g)].map((x) => x[2].trim() + " " + x[1].trim());
ok(pairs.length > 50, "read the released roster (" + pairs.length + " players)");
const hits = pairs.filter((n) => html.includes(n));
eq(hits.join(","), "", "no released-roster name on the page");

const M = JSON.parse(html.match(/window\.MODEL = (\{[^]*?\});<\/script>/)[1]);
eq(M.importUrl, "", "no import link");
eq(M.me && M.me.levels && M.me.levels.length, 4, "the viewer is a coach on every level");

/* ---------------------------------------------------------------- the season, worked out here */
const T = G.sheet;
const rows = (n) => T[n].slice(1).map((r) => Object.fromEntries(T[n][0].map((h, i) => [h, r[i]])));
const recs = rows("Records"), games = recs.filter((r) => r.App === "game");
const per = {}; games.forEach((r) => { per[r.Team] = (per[r.Team] || 0) + 1; });
eq(JSON.stringify(per), JSON.stringify({ Varsity: 23, JV: 19, Sophomore: 19, Freshman: 19 }), "all 80 games on the 2027 schedules");
eq(games.map((r) => r.Date).sort().pop(), "2027-05-15", "the last game is May 15");
const ids = new Set(recs.map((r) => r.RecordID));
const inn = rows("Game_Innings").filter((r) => ids.has(r.RecordID));
const RATE = { Varsity: 17.9, JV: 20.3, Sophomore: 18.2, Freshman: 17.7 };
let saved = 0; Object.keys(RATE).forEach((lv) => { const m = inn.filter((r) => r.Level === lv); saved += m.reduce((a, r) => a + r.BattersFaced, 0) * RATE[lv] / 100 - m.reduce((a, r) => a + r.FreeBases, 0); });
const bf = inn.reduce((a, r) => a + r.BattersFaced, 0);
const pas = new Set(rows("Offense_Pitches").filter((r) => ids.has(r.RecordID) && r.PAResult).map((r) => r.RecordID + "|" + r.PA)).size;

(async () => {
  const b = await chromium.launch({ executablePath: fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const net = [];
  await ctx.route(/^https?:\/\//, (r) => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.request().url())) net.push(r.request().url()); r.abort(); });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("pageerror", (e) => errs.push(e.message));
  await pg.goto("file://" + FILE);
  await pg.waitForTimeout(300);
  const txt = () => pg.innerText("#view");
  const click = async (sel) => { const el = await pg.$(sel); if (!el) return false; await el.click(); await pg.waitForTimeout(10); return true; };
  const clickData = (attr, val) => pg.evaluate(([a, v]) => { const el = [...document.querySelectorAll("[data-" + a + "]")].find((e) => e.dataset[a.replace(/-([a-z])/g, (x, c) => c.toUpperCase())] === v); if (el) el.click(); return !!el; }, [attr, val]);

  eq(await pg.innerText("#asof"), "Spring games through May 15", "the filter bar says through May 15");
  ok(/Demo Coach\s+Every level coach/.test(await pg.innerText("#who")), "the bar shows the demo coach on every level");
  ok((await pg.innerText("body")).includes("Comments don’t save here."), "the banner is on the page");
  const t0 = await txt();
  ok(t0.includes(Math.round(saved) + "\n/ 150") || t0.includes(Math.round(saved) + " / 150"), "the 150 counter shows " + Math.round(saved));
  ok(t0.includes(bf.toLocaleString("en-US") + " batters faced"), "program batters faced " + bf.toLocaleString("en-US"));
  if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, "demo-program.png"), fullPage: true });

  /* comments: Save says why it can't here, and nothing is sent */
  await clickData("level", "Varsity"); await click('#sub [data-tab="players"]');
  const first = await pg.$eval("[data-person]", (x) => x.dataset.person);
  await clickData("person", first); await pg.waitForTimeout(30);
  ok(await click("[data-cedit]"), "Write/Edit shows on a Varsity player");
  await pg.fill("#cbox", "Test"); await click("[data-csave]"); await pg.waitForTimeout(50);
  ok(/Saving works on the live dashboard only/.test(await pg.innerText("body")), "Save says it only works on the live dashboard");
  await click("[data-back]");

  /* every view */
  const bad = []; let views = 0;
  async function look(tag) {
    views++;
    const m = (await txt()).match(/.{0,30}\b(NaN|undefined|null|Infinity|\[object)\b.{0,30}/g);
    if (m) bad.push(tag + " :: " + m[0].replace(/\n/g, " "));
    if (errs.length) { bad.push(tag + " !! " + errs.join(" | ")); errs.length = 0; }
  }
  await click('[data-side="Hitting"]'); await clickData("level", "Program");
  await click('#sub [data-tab="overview"]'); await pg.waitForTimeout(50);
  ok((await txt()).includes(pas.toLocaleString("en-US") + " plate appearances"), "program plate appearances " + pas.toLocaleString("en-US"));
  for (const side of ["Pitching", "Hitting", "Defense"]) {
    await click(`[data-side="${side}"]`);
    for (const ssn of side === "Pitching" ? ["Spring", "Winter"] : ["Spring"]) {
      if (side === "Pitching") await click(`[data-season="${ssn}"]`);
      for (const lv of ssn === "Winter" ? ["All", "Sr", "Jr", "So", "Fr"] : ["Program", "Varsity", "JV", "Sophomore", "Freshman"]) {
        await click(ssn === "Winter" ? `#nav [data-cls="${lv}"]` : `#nav [data-level="${lv}"]`);
        for (const tab of await pg.$$eval("#sub [data-tab]", (x) => x.map((e) => e.dataset.tab))) {
          await click(`#sub [data-tab="${tab}"]`); await look(`${side}/${ssn}/${lv}/${tab}`);
          if (SHOTS && lv !== "All") await pg.screenshot({ path: path.join(SHOTS, `${side}-${ssn}-${lv}-${tab}.png`) });
          if (tab === "scout" && lv !== "Program" && side === "Pitching") for (const k of await pg.$$eval("[data-scout]", (x) => x.map((e) => e.dataset.scout))) { await clickData("scout", k); await look("scout " + k); await click("[data-close]"); }
          if (tab === "reports" && lv !== "Program" && side === "Pitching") for (const k of await pg.$$eval("[data-report]", (x) => x.map((e) => e.dataset.report))) { await clickData("report", k); await look("report " + k); }
          if (tab === "players") for (const k of await pg.$$eval("[data-person],[data-open]", (x) => x.map((e) => [e.dataset.person ? "person" : "open", e.dataset.person || e.dataset.open]))) {
            await clickData(k[0], k[1]); await look(side + " player " + k[1]); await click("[data-back]");
          }
        }
      }
    }
  }
  ok(views > 400, "every view opened (" + views + ")");
  eq(bad.length, 0, "views with a script error or NaN/undefined" + (bad.length ? ": " + bad.slice(0, 5).join(" || ") : ""));
  eq(net.join(" "), "", "no network calls besides the fonts");

  /* a phone */
  await pg.setViewportSize({ width: 390, height: 844 });
  for (const [side, ssn, lv, tab] of [["Pitching", "Spring", "Program", "overview"], ["Pitching", "Spring", "Varsity", "teams"], ["Pitching", "Winter", "All", "overview"], ["Hitting", "Spring", "JV", "teams"], ["Defense", "Spring", "Freshman", "teams"]]) {
    await click(`[data-side="${side}"]`); if (side === "Pitching") await click(`[data-season="${ssn}"]`);
    await click(ssn === "Winter" ? `#nav [data-cls="${lv}"]` : `#nav [data-level="${lv}"]`); await click(`#sub [data-tab="${tab}"]`);
    const w = await pg.evaluate(() => document.documentElement.scrollWidth);
    ok(w <= 390, `phone ${side} ${ssn} ${lv} ${tab}: page width ${w}`);
  }
  await b.close();
  console.log(pass + " demo checks" + (fail ? ", " + fail + " FAILED" : ""));
  if (fail) process.exit(1);
  console.log("ALL DEMO CHECKS PASS");
})().catch((e) => { console.error(e); process.exit(1); });
