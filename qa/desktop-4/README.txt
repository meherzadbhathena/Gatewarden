GATEWARDEN   /   DESKTOP 4   /   20 DECEMBER 2026

Desktop-4-Fixes.csv at the game root covers the twelve issues B01–B12
from the Desktop 3 audit. The earlier findings and their original output
are preserved under qa/desktop-3 for comparison.

VERIFICATION

suite.log contains the 61 groups run with Node 24.24 and the optional
Canvas package installed. The tests isolate writes from actual profiles.
The game needs no test packages.

campaign.jsonl contains 68 normal clears at 30 and 60 Hz and 34 Crown
Trials at 60 Hz. Both rulers attempted all 17 stages. Two runs of the
fixture produced identical logs. The campaign fixtures use permanent
ranks 6 at 30 Hz and 3 at 60 Hz. The Trials suppress permanent ranks.
These scripted runs use a reactive aim strategy. They establish that
these scenarios finish, without measuring human difficulty or enjoyment.

The controls, simulated storage events, async writes, recovery and combat
results are in drags, posts, dashboard, pending, finance, boss-counter,
rogue-lock and structures logs. reward, timing and combat-deep cover
adjacent behavior. The original scripts are in qa/desktop-3/scripts.
Run from the game root, for example

    node qa/desktop-3/scripts/campaign.cjs .
    node qa/desktop-3/scripts/structures.cjs .
    node qa/desktop-3/scripts/boss-counter.cjs .

VISUAL CHECKS

The bundled Phaser engine rendered to Canvas with @napi-rs/canvas and
a simulated browser document. Each menus log checks 14 states and 419
visible text objects, measuring final font size after scaling. Bounds
tests flag text outside the canvas and intersections exceeding 15 by
6 logical pixels. In the fixtures the smallest type measured 12.03 CSS
pixels at 1024 × 660, 14 at 1366 × 768 and 19.69 at 1920 × 1080.
The PNGs here show the central canvas at the smallest tested size.

structure-frames.json records 120 ticks of Stage 7, with a tower, two
barricades and three attackers. drain-frames.json records 237 ticks
of the Stage 8 tether. In both scenes, the starting opponents and
positions were set by the fixture. The game selected the animation
frames and applied the damage. The captures use compact art at 60 Hz.
Cell numbers are zero-based. To repeat the captures in fresh folders

    node qa/desktop-4/render.cjs . review/menus 1024 660
    node qa/desktop-4/strike-render.cjs . review/strikes --frames
    node qa/desktop-4/drain-render.cjs . review/drain --frames

This test environment has no working desktop browser executable.
Live mouse hardware, native browser storage events, GPU rendering,
OS font substitutions and phones still merit hands-on playtesting.
