// scenes.js — the twelve stops of the Lantern Harbour night tour.
// Every scene lists its props once; ten of them carry a difference on the
// right-hand picture (a new colour, a vanished prop, a moved boat, a lit
// window, an extra gull...). Differences are sized to be fair: big, clear,
// and spread across the whole picture — never a pixel hunt.

function E(id, kind, x, y, s, c, o = {}) {
  return { id, kind, x, y, s, c, ...o };
}

function starRow(prefix, coords, colour = '#ffe9b0') {
  return coords.map(([x, y, s], i) => E(`${prefix}${i}`, 'star', x, y, s, colour, { z: 1 }));
}

function lanternRow(prefix, xs, y, colours) {
  return xs.map((x, i) => E(`${prefix}${i}`, 'lantern', x, y + (i % 2) * 10, 15, colours[i % colours.length], { z: 5 }));
}

function windowGrid(prefix, x0, y0, cols, rows, litPattern) {
  const out = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      out.push(E(`${prefix}${r}x${c}`, 'window', x0 + c * 52, y0 + r * 56, 15, '#ffd873', { lit: litPattern[(r * cols + c) % litPattern.length], z: 4 }));
    }
  }
  return out;
}

const SCENE_BUILDERS = [
  function lanternPier() {
    const els = [
      E('moon', 'moon', 508, 66, 30, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[60, 50, 8], [150, 84, 6], [250, 44, 9], [350, 76, 6], [430, 40, 7], [96, 130, 6], [310, 120, 7]]),
      E('cloud1', 'cloud', 150, 96, 30, '#31456e', { z: 2 }),
      E('cloud2', 'cloud', 420, 120, 24, '#2a3d63', { z: 2 }),
      E('boat1', 'boat', 120, 330, 34, '#b5503c', { c2: '#f3ead8', z: 4 }),
      E('boat2', 'boat', 300, 356, 26, '#3c6eb5', { c2: '#ffd873', z: 4 }),
      E('boat3', 'boat', 480, 326, 30, '#3f9e6e', { c2: '#f3ead8', z: 4 }),
      ...lanternRow('ln', [70, 160, 250, 340, 430, 520], 236, ['#ff8f6b', '#ffd873', '#ff6b9d', '#7be0c3']),
      E('lamp1', 'lamp', 40, 268, 20, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 562, 268, 20, '#ffd873', { z: 5 }),
      E('cat', 'cat', 205, 300, 20, '#2c3444', { z: 6 }),
      E('crate1', 'crate', 388, 306, 18, '#a9713f', { z: 5 }),
      E('crate2', 'crate', 424, 312, 14, '#8a5a30', { z: 5 }),
      E('buoy1', 'buoy', 210, 392, 16, '#ff5c5c', { z: 4 }),
      E('buoy2', 'buoy', 400, 404, 13, '#ffb35c', { z: 4 }),
      E('wave1', 'wave', 90, 416, 40, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 520, 420, 44, '#7fb8e8', { z: 3 }),
      E('flag1', 'flag', 300, 210, 18, '#ff6b9d', { z: 5 }),
      E('gull1', 'gull', 200, 160, 18, '#dfe9f5', { z: 3 }),
      E('rope1', 'rope', 500, 300, 16, '#d8b98a', { z: 5 }),
      E('barrel1', 'barrel', 96, 300, 16, '#7a4a2e', { z: 5 }),
      E('sign1', 'sign', 300, 292, 20, '#3c6eb5', { z: 5 }),
    ];
    return {
      name: 'Lantern Pier', tag: 'The tour begins where the harbour lights come on.',
      sky: ['#16294d', '#2c4a7c'], ground: '#1d3a5f', horizon: 300, water: true, els,
      picks: [
        ['ln1', 'color', '#7be0c3', 'A lantern changed colour'],
        ['boat2', 'c2', '#ff8f6b', 'The middle sail changed colour'],
        ['cat', 'gone', null, 'The pier cat wandered off'],
        ['buoy1', 'color', '#ffd873', 'A buoy turned yellow'],
        ['moon', 'size', 0.62, 'The moon shrank'],
        ['flag1', 'flip', null, 'The flag now flies the other way'],
        ['crate2', 'gone', null, 'A crate is missing'],
        ['st2', 'gone', null, 'A star went out'],
        ['boat3', 'move', [-36, 10], 'The green boat drifted left'],
        ['add', 'add', E('extra-fish', 'fish', 150, 404, 20, '#ffb35c', { z: 4 }), 'A fish leapt up'],
      ],
    };
  },

  function nightMarket() {
    const els = [
      E('moon', 'moon', 84, 60, 24, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[200, 44, 7], [320, 66, 6], [460, 42, 8], [540, 90, 6]]),
      E('stall1', 'stall', 110, 300, 34, '#ff6b6b', { z: 5 }),
      E('stall2', 'stall', 300, 308, 38, '#3f9e6e', { z: 5 }),
      E('stall3', 'stall', 492, 300, 34, '#3c6eb5', { z: 5 }),
      ...lanternRow('ln', [60, 140, 220, 300, 380, 460, 540], 196, ['#ffd873', '#ff8f6b', '#7be0c3', '#ff6b9d']),
      E('lamp1', 'lamp', 196, 262, 18, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 404, 262, 18, '#ffd873', { z: 5 }),
      E('umb1', 'umbrella', 205, 348, 24, '#ff6b9d', { z: 6 }),
      E('umb2', 'umbrella', 398, 352, 22, '#ffd873', { z: 6 }),
      E('crate1', 'crate', 70, 368, 17, '#a9713f', { z: 5 }),
      E('crate2', 'crate', 536, 370, 17, '#a9713f', { z: 5 }),
      E('barrel1', 'barrel', 300, 384, 16, '#7a4a2e', { z: 5 }),
      E('cat', 'cat', 330, 262, 17, '#e8e2d4', { z: 6 }),
      E('sign1', 'sign', 300, 150, 22, '#8a4b3a', { z: 5 }),
      E('flag1', 'flag', 110, 210, 16, '#ffd873', { z: 5 }),
      E('flag2', 'flag', 492, 210, 16, '#7be0c3', { z: 5 }),
      E('tree1', 'tree', 30, 250, 26, '#2e6e4e', { z: 3 }),
      E('tree2', 'tree', 572, 250, 26, '#2e6e4e', { z: 3 }),
      E('shell1', 'shell', 160, 420, 15, '#ffc4d6', { z: 4 }),
      E('shell2', 'shell', 452, 424, 13, '#ffe9b0', { z: 4 }),
    ];
    return {
      name: 'Night Market', tag: 'Stalls, snacks and a cat who owns the place.',
      sky: ['#1b2350', '#3a3f7d'], ground: '#4a3550', horizon: 330, water: false, els,
      picks: [
        ['stall2', 'color', '#ff6b9d', 'The middle awning turned pink'],
        ['ln3', 'color', '#ff5c5c', 'A lantern turned red'],
        ['umb1', 'color', '#7be0c3', 'An umbrella changed colour'],
        ['cat', 'move', [44, 0], 'The market cat moved along'],
        ['flag2', 'flip', null, 'A flag flipped direction'],
        ['crate1', 'gone', null, 'A crate vanished'],
        ['sign1', 'color', '#3f9e6e', 'The market sign changed colour'],
        ['st0', 'gone', null, 'A star disappeared'],
        ['barrel1', 'size', 1.5, 'The barrel grew'],
        ['add', 'add', E('extra-lantern', 'lantern', 300, 96, 16, '#ff6b9d', { z: 5 }), 'An extra lantern appeared'],
      ],
    };
  },

  function observatoryHill() {
    const els = [
      E('moon', 'moon', 120, 70, 28, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[220, 50, 8], [300, 90, 6], [390, 44, 9], [470, 84, 6], [540, 48, 8], [260, 140, 6], [430, 140, 7], [60, 150, 6]]),
      E('house1', 'house', 300, 268, 46, '#e8e2d4', { c2: '#3c6eb5', lit: true, z: 4 }),
      E('tele1', 'telescope', 398, 250, 26, '#c8d4e8', { z: 6 }),
      E('tele2', 'telescope', 196, 268, 20, '#ffb35c', { z: 6 }),
      E('tree1', 'tree', 90, 300, 30, '#245c40', { z: 4 }),
      E('tree2', 'tree', 516, 306, 34, '#245c40', { z: 4 }),
      E('tree3', 'tree', 452, 330, 22, '#2e6e4e', { z: 4 }),
      E('lamp1', 'lamp', 150, 322, 18, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 452, 322, 18, '#ffd873', { z: 5 }),
      E('cat', 'cat', 300, 336, 18, '#2c3444', { z: 6 }),
      E('flag1', 'flag', 300, 196, 16, '#ff5c5c', { z: 5 }),
      E('cloud1', 'cloud', 330, 110, 26, '#2a3d63', { z: 2 }),
      E('kite1', 'kite', 500, 150, 20, '#ff6b9d', { c2: '#ffd873', z: 3 }),
      E('sign1', 'sign', 120, 370, 19, '#3f9e6e', { z: 5 }),
      E('crate1', 'crate', 486, 384, 16, '#a9713f', { z: 5 }),
      E('rope1', 'rope', 210, 392, 15, '#d8b98a', { z: 5 }),
      E('lantern1', 'lantern', 352, 330, 14, '#ffd873', { z: 6 }),
    ];
    return {
      name: 'Observatory Hill', tag: 'Telescopes out — the sky is putting on a show.',
      sky: ['#0d1836', '#24365e'], ground: '#22331f', horizon: 330, water: false, els,
      picks: [
        ['tele1', 'flip', null, 'The big telescope swung around'],
        ['st3', 'gone', null, 'A bright star went out'],
        ['house1', 'c2', '#ff6b6b', 'The observatory roof changed colour'],
        ['kite1', 'color', '#7be0c3', 'The kite changed colour'],
        ['cat', 'gone', null, 'The hill cat slipped away'],
        ['flag1', 'color', '#ffd873', 'The flag turned gold'],
        ['tree2', 'size', 0.68, 'A tree shrank'],
        ['moon', 'move', [30, 12], 'The moon drifted'],
        ['lantern1', 'color', '#ff6b9d', 'A lantern turned pink'],
        ['add', 'add', E('extra-star', 'star', 180, 180, 11, '#ffe9b0', { z: 1 }), 'A new star appeared'],
      ],
    };
  },

  function fishingBoats() {
    const els = [
      E('moon', 'moon', 540, 58, 24, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[80, 48, 7], [190, 76, 6], [300, 44, 8], [410, 70, 6]]),
      E('boat1', 'boat', 100, 300, 36, '#b5503c', { c2: '#f3ead8', z: 4 }),
      E('boat2', 'boat', 250, 340, 28, '#3c6eb5', { c2: '#ffd873', z: 4 }),
      E('boat3', 'boat', 400, 306, 32, '#e8a33c', { c2: '#f3ead8', z: 4 }),
      E('boat4', 'boat', 520, 352, 24, '#3f9e6e', { c2: '#ff8f6b', z: 4 }),
      E('buoy1', 'buoy', 180, 390, 15, '#ff5c5c', { z: 4 }),
      E('buoy2', 'buoy', 330, 402, 13, '#ffd873', { z: 4 }),
      E('buoy3', 'buoy', 470, 394, 15, '#7be0c3', { z: 4 }),
      E('fish1', 'fish', 140, 420, 18, '#ffb35c', { z: 4 }),
      E('fish2', 'fish', 300, 428, 15, '#7fb8e8', { flip: true, z: 4 }),
      E('fish3', 'fish', 440, 424, 17, '#ff8f6b', { z: 4 }),
      E('wave1', 'wave', 80, 376, 36, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 250, 384, 40, '#7fb8e8', { z: 3 }),
      E('wave3', 'wave', 520, 416, 38, '#7fb8e8', { z: 3 }),
      E('gull1', 'gull', 160, 140, 18, '#dfe9f5', { z: 3 }),
      E('gull2', 'gull', 330, 110, 15, '#dfe9f5', { z: 3 }),
      E('gull3', 'gull', 470, 150, 17, '#dfe9f5', { z: 3 }),
      E('flag1', 'flag', 100, 216, 15, '#ff5c5c', { z: 5 }),
      E('anchor1', 'anchor', 250, 250, 18, '#c8d4e8', { z: 5 }),
      E('rope1', 'rope', 400, 240, 15, '#d8b98a', { z: 5 }),
      E('lantern1', 'lantern', 520, 280, 13, '#ffd873', { z: 6 }),
    ];
    return {
      name: 'Fishing Boats', tag: 'Four boats, three buoys and fish with opinions.',
      sky: ['#142a52', '#2c4a7c'], ground: '#173a5e', horizon: 290, water: true, els,
      picks: [
        ['boat1', 'c2', '#ffd873', 'A sail turned gold'],
        ['buoy2', 'color', '#ff5c5c', 'A buoy turned red'],
        ['fish2', 'flip', null, 'A fish turned around'],
        ['gull2', 'gone', null, 'A gull flew away'],
        ['boat4', 'move', [-34, -8], 'A boat drifted'],
        ['flag1', 'color', '#7be0c3', 'A flag changed colour'],
        ['wave2', 'gone', null, 'A wave flattened out'],
        ['anchor1', 'color', '#ffd873', 'The anchor turned gold'],
        ['boat3', 'color', '#3f9e6e', 'A hull changed colour'],
        ['add', 'add', E('extra-gull', 'gull', 250, 170, 16, '#dfe9f5', { z: 3 }), 'Another gull joined'],
      ],
    };
  },

  function lighthousePoint() {
    const els = [
      E('moon', 'moon', 96, 62, 26, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[220, 46, 7], [330, 80, 6], [440, 44, 8], [530, 84, 6], [160, 120, 6]]),
      E('light1', 'lighthouse', 300, 240, 44, '#ff5c5c', { z: 4 }),
      E('house1', 'house', 140, 312, 30, '#e8e2d4', { c2: '#8a4b3a', lit: true, z: 4 }),
      E('house2', 'house', 462, 312, 30, '#f3ead8', { c2: '#3c6eb5', lit: false, z: 4 }),
      E('boat1', 'boat', 110, 396, 26, '#3c6eb5', { c2: '#f3ead8', z: 4 }),
      E('boat2', 'boat', 492, 400, 24, '#b5503c', { c2: '#ffd873', z: 4 }),
      E('tree1', 'tree', 216, 330, 24, '#245c40', { z: 4 }),
      E('tree2', 'tree', 388, 330, 24, '#245c40', { z: 4 }),
      E('lamp1', 'lamp', 300, 360, 18, '#ffd873', { z: 5 }),
      E('cat', 'cat', 352, 384, 17, '#e8e2d4', { z: 6 }),
      E('flag1', 'flag', 300, 150, 15, '#ffd873', { z: 5 }),
      E('buoy1', 'buoy', 300, 420, 14, '#ff5c5c', { z: 4 }),
      E('wave1', 'wave', 200, 424, 38, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 420, 428, 36, '#7fb8e8', { z: 3 }),
      E('sign1', 'sign', 140, 380, 18, '#3c6eb5', { z: 5 }),
      E('crate1', 'crate', 462, 382, 15, '#a9713f', { z: 5 }),
      E('gull1', 'gull', 420, 130, 16, '#dfe9f5', { z: 3 }),
      E('lantern1', 'lantern', 236, 378, 13, '#ff8f6b', { z: 6 }),
    ];
    return {
      name: 'Lighthouse Point', tag: 'The light sweeps the bay — mind what it changes.',
      sky: ['#101f42', '#27406e'], ground: '#1d3a5f', horizon: 380, water: true, els,
      picks: [
        ['light1', 'color', '#3c6eb5', 'The lighthouse stripes turned blue'],
        ['house2', 'lit', null, 'A cottage window lit up'],
        ['cat', 'move', [-40, 0], 'The lighthouse cat moved'],
        ['flag1', 'flip', null, 'The flag flipped'],
        ['buoy1', 'color', '#ffd873', 'The buoy turned yellow'],
        ['boat1', 'c2', '#ff8f6b', 'A sail changed colour'],
        ['st1', 'gone', null, 'A star went out'],
        ['tree1', 'size', 1.45, 'A tree grew'],
        ['lantern1', 'color', '#7be0c3', 'A lantern turned mint'],
        ['add', 'add', E('extra-wave', 'wave', 300, 402, 34, '#a8d4f5', { z: 3 }), 'A new wave rolled in'],
      ],
    };
  },

  function teaGarden() {
    const els = [
      E('moon', 'moon', 520, 60, 24, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[90, 50, 7], [210, 78, 6], [330, 46, 8], [420, 84, 6]]),
      ...lanternRow('ln', [90, 180, 270, 360, 450], 170, ['#ff8f6b', '#ffd873', '#7be0c3']),
      E('tree1', 'tree', 80, 290, 34, '#2e6e4e', { z: 4 }),
      E('tree2', 'tree', 520, 290, 34, '#2e6e4e', { z: 4 }),
      E('tree3', 'tree', 300, 250, 28, '#3f9e6e', { z: 4 }),
      E('umb1', 'umbrella', 170, 330, 26, '#ff6b9d', { z: 5 }),
      E('umb2', 'umbrella', 430, 330, 26, '#3c6eb5', { z: 5 }),
      E('house1', 'house', 300, 340, 34, '#f3ead8', { c2: '#8a4b3a', lit: true, z: 4 }),
      E('lamp1', 'lamp', 110, 360, 17, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 492, 360, 17, '#ffd873', { z: 5 }),
      E('cat', 'cat', 250, 396, 17, '#2c3444', { z: 6 }),
      E('cat2', 'cat', 356, 400, 15, '#e8a33c', { z: 6 }),
      E('sign1', 'sign', 300, 120, 20, '#3f9e6e', { z: 5 }),
      E('crate1', 'crate', 160, 404, 15, '#a9713f', { z: 5 }),
      E('barrel1', 'barrel', 448, 406, 15, '#7a4a2e', { z: 5 }),
      E('shell1', 'shell', 90, 420, 14, '#ffc4d6', { z: 4 }),
      E('kite1', 'kite', 130, 130, 18, '#ffd873', { c2: '#ff6b9d', z: 3 }),
      E('flag1', 'flag', 300, 290, 14, '#ff5c5c', { z: 5 }),
    ];
    return {
      name: 'Tea Garden', tag: 'Two cats, warm lanterns, and tea going cold.',
      sky: ['#1a2b52', '#33507e'], ground: '#2c4a34', horizon: 340, water: false, els,
      picks: [
        ['umb2', 'color', '#ffd873', 'An umbrella turned gold'],
        ['cat2', 'gone', null, 'The ginger cat left'],
        ['ln2', 'color', '#ff6b9d', 'A lantern turned pink'],
        ['house1', 'lit', null, 'The tea house window went dark'],
        ['kite1', 'c2', '#7be0c3', 'The kite tail changed colour'],
        ['tree3', 'color', '#ff8f6b', 'A tree turned autumn orange'],
        ['flag1', 'flip', null, 'The flag flipped'],
        ['crate1', 'move', [30, -6], 'A crate slid over'],
        ['st0', 'gone', null, 'A star disappeared'],
        ['add', 'add', E('extra-shell', 'shell', 520, 424, 14, '#ffe9b0', { z: 4 }), 'A shell appeared'],
      ],
    };
  },

  function harbourFair() {
    const els = [
      E('moon', 'moon', 70, 56, 22, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[180, 42, 7], [300, 64, 6], [430, 40, 8], [540, 70, 6]]),
      E('ferris1', 'ferris', 300, 210, 74, '#ff8f6b', { z: 3 }),
      E('stall1', 'stall', 100, 340, 30, '#ff6b6b', { z: 5 }),
      E('stall2', 'stall', 500, 340, 30, '#3f9e6e', { z: 5 }),
      ...lanternRow('ln', [60, 150, 240, 360, 450, 540], 300, ['#ffd873', '#ff6b9d', '#7be0c3', '#ff8f6b']),
      E('kite1', 'kite', 120, 140, 19, '#ff6b9d', { c2: '#ffd873', z: 3 }),
      E('kite2', 'kite', 480, 130, 17, '#3c6eb5', { c2: '#f3ead8', z: 3 }),
      E('flag1', 'flag', 200, 260, 15, '#ffd873', { z: 5 }),
      E('flag2', 'flag', 400, 260, 15, '#ff5c5c', { z: 5 }),
      E('cat', 'cat', 300, 392, 18, '#2c3444', { z: 6 }),
      E('umb1', 'umbrella', 190, 392, 22, '#7be0c3', { z: 5 }),
      E('umb2', 'umbrella', 412, 392, 22, '#ff6b9d', { z: 5 }),
      E('crate1', 'crate', 90, 408, 15, '#a9713f', { z: 5 }),
      E('barrel1', 'barrel', 512, 408, 15, '#7a4a2e', { z: 5 }),
      E('sign1', 'sign', 300, 330, 20, '#8a4b3a', { z: 5 }),
      E('lamp1', 'lamp', 140, 330, 16, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 462, 330, 16, '#ffd873', { z: 5 }),
    ];
    return {
      name: 'Harbour Fair', tag: 'The big wheel turns over the whole harbour.',
      sky: ['#1b2350', '#3a3f7d'], ground: '#4a3550', horizon: 360, water: false, els,
      picks: [
        ['ferris1', 'color', '#7be0c3', 'The big wheel turned mint'],
        ['kite1', 'color', '#ffd873', 'A kite turned gold'],
        ['stall1', 'color', '#3c6eb5', 'A stall awning turned blue'],
        ['ln4', 'color', '#ff5c5c', 'A lantern turned red'],
        ['cat', 'move', [42, 0], 'The fair cat moved'],
        ['flag2', 'flip', null, 'A flag flipped'],
        ['umb1', 'gone', null, 'An umbrella folded away'],
        ['st2', 'gone', null, 'A star went out'],
        ['kite2', 'size', 1.5, 'A kite grew'],
        ['add', 'add', E('extra-flag', 'flag', 300, 110, 16, '#7be0c3', { z: 5 }), 'A new flag appeared'],
      ],
    };
  },

  function moonlitDock() {
    const els = [
      E('moon', 'moon', 300, 66, 32, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[70, 52, 8], [150, 90, 6], [440, 52, 7], [530, 96, 6], [210, 130, 6], [390, 128, 7]]),
      E('boat1', 'boat', 140, 350, 30, '#b5503c', { c2: '#f3ead8', z: 4 }),
      E('boat2', 'boat', 460, 356, 28, '#3c6eb5', { c2: '#ffd873', z: 4 }),
      E('anchor1', 'anchor', 300, 300, 20, '#c8d4e8', { z: 5 }),
      E('rope1', 'rope', 200, 320, 16, '#d8b98a', { z: 5 }),
      E('rope2', 'rope', 402, 322, 14, '#d8b98a', { z: 5 }),
      E('crate1', 'crate', 110, 300, 17, '#a9713f', { z: 5 }),
      E('crate2', 'crate', 490, 302, 17, '#a9713f', { z: 5 }),
      E('barrel1', 'barrel', 160, 316, 15, '#7a4a2e', { z: 5 }),
      E('barrel2', 'barrel', 442, 318, 15, '#7a4a2e', { z: 5 }),
      E('lamp1', 'lamp', 60, 300, 18, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 542, 300, 18, '#ffd873', { z: 5 }),
      E('cat', 'cat', 300, 380, 18, '#2c3444', { z: 6 }),
      E('fish1', 'fish', 220, 414, 17, '#ffb35c', { z: 4 }),
      E('fish2', 'fish', 380, 418, 15, '#7fb8e8', { flip: true, z: 4 }),
      E('wave1', 'wave', 120, 424, 38, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 480, 428, 38, '#7fb8e8', { z: 3 }),
      E('lantern1', 'lantern', 300, 210, 15, '#ffd873', { z: 6 }),
      E('gull1', 'gull', 170, 170, 16, '#dfe9f5', { z: 3 }),
      E('sign1', 'sign', 300, 140, 19, '#3c6eb5', { z: 5 }),
    ];
    return {
      name: 'Moonlit Dock', tag: 'Crates, ropes and one very round moon.',
      sky: ['#12234a', '#2a4472'], ground: '#1d3a5f', horizon: 330, water: true, els,
      picks: [
        ['moon', 'size', 0.66, 'The moon shrank'],
        ['anchor1', 'color', '#ffd873', 'The anchor turned gold'],
        ['crate2', 'gone', null, 'A crate is missing'],
        ['fish1', 'flip', null, 'A fish turned around'],
        ['boat2', 'c2', '#ff8f6b', 'A sail changed colour'],
        ['rope1', 'gone', null, 'A rope coil vanished'],
        ['cat', 'color', '#e8a33c', 'The dock cat turned ginger'],
        ['lantern1', 'color', '#ff6b9d', 'The lantern turned pink'],
        ['st4', 'gone', null, 'A star went out'],
        ['add', 'add', E('extra-buoy', 'buoy', 300, 420, 14, '#ff5c5c', { z: 4 }), 'A buoy bobbed up'],
      ],
    };
  },

  function observatoryDeck() {
    const els = [
      E('moon', 'moon', 540, 58, 22, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[70, 46, 8], [160, 80, 6], [260, 42, 9], [360, 74, 6], [450, 44, 7], [120, 130, 6], [320, 120, 7]]),
      E('tele1', 'telescope', 150, 290, 28, '#c8d4e8', { z: 5 }),
      E('tele2', 'telescope', 300, 300, 24, '#ffb35c', { z: 5 }),
      E('tele3', 'telescope', 450, 290, 28, '#7be0c3', { z: 5 }),
      ...windowGrid('win', 120, 360, 8, 1, [true, false, true, true, false, true, false, true]),
      E('lamp1', 'lamp', 70, 320, 17, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 532, 320, 17, '#ffd873', { z: 5 }),
      E('cat', 'cat', 300, 250, 17, '#e8e2d4', { z: 6 }),
      E('flag1', 'flag', 300, 180, 15, '#ff5c5c', { z: 5 }),
      E('kite1', 'kite', 460, 150, 18, '#ff6b9d', { c2: '#ffd873', z: 3 }),
      E('cloud1', 'cloud', 180, 150, 24, '#2a3d63', { z: 2 }),
      E('sign1', 'sign', 300, 420, 19, '#3f9e6e', { z: 5 }),
      E('crate1', 'crate', 90, 410, 15, '#a9713f', { z: 5 }),
      E('lantern1', 'lantern', 510, 404, 14, '#ffd873', { z: 6 }),
      E('rope1', 'rope', 210, 414, 14, '#d8b98a', { z: 5 }),
    ];
    return {
      name: 'Observatory Deck', tag: 'Three telescopes and a row of glowing windows.',
      sky: ['#0d1836', '#24365e'], ground: '#2c3444', horizon: 340, water: false, els,
      picks: [
        ['tele2', 'flip', null, 'The middle telescope swung around'],
        ['win0x1', 'lit', null, 'A window lit up'],
        ['win0x5', 'lit', null, 'A window went dark'],
        ['kite1', 'color', '#7be0c3', 'The kite changed colour'],
        ['cat', 'move', [-44, 8], 'The deck cat moved'],
        ['st2', 'gone', null, 'A bright star went out'],
        ['flag1', 'color', '#ffd873', 'The flag turned gold'],
        ['tele3', 'color', '#ff8f6b', 'A telescope changed colour'],
        ['cloud1', 'move', [36, -8], 'A cloud drifted'],
        ['add', 'add', E('extra-star', 'star', 400, 170, 10, '#ffe9b0', { z: 1 }), 'A new star appeared'],
      ],
    };
  },

  function canalBridge() {
    const els = [
      E('moon', 'moon', 88, 60, 24, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[210, 44, 7], [320, 68, 6], [440, 42, 8], [530, 80, 6]]),
      E('bridge1', 'bridge', 300, 300, 90, '#c8d4e8', { z: 3 }),
      E('house1', 'house', 100, 270, 32, '#e8e2d4', { c2: '#8a4b3a', lit: true, z: 4 }),
      E('house2', 'house', 500, 270, 32, '#f3ead8', { c2: '#3c6eb5', lit: false, z: 4 }),
      ...lanternRow('ln', [180, 240, 300, 360, 420], 268, ['#ffd873', '#ff8f6b', '#7be0c3']),
      E('boat1', 'boat', 300, 404, 26, '#3f9e6e', { c2: '#f3ead8', z: 4 }),
      E('lamp1', 'lamp', 160, 330, 17, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 442, 330, 17, '#ffd873', { z: 5 }),
      E('cat', 'cat', 300, 330, 17, '#2c3444', { z: 6 }),
      E('tree1', 'tree', 40, 320, 24, '#245c40', { z: 4 }),
      E('tree2', 'tree', 562, 320, 24, '#245c40', { z: 4 }),
      E('fish1', 'fish', 150, 420, 16, '#ffb35c', { z: 4 }),
      E('fish2', 'fish', 460, 424, 15, '#ff8f6b', { flip: true, z: 4 }),
      E('wave1', 'wave', 90, 396, 34, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 520, 400, 34, '#7fb8e8', { z: 3 }),
      E('flag1', 'flag', 300, 200, 15, '#ff6b9d', { z: 5 }),
      E('gull1', 'gull', 400, 140, 16, '#dfe9f5', { z: 3 }),
      E('crate1', 'crate', 210, 362, 15, '#a9713f', { z: 5 }),
    ];
    return {
      name: 'Canal Bridge', tag: 'Lanterns strung over slow green water.',
      sky: ['#16294d', '#2c4a7c'], ground: '#17404a', horizon: 380, water: true, els,
      picks: [
        ['ln2', 'color', '#ff6b9d', 'The middle lantern turned pink'],
        ['house2', 'lit', null, 'A window lit up'],
        ['boat1', 'move', [40, 0], 'The canal boat drifted'],
        ['cat', 'gone', null, 'The bridge cat left'],
        ['flag1', 'flip', null, 'The flag flipped'],
        ['fish2', 'color', '#7be0c3', 'A fish changed colour'],
        ['bridge1', 'color', '#ffd873', 'The bridge rails turned gold'],
        ['st0', 'gone', null, 'A star went out'],
        ['tree1', 'size', 1.4, 'A tree grew'],
        ['add', 'add', E('extra-gull', 'gull', 200, 150, 15, '#dfe9f5', { z: 3 }), 'Another gull arrived'],
      ],
    };
  },

  function fishMarketDawn() {
    const els = [
      E('moon', 'moon', 520, 56, 20, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[80, 44, 6], [200, 66, 5], [330, 42, 7]]),
      E('stall1', 'stall', 110, 320, 34, '#3c6eb5', { z: 5 }),
      E('stall2', 'stall', 300, 328, 38, '#ff6b6b', { z: 5 }),
      E('stall3', 'stall', 492, 320, 34, '#e8a33c', { z: 5 }),
      E('fish1', 'fish', 110, 240, 20, '#ffb35c', { z: 5 }),
      E('fish2', 'fish', 300, 230, 22, '#7fb8e8', { flip: true, z: 5 }),
      E('fish3', 'fish', 492, 240, 20, '#ff8f6b', { z: 5 }),
      E('crate1', 'crate', 70, 396, 17, '#a9713f', { z: 5 }),
      E('crate2', 'crate', 200, 404, 15, '#8a5a30', { z: 5 }),
      E('crate3', 'crate', 402, 404, 15, '#a9713f', { z: 5 }),
      E('crate4', 'crate', 536, 396, 17, '#8a5a30', { z: 5 }),
      E('barrel1', 'barrel', 300, 404, 16, '#7a4a2e', { z: 5 }),
      E('cat', 'cat', 240, 300, 17, '#e8a33c', { z: 6 }),
      E('cat2', 'cat', 368, 304, 15, '#2c3444', { z: 6 }),
      E('lamp1', 'lamp', 160, 280, 17, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 442, 280, 17, '#ffd873', { z: 5 }),
      E('sign1', 'sign', 300, 150, 21, '#3c6eb5', { z: 5 }),
      E('flag1', 'flag', 110, 190, 15, '#7be0c3', { z: 5 }),
      E('flag2', 'flag', 492, 190, 15, '#ff5c5c', { z: 5 }),
      E('shell1', 'shell', 150, 428, 13, '#ffc4d6', { z: 4 }),
      E('gull1', 'gull', 200, 120, 16, '#dfe9f5', { z: 3 }),
      E('anchor1', 'anchor', 420, 130, 17, '#c8d4e8', { z: 4 }),
    ];
    return {
      name: 'Fish Market Dawn', tag: 'First light, fresh fish, two hopeful cats.',
      sky: ['#3a4a7d', '#8a6a8e'], ground: '#5a4a52', horizon: 360, water: false, els,
      picks: [
        ['fish2', 'flip', null, 'The big fish turned around'],
        ['stall2', 'color', '#3f9e6e', 'An awning turned green'],
        ['cat', 'move', [38, 0], 'A cat crept closer'],
        ['crate3', 'gone', null, 'A crate vanished'],
        ['flag1', 'color', '#ffd873', 'A flag turned gold'],
        ['sign1', 'color', '#ff6b6b', 'The market sign turned red'],
        ['anchor1', 'color', '#ffd873', 'The anchor turned gold'],
        ['gull1', 'gone', null, 'The gull flew off'],
        ['barrel1', 'size', 1.5, 'The barrel grew'],
        ['add', 'add', E('extra-fish', 'fish', 300, 420, 17, '#7be0c3', { z: 4 }), 'A fish flopped out'],
      ],
    };
  },

  function festivalFinale() {
    const els = [
      E('moon', 'moon', 300, 58, 26, '#f6ecd2', { z: 1 }),
      ...starRow('st', [[60, 48, 8], [140, 84, 6], [460, 50, 8], [540, 88, 6], [210, 120, 6], [390, 118, 7]]),
      E('ferris1', 'ferris', 110, 190, 52, '#ff8f6b', { z: 3 }),
      E('light1', 'lighthouse', 510, 210, 34, '#ff5c5c', { z: 3 }),
      ...lanternRow('ln', [70, 150, 230, 310, 390, 470, 540], 280, ['#ff6b9d', '#ffd873', '#7be0c3', '#ff8f6b']),
      E('boat1', 'boat', 180, 390, 28, '#b5503c', { c2: '#f3ead8', z: 4 }),
      E('boat2', 'boat', 420, 396, 26, '#3c6eb5', { c2: '#ffd873', z: 4 }),
      E('kite1', 'kite', 300, 140, 20, '#ff6b9d', { c2: '#ffd873', z: 3 }),
      E('flag1', 'flag', 230, 200, 15, '#ffd873', { z: 5 }),
      E('flag2', 'flag', 372, 200, 15, '#7be0c3', { z: 5 }),
      E('cat', 'cat', 300, 340, 18, '#2c3444', { z: 6 }),
      E('stall1', 'stall', 300, 386, 30, '#ff6b6b', { z: 5 }),
      E('buoy1', 'buoy', 90, 420, 14, '#ff5c5c', { z: 4 }),
      E('buoy2', 'buoy', 520, 424, 13, '#ffd873', { z: 4 }),
      E('fish1', 'fish', 300, 428, 16, '#ffb35c', { z: 4 }),
      E('wave1', 'wave', 140, 432, 36, '#7fb8e8', { z: 3 }),
      E('wave2', 'wave', 470, 436, 36, '#7fb8e8', { z: 3 }),
      E('lamp1', 'lamp', 60, 330, 17, '#ffd873', { z: 5 }),
      E('lamp2', 'lamp', 542, 330, 17, '#ffd873', { z: 5 }),
      E('sign1', 'sign', 300, 250, 20, '#8a4b3a', { z: 5 }),
      E('gull1', 'gull', 190, 90, 15, '#dfe9f5', { z: 3 }),
    ];
    return {
      name: 'Festival Finale', tag: 'Every light in the harbour, all at once.',
      sky: ['#1b2350', '#3a3f7d'], ground: '#1d3a5f', horizon: 360, water: true, els,
      picks: [
        ['ferris1', 'color', '#ffd873', 'The wheel turned gold'],
        ['light1', 'color', '#3f9e6e', 'The lighthouse stripes turned green'],
        ['ln3', 'color', '#ff5c5c', 'A lantern turned red'],
        ['kite1', 'c2', '#7be0c3', 'The kite tail changed colour'],
        ['cat', 'gone', null, 'The festival cat vanished'],
        ['boat1', 'c2', '#ffd873', 'A sail turned gold'],
        ['flag2', 'flip', null, 'A flag flipped'],
        ['buoy2', 'color', '#ff6b9d', 'A buoy turned pink'],
        ['st0', 'gone', null, 'A star went out'],
        ['add', 'add', E('extra-lantern', 'lantern', 300, 96, 15, '#7be0c3', { z: 5 }), 'One last lantern appeared'],
      ],
    };
  },
];

function diffRadius(el) {
  return Math.max(26, el.s * 1.2);
}

function buildDiffs(scene) {
  const byId = new Map(scene.els.map((el) => [el.id, el]));
  return scene.picks.map(([id, type, param, note], i) => {
    if (type === 'add') {
      const el = param;
      return { id: `d${i}`, type, note, el, lx: el.x, ly: el.y, rx: el.x, ry: el.y, r: diffRadius(el) };
    }
    const el = byId.get(id);
    if (!el) throw new Error(`scene ${scene.name}: missing element ${id}`);
    let rx = el.x;
    let ry = el.y;
    if (type === 'move') {
      rx = el.x + param[0];
      ry = el.y + param[1];
    }
    return { id: `d${i}`, type, note, elId: id, param, lx: el.x, ly: el.y, rx, ry, r: diffRadius(el) };
  });
}

export const SCENES = SCENE_BUILDERS.map((build) => {
  const scene = build();
  scene.diffs = buildDiffs(scene);
  return scene;
});

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

/** The right-hand picture: the same props with every difference applied. */
export function changedElements(scene) {
  const diffByEl = new Map();
  const additions = [];
  for (const d of scene.diffs) {
    if (d.type === 'add') additions.push(d.el);
    else diffByEl.set(d.elId, d);
  }
  const out = [];
  for (const el of scene.els) {
    const d = diffByEl.get(el.id);
    if (!d) {
      out.push(el);
      continue;
    }
    if (d.type === 'gone') continue;
    const copy = { ...el };
    if (d.type === 'color') copy.c = d.param;
    else if (d.type === 'c2') copy.c2 = d.param;
    else if (d.type === 'move') { copy.x += d.param[0]; copy.y += d.param[1]; }
    else if (d.type === 'size') copy.s = el.s * d.param;
    else if (d.type === 'flip') copy.flip = !el.flip;
    else if (d.type === 'lit') copy.lit = !el.lit;
    out.push(copy);
  }
  return out.concat(additions);
}
