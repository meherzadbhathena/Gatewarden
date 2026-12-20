## Royal Companions playtest

[Download this branch](https://github.com/meherzadbhathena/Gatewarden/archive/refs/heads/prototype/royal-companions.zip), extract the whole folder and open **Companions.html** in a browser. You can also open **Gatewarden.html → Royal Court → Companions** to bring your defeated rivals into the playtest. The Desktop 4.1 download below is the original release.

Start with the Warlord Queen after Crow Hill. Select a recruited queen and choose **Deploy**, or select a rival and choose **Challenge**. Victory recruits that rival. **Practice** lets you try all six queens at rank 1 against the same Crow Hill encounter without saving rewards.

- Drag to move the King and aim his automatic bow. Tap an enemy to focus fire.
- Hold the gate through three waves. Use the middle portrait at full charge to trigger your companion’s ultimate. The other two powers fire a barrage or shield the wall.
- Keyboard controls use A/D or the arrow keys, 1/2/3 for the three powers and Esc to pause.
- A victory grants 5 shards to the deployed queen. The simulated Court Pass doubles this to 10. Each 250 gold also yields 5 shards. At 10 and 30 shards she gains 10% and 20% total basic attack damage, respectively. The pass has no checkout, subscription or charges.

This is a separate battle mode with one active companion, a fixed King and short encounters. It stores its own recruits, shards and pass setting in browser storage. The main campaign, Crown Trials and Endless Siege receive no changes to combat or saves. If a browser blocks local storage, progress lasts for the session. Use **How to play → Reset playtest** to start again.

Run `node qa/companions.cjs --ranks` for the battle simulations and `node qa/companions-ui.cjs` for simulated input and save checks. The Court entry is covered by `node qa/desktop-court.cjs`.

---

![Gatewarden • The Queen faces the Usurper across the throne room](docs/gatewarden.jpg)

<h2 align="center">Make your rivals fund your army.</h2>

<p align="center">Take the wall as the Queen or King in <strong>Gatewarden</strong>, a single-player castle defense game.<br>Fight through 17 stages. Each boss you defeat joins your Royal Court and pays tribute.</p>

<p align="center">
<a href="https://github.com/meherzadbhathena/Gatewarden/releases/download/v4.1/Gatewarden-Desktop-4.1.zip"><img src="docs/download.png" width="46%" alt="Download Gatewarden Desktop 4.1 • 444 MB ZIP"></a>
&nbsp;
<a href="https://github.com/meherzadbhathena/Gatewarden/releases/download/v4.1/Gatewarden-Trailer.mp4"><img src="docs/trailer.png" width="46%" alt="Download the 20-second gameplay trailer • HD MP4"></a>
</p>

<p align="center">Extract the whole ZIP and open <strong>Gatewarden.html</strong> in a desktop browser. Play offline.</p>

![Three battles in motion. The Queen faces the Pirate Queen at Raven Gate, the King rallies his archers in Wolfwood and Phoenix Volley meets the Ice Empress’s Frost Nova.](docs/siege.gif)

**Would you leave the wall for gold?** The coins on the field could pay for a barricade. Wait until the wave ends and you’ll collect them safely. Run out now and your automatic bow falls silent. Can your archers cover you?

## Which upgrade would you take?

![Three upgrade combinations. Call Archer and Rapid Fire unlock Royal Battalion. Fire Arrows and Blast Arrows unlock Phoenix Volley. Frost Arrows and Piercing unlock Glacial Strike.](docs/evolutions.jpg)

- **Royal Battalion** gives you a synchronized volley every six seconds. Spread your archers across the wall or concentrate them where the line keeps breaking.
- **Phoenix Volley** spreads fire from a blast to nearby enemies. Wait for a crowd.
- **Glacial Strike** rewards a well-placed finishing shot. Kill a chilled enemy with an arrow and watch the ice explode.

## Who gets the throne?

![The Warlord Queen, Vampire Countess, Pirate Queen, Ice Empress, Usurper and Succubus. Six bosses, one throne.](docs/contenders.jpg)

At Crow Hill, the **Warlord Queen** raises two rally flags at opposite ends of your wall. You have **3.2 seconds** before reinforcements arrive. **Pick a move to see what happens.**

<details>
<summary><strong>Race across the wall yourself</strong></summary>

Hold the first flag until it fills, then sprint for the second. Catch both and the Warlord Queen staggers. You have a moment to pour arrows into her.

</details>

<details>
<summary><strong>Post a guard at one flag</strong></summary>

Send a Royal Guard to the far flag and hold the near one yourself. If your guard gets there in time, you can stop the rally without crossing the wall.

</details>

<details>
<summary><strong>Ignore the flags and keep shooting</strong></summary>

She’s vulnerable during the rally. If she survives it, each uncovered flag brings another attacker into the fight.

</details>

Win the battle and she pays **5% extra gold** in future campaign battles. The Vampire Countess, Pirate Queen and Ice Empress are still waiting.

![The Usurper attacks at the Stolen Throne, the Phantom Arrows legendary card and the full Royal Court](docs/gatewarden-gallery.jpg)

<details>
<summary><strong>See the wardrobe, permanent upgrades and campaign map</strong></summary>

![The Queen’s wardrobe, the Royal Armory and the road to the Moonlit Ruins](docs/kingdom.jpg)

Unlock outfits for both rulers, invest in stronger walls or faster arrows, and hunt down all 51 campaign stars.

</details>

## Beat your best run

Replay a cleared stage in **Crown Trials** with starting powers and no permanent combat bonuses. Earn a new set of stars while keeping your campaign progress.

Prefer a gamble? In **Endless Siege**, every fifth wave offers a bounty. Give the boss **30% more health** for **50% more gold** if you win.

<p align="center"><a href="https://github.com/meherzadbhathena/Gatewarden/releases/download/v4.1/Gatewarden-Desktop-4.1.zip"><img src="docs/download.png" width="46%" alt="Download Gatewarden Desktop 4.1 for offline play"></a></p>

<p align="center">Move with <kbd>A</kbd> <kbd>D</kbd> or drag. Press <kbd>U</kbd> to upgrade and <kbd>Esc</kbd> to pause.<br>
<a href="README.txt">Full controls and saves</a> · <a href="https://github.com/meherzadbhathena/Gatewarden/releases/tag/v4.1">Release notes</a> · <a href="https://github.com/meherzadbhathena/Gatewarden/releases/download/v4.1/Gatewarden-Trailer.mp4">Download trailer</a></p>

<sub>Footage and screenshots use staged battles and an unlocked save in Desktop 4.1. The side portraits and titles frame the gameplay captures.</sub>
