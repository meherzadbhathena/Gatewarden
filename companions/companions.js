// The six Court members share the combat clock, focus order and reward ledger.
const COURT = [
  {
    id: 'boss', name: 'Warlord Queen', short: 'Warlord', role: 'Vanguard',
    color: '#ffc069', unlock: 5,
    basic: 'Sweeps her axe through up to three foes in front of the wall.',
    passive: 'Guards deal 15% more damage while she fights.',
    ult: 'War Cry', description: 'Raises three banners and calls a guard to each for 12 seconds.'
  },
  {
    id: 'vampire', name: 'Vampire Countess', short: 'Countess', role: 'Healer',
    color: '#ff7997', unlock: 8,
    basic: 'Flies between targets and fires bolts of blood magic.',
    passive: 'Every tenth kill restores 6 health to the ruler.',
    ult: 'Feeding Frenzy', description: 'Six bats strike the enemy ranks and restore 12 health to the ruler.'
  },
  {
    id: 'pirate', name: 'Pirate Queen', short: 'Pirate', role: 'Artillery',
    color: '#ffdb78', unlock: 10,
    basic: 'Shells packed lanes from the parapet, hitting up to three foes.',
    passive: 'Every sixth kill earns an extra gold coin.',
    ult: 'Broadside', description: 'Fires three heavy shells and gathers all loose coins without leaving the wall.'
  },
  {
    id: 'empress', name: 'Ice Empress', short: 'Empress', role: 'Frost mage',
    color: '#89eaff', unlock: 12,
    basic: 'Fires ice lances that slow her target for 2 seconds.',
    passive: 'Her lances deal 25% extra damage to chilled or frozen foes.',
    ult: 'Frost Nova', description: 'Strikes the field with ice. Freezes troops for 4 seconds and slows bosses.'
  },
  {
    id: 'usurper', name: 'The Usurper', short: 'Usurper', role: 'Duelist',
    color: '#bca1ff', unlock: 13,
    basic: 'Charges the strongest foe on the field and duels at close range.',
    passive: 'Her blade deals 25% extra damage to bosses.',
    ult: 'Coup d’État', description: 'Turns three strong troops against their allies for 6 seconds and strikes the boss.'
  },
  {
    id: 'succubus', name: 'The Succubus', short: 'Succubus', role: 'Enchantress',
    color: '#ff8bdc', unlock: 17,
    basic: 'Hovers above the largest group and fires heartseeking bolts.',
    passive: 'Her presence slows nearby troops within the pink aura.',
    ult: 'Irresistible Call', description: 'Hits a cluster and charms up to five troops for 4 seconds. Bosses resist charm.'
  }
];

function makeQueen(id) {
  const info = COURT.find(d => d.id === id) || COURT[0];
  const [x, y] = {
    boss: [200, 358], vampire: [110, 305], pirate: [57, 407],
    empress: [345, 315], usurper: [200, 346], succubus: [255, 292]
  }[info.id];
  return {
    id: info.id, color: info.color, class: info.role, x, y, homeX: x, homeY: y,
    hp: 100, cd: 0, attack: 0, kills: 0, face: x > 200 ? -1 : 1, target: null
  };
}

// A charmed soldier is still part of the wave. Leave its reward to g.hit.
function queenEnemies(g) {
  return g.enemies.filter(e => !e.dead && e.hp > 0 && e.y >= 0 && !(e.charm > 0))
    .sort((a, b) => b.y - a.y || a.id - b.id);
}

function queenCluster(foes, radius) {
  let best = null, count = 0;
  for (const e of foes) {
    let n = 0;
    for (const f of foes) {
      if ((e.x - f.x) ** 2 + (e.y - f.y) ** 2 <= radius ** 2) n++;
    }
    if (n > count) { best = e; count = n; }
  }
  return best;
}

function queenMove(q, x, y, step) {
  x = Math.max(23, Math.min(377, x));
  const dx = x - q.x, dy = y - q.y;
  const portion = Math.min(1, step / Math.max(.001, Math.hypot(dx, dy)));
  q.x += dx * portion;
  q.y += dy * portion;
  if (Math.abs(dx) > 3) q.face = Math.sign(dx);
}

function queenStep(g, dt) {
  const q = g.q;
  if (!q || q.hp <= 0) return;
  q.cd = Math.max(0, q.cd - dt);
  q.attack = Math.max(0, q.attack - dt);
  const foes = queenEnemies(g);
  const focused = foes.includes(g.focus) ? g.focus : null;
  const front = q.id === 'boss', duel = q.id === 'usurper';
  let target = focused || foes[0];
  if (front) {
    // She covers the approach. A distant focus order must not pull her off the wall.
    target = focused && focused.y >= 185 ? focused : foes.find(e => e.y >= 185);
  } else if (duel && !focused) {
    target = foes.reduce((best, e) => !best || e.max > best.max ? e : best, null);
  } else if (!focused && (q.id === 'pirate' || q.id === 'succubus')) {
    target = queenCluster(foes, q.id === 'pirate' ? 64 : 84);
  }
  q.target = target || null;
  if (!target) {
    queenMove(q, q.homeX, q.homeY, 120 * dt);
    return;
  }

  const t = target, clock = g.time;
  if (front || duel) {
    const y = Math.max(front ? 235 : 85, Math.min(375, t.y + 20));
    queenMove(q, t.x + (t.x > 200 ? -18 : 18), y, (front ? 172 : 225) * dt);
  } else if (q.id === 'vampire') {
    const x = t.x + (t.x > 200 ? -52 : 52) + 13 * Math.sin(clock * 3);
    queenMove(q, x, Math.max(84, Math.min(330, t.y + 40)), 185 * dt);
  } else if (q.id === 'succubus') {
    queenMove(q, t.x + 26 * Math.cos(clock * 2), Math.max(80, t.y - 10), 148 * dt);
    for (const e of foes) {
      if (!e.boss && Math.hypot(e.x - q.x, e.y - q.y) <= 82) e.slow = Math.max(e.slow || 0, .18);
    }
  }
  if (Math.abs(t.x - q.x) > 4) q.face = Math.sign(t.x - q.x);
  if (q.cd > 0 || ((front || duel) && Math.hypot(t.x - q.x, t.y - q.y) > 60)) return;

  q.attack = .4;
  const damage = n => Math.round(n * (1 + .1 * ((g.rank || 1) - 1)));
  const fire = (value, kind) => g.bolt(q.x, q.y - 28, t, q.color, damage(value), kind);
  const nearby = radius => foes.filter(e => e !== t && Math.hypot(e.x - t.x, e.y - t.y) <= radius).slice(0, 2);
  switch (q.id) {
    case 'boss':
      q.cd = 1.14;
      g.pulse(t.x, t.y - 11, 58, q.color, 'axe');
      for (const e of nearby(58)) g.hit(e, damage(8), q.color);
      g.hit(t, damage(17), q.color);
      break;
    case 'vampire':
      q.cd = 1.05;
      fire(16, 'blood');
      break;
    case 'pirate':
      q.cd = 2.3;
      fire(30, 'cannon');
      g.pulse(t.x, t.y - 10, 64, q.color, 'cannon');
      for (const e of nearby(64)) g.hit(e, damage(10), q.color);
      break;
    case 'empress':
      q.cd = 1.2;
      fire(t.freeze > 0 || t.slow > 0 ? 20 : 16, 'ice');
      t.slow = Math.max(t.slow || 0, 2);
      break;
    case 'usurper':
      q.cd = 1.25;
      g.pulse(t.x, t.y - 16, 33, q.color, 'sword');
      g.hit(t, damage(t.boss ? 25 : 20), q.color);
      break;
    case 'succubus':
      q.cd = 1.1;
      fire(16, 'heart');
      break;
  }
}

function queenKill(g, e) {
  const q = g.q;
  if (!q || q.hp <= 0) return;
  q.kills++;
  if (q.id === 'vampire' && q.kills % 10 === 0) g.heal(6);
  if (q.id === 'pirate' && q.kills % 6 === 0) {
    g.earn(1);
    g.text(e.x, e.y - 36, '+1 gold', q.color);
  }
}

function queenUlt(g) {
  const q = g.q;
  if (!q || q.hp <= 0) return false;
  const foes = queenEnemies(g);
  if (!foes.length) return false;
  const focus = foes.includes(g.focus) ? g.focus : null;
  if (focus) foes.unshift(foes.splice(foes.indexOf(focus), 1)[0]);
  q.attack = .4;
  switch (q.id) {
    case 'boss':
      for (const x of [85, 200, 315]) {
        g.spawnGuard(x, 12);
        g.pulse(x, 374, 54, q.color, 'rally');
      }
      break;
    case 'vampire':
      for (let i = 0; i < 6; i++) {
        g.bolt(q.x + (i - 2.5) * 12, q.y - 28 - i % 2 * 20, foes[i % foes.length], q.color, 27, 'bat');
      }
      g.heal(12);
      break;
    case 'pirate':
      for (let i = 0; i < 3; i++) {
        const e = foes[i % foes.length];
        g.bolt(q.x + i * 14, q.y - 25 - i * 15, e, q.color, 60, 'cannon');
      }
      g.collectAll();
      g.pulse(q.x, q.y - 25, 58, q.color, 'gold');
      break;
    case 'empress':
      g.pulse(200, 218, 285, q.color, 'frost');
      for (const e of foes) {
        const status = e.boss ? 'slow' : 'freeze';
        e[status] = Math.max(e[status] || 0, 4);
        g.hit(e, e.boss ? 60 : 18, q.color);
      }
      break;
    case 'usurper': {
      const troops = foes.filter(e => !e.boss).sort((a, b) => b.hp - a.hp);
      for (const e of troops.slice(0, 3)) {
        e.charm = 6;
        g.pulse(e.x, e.y - 14, 45, q.color, 'sword');
      }
      for (const e of foes.filter(e => e.boss)) {
        g.pulse(e.x, e.y - 10, 60, q.color, 'sword');
        g.hit(e, 85, q.color);
      }
      break;
    }
    case 'succubus': {
      const center = focus || queenCluster(foes, 110);
      g.pulse(center.x, center.y, 110, q.color, 'heart');
      const group = foes.filter(e => Math.hypot(e.x - center.x, e.y - center.y) <= 110);
      let charmed = 0;
      for (const e of group) {
        if (!e.boss && charmed < 5) { e.charm = 4; charmed++; }
        g.hit(e, e.boss ? 78 : 20, q.color);
      }
      break;
    }
    default: return false;
  }
  return true;
}
