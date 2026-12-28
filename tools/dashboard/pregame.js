/* Dashboard 2.1: Pre-Game -> Live ABs on Winter (Dec 2, 2026).

     cd titans-apps && node tools/dashboard/pregame.js

   Jim, Dec 2: winter workouts chart a pitcher's Pre-Game pen and then his live ABs, to see how
   much of the pen he carries into the at-bats. They are married up by pitcher and date, in both
   shapes they can arrive in:
     - Go live (bullpen v51): ONE session, the Pre-Game pitches as Mode=Script and the at-bats as
       Mode=Live, every row with Template "Pre-Game";
     - two iPads: a Pre-Game pen session and a separate live session the same day.
   The made-up season (season-gen.js) gets one of each added, plus a Pre-Game pen with no live ABs
   that day (must not show). The page runs on the stand-in Apps Script runtime as doGet serves it;
   the Staff card and the player page are checked against numbers worked out here from the rows. */
"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const { chromium } = require("playwright");
const { makeRuntime } = require("../receiver/mock-gas");
const { season } = require("./season-gen");

const ROOT = path.join(__dirname, "..", "..");
const DASH = ["Code.gs", "Model.gs", "Comments.gs"].map((f) => path.join(process.env.DASH_DIR || path.join(ROOT, "dashboard"), f));
let pass = 0, fail = 0;
function eq(a, b, m) { const k = JSON.stringify(a) === JSON.stringify(b); if (k) pass++; else fail++; console.log((k ? "  ok   " : "  MISS ") + m.padEnd(62) + JSON.stringify(a) + (k ? "" : "  (expected " + JSON.stringify(b) + ")")); }

const G = season(), T = G.sheet;
const rowsOf = (n) => { const t = T[n], h = t[0]; return t.slice(1).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
function add(tab, o) { const h = T[tab][0]; h.forEach((k) => { if (!(k in o)) o[k] = ""; }); Object.keys(o).forEach((k) => { if (h.indexOf(k) < 0) { h.push(k); T[tab].slice(1).forEach((r) => r.push("")); } }); T[tab].push(h.map((k) => o[k])); }

/* three pitchers who threw live ABs in the made-up winter */
const live0 = rowsOf("Bullpen_Pitches").filter((r) => r.Mode === "Live");
const ids = [...new Set(live0.map((r) => r.PitcherID))];
const [A, B, C] = ids;
const who = (id) => rowsOf("Bullpen_Pitches").find((r) => r.PitcherID === id);
const dA = live0.find((r) => r.PitcherID === A).Date;
const dB = "2027-03-06", dC = "2027-03-07";
/* a Pre-Game pen: 15 calls, results given as S(pot) C(lose) M(iss) */
const PRE = [["FB", 4, "W", ""], ["FB", 5, "W", ""], ["FB", 3, "W", ""], ["FB", 5, "W", ""], ["FB", 3, "W", ""], ["CH", 5, "W", ""], ["CH", 4, "W", ""], ["CB", 5, "W", ""],
             ["CB", 6, "S", ""], ["FB", 5, "S", "R1"], ["FB", 3, "SS", "R2"], ["CH", 5, "S", ""], ["FB", 4, "W", ""], ["CB", 6, "W", "2K"], ["FB", 7, "W", "2K"]];
const RES = {S: "Spot", C: "Close", M: "Miss"};
function base(id, sid, date) { const w = who(id); return {RecordID: sid, SessionID: sid, Mound: "Mound 2", Date: date, Coach: "Coach V", Build: "v51", PitcherID: id, Pitcher: w.Pitcher,
  PitcherLast: w.PitcherLast, PitcherFirst: w.PitcherFirst, Class: w.Class, Throws: w.Throws, StretchOnly: "N", OffScript: "N", Practice: "N"}; }
function pregame(id, sid, date, res) {
  PRE.forEach((c, i) => add("Bullpen_Pitches", Object.assign(base(id, sid, date), {Template: "Pre-Game", ScriptID: "I43FS0", ScriptModified: "N", Mode: "Script", PitchNo: i + 1,
    CalledType: c[0], CalledWS: c[2], CalledSpot: c[1], Situation: c[3], Strike: "Y", Result: RES[res[i]], CallSource: "Coach"})));
}
function liveRows(id, sid, date, tpl, from, list) {   /* list: [ab, result S/C/M or "" for Unknown, src, ao3] */
  list.forEach((x, i) => add("Bullpen_Pitches", Object.assign(base(id, sid, date), {Template: tpl, Mode: "Live", PitchNo: from + i, CalledType: "FB", CalledWS: "W",
    CalledSpot: x[1] ? 5 : "", Strike: "Y", Result: x[1] ? RES[x[1]] : "", CallSource: x[2], AB: x[0], ABResult: "GO", ABOut: "Y", AO3plus: x[3]})));
}
function record(sid, date) { add("Records", {RecordID: sid, App: "bullpen", Build: "v51", Schema: 1, Mound: "Mound 2", Date: date, Coach: "Coach V", FiledAt: date + "T20:00:00Z", ReceivedAt: date + "T20:00:02Z"}); }

/* A: two iPads. Pre-Game pen on the day he already has live ABs: 12 of 15 on or next to the spot */
pregame(A, "pgA", dA, "SSSSCSCMSSCMSSM"); record("pgA", dA);
/* B: Go live. One session, Pre-Game then 8 live pitches over 2 at-bats; a Glove call is left out of the grade */
pregame(B, "glB", dB, "SSCMMSSCSMSSCSS");
liveRows(B, "glB", dB, "Pre-Game", 16, [[1, "S", "Coach", "++"], [1, "M", "Coach", "++"], [1, "C", "Glove", "++"], [1, "M", "Coach", "++"],
                                        [2, "M", "Coach", "--"], [2, "", "Unknown", "--"], [2, "S", "Coach", "--"], [2, "M", "Coach", "--"]]);
record("glB", dB);
/* C: a Pre-Game pen with no live ABs that day: not a Pre-Game -> Live day */
pregame(C, "pgC", dC, "SSSSSSSSSSSSSSS"); record("pgC", dC);

/* the expected numbers, from the rows */
const all = rowsOf("Bullpen_Pitches");
function exec(rows) { let ok = 0, n = 0; rows.forEach((r) => { if (/^(Spot|Close|Miss)$/.test(r.Result) && !/Glove|Unknown/.test(r.CallSource)) { n++; if (r.Result !== "Miss") ok++; } }); return n ? ok * 100 / n : null; }
function want(id, d) {
  const pre = all.filter((r) => r.PitcherID === id && r.Date === d && r.Mode === "Script" && r.Template === "Pre-Game");
  const lv = all.filter((r) => r.PitcherID === id && r.Date === d && r.Mode === "Live");
  const a = Math.round(exec(pre)), b = Math.round(exec(lv));
  const ao3 = {}; lv.forEach((r) => { ao3[r.SessionID + "|" + r.AB] = r.AO3plus; });
  const v = Object.values(ao3), pts = v.reduce((s, x) => s + ({"++": 2, "+-": 1, "-+": 1}[x] || 0), 0);
  return {a: a + "%", b: b + "%", d: (b - a > 0 ? "+" : "") + (b - a) + " pts", ao3: v.length ? (pts / v.length).toFixed(2) : "–"};
}
const wA = want(A, dA), wB = want(B, dB);
const nm = (id) => who(id).PitcherFirst + " " + who(id).PitcherLast;

(async () => {
  const rt = makeRuntime(DASH, { now: "2027-04-17T18:00:00Z" });
  const bk = rt.newBook("SEASON");
  Object.keys(T).forEach((t) => { bk.insertSheet(t).data = JSON.parse(JSON.stringify(T[t])); });
  rt.props.SEASON_SHEET_ID = "SEASON";
  rt.session.active = "coachv@example.com";
  const html = rt.sandbox.doGet({ parameter: {} }).getContent();
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "pregame-")), "dash.html");
  fs.writeFileSync(file, html);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route(/^https?:\/\//, (r) => r.abort());
  const pg = await ctx.newPage();
  const errs = [];
  pg.on("pageerror", (e) => errs.push(e.message));
  await pg.addInitScript(() => { const r = () => ({ withSuccessHandler: r, withFailureHandler: r, saveComment: () => {} }); window.google = { script: { run: r() } }; });
  await pg.goto("file://" + file);
  await pg.waitForTimeout(200);
  const click = async (sel) => { const e = await pg.$(sel); if (!e) return false; await e.click(); await pg.waitForTimeout(30); return true; };

  console.log("DASHBOARD 2.1 · PRE-GAME -> LIVE ABs");
  const VER = fs.readFileSync(path.join(ROOT, "dashboard", "Code.gs"), "utf8").match(/var VERSION = "([^"]+)"/)[1];   /* from the source, so a bump never turns this red */
  eq((await pg.innerText(".foot")).includes(VER), true, "the footer says " + VER);
  await click('[data-season="Winter"]'); await click('#nav [data-cls="All"]'); await click('#sub [data-tab="teams"]');
  const card = () => pg.evaluate(() => { const s = [...document.querySelectorAll("section.card")].find((c) => /^Pre-Game → Live ABs/.test(c.querySelector("h2").textContent));
    return s ? [...s.querySelectorAll("tr[data-open]")].map((tr) => [tr.querySelector("td.name").textContent.replace(/ also .*$/, "").trim(), ...[...tr.cells].slice(2).map((td) => td.textContent.trim())]) : null; });
  const rows = await card();
  eq(rows ? rows.length : null, 2, "Winter > Staff: a Pre-Game -> Live card with 2 pitchers");
  const rA = (rows || []).find((r) => r[0] === nm(A)), rB = (rows || []).find((r) => r[0] === nm(B));
  eq(rA, [nm(A), "1", wA.a, wA.b, wA.d, wA.d], "  two iPads: Pre-Game pen + his live session that day");
  eq(rB, [nm(B), "1", wB.a, wB.b, wB.d, wB.d], "  Go live: one session, split Script / Live");
  eq((rows || []).some((r) => r[0] === nm(C)), false, "  a Pre-Game pen with no live ABs that day is not on it");
  const order = (rows || []).map((r) => r[0]), dn = (w) => parseInt(w.d, 10);
  eq(order, dn(wA) >= dn(wB) ? [nm(A), nm(B)] : [nm(B), nm(A)], "  best carry-over first");

  console.log("\nHIS PLAYER PAGE");
  await pg.evaluate((n) => { const tr = [...document.querySelectorAll("section.card tr[data-open]")].find((t) => t.closest("section").querySelector("h2").textContent.startsWith("Pre-Game") && t.textContent.includes(n)); tr.click(); }, nm(B));
  await pg.waitForTimeout(150);
  const pl = await pg.evaluate(() => { const s = [...document.querySelectorAll("section.card")].find((c) => /^Pre-Game → Live ABs/.test(c.querySelector("h2").textContent));
    return s ? [...s.querySelectorAll("tr")].slice(1).map((tr) => [...tr.cells].map((td) => td.textContent.trim())) : null; });
  const [, mm, dd] = dB.split("-");
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  eq(pl, [[MON[+mm - 1] + " " + (+dd), wB.a, wB.b, wB.d, wB.ao3]], "his page: the day, Pre-Game, Live, change, AO3+ pts/AB");
  const log = await pg.evaluate((d) => { const s = [...document.querySelectorAll("section.card")].find((c) => /^Winter work/.test(c.querySelector("h2").textContent));
    return s ? [...s.querySelectorAll("tr")].slice(1).filter((tr) => tr.cells[1].textContent === d).map((tr) => tr.cells[2].textContent) : null; }, MON[+mm - 1] + " " + (+dd));
  eq(log, ["Pre-Game", "Live ABs"], "  Winter work lists both halves of the Go live session");
  eq(errs, [], "no page errors");
  await b.close();
  console.log("\n" + (pass + fail) + " checks, " + (fail ? fail + " FAILED" : "all good"));
  process.exit(fail ? 1 : 0);
})();
