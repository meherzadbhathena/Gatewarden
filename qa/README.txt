GATEWARDEN TESTS  /  20 December 2026

From this folder on a writable copy with Node 24 run

    node run.cjs

This runs 68 test groups. The four companion groups cover saves, combat,
animation sheets and battle controls. The Court picker is in desktop-court.
For 36 pairs of campaign and Endless simulations on completed profiles, run

    node companion-runs.cjs

Use --quick for a 20-run subset or --csv for the individual results. Both
rulers play each stage with the same seed as their respective solo control.
The equipped queen rotates between stages. Endless runs bank after wave 5.
A simulated defeat is a balance observation. The checks require that each
run settles and awards the correct shards, including zero for a lost stage.

The suite also includes the three Desktop 4.1 groups. The six finish-*.cjs groups cover the eight
items in the art polish pass. The optional symbol raster check uses
@napi-rs/canvas when available.
It creates game.txt temporarily and writes waves.json. The missing texture
messages during the failure tests are intentional. The app uses no testing
packages when playing. The earlier repair groups correspond to the RA numbers in
Gatewarden-Fix-Verification.csv.

    ra-saves          01–05
    ra-coins          06, 11–13
    ra-controls       07–10
    ra-campaign       14–15
    ra-trials         16–18
    ra-combat         19–28
    ra-media          29–33

The seven motion-*.cjs checks exercise launch poses, projected effects,
status readability, sprite joins, falls, Court layout and gallery selection.
See Gatewarden-Polish-Fixes.csv in the release root for individual A numbers.
The QA scripts use a local disposable harness. Opening the game does not run
or require the test suite.

The earlier Royal Crest balance results are included for reference. The
current verification uses Warlord-*.log. See Warlord-Notes.txt in results.
The Polish and Motion logs refer to earlier builds. For longer balance experiments from this folder run

    node replay/run.cjs

This sequential command may take several minutes. It writes one JSONL row
per stage attempt under replay. Run in a fresh copy to preserve your own
earlier results. The main runner also accepts --balance for the previous
suite of scripts. Use a separate fresh folder for that command.

Balance methods

• The five gesture series use alternating horizontal pointer events with a
  200 ms drag, at 0.8, 1.0 and 1.2 second intervals. The middle interval also
  runs at 1,760 and 2,340 logical height. The default is 1,920.
• Each series uses the same four seed sequences. The Queen takes affordable
  Armory upgrades from cheapest to most expensive, uses a Bow priority list
  in combat, skips tutorial and menu delays, and never uses Market or powers.
• The aim comparison follows the leading enemy and uses powers. The react
  comparison additionally seeks the amber lane and responds to boss cues.
  Both set targets directly. Automated timing is more precise than a person.
• The nonmeta sample covers Stages 12, 13, 15, 16 and 17 with no bought
  upgrades. It tests four seeds for Bow, Garrison and Siege with counter
  responses, healing and repair purchases.
• The 153 Queen Trial rows use three builds and three heights per stage.
  Another 72 compare the final Trial with both rulers and four policies.
  Baseline Queen scenarios overlap. Avoid pooling the two counts.
• For Trial rows the arm field describes the account before trial rules
  suppress permanent bonuses. Time excludes thinking in menus. A null leak
  means no recorded damage to ruler or wall. A crest is recorded after a win.
• Logs in results were produced with simulated devices and saves. Phaser
  Canvas checks on synthetic touches are separate from node run.cjs. This
  release has no physical phone, native app, WebGL or listening verification.
  Texture estimates model one decoded surface per registered texture at
  preload. They exclude later streaming, caches and device-specific overhead.


DESKTOP AUDIT

The W numbers match the Warlord Queen audit. The included CSV maps observations
to fixes and tests. Run node run.cjs from qa on a writable copy of the game.
The optional @napi-rs/canvas package adds decoded-pixel verification and measured
glyph widths. The game itself requires no Node runtime.

  desktop-controls   W01–10 and W49
  desktop-late       W11–15 and W23
  desktop-combat     W16–20, W22, W24–25 and W50
  desktop-menus      W21, W26–34 and W46
  desktop-cards      W35 and desktop command keys
  desktop-saves      W36–40 and W48
  desktop-art        W41–43 and Warlord continuity
  desktop-court      W44–45 and W47

The 33 pre-existing groups retain their coverage. Updated assertions and mock
setup reflect manual resume after blur, a guard reaching its post, swoop timing,
status refresh, valid auto-buy carryover and separate accuracy and goal counts.
The earlier results folder is historical. Desktop 2 results are in desktop-2/results.


DESKTOP 2

  release-input     D01–06 mouse, keyboard, posts and HUD
  release-bosses    D07, D13–15, D26 movement, landing and counter labels
  release-combat    D08–12 towers, projectile effects and guards
  release-saves     D16–19 recovery and campaign identity
  release-menus     D20–23 transactions, refresh and guide icons
  release-layout    D24–25 resize, focus and small desktop layouts
  release-fades     D27 end-of-battle timing
  release-art       D28–30 sprite, weapon and wear registration

The keyboard rehearsal cases in desktop-late and ra-trials now release the
same held movement keys in both modes. Drag behaviour is tested separately.
The sprite digest list includes the newly reviewed falls. Use @napi-rs/canvas
to check the decoded pixels in addition to the file hashes.

DESKTOP 3

    third-boss      A01 and A03 phase attack timing and Nova instructions
    third-field     A02 and A05 collision timing and moving tower targets
    third-arrange   A04 placement, recruitment during breaks and focus
    third-release   A06 and A07 cannon, triple barrage and Ice Witch handoff
    third-ally      A08 and A09 turned shots, travel, rescue and wear layers

Read desktop-3/README.txt for the reports, logs and optional follow-up probes.

DESKTOP 4

    fourth-input    B01 and B07 rehearsal controls, patrols and posts
    fourth-boss     B02 and B06 frozen boss objectives and Blood Drain
    fourth-field    B03 and B04 trap steering and available wall targets
    fourth-strike   B05 structure strikes, interruptions and damage
    fourth-type     B08 desktop text, layout and collision checks
    fourth-saves    B09 damaged record selection and recovery
    fourth-sync     B10–B12 cross-tab views, loadouts and purchases

See desktop-4/README.txt for the 102 campaign runs, menu measurements,
rendered animation checks and the recorded suite output.

DESKTOP 4.1

    wall-amazon-compare  Approach, attack timing and damage against Desktop 4
    wall-poses           Grounding, strike cues, pause and defeat, boot pixels
    wall-marker          Lane limits, progress and marker clearance

The optional art checks use @napi-rs/canvas. See desktop-4.1/README.txt.
