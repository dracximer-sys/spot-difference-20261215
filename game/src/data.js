// TWIN TIDE content data. Everything countable in the game is counted from here.
// 24 Nusantara scenes, each with its own palette, sign, ground and object mix.

export const DIFFS_PER_SCENE = 7;

export const DIFF_TYPES = [
  { id: 'color',   name: 'Color Swap',    hint: 'Same object, new paint.' },
  { id: 'missing', name: 'Missing Object', hint: 'Something vanished with the tide.' },
  { id: 'added',   name: 'Added Object',   hint: 'Something washed in that was not there.' },
  { id: 'moved',   name: 'Moved Object',   hint: 'Same object, shifted along the shore.' },
  { id: 'count',   name: 'Count Change',   hint: 'One became two — or three.' },
  { id: 'sign',    name: 'Sign Text',      hint: 'Read the board. The words changed.' },
  { id: 'pattern', name: 'Pattern Change', hint: 'Stripes, dots, checks — the pattern flipped.' },
];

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
  S('Final Tide', 'Muara Terakhir', '#0d1b2a', '#e0e1dd', '#1b263b', '#e4572e', 'MUARA', 'MUARA TERAKHIR', 'water',
    ['boat', 'tower', 'lamp', 'lantern', 'person', 'flag', 'crate', 'palm', 'bird', 'house']),
];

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
  { at: 350,  name: 'Shore Spotter',  note: 'You notice what moved.' },
  { at: 900,  name: 'Harbor Eye',     note: 'Nothing docks unseen.' },
  { at: 1800, name: 'Blink Master',   note: 'The blink obeys you.' },
  { at: 3200, name: 'Twin Reader',    note: 'Two scenes, one truth.' },
  { at: 5200, name: 'Tide Oracle',    note: 'You see the change before it lands.' },
  { at: 8000, name: 'Legend of the Twin Tide', note: 'The tide changes nothing past you.' },
];

export const DRAFT_CARDS = [
  { id: 'blink2',  name: 'Double Blink',   gain: '+2 BLINK COMPARE charges', but: 'BUT the clock runs 10% faster', fx: { blink: 2, clockRate: 1.1 } },
  { id: 'hint2',   name: 'Sharp Ring',     gain: '+2 HINT RING charges', but: 'BUT each hint costs 15 score', fx: { hint: 2, hintCost: 15 } },
  { id: 'time30',  name: 'Slow Tide',      gain: '+30s on every scene clock', but: 'BUT find bonus drops to 80', fx: { timeBonus: 30, findBase: 80 } },
  { id: 'freeze2', name: 'Deep Freeze',    gain: '+2 FREEZE FRAME charges', but: 'BUT streak bonus is halved', fx: { freeze: 2, streakMul: 0.5 } },
  { id: 'mag2',    name: 'Big Lens',       gain: '+2 MAGNIFIER charges, lens 2.6x', but: 'BUT misclicks cost 5s extra', fx: { magnifier: 2, magZoom: 2.6, misclickTime: 5 } },
  { id: 'shield',  name: 'Calm Hands',     gain: 'First 2 misclicks each scene are free', but: 'BUT no time bonus at scene end', fx: { shield: 2, noTimeBonus: true } },
  { id: 'greed',   name: 'Greedy Eye',     gain: 'Find bonus 140, streaks pay double', but: 'BUT misclick penalty is -60', fx: { findBase: 140, streakMul: 2, misclickScore: 60 } },
  { id: 'steady',  name: 'Steady Streak',  gain: 'A misclick no longer breaks your streak', but: 'BUT find bonus drops to 90', fx: { keepStreak: true, findBase: 90 } },
  { id: 'alllens', name: 'Lens Kit',       gain: '+1 charge of every lens', but: 'BUT scenes start with 10s less', fx: { blink: 1, hint: 1, freeze: 1, magnifier: 1, timeBonus: -10 } },
  { id: 'swift',   name: 'Swift Spotter',  gain: 'Finishing fast pays +4 per second left', but: 'BUT hint rings shrink to a whisper', fx: { timeBonusRate: 4, hintSmall: true } },
  { id: 'patient', name: 'Patient Tide',   gain: 'Misclick penalty is only -5', but: 'BUT the clock starts at 75s', fx: { misclickScore: 5, timeBonus: -15 } },
  { id: 'oracle',  name: 'Oracle Glance',  gain: 'Each scene opens with one difference ringed', but: 'BUT that find pays 0', fx: { oracle: true } },
];

export const OBJECT_COLORS = ['#e4572e', '#f2a65a', '#2a9d8f', '#e9c46a', '#4361ee', '#d00000',
  '#7209b7', '#06d6a0', '#ef476f', '#118ab2', '#ffd166', '#073b4c', '#bc4749', '#588157'];
