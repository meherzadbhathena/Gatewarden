## Royal Companions • Phase 2

[Download the prototype](https://github.com/meherzadbhathena/Gatewarden/archive/refs/heads/prototype/royal-companions.zip), extract the entire ZIP and open **Gatewarden.html**. The Desktop 4.1 release linked below predates companions.

**Take a defeated queen into battle** · [Preview the companion picker](docs/royal-companions.png)

1. Clear **Crow Hill (stage 5)** to recruit the Warlord Queen. The other five rivals join when you clear their boss stages. If your current save already has the victory stars, those queens are ready to deploy.
2. Open **Royal Court → Companions**. Select an unlocked queen and choose **Deploy**. Choose **No companion** to fight solo again.
3. Start a campaign stage or **Endless Siege** as either ruler. Look for the ally with a mint ring and a gold crown. She fights automatically. Tap the middle portrait when it says **GO** or press **3** to use her ultimate. The other two buttons and keys **1** and **2** still control your ruler’s powers.
4. The bar under the portrait tracks her health. If she falls, she returns at full health after 20 seconds of active combat.

| Queen | Unlock stage | Best use |
| --- | --- | --- |
| Warlord Queen | 5 | Sweep the front line and summon three temporary guards. |
| Vampire Countess | 8 | Heal your ruler and send six bats into the enemy ranks. |
| Pirate Queen | 10 | Shell a crowded lane and collect loose gold from the wall. |
| Ice Empress | 12 | Freeze troops and slow bosses. |
| The Usurper | 13 | Duel the strongest foe and turn up to three troops against their allies. |
| The Succubus | 17 | Slow nearby troops and charm a cluster of up to five. |

**Progression.** The deployed queen earns 5 shards per campaign victory, including replays. In Endless Siege she earns 5 per five full waves cleared, credited when you leave or fall. At 10 and 30 shards she reaches ranks 2 and 3, gaining 10% and 20% total basic attack damage. Crown Trials and practice runs exclude deployed companions and shard rewards.

**Saves.** Your deployment and ranks use the campaign save. Keep the same browser profile and game address to continue an existing save. Opening a new folder can give you a fresh campaign. **Practice** opens the original three-wave playtest in **Companions.html**. Its rewards and simulated Court Pass stay separate. There are no real purchases.

**Testing.** Run `node qa/run.cjs` on a writable copy. Use `node qa/companion-runs.cjs` to compare both rulers with and without companions across the campaign and the first five Endless waves. Add `--quick` for a shorter run or `--csv` for individual results.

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
