/* Builds dashboard/demo.html: the WHOLE coaches dashboard (2.0) on a made-up, finished 2027 season, for
   coaches to click around in without a sign-in (Dec 10, 2026; a coach asked for "a full season of stats at
   all levels").

     cd titans-apps && node tools/dashboard/demo-page.js

   Same pattern as the other samples: the REAL dashboard code (Code.gs + Model.gs + Comments.gs + Dash.html)
   runs on the stand-in Apps Script runtime against a stand-in Sheet, and the page it serves is saved as
   one file. The season is tools/dashboard/season-gen.js with {full: true}: winter pens and live ABs, then
   all 80 games on the real 2027 schedules (Mar 10 to May 15), GameChanger rows, reflections and comments.
   Made-up players and opponents; the page is "today" May 16, 2027, the day after the last game.

   What changes from the live page: a Demo banner, no import link, and Save on a comment says it only
   works on the live dashboard (Dash.html already does that when google.script.run isn't there).
   The build stops if a name from the released roster or a non-example.com address is on the page.
   tools/dashboard/demo-check.js checks it. */
"use strict";
const fs = require("fs");
const path = require("path");
const { makeRuntime } = require("../receiver/mock-gas");
const { season } = require("./season-gen");

const ROOT = path.join(__dirname, "..", "..");
const VERSION = "dashboard demo 1 (Dec 2026)";
const NOW = "2027-05-16T18:00:00Z";
const ME = "demo.coach@example.com";
const OUT = path.join(ROOT, "dashboard", "demo.html");

function build() {
  const G = season({ full: true, noOrphan: true });
  const T = G.sheet;
  /* the viewer: one made-up coach on every level, who can write pitching and Winter comments */
  if (T.Coaches[0].indexOf("Notify") < 0) { T.Coaches[0].push("Notify"); T.Coaches.slice(1).forEach((r) => r.push("")); }
  T.Coaches.push(["Demo Coach", ME, "All", "Both"]);
  const rt = makeRuntime(["Code.gs", "Model.gs", "Comments.gs"].map((f) => path.join(ROOT, "dashboard", f)), { now: NOW });
  const b = rt.newBook("SEASON");
  Object.keys(T).forEach((t) => { b.insertSheet(t).data = JSON.parse(JSON.stringify(T[t])); });
  rt.props.SEASON_SHEET_ID = "SEASON";
  /* the comments spreadsheet, so the player pages show some, as they would in May */
  rt.session.active = "owner@example.com";
  rt.sandbox.setupComments();
  const cb = rt.book(rt.props.COMMENTS_SHEET_ID);
  Object.keys(G.comments).forEach((lv) => { const sh = cb.getSheetByName(lv); if (sh) sh.data = JSON.parse(JSON.stringify(G.comments[lv])); });
  rt.session.active = ME;
  let html = rt.sandbox.doGet({ parameter: {} }).getContent();

  /* the model: no import link (it points at the live web app), and this page's own version line */
  const m = html.match(/window\.MODEL = (\{[^]*?\});<\/script>/);
  if (!m) throw new Error("no MODEL on the page: did Dash.html change?");
  const M = JSON.parse(m[1]);
  M.importUrl = "";
  M.version = VERSION + " · built from " + M.version;
  const json = JSON.stringify(M).replace(/</g, "\\u003c").split(String.fromCharCode(0x2028)).join("\\u2028").split(String.fromCharCode(0x2029)).join("\\u2029");
  html = html.replace(m[0], () => "window.MODEL = " + json + ";</script>");

  /* the banner, under the filter bar, on every view */
  const BANNER = '<div class="gut demo-note"><div class="wrap"><span class="sample">Demo</span> A made-up 2027 season: every game on the real ' +
    "Varsity, JV, Sophomore and Freshman schedules, Mar 10 to May 15, with made-up players and opponents. Built with the real dashboard code. " +
    "Comments don&rsquo;t save here.</div></div>";
  html = html.replace('<main class="gut">', () => BANNER + '<main class="gut">');
  html = html.replace("</style>", () => ".demo-note{font-size:13px;color:var(--muted);padding-top:10px}.demo-note .sample{margin-right:6px}</style>");
  html = html.replace("<title>Titans Coaches Dashboard</title>", "<title>Titans Coaches Dashboard · demo</title>");
  html = "<!-- " + VERSION + " · built by tools/dashboard/demo-page.js -->\n" + html;

  /* guards: this page goes on the public site */
  const bad = [];
  if (!html.includes("window.MODEL = {")) bad.push("no model");
  if (/script\.google\.com|googleusercontent|docs\.google\.com/.test(html)) bad.push("a Google Apps Script or Sheet link");
  (html.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).forEach((a) => { if (!/@example\.com$/.test(a)) bad.push("address " + a); });
  const roster = fs.readFileSync(path.join(ROOT, "game", "roster.js"), "utf8");
  const re = /last:\s*"([^"]+)"[^}]*?first:\s*"([^"]+)"/g; let x, names = 0;
  while ((x = re.exec(roster))) { names++; if (html.includes(x[2] + " " + x[1])) bad.push("roster name " + x[2] + " " + x[1]); }
  if (names < 20) bad.push("read only " + names + " roster names: has roster.js changed shape?");
  if (bad.length) throw new Error("demo.html NOT written:\n  " + bad.join("\n  "));
  return { html, G };
}

module.exports = { build, NOW, VERSION };
if (require.main === module) {
  const { html } = build();
  fs.writeFileSync(OUT, html);
  console.log("dashboard/demo.html", html.length, "bytes");
}
