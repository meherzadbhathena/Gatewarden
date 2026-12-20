GATEWARDEN  /  DESKTOP 4.1  /  20 DECEMBER 2026

The previous structure test covered towers and barricades. This check
starts before the castle wall and follows the Amazon through contact.

RESULTS

All 64 test groups passed. See suite.log. The Amazon's shield bash uses
16 guard and drive poses registered to her planted stance. The engine
caches those poses for the current battle and also registers the wear
layers. No source art was replaced. If a texture cannot be allocated,
the original attack frames remain available with the new timing.

The original combat coordinates, stop point and damage clock are intact.
Visually, the last part of the approach is now her brace. The boots stop
six design pixels above the wall. In 144 controlled encounters the same
675 strikes and 90 shield breaks occurred on the same ticks as Desktop 4.
There were no walk poses at or beyond the wall in this set. The attack,
shield and trajectory references are in wall-amazon-compare.cjs.

The pose tests checked 48 combinations of stage, body state and field
scale, including pauses and defeat. The two boot regions were compared
across 96 full and compact shield poses. Another 72 marker layouts tested
the time remaining, hold progress, lane limits and clearance.

The 102 automated runs across 17 stages with both rulers yielded exactly
the same logs as qa/desktop-4/campaign.jsonl. These cover 68 normal runs
and 34 Crown Trials. They use scripted input and reactive aiming.

RENDERED CHECKS

The screenshots show selected ticks in a controlled Stage 7 encounter
with a shielded and an exposed Amazon. The normal-effects fixture also
has battle wear enabled. The compact fixture uses reduced effects. Both
record 365 game ticks at 60 Hz. Each recorded eight hits. Desktop 4 and
4.1 had identical wall HP throughout the comparison.

   080   Shield raised before the first bash
   085   Exposed spear on the right deals 19 damage
   112   Shield bash on the left deals 25 damage
   283   Shielded spear thrust deals 23 with the lane marker active

The renderer used the game engine, Node 24 and @napi-rs/canvas with a
simulated browser document. A physical desktop browser and WebGL have
not been tested. From the game root, to reproduce the captures, run

    node qa/desktop-4.1/wall-render.cjs . review/compact --frames
    node qa/desktop-4.1/wall-render.cjs . review/normal --full --wear

To repeat the campaign comparisons from the game root, run

    node qa/desktop-3/scripts/campaign.cjs . > campaign-check.jsonl
