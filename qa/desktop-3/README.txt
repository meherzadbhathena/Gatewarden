GATEWARDEN   /   DESKTOP 3   /   20 DEC 2026

Desktop-3-Fixes.csv at the game root maps A01–A09 from the Desktop 2 report to the completed repairs and automated checks. Findings.csv here describes 12 separate open items. The same input sequences reproduced the open items on both Desktop 2 and Desktop 3. B07 is a usability judgement about the nearest-guard rule. B09 requires deliberately damaged test records. No real campaign was used.

RESULTS

results/ holds this release’s measurements and previous/ contains the Desktop 2 comparison. The integrated test log is results/suite.log. Normal and reduced-size projectile evidence is in art/full and art/compact. The full-sheet run emulates a 4096-pixel hardware capability for source selection. Both use Phaser Canvas. Cell numbers start at zero. The ally motion strip is a sequence of actual canvas crops with a controlled Cupid status, followed by a lure and rescue. The roster sheets sample two cells from each of 23 enemy types per tier. They are inspection aids, not recordings of complete attacks. The frame IDs are printed below each pair.

The image catalogue uses a full decode and alpha occupancy check on each file in assets and compact. It does not certify artistic quality or every hardware combination. The scripts require no sign-in and work on an extracted copy of the game. Node 24.24.0, @napi-rs/canvas 0.1.100 and sharp were used. Some use temporary files, so use a disposable working copy. No testing package is required to play.

RUNNING THE TESTS

From the extracted game root in a writable folder

    node qa/run.cjs

To reproduce the supplemental audit, install the two optional packages in a test copy. Use an empty output folder. For example

    npm install --no-save @napi-rs/canvas@0.1.100 sharp
    mkdir audit-output
    node qa/desktop-3/scripts/campaign.cjs . > audit-output/campaign.jsonl
    node qa/desktop-3/scripts/timing.cjs . audit-output
    node qa/desktop-3/scripts/catalog.cjs . audit-output
    node qa/desktop-3/scripts/roster.cjs . audit-output
    node qa/desktop-3/scripts/render.cjs . audit-output/ui
    node qa/desktop-3/scripts/archer.cjs . audit-output
    node qa/desktop-3/scripts/projectiles.cjs . audit-output/compact
    node qa/desktop-3/scripts/full.cjs . audit-output/full
    node qa/desktop-3/scripts/barrage.cjs . audit-output

For a specific finding, use the same script name as the log, replacing .log with .cjs. Pass the extracted game root as the first argument. For example

    node qa/desktop-3/scripts/boss-counter.cjs .
    node qa/desktop-3/scripts/structures.cjs .

Use render.cjs for menus.log. The presence of an output log means the scenario ran. Some scripts characterize problems that are still open and do not assert that a repair is in place. Use a writable temporary directory for the image decoder. The campaign uses seeded stage setups, reactive aiming, rapid upgrade decisions and six strategies. Campaign damage, rate and wall ranks were 6 at 30 Hz and 3 at 60 Hz. The 34 Crown Trials used no permanent upgrades. These scenarios test progression through battle logic. They cannot measure difficulty for a person or hardware frame rate.

LIMITS

The probes use in-memory save records, controlled scene states, system font substitutions, a simulated desktop document and Phaser Canvas. The comparison clip uses actual rendered frames from those staged scenarios. Audio, native browser focus, real multiple-window scheduling, WebGL, hardware performance and physical touchscreen input still need testing.
