/* Legend Titans — bullpen script templates
   ----------------------------------------
   The snowman set (v52, E-015): four winter routines, plus a pre-game routine (v50). Every mound loads the
   same one, which is the only reason the Report tab's ranking means anything.

   The approach: with 0 or 1 strike, call the middle column (the snowman), up, middle or down. With 2 strikes
   the inner and outer thirds open up (8 and 9), plus the chase above the zone or in the dirt.

   THE ONE THING TO KNOW: pitches 1 to 15 are THE CORE BLOCK, the same calls in the same order in all four:
   FB 1 x3, FB 0 x3, FB 4 x3, CH 4 x3, CH 0 x3, wind-up, no situation. That is what makes a pitcher's
   week-over-week numbers comparable: the dashboard's "same pitches, every pen" line and the leaderboard's
   execution score count those 15 and nothing else. (Through v51 the routines were cumulative instead: every
   call in week 1 was still in week 4. That rule is gone; only the core block repeats.)
   If you change a core pitch, change it in ALL FOUR here and in CORE in dashboard/Model.gs, then redeploy the
   dashboard. tools/dashboard/model.js goes red if they stop matching.

   The four routines run IN THE ORDER THEY APPEAR BELOW. The dropdown follows
   this file, so keep them in sequence — the names say what each one works,
   not which week it is:

     1  Snowman Fastball & Change-up      25  the core, then FB + CH only, all
                                              wind-up, all in the snowman column
     2  Breaking Ball & First Situations  30  + the breaking ball, first-pitch
                                              strike, 2-0, runner on 1st, chase
     3  Inner & Outer Thirds              30  + the 2-strike put-away to 8 and 9,
                                              the 3-ball strike, the slide step
     4  Compete                           35  every delivery, every situation
     5  Pre-Game                          15  NOT part of the progression: the pen
                                              he throws before he starts a game.
                                              FB first, then each secondary, the
                                              stretch, a pretend leadoff hitter,
                                              and it ends on a fastball. It counts
                                              like any pen: execution in those 15
                                              matters. Its own calls, so the core
                                              block above is routines 1-4.

   The name goes into the Template column of every export row. Since it carries
   no week number, sort a merged file by Date, not by Template.

   Getting loose is NOT in these scripts. The first charted pitch is one he is
   trying to execute, so every number in the report means something. Count his
   warm-up separately.

   CB covers every breaking ball. A slider guy throws his slider on a CB row —
   it is too pitcher-specific to script. The export cannot tell them apart.

   To add your own:
     1. Build the script on an iPad (+ Add pitch / + Repeat last)
     2. Tap "Save as template" — it hands you the finished line
     3. Paste it below and change the name
     4. Upload this file AND bump the version in sw.js, or the iPads
        keep serving the list they already have
*/
window.TITANS_BULLPEN_TEMPLATES = [
  {name:"Snowman Fastball & Change-up", code:"TBP1.W1szLCJGQiIsIlciLDEsIiJdLFszLCJGQiIsIlciLDAsIiJdLFszLCJGQiIsIlciLDQsIiJdLFszLCJDSCIsIlciLDQsIiJdLFszLCJDSCIsIlciLDAsIiJdLFsyLCJGQiIsIlciLDEsIiJdLFsyLCJGQiIsIlciLDQsIiJdLFsyLCJDSCIsIlciLDQsIiJdLFsyLCJGQiIsIlciLDcsIiJdLFsyLCJDSCIsIlciLDYsIiJdXQ"},
  {name:"Breaking Ball & First Situations", code:"TBP1.W1szLCJGQiIsIlciLDEsIiJdLFszLCJGQiIsIlciLDAsIiJdLFszLCJGQiIsIlciLDQsIiJdLFszLCJDSCIsIlciLDQsIiJdLFszLCJDSCIsIlciLDAsIiJdLFszLCJDQiIsIlciLDQsIiJdLFsyLCJGQiIsIlciLDQsIjAwIl0sWzIsIkNIIiwiVyIsNCwiMjAiXSxbMiwiRkIiLCJTIiw0LCJSMSJdLFsyLCJGQiIsIlciLDcsIjJLIl0sWzIsIkNCIiwiVyIsNiwiMksiXSxbMiwiQ0giLCJXIiw2LCIySyJdXQ"},
  {name:"Inner & Outer Thirds", code:"TBP1.W1szLCJGQiIsIlciLDEsIiJdLFszLCJGQiIsIlciLDAsIiJdLFszLCJGQiIsIlciLDQsIiJdLFszLCJDSCIsIlciLDQsIiJdLFszLCJDSCIsIlciLDAsIiJdLFsyLCJGQiIsIlciLDAsIjNCIl0sWzEsIkNCIiwiUyIsMCwiMjAiXSxbMiwiRkIiLCJTUyIsNCwiUjIiXSxbMywiRkIiLCJXIiw4LCJQQSJdLFszLCJGQiIsIlciLDksIlBBIl0sWzIsIkNIIiwiVyIsOSwiUEEiXSxbMSwiQ0IiLCJTIiw5LCJQQSJdLFsxLCJDQiIsIlMiLDYsIjJLIl1d"},
  {name:"Compete", code:"TBP1.W1szLCJGQiIsIlciLDEsIiJdLFszLCJGQiIsIlciLDAsIiJdLFszLCJGQiIsIlciLDQsIiJdLFszLCJDSCIsIlciLDQsIiJdLFszLCJDSCIsIlciLDAsIiJdLFsyLCJDSCIsIlMiLDQsIjAwIl0sWzIsIkNCIiwiUyIsMCwiMjAiXSxbMiwiRkIiLCJTUyIsMCwiM0IiXSxbMiwiQ0IiLCJTIiw0LCJSMSJdLFsyLCJGQiIsIlNTIiwxLCJSMiJdLFsyLCJGQiIsIlMiLDgsIlBBIl0sWzIsIkZCIiwiUyIsOSwiUEEiXSxbMiwiQ0giLCJTUyIsOSwiUEEiXSxbMSwiQ0IiLCJXIiw5LCJQQSJdLFsyLCJGQiIsIlNTIiw3LCIySyJdLFsxLCJDSCIsIlNTIiw2LCIySyJdXQ"},
  {name:"Pre-Game", code:"TBP1.W1sxLCJGQiIsIlciLDQsIiJdLFsxLCJGQiIsIlciLDUsIiJdLFsxLCJGQiIsIlciLDMsIiJdLFsxLCJGQiIsIlciLDUsIiJdLFsxLCJGQiIsIlciLDMsIiJdLFsxLCJDSCIsIlciLDUsIiJdLFsxLCJDSCIsIlciLDQsIiJdLFsxLCJDQiIsIlciLDUsIiJdLFsxLCJDQiIsIlMiLDYsIiJdLFsxLCJGQiIsIlMiLDUsIlIxIl0sWzEsIkZCIiwiU1MiLDMsIlIyIl0sWzEsIkNIIiwiUyIsNSwiIl0sWzEsIkZCIiwiVyIsNCwiIl0sWzEsIkNCIiwiVyIsNiwiMksiXSxbMSwiRkIiLCJXIiw3LCIySyJdXQ"}
];
