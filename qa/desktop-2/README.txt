GATEWARDEN   /   DESKTOP 2   /   GAMEPLAY AND ANIMATION REVIEW

Read Findings.csv for the nine additional observations. They reproduced in both versions. See Desktop-2-Fixes.csv at the game root for the 30 changes completed before this review.

results/ holds this release’s measurements. baseline/ holds the comparison runs from Gatewarden-Desktop.zip. The two games have independent code hashes. render/ contains fresh Phaser Canvas renders, type sizes, input observations and one-based frame sheets for the three corrected falls. The projectile picture uses zero-based cell indices. The file staged.png shows a simulated HUD test with the enemy behind a button. The proof is the unused Mark cooldown in phaser5.log.

Run the regular suite from a disposable copy with node qa/run.cjs. It tests the corrections. Both the full run and a second run without optional canvas support passed. The logs are results/regressions.log and results/no-optional-packages.log.

The additional probes characterize the open issues. Successful execution means the scenario completed. To repeat them, use Node 24 from a writable game folder. The image probes use @napi-rs/canvas 0.1.100. No testing package is needed to play the game. These examples use a fresh output directory.

    npm install --no-save @napi-rs/canvas@0.1.100
    mkdir replay-output
    cd replay-output
    node ../qa/desktop-2/checks/replay.cjs .. > campaign.jsonl
    node ../qa/desktop-2/checks/combat-deep.cjs .. > gameplay.log
    node ../qa/desktop-2/checks/timing.cjs .. . > timing.log
    node ../qa/desktop-2/checks/projectiles.cjs .. . > pixel.log
    node ../qa/desktop-2/checks/reposition.cjs .. > reposition.log
    node ../qa/desktop-2/checks/layout.cjs .. > layout.log
    node ../qa/desktop-2/checks/phaser2.cjs .. > phaser2.log
    node ../qa/desktop-2/checks/phaser5.cjs .. > phaser5.log
    node ../qa/desktop-2/checks/phaser6.cjs .. > phaser6.log

The last three checks cover pointer buttons, held movement and obscured targets, then key bursts. Each key-burst comparison resets its starting state. Its targets are in a visible lane so the test isolates event handling. Engine timestamps and exact pointer positions vary.

The 68 seeded simulations covered every campaign stage with both rulers and 30 and 60 simulation steps per second. Six strategies were distributed across the runs. Damage, rate and wall ranks were 6 at 30 Hz and 3 at 60 Hz. The controller aims reactively and spends upgrades quickly. These runs test completion and do not represent player win rates, a fresh campaign without upgrades or measured frame rates.

Phaser Canvas used simulated browser events and a local font fallback. The tests do not measure physical devices, GPU rendering, native focus and shortcuts, audio playback or mobile performance.
