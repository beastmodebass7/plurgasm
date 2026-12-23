#!/usr/bin/env node
// Draws original artwork (no photos, no festival logos) for festivals and events.
//
//   node make-festival-art.js                  make whatever is missing
//   node make-festival-art.js <id> [<id>...]   only these festival/event ids
//   node make-festival-art.js <id> --force     redraw files that already exist
//
// Output:
//   images/festivals/<id>.webp  1200x750  no text (the homepage card prints the name)
//   images/og/<id>.webp         1200x630  name, location, dates (social share image)
//   images/events/<id>.webp     1080x1080 no text
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sharp = require('sharp');
const opentype = require('opentype.js');

const ROOT = __dirname;
const file = (...p) => path.join(ROOT, ...p);

const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file('js', 'data.js'), 'utf8'), ctx);
const DATA = ctx.PLURGASM_DATA;

const fontBuf = fs.readFileSync(file('assets', 'fonts', 'BebasNeue-Regular.ttf'));
const FONT = opentype.parse(fontBuf.buffer.slice(fontBuf.byteOffset, fontBuf.byteOffset + fontBuf.byteLength));

// Real photos that already live in images/festivals/. Never drawn over, even with --force.
const KEEP = new Set(['electric-forest.webp', 'tomorrowland.webp', 'lollapalooza.webp', 'hard-summer.webp', 'lost-lands.webp']);
// lost-lands.webp is an older file of unknown source, so that card's art has its own name.
const CARD_NAME = { 'lost-lands': 'lost-lands-art' };

const BG = '#06060c';
const C = { cyan: '#00e5ff', pink: '#ff2d78', purple: '#b64dff', green: '#3dff85', amber: '#ffb800', text: '#f0eeff' };

// Scene for each id, picked from the real venue. Anything not listed is guessed in settingFor().
const SETTING = {
  'edc-mexico': 'city', 'tomorrowland-winter': 'snow', 'ultra-miami': 'beach', coachella: 'desert',
  'ubbi-dubbi': 'camping', 'forbidden-kingdom': 'castle', 'beyond-wonderland': 'garden', edc: 'desert',
  'lightning-in-a-bottle': 'lake', movement: 'city', 'project-glow': 'city', bonnaroo: 'camping',
  'dirtybird-northern-nights': 'camping', 'elements-festival': 'camping', 'up-in-the-sky': 'mountain',
  ilesoniq: 'city', igloofest: 'snow', 'veld-music-festival': 'city', osheaga: 'lake', 'bass-canyon': 'canyon',
  'burning-man': 'desert', 'wakaan-music-festival': 'mountain', 'suwannee-hulaween': 'camping',
  'escape-halloween': 'halloween', 'something-wicked': 'halloween', 'proper-nye': 'city',
  'groove-cruise-miami': 'beach', edsea: 'beach', 'sunset-on-the-river': 'lake', 'crssd-spring': 'beach',
  dreamstate: 'beach', 'beyond-wonderland-gorge': 'canyon', 'beyond-wonderland-midwest': 'camping',
  'camp-alderwild': 'mountain', 'breakaway-mass': 'city', 'jackpot-festival': 'city',
};

function settingFor(item) {
  if (SETTING[item.id]) return SETTING[item.id];
  const tags = item.tags || [];
  if (tags.includes('NYE')) return 'nye';
  if (tags.includes('Camping')) return 'camping';
  return 'city';
}

function genreFor(item) {
  const g = [...(item.genres || []), ...(item.tags || [])];
  const first = (item.genres || []).find(x => x !== 'EDM');
  const is = (...n) => n.includes(first);
  if (is('Bass', 'Dubstep', 'Riddim', 'DnB', 'Drum & Bass', 'Hardstyle', 'Hard Dance')) return 'bass';
  if (is('Trance', 'Psychedelic')) return 'trance';
  if (is('Techno', 'Industrial')) return 'techno';
  if (is('House', 'Jam', 'Indie', 'Hip-Hop', 'Experimental')) return 'house';
  if (g.includes('Bass')) return 'bass';
  if (g.includes('House')) return 'house';
  return 'lasers';
}

function rng(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function colorsFor(item, r) {
  const pools = {
    bass: [[C.green, C.purple], [C.purple, C.cyan], [C.pink, C.purple]],
    house: [[C.pink, C.amber], [C.amber, C.purple], [C.cyan, C.pink]],
    techno: [[C.cyan, C.purple], [C.pink, C.cyan], [C.purple, C.pink]],
    trance: [[C.cyan, C.green], [C.purple, C.cyan], [C.cyan, C.pink]],
    lasers: [[C.cyan, C.pink], [C.pink, C.purple], [C.green, C.cyan]],
  };
  const pool = pools[genreFor(item)];
  const pick = pool[Math.floor(r() * pool.length)];
  const accent = item.cardTheme && item.cardTheme.accent;
  if (!accent) return pick;
  const second = pick.find(c => c.toLowerCase() !== accent.toLowerCase());
  return [accent, second];
}

const n = v => Math.round(v * 10) / 10;
const poly = (pts, attr) => `<polygon points="${pts.map(p => p.map(n).join(',')).join(' ')}" ${attr}/>`;
const circle = (x, y, rad, attr) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rad)}" ${attr}/>`;
const line = (x1, y1, x2, y2, attr) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${attr}/>`;
const glow = inner => `<g filter="url(#blur)" opacity="0.8">${inner}</g>${inner}`;

// Genre motif in the sky. (cx, cy) is its centre, s its size, H the horizon line.
function motif(genre, { W, H, cx, cy, s, a, b, r }) {
  let o = '';
  if (genre === 'bass') {
    const bars = 44, bw = W / bars;
    for (let i = 0; i < bars; i++) {
      const d = 1 - Math.abs(i * bw + bw / 2 - cx) / W;
      const h = s * (0.15 + r() * 0.9) * d * d;
      o += `<rect x="${n(i * bw + 4)}" y="${n(cy - h)}" width="${n(bw - 8)}" height="${n(h * 2)}" rx="3" fill="${i % 3 ? a : b}" opacity="0.75"/>`;
    }
    for (let k = 1; k <= 3; k++) o += circle(cx, cy, s * 0.42 * k, `fill="none" stroke="${b}" stroke-width="${7 - k * 1.5}" opacity="${0.8 - k * 0.18}"`);
  } else if (genre === 'house') {
    o += circle(cx, cy, s * 0.62, 'fill="url(#orb)"');
    for (let i = 0; i < 7; i++) o += `<rect x="${n(cx - s)}" y="${n(cy + s * 0.05 + i * s * 0.095)}" width="${n(s * 2)}" height="${n(2 + i * 1.6)}" fill="${BG}"/>`;
    for (let k = 1; k <= 3; k++) o += circle(cx, cy, s * (0.62 + k * 0.2), `fill="none" stroke="${k % 2 ? a : b}" stroke-width="2.5" opacity="${0.55 - k * 0.12}" stroke-dasharray="${k * 14} ${k * 9}"`);
  } else if (genre === 'techno') {
    const sides = 4 + Math.floor(r() * 3) * 1, turn = r() * 0.6;
    for (let k = 7; k >= 1; k--) {
      const rad = s * 0.17 * k;
      const pts = Array.from({ length: sides }, (_, i) => {
        const t = turn + k * 0.09 + (i / sides) * Math.PI * 2;
        return [cx + Math.cos(t) * rad, cy + Math.sin(t) * rad];
      });
      o += poly(pts, `fill="none" stroke="${k % 2 ? a : b}" stroke-width="3" opacity="${1 - k * 0.11}"`);
    }
    for (let x = 0; x <= W; x += W / 16) o += line(x, 0, x, H, `stroke="${a}" stroke-width="1" opacity="0.1"`);
  } else if (genre === 'trance') {
    for (let k = 0; k < 4; k++) {
      let d = `M -20 ${n(cy - s * 0.5 + k * s * 0.28)}`;
      for (let x = 0; x <= W + 100; x += 200) d += ` Q ${n(x + 100)} ${n(cy - s + k * s * 0.3 + r() * s)} ${n(x + 200)} ${n(cy - s * 0.4 + k * s * 0.26 + r() * s * 0.4)}`;
      o += `<path d="${d}" fill="none" stroke="${k % 2 ? a : b}" stroke-width="${n(14 - k * 3)}" opacity="${0.65 - k * 0.1}"/>`;
    }
    for (let i = 0; i < 24; i++) {
      const t = (i / 24) * Math.PI * 2;
      o += line(cx + Math.cos(t) * s * 0.18, cy + Math.sin(t) * s * 0.18, cx + Math.cos(t) * s * (0.5 + (i % 2) * 0.35), cy + Math.sin(t) * s * (0.5 + (i % 2) * 0.35), `stroke="${C.text}" stroke-width="2" opacity="0.6"`);
    }
    o += circle(cx, cy, s * 0.12, `fill="${C.text}"`);
  } else {
    for (let i = 0; i < 14; i++) {
      const left = i % 2 === 0;
      o += line(left ? W * 0.12 : W * 0.88, H, r() * W, -40 + r() * 120, `stroke="${left ? a : b}" stroke-width="${n(2 + r() * 3)}" opacity="${n(0.35 + r() * 0.5)}"`);
    }
  }
  return glow(o);
}

// Silhouettes and ground for the venue. H is the horizon; everything below stays dark.
function scene(setting, { W, T, H, a, b, r }) {
  const ground = `<rect x="0" y="${n(H)}" width="${W}" height="${n(T - H)}" fill="${BG}"/>`;
  const rim = `stroke="${a}" stroke-width="3" stroke-linejoin="round"`;
  const stars = count => Array.from({ length: count }, () => circle(r() * W, r() * H * 0.8, 0.6 + r() * 1.8, `fill="${C.text}" opacity="${n(0.25 + r() * 0.6)}"`)).join('');
  const ridge = (base, height, steps, fill, attr = rim) => {
    const pts = [[-20, T]];
    for (let i = 0; i <= steps; i++) pts.push([(i / steps) * W, base - (i % 2 ? height * (0.55 + r() * 0.45) : height * r() * 0.25)]);
    pts.push([W + 20, T]);
    return poly(pts, `fill="${fill}" ${attr}`);
  };
  const pine = (x, y, h) => poly([[x, y - h], [x + h * 0.16, y - h * 0.62], [x + h * 0.08, y - h * 0.63], [x + h * 0.24, y - h * 0.3], [x + h * 0.11, y - h * 0.31], [x + h * 0.3, y], [x - h * 0.3, y], [x - h * 0.11, y - h * 0.31], [x - h * 0.24, y - h * 0.3], [x - h * 0.08, y - h * 0.63], [x - h * 0.16, y - h * 0.62]], `fill="${BG}" stroke="${b}" stroke-width="1.5" opacity="0.98"`);
  const forest = () => {
    let o = '';
    for (let x = -10; x < W + 40; x += 34 + r() * 30) {
      const edge = Math.abs(x - W / 2) / (W / 2);
      o += pine(x, H + 14, 40 + edge * 150 + r() * 45);
    }
    return o;
  };
  const water = () => {
    let o = ground;
    for (let i = 0; i < 26; i++) {
      const y = H + 8 + Math.pow(i / 26, 1.6) * (T - H) * 0.6;
      const w = 60 + r() * 260, x = r() * (W - w);
      o += line(x, y, x + w, y, `stroke="${i % 2 ? a : b}" stroke-width="3" stroke-linecap="round" opacity="${n(0.55 * (1 - i / 30))}"`);
    }
    return o + line(0, H, W, H, `stroke="${a}" stroke-width="3"`);
  };
  const skyline = () => {
    let o = '', x = -10;
    while (x < W) {
      const w = 44 + r() * 68, edge = Math.abs(x + w / 2 - W / 2) / (W / 2);
      const h = 40 + edge * 130 + r() * 90;
      o += `<rect x="${n(x)}" y="${n(H - h)}" width="${n(w)}" height="${n(h + 4)}" fill="${BG}" stroke="${a}" stroke-width="2"/>`;
      for (let wy = H - h + 14; wy < H - 12; wy += 18) {
        for (let wx = x + 10; wx < x + w - 12; wx += 16) {
          if (r() < 0.26) o += `<rect x="${n(wx)}" y="${n(wy)}" width="6" height="8" fill="${r() < 0.5 ? b : C.amber}" opacity="0.8"/>`;
        }
      }
      x += w + 3;
    }
    return o;
  };
  const bursts = count => {
    let o = '';
    for (let k = 0; k < count; k++) {
      const x = W * (0.08 + r() * 0.84), y = H * (0.1 + r() * 0.4), rad = 40 + r() * 70, col = [a, b, C.amber][k % 3];
      for (let i = 0; i < 18; i++) {
        const t = (i / 18) * Math.PI * 2;
        o += line(x + Math.cos(t) * rad * 0.35, y + Math.sin(t) * rad * 0.35, x + Math.cos(t) * rad, y + Math.sin(t) * rad, `stroke="${col}" stroke-width="2.5" stroke-linecap="round"`);
        o += circle(x + Math.cos(t) * rad * 1.15, y + Math.sin(t) * rad * 1.15, 2.5, `fill="${col}"`);
      }
    }
    return glow(o);
  };

  switch (setting) {
    case 'city':
      return skyline() + ground + line(0, H, W, H, `stroke="${b}" stroke-width="3"`);
    case 'nye':
      return bursts(5) + skyline() + ground;
    case 'camping': {
      let tents = '';
      for (let i = 0; i < 7; i++) {
        const x = W * (0.06 + i * 0.145) + r() * 40, w = 58 + r() * 34, y = H + 40 + r() * 22, col = [a, b, C.amber][i % 3];
        tents += poly([[x - w, y], [x, y - w * 0.95], [x + w, y]], `fill="${BG}" stroke="${col}" stroke-width="3"`);
        tents += poly([[x - w * 0.22, y], [x, y - w * 0.55], [x + w * 0.22, y]], `fill="${col}" opacity="0.7"`);
      }
      return stars(90) + forest() + ground + tents;
    }
    case 'snow': {
      let flakes = '';
      for (let i = 0; i < 170; i++) flakes += circle(r() * W, r() * T * 0.8, 1 + r() * 3.2, `fill="${C.text}" opacity="${n(0.2 + r() * 0.65)}"`);
      return ridge(H, 230, 8, '#0b1020', `stroke="${C.text}" stroke-width="3" stroke-linejoin="round"`) + ridge(H + 30, 110, 10, BG) + ground.replace(`y="${n(H)}"`, `y="${n(H + 30)}"`) + flakes;
    }
    case 'mountain':
      return stars(110) + ridge(H - 20, 240, 6, '#0d0a1c') + ridge(H + 20, 120, 10, BG, `stroke="${b}" stroke-width="2.5"`) + forest().replace(/opacity="0.98"/g, 'opacity="0.9"');
    case 'canyon': {
      const wall = dir => {
        const x0 = dir < 0 ? -20 : W + 20, at = f => x0 - dir * W * f;
        return poly([[x0, H - 270], [at(0.12), H - 250], [at(0.14), H - 170], [at(0.23), H - 160], [at(0.25), H - 80], [at(0.33), H - 70], [at(0.36), H + 10], [x0, H + 10]], `fill="#0e0816" ${rim}`);
      };
      let river = poly([[W * 0.47, H], [W * 0.53, H], [W * 0.66, T], [W * 0.34, T]], `fill="${b}" opacity="0.18"`);
      return stars(120) + ground + river + wall(-1) + wall(1) + line(W * 0.36, H, W * 0.64, H, `stroke="${a}" stroke-width="3"`);
    }
    case 'desert': {
      const palm = (x, h) => {
        let o = `<path d="M ${n(x)} ${n(H + 30)} q ${n(h * 0.08)} ${n(-h * 0.5)} ${n(h * 0.02)} ${n(-h)}" fill="none" stroke="${a}" stroke-width="6"/>`;
        const tx = x + h * 0.02, ty = H + 30 - h;
        for (const [dx, dy] of [[-0.34, 0.12], [-0.26, -0.12], [-0.05, -0.2], [0.2, -0.16], [0.34, 0.04], [0.24, 0.18]]) o += `<path d="M ${n(tx)} ${n(ty)} q ${n(dx * h * 0.6)} ${n(dy * h - h * 0.14)} ${n(dx * h)} ${n(dy * h)}" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`;
        return o;
      };
      const dune = (y, lift, col) => `<path d="M -20 ${n(y)} Q ${n(W * 0.25)} ${n(y - lift)} ${n(W * 0.55)} ${n(y)} T ${W + 20} ${n(y - lift * 0.4)} V ${T} H -20 Z" fill="${BG}" stroke="${col}" stroke-width="3"/>`;
      return stars(80) + dune(H - 10, 90, b) + palm(W * 0.08, 210) + palm(W * 0.15, 150) + palm(W * 0.9, 190) + dune(H + 40, -50, a);
    }
    case 'beach':
    case 'lake': {
      let far = '';
      if (setting === 'lake') far = ridge(H, 80, 16, '#0b0a18', `stroke="${b}" stroke-width="2"`);
      else {
        for (const [x, h, lean] of [[W * 0.07, 250, 30], [W * 0.15, 175, -22], [W * 0.92, 225, -34]]) {
          far += `<path d="M ${n(x)} ${n(H)} q ${n(lean)} ${n(-h * 0.5)} ${n(lean * 1.3)} ${n(-h)}" fill="none" stroke="${b}" stroke-width="7"/>`;
          const tx = x + lean * 1.3, ty = H - h;
          for (const [dx, dy] of [[-80, 25], [-62, -28], [-8, -46], [52, -34], [82, 16], [50, 44]]) far += `<path d="M ${n(tx)} ${n(ty)} q ${n(dx * 0.55)} ${n(dy - 30)} ${dx} ${dy}" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;
        }
      }
      return stars(60) + water() + far;
    }
    case 'castle': {
      let o = '';
      const towers = [[0.04, 190], [0.13, 130], [0.22, 90], [0.74, 100], [0.83, 145], [0.91, 205]];
      for (const [fx, h] of towers) {
        const x = W * fx, w = 62;
        o += `<rect x="${n(x)}" y="${n(H - h)}" width="${w}" height="${n(h + 6)}" fill="${BG}" stroke="${a}" stroke-width="3"/>`;
        o += poly([[x - 9, H - h], [x + w / 2, H - h - 72], [x + w + 9, H - h]], `fill="${BG}" stroke="${b}" stroke-width="3"`);
        o += `<rect x="${n(x + w / 2 - 6)}" y="${n(H - h + 26)}" width="12" height="24" rx="6" fill="${C.amber}"/>`;
      }
      return stars(90) + o + ground + line(0, H, W, H, `stroke="${a}" stroke-width="3"`);
    }
    case 'halloween': {
      const mx = W * 0.82, my = H * 0.24;
      let o = stars(70) + glow(circle(mx, my, 70, `fill="${C.amber}"`)) + circle(mx + 30, my - 16, 62, `fill="${BG}"`);
      for (let i = 0; i < 7; i++) {
        const x = W * (0.06 + r() * 0.62), y = H * (0.1 + r() * 0.3), s = 12 + r() * 16;
        o += `<path d="M ${n(x - s * 2)} ${n(y)} q ${n(s)} ${n(-s)} ${n(s * 1.6)} 0 q ${n(s * 0.4)} ${n(-s * 0.7)} ${n(s * 0.8)} 0 q ${n(s * 0.6)} ${n(-s)} ${n(s * 1.6)} 0 q ${n(-s)} ${n(-s * 0.2)} ${n(-s * 1.4)} ${n(s * 0.6)} q ${n(-s * 0.6)} ${n(-s * 0.3)} ${n(-s * 1.2)} 0 q ${n(-s * 0.4)} ${n(-s * 0.8)} ${n(-s * 1.4)} ${n(-s * 0.6)} Z" fill="${a}" opacity="0.85"/>`;
      }
      return o + forest() + ground;
    }
    case 'garden': {
      let o = '';
      for (let i = 0; i < 9; i++) {
        const x = W * (0.02 + i * 0.12) + r() * 30, edge = Math.abs(x - W / 2) / (W / 2);
        const h = 40 + edge * 150 + r() * 30, w = 40 + edge * 55, col = [a, b, C.amber][i % 3];
        o += `<rect x="${n(x - w * 0.14)}" y="${n(H - h)}" width="${n(w * 0.28)}" height="${n(h + 8)}" fill="${BG}" stroke="${col}" stroke-width="2.5"/>`;
        o += `<path d="M ${n(x - w)} ${n(H - h)} Q ${n(x)} ${n(H - h - w * 1.5)} ${n(x + w)} ${n(H - h)} Z" fill="${BG}" stroke="${col}" stroke-width="4"/>`;
        for (let k = 0; k < 4; k++) o += circle(x + (r() - 0.5) * w, H - h - 8 - r() * w * 0.45, 3 + r() * 5, `fill="${col}"`);
      }
      return stars(80) + o + ground + line(0, H, W, H, `stroke="${a}" stroke-width="3"`);
    }
  }
}

function crowd({ W, T, r }, top) {
  let o = '';
  for (let x = -10; x < W + 30; x += 24 + r() * 18) {
    const y = top + r() * 26;
    o += circle(x, y, 13 + r() * 6, `fill="#020205"`);
    o += `<rect x="${n(x - 20)}" y="${n(y + 10)}" width="40" height="${n(T - y)}" rx="18" fill="#020205"/>`;
    if (r() < 0.14) o += line(x + 8, y + 16, x + 14 + r() * 20, y - 40 - r() * 20, 'stroke="#020205" stroke-width="10" stroke-linecap="round"');
  }
  return o;
}

// Full background for a W x T image. horizon is a fraction of the height.
function art(item, W, T, horizon) {
  const r = rng(item.id);
  const [a, b] = colorsFor(item, r);
  const genre = genreFor(item);
  const setting = settingFor(item);
  const H = T * horizon;
  const cx = W * [0.5, 0.38, 0.62][Math.floor(r() * 3)];
  const cy = H * (0.4 + r() * 0.08);
  const s = Math.min(W, T) * 0.27;
  const env = { W, T, H, cx, cy, s, a, b, r };
  return `
<defs>
  <radialGradient id="sky" cx="${n(cx / W)}" cy="${n(cy / T)}" r="0.8">
    <stop offset="0" stop-color="${a}" stop-opacity="0.34"/>
    <stop offset="0.5" stop-color="${b}" stop-opacity="0.13"/>
    <stop offset="1" stop-color="${BG}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="orb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${BG}" stop-opacity="0"/><stop offset="0.6" stop-color="${BG}" stop-opacity="0.82"/><stop offset="1" stop-color="${BG}" stop-opacity="0.97"/>
  </linearGradient>
  <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="${W}" height="${T}" fill="${BG}"/>
<rect width="${W}" height="${T}" fill="url(#sky)"/>
${motif(genre, env)}
${scene(setting, env)}
${crowd(env, T * 0.9)}
<rect x="0" y="${n(T * 0.6)}" width="${W}" height="${n(T * 0.4)}" fill="url(#floor)"/>`;
}

// Text as SVG paths, so it renders the same on every machine.
function measure(text, size, spacing) {
  return FONT.getAdvanceWidth(text, size) + spacing * (text.length - 1);
}
function textPath(text, x, y, size, fill, spacing = 0) {
  let cursor = x - measure(text, size, spacing) / 2, d = '';
  for (const ch of text) {
    d += FONT.getPath(ch, cursor, y, size).toPathData(2);
    cursor += FONT.getAdvanceWidth(ch, size) + spacing;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}
function fit(text, size, maxWidth, spacing) {
  while (size > 20 && measure(text, size, spacing) > maxWidth) size -= 2;
  return size;
}
function nameLines(name) {
  const max = 1060;
  if (fit(name, 170, max, 2) >= 118) return [name];
  const words = name.split(' ');
  let best = [name], bestWidth = Infinity;
  for (let i = 1; i < words.length; i++) {
    const lines = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
    const widest = Math.max(...lines.map(l => measure(l, 100, 2)));
    if (widest < bestWidth) { best = lines; bestWidth = widest; }
  }
  return best;
}

function dateLabel(f) {
  if (/no 2027 edition/i.test(f.dates)) return 'NO 2027 EDITION';
  if (f.warning && /hiatus/i.test(f.warning)) return 'ON HIATUS';
  if (f.warning && /shelved/i.test(f.warning)) return 'NO NEW DATES ANNOUNCED';
  if (/TBA|TBD|\(est\)/i.test(f.dates)) return '2027 DATES TBA';
  return f.dates.toUpperCase();
}

function ogText(f) {
  const W = 1200, max = 1060;
  const name = f.name.toUpperCase(), lines = nameLines(name);
  const size = Math.min(...lines.map(l => fit(l, lines.length > 1 ? 132 : 170, max, 2)));
  const loc = f.location.toUpperCase(), date = dateLabel(f);
  const [accent] = colorsFor(f, rng(f.id));
  const dateY = 574, locY = 512;
  let y = 442 - (lines.length - 1) * size * 0.86;
  let o = `<rect width="1200" height="630" fill="${BG}" opacity="0.08"/>
<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BG}" stop-opacity="0"/><stop offset="0.4" stop-color="${BG}" stop-opacity="0.7"/><stop offset="1" stop-color="${BG}" stop-opacity="0.95"/></linearGradient>
<rect y="260" width="1200" height="370" fill="url(#panel)"/>`;
  for (const l of lines) { o += textPath(l, W / 2, y, size, C.text, 2); y += size * 0.86; }
  o += textPath(loc, W / 2, locY, fit(loc, 46, max, 3), accent, 3);
  o += textPath(date, W / 2, dateY, fit(date, 52, max, 4), C.text, 4);
  o += textPath('PLURGASM.COM', W / 2, 46, 30, C.text, 8);
  return o;
}

async function render(out, W, T, body) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${T}" viewBox="0 0 ${W} ${T}">${body}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 84 }).toFile(out);
  console.log('made', path.relative(ROOT, out).replace(/\\/g, '/'), Math.round(fs.statSync(out).size / 1024) + ' KB');
}

const local = p => (p || '').replace(/^\//, '');

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const ids = args.filter(x => !x.startsWith('--'));
  const events = DATA.events || [];
  const unknown = ids.filter(id => !DATA.festivals.some(f => f.id === id) && !events.some(e => e.id === id));
  if (unknown.length) throw new Error('Unknown id: ' + unknown.join(', '));
  const wanted = item => !ids.length || ids.includes(item.id);
  const needsFile = out => force || !fs.existsSync(out);

  for (const f of DATA.festivals.filter(wanted)) {
    const cardName = `${CARD_NAME[f.id] || f.id}.webp`;
    const cardRel = `images/festivals/${cardName}`;
    const usesArt = !f.image || /^https?:/.test(f.image) || (local(f.image) === cardRel && !KEEP.has(cardName));
    const card = file(cardRel), og = file('images', 'og', `${f.id}.webp`);
    if (usesArt && !KEEP.has(cardName) && needsFile(card)) await render(card, 1200, 750, art(f, 1200, 750, 0.66));
    if ((usesArt || f.detailPage) && needsFile(og)) await render(og, 1200, 630, art(f, 1200, 630, 0.54) + ogText(f));
  }
  for (const e of events.filter(wanted)) {
    const rel = `images/events/${e.id}.webp`;
    if (e.image && local(e.image) !== rel) continue;
    if (needsFile(file(rel))) await render(file(rel), 1080, 1080, art(e, 1080, 1080, 0.68));
  }
}

module.exports = { art, textPath, fit, render };
if (require.main === module) main().catch(err => { console.error(err.message); process.exit(1); });
