// TWIN TIDE content data. Everything countable in the game is counted from here.
// 36 Nusantara scenes, each with its own palette, sign, ground and object mix.
// Progression systems: coin shop economy, persistent draft supplies,
// tide states that change lens effectiveness, and a 36-stamp collection log.

export const DIFFS_PER_SCENE = 7;

// Each difference type pays a different coin value into the shop economy.
export const DIFF_TYPES = [
  { id: 'color',   name: 'Color Swap',    coins: 8,  hint: 'Same object, new paint.' },
  { id: 'missing', name: 'Missing Object', coins: 12, hint: 'Something vanished with the tide.' },
  { id: 'added',   name: 'Added Object',   coins: 10, hint: 'Something washed in that was not there.' },
  { id: 'moved',   name: 'Moved Object',   coins: 14, hint: 'Same object, shifted along the shore.' },
  { id: 'count',   name: 'Count Change',   coins: 11, hint: 'One became two — or three.' },
  { id: 'sign',    name: 'Sign Text',      coins: 9,  hint: 'Read the board. The words changed.' },
  { id: 'pattern', name: 'Pattern Change', coins: 16, hint: 'Stripes, dots, checks — the pattern flipped.' },
];
export const COINS_PER_SCENE = DIFF_TYPES.reduce((a, t) => a + t.coins, 0); // 80


// TIDE CALL [C]: the second named mechanic. Call the TYPE of your next find
// before you click it. A right call pays +50 score and doubles that find's
// coins, and builds your CALL CHAIN; a wrong-type find resets the chain
// (the call itself stays armed). Calling Pattern pays the most coins (16)
// but is the hardest read; calling Color pays least (8) and is easiest —
// the call is a real trade-off on every single find, not a free bonus.
export const CALL_BONUS_SCORE = 50;
export const CLEAR_COIN_BONUS = 25;
export const START_COINS = 60;

// TIDE STATE: every scene rolls one of 6 conditions (rotating, 6 scenes each).
// Read the condition before spending lenses: fx is lens effectiveness in %
// and scales that lens's duration (and hint radius / magnifier zoom) for real.
export const TIDE_STATES = [
  { id: 'dawn', name: 'Dawn', icon: '🌅', tint: 'rgba(242,166,90,.13)',
    read: 'Soft first light. Every lens reads true.',
    fx: { blink: 100, magnifier: 110, hint: 100, freeze: 100 } },
  { id: 'fog', name: 'Fog', icon: '🌫', tint: 'rgba(230,238,245,.20)',
    read: 'Fog swallows detail: magnifier weak, BLINK jumps out. Sign text is harder to click.',
    fx: { blink: 140, magnifier: 55, hint: 90, freeze: 100 } },
  { id: 'dusk', name: 'Dusk', icon: '🌇', tint: 'rgba(90,40,120,.16)',
    read: 'Dusk eats color: color swaps are harder to click, hint rings bloom wider.',
    fx: { blink: 110, magnifier: 80, hint: 145, freeze: 100 } },
  { id: 'glow', name: 'Night Market Glow', icon: '🏮', tint: 'rgba(255,150,40,.12)',
    read: 'Lantern glow flattens pattern: pattern swaps are harder, magnifier cuts through.',
    fx: { blink: 90, magnifier: 135, hint: 110, freeze: 90 } },
  { id: 'rain', name: 'Rain Squall', icon: '🌧', tint: 'rgba(70,110,160,.16)',
    read: 'Rain streaks the panels: blink smears, freeze frame is precious.',
    fx: { blink: 65, magnifier: 90, hint: 120, freeze: 140 } },
  { id: 'noon', name: 'Golden Noon', icon: '☀️', tint: 'rgba(255,214,10,.08)',
    read: 'Hard noon light. Everything is sharp, nothing is free.',
    fx: { blink: 115, magnifier: 115, hint: 85, freeze: 85 } },
];
export const tideForScene = (i) => TIDE_STATES[(i + 1) % TIDE_STATES.length];

// name, place, skyTop, skyBottom, ground, accent, signA, signB, groundType, kinds
const S = (name, place, skyTop, skyBottom, ground, accent, signA, signB, groundType, kinds) =>
  ({ name, place, skyTop, skyBottom, ground, accent, signA, signB, groundType, kinds });

export const SCENES = [
  S('Harbor at Dawn', 'Sunda Kelapa', '#2b4a7a', '#f2a65a', '#1d5f6e', '#e4572e', 'PELABUHAN', 'PELABUHAN BARU', 'water',
    ['boat', 'boat', 'house', 'lamp', 'crate', 'flag', 'person', 'palm', 'bird', 'lantern']),
  S('Morning Market', 'Pasar Beringharjo', '#7ec8e3', '#fdf0d5', '#c9a227', '#c0392b', 'PASAR PAGI', 'PASAR MALAM', 'street',
    ['stall', 'stall', 'umbrella', 'crate', 'person', 'cart', 'lamp', 'flag', 'house', 'flower']),
  S('Temple Yard', 'Prambanan', '#5b7fb8', '#f7d9a0', '#6a994e', '#bc4749', 'CANDI', 'CANDI SEWU', 'grass',
    ['tower', 'tower', 'tree', 'lamp', 'person', 'flag', 'flower', 'rock', 'bird', 'fence']),
  S('Rice Terraces', 'Tegalalang', '#8fd0c5', '#eaf6ec', '#4c956c', '#f4d35e', 'SAWAH', 'SAWAH HIJAU', 'terrace',
    ['palm', 'house', 'person', 'bird', 'tree', 'flag', 'flower', 'rock', 'lamp', 'crate']),
  S('Night Market', 'Pasar Malam', '#1b263b', '#415a77', '#283618', '#ffb703', 'PASAR MALAM', 'PASAR SENGGOL', 'street',
    ['stall', 'lantern', 'lantern', 'umbrella', 'person', 'cart', 'lamp', 'flag', 'crate', 'house']),
  S('Fishing Beach', 'Pantai Pangandaran', '#48cae4', '#caf0f8', '#e9c46a', '#e76f51', 'PANTAI', 'PANTAI TIMUR', 'sand',
    ['boat', 'palm', 'umbrella', 'person', 'crate', 'flag', 'bird', 'rock', 'lamp', 'house']),
  S('Old Station', 'Stasiun Kota', '#6c757d', '#e9ecef', '#495057', '#d00000', 'STASIUN', 'STASIUN KOTA', 'street',
    ['house', 'lamp', 'lamp', 'person', 'crate', 'cart', 'flag', 'tree', 'fence', 'tower']),
  S('Village Garden', 'Kampung Hijau', '#90e0a8', '#f1fa8c', '#588157', '#e07a5f', 'KEBUN', 'KEBUN BUNGA', 'grass',
    ['tree', 'flower', 'flower', 'house', 'fence', 'person', 'bird', 'rock', 'lamp', 'palm']),
  S('River Dock', 'Sungai Kapuas', '#457b9d', '#a8dadc', '#1d7874', '#f4a261', 'DERMAGA', 'DERMAGA SUNGAI', 'water',
    ['boat', 'house', 'crate', 'lamp', 'person', 'palm', 'flag', 'bird', 'lantern', 'tree']),
  S('Mountain Village', 'Dieng Plateau', '#a2d2ff', '#ffffff', '#606c38', '#dda15e', 'DESA', 'DESA DIENG', 'grass',
    ['house', 'house', 'tree', 'fence', 'person', 'flower', 'rock', 'lamp', 'bird', 'flag']),
  S('Spice Market', 'Pasar Rempah', '#f4a261', '#ffe8d6', '#9c6644', '#7f5539', 'REMPAH', 'REMPAH ASLI', 'street',
    ['stall', 'crate', 'crate', 'umbrella', 'person', 'cart', 'lamp', 'flag', 'house', 'lantern']),
  S('Lighthouse Point', 'Tanjung Layar', '#023e8a', '#90e0ef', '#4361ee', '#ffd60a', 'MERCUSUAR', 'MERCUSUAR BARU', 'water',
    ['tower', 'boat', 'rock', 'lamp', 'flag', 'bird', 'person', 'crate', 'palm', 'house']),
  S('Bamboo Grove', 'Hutan Bambu', '#40916c', '#d8f3dc', '#2d6a4f', '#ffb703', 'BAMBU', 'BAMBU KUNING', 'grass',
    ['tree', 'tree', 'palm', 'person', 'rock', 'flower', 'bird', 'lamp', 'fence', 'house']),
  S('Coffee Plantation', 'Kebun Kopi', '#95d5b2', '#fefae0', '#606c38', '#bc6c25', 'KOPI', 'KOPI ARABIKA', 'terrace',
    ['tree', 'house', 'person', 'crate', 'flower', 'fence', 'bird', 'lamp', 'rock', 'flag']),
  S('Harbor Sunset', 'Pelabuhan Ratu', '#370617', '#faa307', '#370617', '#ffba08', 'SENJA', 'SENJA DI LAUT', 'water',
    ['boat', 'boat', 'lamp', 'lantern', 'person', 'flag', 'crate', 'palm', 'bird', 'house']),
  S('Flower Market', 'Pasar Bunga', '#ffc8dd', '#fff0f3', '#80b918', '#d00000', 'BUNGA', 'BUNGA SEGAR', 'street',
    ['stall', 'flower', 'flower', 'umbrella', 'person', 'cart', 'crate', 'lamp', 'flag', 'house']),
  S('Old Town Street', 'Kota Tua', '#8ecae6', '#fefae0', '#bc6c25', '#023047', 'KOTA TUA', 'KOTA LAMA', 'street',
    ['house', 'house', 'lamp', 'person', 'cart', 'flag', 'tree', 'crate', 'fence', 'tower']),
  S('Mangrove Shore', 'Hutan Mangrove', '#52b788', '#d8f3dc', '#1b4332', '#f4d35e', 'MANGROVE', 'MANGROVE HIJAU', 'water',
    ['tree', 'palm', 'boat', 'bird', 'rock', 'person', 'flag', 'lamp', 'crate', 'flower']),
  S('Volcano View', 'Kaki Merapi', '#6a4c93', '#ffca3a', '#386641', '#e4572e', 'MERAPI', 'GUNUNG MERAPI', 'grass',
    ['house', 'tree', 'rock', 'person', 'fence', 'flower', 'bird', 'lamp', 'flag', 'palm']),
  S('Fish Market', 'Pasar Ikan', '#00b4d8', '#e0fbfc', '#0077b6', '#ff8500', 'IKAN', 'IKAN SEGAR', 'water',
    ['stall', 'boat', 'crate', 'crate', 'person', 'umbrella', 'lamp', 'flag', 'bird', 'cart']),
  S('Palm Beach', 'Pantai Kuta', '#4cc9f0', '#f1fa8c', '#f4d35e', '#e63946', 'KUTA', 'PANTAI KUTA', 'sand',
    ['palm', 'palm', 'umbrella', 'person', 'boat', 'flag', 'bird', 'rock', 'lamp', 'house']),
  S('Tea Garden', 'Kebun Teh', '#74c69d', '#f1faee', '#40916c', '#e9c46a', 'TEH', 'KEBUN TEH', 'terrace',
    ['house', 'tree', 'person', 'flower', 'fence', 'bird', 'rock', 'lamp', 'flag', 'crate']),
  S('Lantern Festival', 'Festival Lampion', '#10002b', '#5a189a', '#240046', '#ff8500', 'LAMPION', 'FESTIVAL LAMPION', 'street',
    ['lantern', 'lantern', 'stall', 'person', 'flag', 'lamp', 'umbrella', 'crate', 'house', 'cart']),
  S('Floating Market', 'Pasar Terapung Lok Baintan', '#f7b267', '#f4845f', '#2a9d8f', '#e63946', 'TERAPUNG', 'PASAR TERAPUNG', 'water',
    ['boat', 'boat', 'stall', 'umbrella', 'person', 'crate', 'flag', 'palm', 'lantern', 'bird']),
  S('Train Crossing', 'Perlintasan Kereta', '#a8dadc', '#f1faee', '#6c757d', '#ffb703', 'KERETA', 'KERETA API', 'street',
    ['cart', 'lamp', 'fence', 'person', 'house', 'flag', 'crate', 'tree', 'tower', 'bird']),
  S('Waterfall Trail', 'Air Terjun Tumpak Sewu', '#74c69d', '#d8f3dc', '#1b4332', '#4cc9f0', 'AIR TERJUN', 'TUMPAK SEWU', 'grass',
    ['tree', 'rock', 'rock', 'person', 'flower', 'palm', 'bird', 'fence', 'lamp', 'house']),
  S('Salt Fields', 'Tambak Garam Madura', '#caf0f8', '#ffffff', '#e9ecef', '#0077b6', 'GARAM', 'GARAM MADURA', 'sand',
    ['house', 'person', 'crate', 'flag', 'umbrella', 'rock', 'lamp', 'cart', 'bird', 'fence']),
  S('Wayang Stage', 'Panggung Wayang', '#3a0ca3', '#7209b7', '#240046', '#ffd60a', 'WAYANG', 'WAYANG KULIT', 'street',
    ['lantern', 'stall', 'person', 'flag', 'lamp', 'house', 'umbrella', 'crate', 'cart', 'flower']),
  S('Cliff Temple', 'Pura Uluwatu', '#ff9e6d', '#ffe8d6', '#606c38', '#bc4749', 'PURA', 'PURA ULUWATU', 'grass',
    ['tower', 'palm', 'rock', 'person', 'flag', 'flower', 'lamp', 'bird', 'fence', 'tree']),
  S('Bat Cave', 'Gua Kelelawar', '#22223b', '#4a4e69', '#1b263b', '#f2e9e4', 'GUA', 'GUA KELELAWAR', 'grass',
    ['rock', 'tree', 'lamp', 'person', 'crate', 'fence', 'flower', 'bird', 'house', 'flag']),
  S('Pearl Harbor', 'Pelabuhan Mutiara', '#90e0ef', '#e0fbfc', '#00b4d8', '#ef476f', 'MUTIARA', 'MUTIARA LAUT', 'water',
    ['boat', 'stall', 'crate', 'person', 'umbrella', 'flag', 'lamp', 'palm', 'house', 'bird']),
  S('Durian Orchard', 'Kebun Durian', '#95d5b2', '#fefae0', '#386641', '#f4d35e', 'DURIAN', 'DURIAN MONTONG', 'terrace',
    ['tree', 'tree', 'crate', 'person', 'house', 'flower', 'fence', 'lamp', 'rock', 'cart']),
  S('Kite Festival', 'Festival Layangan', '#4cc9f0', '#caf0f8', '#80b918', '#e63946', 'LAYANGAN', 'FESTIVAL LAYANGAN', 'grass',
    ['flag', 'flag', 'person', 'umbrella', 'tree', 'house', 'flower', 'bird', 'lamp', 'crate']),
  S('Canal Town', 'Kanal Banjarmasin', '#8ecae6', '#fefae0', '#219ebc', '#fb8500', 'KANAL', 'KANAL KOTA', 'water',
    ['boat', 'house', 'house', 'lamp', 'person', 'crate', 'palm', 'flag', 'stall', 'bird']),
  S('Moonlit Pier', 'Dermaga Bulan', '#0b132b', '#3a506b', '#1c2541', '#ffd60a', 'DERMAGA', 'DERMAGA BULAN', 'water',
    ['boat', 'lamp', 'lantern', 'person', 'crate', 'flag', 'tower', 'rock', 'palm', 'bird']),
  S('Final Tide', 'Muara Terakhir', '#0d1b2a', '#e0e1dd', '#1b263b', '#e4572e', 'MUARA', 'MUARA TERAKHIR', 'water',
    ['boat', 'tower', 'lamp', 'lantern', 'person', 'flag', 'crate', 'palm', 'bird', 'house']),
];
// Stamp each scene with its rotating tide state (6 scenes per state).
SCENES.forEach((s, i) => { s.tide = tideForScene(i).id; });

export const LENSES = [
  { id: 'blink', name: 'BLINK COMPARE', key: 'B', charges: 5,
    desc: 'The right panel blinks between BEFORE and AFTER for 6s. Changed pixels jump out.' },
  { id: 'magnifier', name: 'MAGNIFIER', key: 'Z', charges: 4,
    desc: 'A 2x lens follows your cursor for 8s. Small swaps cannot hide.' },
  { id: 'hint', name: 'HINT RING', key: 'H', charges: 3,
    desc: 'A pulsing ring circles one unfound difference for 2.5s.' },
  { id: 'freeze', name: 'FREEZE FRAME', key: 'F', charges: 3,
    desc: 'The tide clock stops for 8s. Think without the timer breathing.' },
];

export const RANKS = [
  { at: 0,    name: 'Tide Watcher',   note: 'Eyes on the water.' },
  { at: 525,  name: 'Shore Spotter',  note: 'You notice what moved.' },
  { at: 1350,  name: 'Harbor Eye',     note: 'Nothing docks unseen.' },
  { at: 2700, name: 'Blink Master',   note: 'The blink obeys you.' },
  { at: 4800, name: 'Twin Reader',    note: 'Two scenes, one truth.' },
  { at: 7800, name: 'Tide Oracle',    note: 'You see the change before it lands.' },
  { at: 12000, name: 'Legend of the Twin Tide', note: 'The tide changes nothing past you.' },
];

export const DRAFT_CARDS = [
  { id: 'blink2',  name: 'Double Blink', icon: '⚡',   gain: '+2 BLINK COMPARE charges', but: 'BUT the clock runs 10% faster', fx: { blink: 2, clockRate: 1.1 } },
  { id: 'hint2',   name: 'Sharp Ring', icon: '◎',     gain: '+2 HINT RING charges', but: 'BUT each hint costs 15 score', fx: { hint: 2, hintCost: 15 } },
  { id: 'time30',  name: 'Slow Tide', icon: '🐌',      gain: '+30s on every scene clock', but: 'BUT find bonus drops to 80', fx: { timeBonus: 30, findBase: 80 } },
  { id: 'freeze2', name: 'Deep Freeze', icon: '❄',    gain: '+2 FREEZE FRAME charges', but: 'BUT streak bonus is halved', fx: { freeze: 2, streakMul: 0.5 } },
  { id: 'mag2',    name: 'Big Lens', icon: '🔍',       gain: '+2 MAGNIFIER charges, lens 2.6x', but: 'BUT misclicks cost 5s extra', fx: { magnifier: 2, magZoom: 2.6, misclickTime: 5 } },
  { id: 'shield',  name: 'Calm Hands', icon: '🛡',     gain: 'First 2 misclicks each scene are free', but: 'BUT no time bonus at scene end', fx: { shield: 2, noTimeBonus: true } },
  { id: 'greed',   name: 'Greedy Eye', icon: '👁',     gain: 'Find bonus 140, streaks pay double', but: 'BUT misclick penalty is -60', fx: { findBase: 140, streakMul: 2, misclickScore: 60 } },
  { id: 'steady',  name: 'Steady Streak', icon: '🔥',  gain: 'A misclick no longer breaks your streak', but: 'BUT find bonus drops to 90', fx: { keepStreak: true, findBase: 90 } },
  { id: 'alllens', name: 'Lens Kit', icon: '🧰',       gain: '+1 charge of every lens', but: 'BUT scenes start with 10s less', fx: { blink: 1, hint: 1, freeze: 1, magnifier: 1, timeBonus: -10 } },
  { id: 'swift',   name: 'Swift Spotter', icon: '💨',  gain: 'Finishing fast pays +4 per second left', but: 'BUT hint rings shrink to a whisper', fx: { timeBonusRate: 4, hintSmall: true } },
  { id: 'patient', name: 'Patient Tide', icon: '🕊',   gain: 'Misclick penalty is only -5', but: 'BUT the clock starts at 75s', fx: { misclickScore: 5, timeBonus: -15 } },
  { id: 'oracle',  name: 'Oracle Glance', icon: '🔮',  gain: 'Each scene opens with one difference ringed', but: 'BUT that find pays 0', fx: { oracle: true } },
];

export const OBJECT_COLORS = ['#e4572e', '#f2a65a', '#2a9d8f', '#e9c46a', '#4361ee', '#d00000',
  '#7209b7', '#06d6a0', '#ef476f', '#118ab2', '#ffd166', '#073b4c', '#bc4749', '#588157'];

// LENS SHOP: spend coins earned from finds between scenes. Charge packs are
// instant; the three upgrades are permanent progression and stack by level.
export const SHOP_ITEMS = [
  { id: 'buy-blink', icon: '⚡', name: '+2 BLINK charges', price: 40, kind: 'charge', lens: 'blink', amount: 2,
    desc: 'Blink Compare ammo for foggy scenes.' },
  { id: 'buy-mag', icon: '🔍', name: '+2 MAGNIFIER charges', price: 35, kind: 'charge', lens: 'magnifier', amount: 2,
    desc: 'Zoom ammo for lantern-glow scenes.' },
  { id: 'buy-hint', icon: '◎', name: '+2 HINT charges', price: 45, kind: 'charge', lens: 'hint', amount: 2,
    desc: 'Hint rings bloom widest at dusk.' },
  { id: 'buy-freeze', icon: '❄', name: '+2 FREEZE charges', price: 40, kind: 'charge', lens: 'freeze', amount: 2,
    desc: 'Stop the clock when rain streaks in.' },
  { id: 'up-hint', icon: '⭕', name: 'WIDE HINT RING', price: 120, kind: 'upgrade', upgrade: 'wideHint',
    desc: 'Permanent: hint radius +40% / level.' },
  { id: 'up-time', icon: '⏳', name: 'EXTRA TIME', price: 100, kind: 'upgrade', upgrade: 'extraTime',
    desc: 'Permanent: +10s scene clock / level.' },
  { id: 'up-blink', icon: '✨', name: 'LONG BLINK', price: 110, kind: 'upgrade', upgrade: 'longBlink',
    desc: 'Permanent: blink lasts +2s / level.' },
];
