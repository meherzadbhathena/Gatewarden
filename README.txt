GATEWARDEN  /  Royal Companions prototype  /  Phase 2

START HERE

Extract the entire ZIP. Open Gatewarden.html in your desktop browser.
Keep the scripts and both art folders next to the page. No install or sign-in
is required. The game can run offline.

Continuing a campaign? Back up the current game folder. Close all copies of
the game. Use the same browser profile and original file path, or the same
server address and port. An extracted folder at a different address can
open a separate save. The game folder does not contain your browser save.

ROYAL COMPANIONS

Clear stage 5 to recruit the Warlord Queen. Each defeated campaign boss joins
your Court. Earlier victories count. In Royal Court > Companions, select one
queen and choose Deploy. Choose No companion to fight alone.

She fights alongside either ruler in campaign stages and Endless Siege.
Tap her middle portrait when it says GO. A fallen companion returns after
20 seconds of combat. She earns 5 shards for each campaign victory or each
five waves cleared in Endless Siege. At 10 and 30 shards her basic attack
deals 10% and 20% more damage. Crown Trials remain solo.

Practice opens the original playtest with separate progress. Its simulated
Court Pass has no effect on your campaign. No payments are processed.

DESKTOP CONTROLS

Use the primary mouse button to buy and confirm. Drag on the field, or use A and D or the left and right arrows.
The ruler fires automatically. Click a Rogue on the battlements to target her.

  Q      Focus Fire. Click the foe or cycle with Up and Down, then press F.
  W      Guard Post. Click on the wall or use Up and Down, then F.
         Choose an existing post to resume patrol. A new post uses a free
         guard first. When all guards have posts, check the move preview
         before confirming.
  E      Assist the threatened archer when a guard is available.
  U      Spend an available upgrade point.
  M      Open the Market when available.
  1 / 2  Use the equipped powers. Mark also needs a target.
  3      Use your deployed companion’s ultimate when ready.
  G      Cycle coin piles. F confirms the trip. R recalls the ruler.
  Esc    Back or pause. Resume manually after the window loses focus.
  Tab    Move through available controls. Use Enter to activate a control.

The command panel uses free space to the right of the arena on wide desktop
windows with a mouse or trackpad. It hides while dialogs are open. Keyboard
shortcuts work even when there is no room for the panel. The central playfield
stays upright so stage distances, enemy lanes and touch controls are preserved.

UPDATING THIS BUILD

For an existing Desktop 4 folder, close every game tab and back up the
folder. Extract Gatewarden-Desktop-4.1-Update.zip directly into the folder
containing Gatewarden.html and replace matching files. Reopen that page
in the same browser profile. The small update needs Desktop 4 installed.
For a complete installation use Gatewarden-Desktop-4.1.zip.

AMAZON AT THE WALL

The Amazon plants both boots outside the stonework, braces and drives
her shield forward. Each hit flashes on the shield rim or spear tip.
Chips fly from the wall below. The amber marker now sits on the walkway
below the attack. The amber timer counts down toward the centre. Mint
bars fill outward as you hold the lane. The objective, damage values
and attack timing are unchanged.

This release uses the original tier outfits, shield markings and painted
poses. See qa/desktop-4.1 for the verification summary and frame captures.

DESKTOP 4 CHANGES RETAINED IN THIS VERSION

Stage 17 practice accepts the same movement as battle. Frozen bosses now
credit completed counters immediately. Guards maintain separate posts.
Spike traps hold enemies in their lane, and Rogues wait for a wall target.
Attackers use their existing strikes against towers and barricades. The
Countess casts Blood Drain as the transfer occurs. Every original full
and compact artwork file is unchanged.

Menu labels are larger across the campaign, Royal Court and Armory.
The dashboard and shops refresh after purchases and changes in another
tab. When you and another tab edit powers, the picker asks which pair
to use. If both save copies are damaged, review Save status. Recognized
progress stays temporary until you confirm recovery. The game archives
damaged records before it restores a save.

A browser that blocks opening local files can use a local web server. From
this folder with Python 3 installed run

    python -m http.server 8080 --bind 127.0.0.1

Then open http://127.0.0.1:8080/Gatewarden.html on that computer.
For a lighter desktop profile append ?quality=compact to the URL.
For maximum desktop artwork detail append ?quality=full on a capable device.
The default desktop setting uses smaller supporting sheets. On phones, the
compact profile takes priority. Developer Lab loads previews on demand.

WARLORD QUEEN

Her defeat animation now uses her original battle art at every tier.
She drops to one knee, braces herself on the axe and bows her head.
The previous replacement armour is gone. All Warlord Queen
sheets are unchanged from the 17 December release.

ART AND ANIMATION

The King plants alternating boots on his return with gold. Allied archers
turn between their bow and knife stances. Twelve opponents have new field
falls with tier-specific clothing, wear and separate landings. The Rogue
keeps her existing wall and climbing reactions. The Veil Dancer continues
her spin, and Belle lands forward even when interrupted mid-swing.

In battle, tap your equipped upgrades or choose Upgrade guide from Pause.
Select All upgrades to see the full list of symbol names and effects. A
split red banner marks the torn phase for the five new enemies in stages
13 through 17. The closer battlefield view in stages 14 through 16 shows
less scenery and gives the outermost lanes open ground.

Desktop 2 corrects the Rogue’s falling dagger, the Whip Mistress’s turn
and Lady Cupid’s dropped bow across all tiers. Earlier changes to the
Rogue, Huntress and Veil Dancer included corrected defeat art and
matching battle marks in the full and compact profiles. Their walk and
attack paintings have been preserved. The Court has a Show all button.
Reduced effects reveals every eligible courtier immediately.

The current build keeps the existing save keys. Tests used scripted play,
the Phaser canvas renderer and simulated browser interfaces. Testing on
physical devices, live browser focus traversal and WebGL remains open.

PROGRESS

Keep the old build and back up progress before updating. Use the same browser
profile and address for a continuing campaign. For a local file, keep its
original name and location. Browser storage can be separate for different
sites, ports, profiles or file paths. Avoid running two builds on one save.

The game keeps your earned stars, upgrades and equipment. If two saves
disagree, compare the records before choosing. Dismissing a recovery notice
keeps an Unsaved control available. Retry once storage works again and check
that the warning clears before closing. If another tab saved a newer game,
review it before deciding which profile to continue. Export session preserves
a JSON copy of a temporary session for recovery. The menu does not import it.

ROYAL CRESTS AND SCORE

• From Stage 3, watch for an amber lane just above the wall. Move your ruler
  into it and stay there for 0.4 seconds. A guard posted in the lane or an
  active Castle Shield also works. A missed mark damages the wall.
• Win with the required number of intercepts to earn that stage’s Royal
  Crest and a one-time gold award. A boss opening stopped by an interrupt
  or an early defeat counts as an extra intercept. A stage card shows the
  goal. Battle objectives lists the waves. Your best clear time is saved.
• A win earns a star. Keeping both health bars at 35% earns a second. For
  three stars keep both at 70%. In the regular campaign, also intercept
  at least one attack in Stages 6–10 or two in Stages 11–17. Previously
  earned stars stay unlocked. Crown Trials use health alone.
• The first six permanent ranks keep their old prices. Later ranks cost
  more, so compare the next rank with buying equipment.
• From Stage 3, on the last available point for an eligible basic skill,
  Learn + auto-buy next rank spends that point now and queues one more rank
  for the next ordinary level. Cancel it from Pause. Special offers and
  banked points wait for your choice. Spending Royal Training on a different
  skill preserves the queued rank. Buying that rank manually clears its order.

CONTROLS AND ENCOUNTERS

• Drag horizontally to aim your ruler. Shots are automatic. On desktop use
  A/D or arrow keys. Tab and Enter navigate menus. Escape backs out.
• Tap a gold pile to preview its trip. Tap again or press the gold prompt
  to travel. Each reroute needs confirmation. Use Recall or tap empty
  ground to return. Automatic fire stops while away. Uncollected gold
  is swept up at wave end. G cycles piles, F confirms a keyboard preview
  and R recalls your ruler.
• Spend points as you earn them or use Save for later. You can change archer
  positions during a break. Planning freezes the recovery clock.
• Use Guard Post to intercept nearby attacks. Tap a wall climber or have
  a guard defend the wall. Watch the upper-left boss instruction. The
  Usurper’s extra summons share her bounty and grant no separate rewards.
• Replay a cleared stage in Crown Trial for fixed waves with starting powers
  and no permanent combat bonuses. Your ordinary loadout stays intact and
  your Trial stars are separate. Try the optional drain practice before
  Stage 17. Move out of the pink lane and stay out through the swoop.
  Return to fire when the game confirms that the drain has broken.
• Each fifth Endless wave offers a bounty before its boss. Take it for
  30% more boss health and 50% more boss gold.

DEVELOPMENT

Gatewarden.html is the entry page. systems.js includes media and input
helpers, the asset index and audio bank. phaser-platform.js holds the
supplied engine/platform code. game.js contains gameplay, saves, menus,
encounters, challenges, upgrades and campaign balancing. assets/ holds the
original art and compact/ the low-memory variants. The engine uses Canvas
with local files and supports WebGL when served on capable hardware.

See qa/README.txt for the regression suite. Use a separate browser profile
to test failure scenarios. The packaged QA suite works on simulated saves.
