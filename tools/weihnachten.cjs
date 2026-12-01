/*
 * Weihnachtsbalken: erzeugt die Grafiken in public/assets/img/weihnachten/
 *   - girlande.svg      Tannengirlande, nahtlos wiederholbar (Praxisblau, Himmelblau)
 *   - <anhaenger>.svg   Anhänger mit Schleife: glocke, geschenk, schneeflocke,
 *                       tanne, kugel, zahn, stern, socke, kugel-klein
 *   - flocke.svg        Schneeflocke für den Schneefall
 *
 * Aufruf: node tools/weihnachten.cjs
 * Alle Formen sind eigene Zeichnungen. Farben = Tokens aus main.css.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const BLUE = '#0087cb';   // --c-blue
const SKY = '#a3cbeb';    // --c-sky
const WHITE = '#ffffff';

const OUT = path.join(__dirname, '..', 'public', 'assets', 'img', 'weihnachten');
fs.mkdirSync(OUT, { recursive: true });

const r = (n) => Math.round(n * 100) / 100;
const r1 = (n) => Math.round(n * 10) / 10; // Girlande: eine Nachkommastelle genügt

function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;
}

/* Schleife: zwei Schlaufen und zwei Enden um den Knoten (c, y), Faden von oben */
function bow(c, y, s = 1) {
  const L = (dx) => r(c + dx * s);
  const Y = (dy) => r(y + dy * s);
  return `<path d="M${c} 0V${y}" fill="none" stroke="${BLUE}" stroke-width="${r(1.6 * s)}"/>` +
    `<g fill="none" stroke="${BLUE}" stroke-width="${r(2.4 * s)}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M${c} ${y}C${L(-3)} ${Y(-6)} ${L(-11)} ${Y(-7.5)} ${L(-11)} ${Y(-2)}C${L(-11)} ${Y(3)} ${L(-4)} ${Y(2.5)} ${c} ${y}Z"/>` +
    `<path d="M${c} ${y}C${L(3)} ${Y(-6)} ${L(11)} ${Y(-7.5)} ${L(11)} ${Y(-2)}C${L(11)} ${Y(3)} ${L(4)} ${Y(2.5)} ${c} ${y}Z"/>` +
    `<path d="M${c} ${y}L${L(-5)} ${Y(8)}M${c} ${y}L${L(5)} ${Y(8)}"/></g>` +
    `<circle cx="${c}" cy="${y}" r="${r(2.4 * s)}" fill="${BLUE}"/>`;
}

/* Fünfzackiger Stern */
function starPath(cx, cy, R, ri) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rr = i % 2 ? ri : R;
    pts.push(`${r(cx + rr * Math.cos(a))} ${r(cy + rr * Math.sin(a))}`);
  }
  return `M${pts.join('L')}Z`;
}

const TOOTH = 'M32 20.5C29 18 25.5 17 23 17.5C18.5 18.5 17.5 23 18.2 27.5C19 32 21 35 21.8 39C22.5 43 23 47.4 25.5 47.2C28 47 28.5 43 29.3 40.5C30 38.3 31 37.5 32 37.5C33 37.5 34 38.3 34.7 40.5C35.5 43 36 47 38.5 47.2C41 47.4 41.5 43 42.2 39C43 35 45 32 45.8 27.5C46.5 23 45.5 18.5 41 17.5C38.5 17 35 18 32 20.5Z';

const ornaments = {
  /* Glocke mit Klöppel */
  glocke: svg(60, 80,
    `<path d="M30 9V18" stroke="${BLUE}" stroke-width="2"/>` +
    `<path d="M30 17c-9 0-14 6.5-14 16v8c0 8-3.5 13-9 17.5h46c-5.5-4.5-9-9.5-9-17.5v-8c0-9.5-5-16-14-16z" fill="${BLUE}"/>` +
    `<rect x="4" y="57" width="52" height="6.5" rx="3.25" fill="${BLUE}"/>` +
    `<circle cx="30" cy="69" r="5.5" fill="${BLUE}"/>` +
    `<path d="M21.5 38c0-6.5 2.5-11 6.5-12.5" fill="none" stroke="${WHITE}" stroke-width="2.6" stroke-linecap="round"/>` +
    bow(30, 9)),

  /* Geschenk: Deckel und Paket, Band als weiße Aussparung, Schleife oben */
  geschenk: svg(64, 80,
    `<rect x="7" y="24" width="50" height="13" rx="1.5" fill="${BLUE}"/>` +
    `<rect x="11" y="39" width="42" height="35" rx="1.5" fill="${BLUE}"/>` +
    `<rect x="29.5" y="24" width="5" height="50" fill="${WHITE}"/>` +
    `<path d="M32 0V22" stroke="${BLUE}" stroke-width="1.6"/>` +
    `<g fill="none" stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M32 21C27 10 15 9 15.5 16C16 21.5 25 22.5 32 21Z"/><path d="M32 21C37 10 49 9 48.5 16C48 21.5 39 22.5 32 21Z"/></g>` +
    `<circle cx="32" cy="20.5" r="3" fill="${BLUE}"/>`),

  /* Schneeflocke: sechs Arme mit je zwei Zweigpaaren */
  schneeflocke: (() => {
    const cx = 32, cy = 50, R = 25;
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 3;
      const ex = cx + R * Math.cos(a), ey = cy + R * Math.sin(a);
      d += `M${cx} ${cy}L${r(ex)} ${r(ey)}`;
      [[0.5, 8.5], [0.78, 5.5]].forEach(([f, len]) => {
        const bx = cx + R * f * Math.cos(a), by = cy + R * f * Math.sin(a);
        [-1, 1].forEach((sg) => {
          const b = a + sg * Math.PI / 4;
          d += `M${r(bx)} ${r(by)}L${r(bx + len * Math.cos(b))} ${r(by + len * Math.sin(b))}`;
        });
      });
    }
    return svg(64, 84,
      `<path d="M32 9V25" stroke="${BLUE}" stroke-width="2"/>` +
      `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="3.6" stroke-linecap="round"/>` +
      `<circle cx="${cx}" cy="${cy}" r="5" fill="${BLUE}"/><circle cx="${cx}" cy="${cy}" r="2" fill="${WHITE}"/>` +
      bow(32, 9));
  })(),

  /* Tannenbaum: drei Etagen und Stamm */
  tanne: svg(60, 84,
    `<path d="M30 9V18" stroke="${BLUE}" stroke-width="2"/>` +
    `<path d="M30 16L17.5 36Q30 32.5 42.5 36Z" fill="${BLUE}"/>` +
    `<path d="M30 27L12.5 52Q30 47.5 47.5 52Z" fill="${BLUE}"/>` +
    `<path d="M30 40L7 69Q30 63.5 53 69Z" fill="${BLUE}"/>` +
    `<rect x="26" y="66" width="8" height="10" rx="1.2" fill="${BLUE}"/>` +
    bow(30, 9)),

  /* Kugel mit Punktring und Stern */
  kugel: svg(64, 84,
    `<path d="M32 9V20" stroke="${BLUE}" stroke-width="2"/>` +
    `<rect x="26" y="19" width="12" height="7" rx="1.5" fill="${BLUE}"/>` +
    `<circle cx="32" cy="52" r="26" fill="${BLUE}"/>` +
    `<circle cx="32" cy="52" r="21.5" fill="none" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="0 5.2"/>` +
    `<path d="${starPath(32, 53, 9.5, 4)}" fill="${WHITE}"/>` +
    `<path d="M14.5 44c2-6.5 6.5-11 12.5-12.8" fill="none" stroke="${WHITE}" stroke-width="2.6" stroke-linecap="round" opacity=".45"/>` +
    bow(32, 9)),

  /* Zahn mit Glanz (Zahnform wie bei den Leistungs-Icons) */
  zahn: svg(60, 84,
    `<path d="M30 9V26" stroke="${BLUE}" stroke-width="2"/>` +
    `<path d="${TOOTH}" fill="${BLUE}" transform="translate(30 19) scale(1.55) translate(-32 -17)"/>` +
    `<path d="M15.8 34.5c-.5-5.6 2-9.6 7.2-11.2" fill="none" stroke="${WHITE}" stroke-width="2.6" stroke-linecap="round"/>` +
    bow(30, 9)),

  /* Stern mit innerer Kontur */
  stern: svg(64, 84,
    `<path d="M32 9V21" stroke="${BLUE}" stroke-width="2"/>` +
    `<path d="${starPath(32, 50, 29, 12.5)}" fill="${BLUE}"/>` +
    `<path d="${starPath(32, 50.5, 20, 8.6)}" fill="none" stroke="${WHITE}" stroke-width="2" stroke-linejoin="round"/>` +
    bow(32, 9)),

  /* Weihnachtssocke mit Bündchen, Spitze nach links */
  socke: svg(56, 84,
    `<path d="M28 9V21" stroke="${BLUE}" stroke-width="2"/>` +
    `<rect x="15" y="20" width="26" height="11" rx="2.5" fill="${BLUE}"/>` +
    `<path d="M18 25.5h20" stroke="${WHITE}" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 4.5"/>` +
    `<path d="M17.5 33H38.5V60C38.5 69 33 74.5 25.5 75.5L13.5 77C8 77.6 4.8 74 5.4 70C6 66.3 9 64.4 12.5 63.8L17.5 62.8Z" fill="${BLUE}"/>` +
    `<path d="M33.5 38v14" stroke="${WHITE}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>` +
    bow(28, 9)),

  /* Kleine Kugel mit Zickzackband */
  'kugel-klein': svg(56, 84,
    `<path d="M28 9V20" stroke="${BLUE}" stroke-width="2"/>` +
    `<rect x="22.5" y="19" width="11" height="7" rx="1.5" fill="${BLUE}"/>` +
    `<circle cx="28" cy="51" r="24" fill="${BLUE}"/>` +
    `<path d="M5.5 48l5.6 5 5.6-5 5.6 5 5.6-5 5.6 5 5.6-5 5.6 5 5.6-5" fill="none" stroke="${WHITE}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M13 41c2-6 6.5-10 12-11.5" fill="none" stroke="${WHITE}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>` +
    bow(28, 9)),
};

/* Schneeflocke für den Schneefall: weiß, darunter eine zarte himmelblaue
   Kontur, damit sie auch auf Weiß zu sehen ist */
ornaments.flocke = (() => {
  const c = 12, R = 9.5;
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 3;
    d += `M${c} ${c}L${r(c + R * Math.cos(a))} ${r(c + R * Math.sin(a))}`;
    const bx = c + R * 0.58 * Math.cos(a), by = c + R * 0.58 * Math.sin(a);
    [-1, 1].forEach((sg) => {
      const b = a + sg * Math.PI / 4;
      d += `M${r(bx)} ${r(by)}L${r(bx + 3.4 * Math.cos(b))} ${r(by + 3.4 * Math.sin(b))}`;
    });
  }
  return svg(24, 24,
    `<path d="${d}" fill="none" stroke="${SKY}" stroke-width="4.4" stroke-linecap="round" opacity=".85"/>` +
    `<path d="${d}" fill="none" stroke="${WHITE}" stroke-width="1.9" stroke-linecap="round"/>`);
})();

for (const [name, content] of Object.entries(ornaments)) {
  fs.writeFileSync(path.join(OUT, `${name}.svg`), content);
}

/* ---------------------------------------------------------------------
 * Tannengirlande: Band oben, darunter Zweige mit Nadeln. Kachel 480 × 64,
 * nahtlos: jeder Zweig wird zusätzlich um ± 480 versetzt gezeichnet.
 * Hintere Lage Himmelblau (Tiefe), vordere Lage Praxisblau.
 * ------------------------------------------------------------------ */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function branch(rand, x0, y0, len, angle) {
  // Stiel als leicht gebogene Linie, Nadeln paarweise schräg nach außen und unten
  const pts = [];
  const steps = Math.max(5, Math.round(len / 1.9));
  const bend = (rand() - 0.5) * 0.5;
  let x = x0, y = y0, a = angle;
  pts.push([x, y]);
  for (let i = 1; i <= steps; i++) {
    a += bend / steps;
    x += Math.cos(a) * (len / steps);
    y += Math.sin(a) * (len / steps);
    pts.push([x, y]);
  }
  let stem = `M${r1(pts[0][0])} ${r1(pts[0][1])}` + pts.slice(1).map(([px, py]) => `L${r1(px)} ${r1(py)}`).join('');
  let needles = '';
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i];
    const t = i / pts.length;
    const nl = 9 * (1 - t * 0.5) * (0.85 + rand() * 0.3);
    const da = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    [-1, 1].forEach((sg) => {
      const b = da + sg * (0.95 + rand() * 0.2);
      needles += `M${r1(px)} ${r1(py)}L${r1(px + Math.cos(b) * nl)} ${r1(py + Math.sin(b) * nl)}`;
    });
  }
  const [tx, ty] = pts[pts.length - 1];
  needles += `M${r1(tx)} ${r1(ty)}L${r1(tx + Math.cos(a) * 3.5)} ${r1(ty + Math.sin(a) * 3.5)}`;
  return stem + needles;
}

const TILE = 480;
function garlandLayer(seed, count, yBase, lenMin, lenMax) {
  const rand = rng(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = (i + rand() * 0.8) * (TILE / count);
    const y = yBase + rand() * 4;
    const len = lenMin + rand() * (lenMax - lenMin);
    const angle = Math.PI / 2 + (rand() - 0.5) * 1.9; // nach unten, bis gut 50° zur Seite
    const b = branch(rng(seed * 31 + i), x, y, len, angle);
    d += b;
    // nahtlos: Kopien links und rechts
    if (x < 60) d += branch(rng(seed * 31 + i), x + TILE, y, len, angle);
    if (x > TILE - 60) d += branch(rng(seed * 31 + i), x - TILE, y, len, angle);
  }
  return d;
}

const back = garlandLayer(7, 44, 9, 16, 40);
const front = garlandLayer(23, 38, 10, 14, 52);
const band = 'M0 0H480V14C460 18 440 12 420 16C400 19.5 380 13 360 16C340 19 320 12.5 300 16C280 19.5 260 13 240 14C220 18 200 12 180 16C160 19.5 140 13 120 16C100 19 80 12.5 60 16C40 19.5 20 13 0 14Z';
fs.writeFileSync(path.join(OUT, 'girlande.svg'), svg(TILE, 64,
  `<path d="${back}" fill="none" stroke="${SKY}" stroke-width="1.7" stroke-linecap="round"/>` +
  `<path d="${front}" fill="none" stroke="${BLUE}" stroke-width="1.7" stroke-linecap="round"/>` +
  `<path d="${band}" fill="${BLUE}"/>`));

console.log('Weihnachtsgrafiken in', path.relative(process.cwd(), OUT));
