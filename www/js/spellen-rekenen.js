"use strict";
/* Uilenschool – Spelletjes: registratie en rekenen */
/* =====================================================================
   Spelletjes – registratie
   G(id, gebied, icoon, naam, domein, {KLAS: [doel, params niveau 1, params niveau 2, decreetcode]}, make)
   make(p, L, g) → { text, say?, stage, cols, options:[{html, correct}], right?, tx? }
   ===================================================================== */
const GAMES = [];
function G(id, area, ico, name, tag, grades, make) { GAMES.push({ id, area, ico, name, tag, grades, make }); }

/* ============================ REKENEN ============================ */

G('tellen', 'wis', '🔢', 'Tellen', 'Getallen', {
  K1: ['Hoeveelheden tot 3 (niveau 1) of 5 (niveau 2) tellen.', { max: 3 }, { max: 5 }],
  K2: ['Hoeveelheden tot 5 (niveau 1) of 8 (niveau 2) tellen en het cijfer kiezen.', { max: 5 }, { max: 8 }],
  K3: ['Hoeveelheden tot 6 (niveau 1) of 10 (niveau 2) tellen en koppelen aan het cijfer.', { max: 6 }, { max: 10 }, '2.1.12']
}, p => {
  const n = 1 + rnd(p.max), it = pick(ITEMS);
  return { text: `Hoeveel ${it.pl} zie je?`, stage: pile(it.e, n), cols: 3,
    options: mkOpts(n, shuffle([n - 1, n + 1, n + 2, n - 2]), 2, numOpt, 1), right: `Ja! ${cap(qty(n, it))}.`,
    tap: { e: it.e, n, max: Math.min(12, Math.max(n + 2, p.max + 2)), text: `Tik op ${qty(n, it)}. Tik daarna op klaar.` } };
});

G('getalbeelden', 'wis', '🎲', 'Getalbeelden', 'Getallen', {
  K2: ['Een getal koppelen aan een getalbeeld in het tienveld, tot 3 (niveau 1) of 5 (niveau 2).', { max: 3 }, { max: 5 }],
  K3: ['Aantallen tot 5 herkennen zonder te tellen (niveau 1), getalbeelden tot 10 (niveau 2).', { max: 5 }, { max: 10 }, '2.1.9']
}, p => {
  const n = 1 + rnd(p.max);
  return { text: `Waar zie je ${N[n]}?`, stage: p.noDigit ? '' : `<div class="bignum">${n}</div>`, cols: p.k === 3 ? 2 : 3,
    options: mkOpts(n, shuffle([n - 1, n + 1, n + 2, n - 2]), p.k || 2, tenframe, 1) };
});

G('meerminder', 'wis', '⚖️', 'Meer of minder', 'Getallen', {
  K1: ['Zien waar er meer zijn (niveau 1), en waar er minder zijn (niveau 2), tot 5.', { max: 5, minD: 2, ask: ['meer'] }, { max: 5, minD: 2, ask: ['meer', 'minder'] }],
  K2: ['Hoeveelheden vergelijken tot 6 (niveau 1) of 8 (niveau 2).', { max: 6, minD: 2, ask: ['meer', 'minder'] }, { max: 8, minD: 1, ask: ['meer', 'minder'] }],
  K3: ['Hoeveelheden tot 10 vergelijken, ook met een klein verschil (niveau 2).', { max: 8, minD: 2, ask: ['meer', 'minder'] }, { max: 10, minD: 1, ask: ['meer', 'minder'] }, '2.1']
}, p => {
  const it = pick(ITEMS); let a, b;
  do { a = 1 + rnd(p.max); b = 1 + rnd(p.max); } while (Math.abs(a - b) < p.minD);
  const w = pick(p.ask), ans = w === 'meer' ? Math.max(a, b) : Math.min(a, b);
  return { text: `Waar zijn er ${w} ${it.pl}?`, stage: '', cols: 2,
    options: [a, b].map(x => ({ html: pile(it.e, x, 'small'), correct: x === ans })) };
});

G('erbij', 'wis', '➕', 'Erbij en eraf', 'Bewerkingen', {
  K2: ['Er komt één bij (niveau 1) of er komt één bij / gaat één weg (niveau 2), tot 5.', { max: 5, k: 1, ops: ['+'] }, { max: 5, k: 1, ops: ['+', '-'] }],
  K3: ['Erbij en eraf tot 6 (niveau 1) en tot 10 met maximaal drie (niveau 2).', { max: 6, k: 1, ops: ['+', '-'] }, { max: 10, k: 3, ops: ['+', '-'] }, '2.2.2']
}, p => {
  const it = pick(ITEMS), k = 1 + rnd(p.k), plus = pick(p.ops) === '+';
  const n = plus ? 1 + rnd(p.max - k) : k + 1 + rnd(p.max - k), res = plus ? n + k : n - k;
  let text, stage;
  if (plus) {
    text = `${isAre(n)} ${qty(n, it)}. Er ${k === 1 ? 'komt' : 'komen'} er ${N[k]} bij. Hoeveel zijn het er nu?`;
    stage = pile(it.e, n) + '<span class="sign">➕</span>' + pile(it.e, k, '', () => 'new');
  } else {
    text = `Er zijn ${qty(n, it)}. Er ${k === 1 ? 'gaat' : 'gaan'} er ${N[k]} weg. Hoeveel blijven er over?`;
    stage = pile(it.e, n, '', i => i >= n - k ? 'gone' : '');
  }
  return { text, stage, cols: 3, options: mkOpts(res, shuffle([res - 1, res + 1, res + 2, n]), 2, numOpt, 1), right: `Ja! ${cap(qty(res, it))}.` };
});

G('getallenrij', 'wis', '🚂', 'Getallentrein', 'Getallen', {
  K3: ['Telrij: welk getal komt na een getal tot 10 (niveau 1), voor of na tot 20 (niveau 2).', { lo: 1, hi: 10, steps: [1], dir: 'na' }, { lo: 0, hi: 20, steps: [1], dir: 'mix' }, '2.1.1, 2.1.10'],
  L1: ['Telrij tot 20: verder- en terugtellen (niveau 1), tellen met sprongen van 2 (niveau 2).', { lo: 0, hi: 20, steps: [1], dir: 'mix' }, { lo: 0, hi: 20, steps: [2], dir: 'mix' }],
  L2: ['Getallen tot 100 ordenen: per 1 en per 10 (niveau 1), sprongen van 2, 5 en 10 (niveau 2).', { lo: 0, hi: 100, steps: [1, 10] }, { lo: 0, hi: 100, steps: [2, 5, 10] }],
  L3: ['Getallen tot 1000: sprongen van 10 en 100 (niveau 1), van 5, 25 en 50 (niveau 2).', { lo: 0, hi: 1000, steps: [10, 100] }, { lo: 0, hi: 1000, steps: [5, 25, 50] }],
  L4: ['Getallen tot 10 000 ordenen (niveau 1); kommagetallen tot op 1 honderdste (niveau 2).', { lo: 0, hi: 10000, steps: [100, 1000, 250] }, { lo: 0, hi: 10, steps: [0.1, 0.01, 0.05] }, '2.1.7, 2.1.19'],
  L5: ['Negatieve getallen (niveau 1) en reeksen kommagetallen (niveau 2).', { lo: -10, hi: 10, steps: [1, 2] }, { lo: 0, hi: 10, steps: [0.25, 0.05, 0.2] }],
  L6: ['Negatieve getallen tot −20 (niveau 1); kommagetallen tot op 1 duizendste (niveau 2).', { lo: -20, hi: 20, steps: [3, 4, 5] }, { lo: 0, hi: 2, steps: [0.001, 0.005, 0.01] }, '2.1.8, 2.1.18']
}, (p, L, g) => {
  const step = pick(p.steps), cnt = g.read < 2 ? 3 : 4, span = step * (cnt - 1);
  const room = Math.floor((p.hi - p.lo - span) / step + 1e-9);
  const a = r3(p.lo + rnd(room + 1) * step);
  const seq = Array.from({ length: cnt }, (_, i) => r3(a + i * step));
  const qi = p.dir === 'na' ? cnt - 1 : (g.read < 2 ? pick([0, cnt - 1]) : rnd(cnt));
  const ans = seq[qi];
  let text;
  if (g.read < 2) text = qi === cnt - 1 ? `Welk getal komt na ${nw(seq[qi - 1])}?` : `Welk getal komt vóór ${nw(seq[1])}?`;
  else text = 'Welk getal hoort op de plaats van het vraagteken?';
  const stage = '<div class="seq"><span class="card">🚂</span>' + seq.map((v, i) => `<span class="card ${i === qi ? 'q' : ''}">${i === qi ? '?' : fmt(v)}</span>`).join('') + '</div>';
  const c = shuffle([r3(ans + step), r3(ans - step), r3(ans + 2 * step), r3(ans + (step < 1 ? step * 10 : 1)), r3(ans - (step < 1 ? step / 10 : 1))]);
  return { text, stage, cols: 3, options: mkOpts(ans, c, 2, numOpt, Math.min(0, p.lo)) };
});

/* hoofdrekenen */
const SUMS = {
  p10() { const plus = Math.random() < .5; if (plus) { const a = rint(1, 9), b = rint(1, 10 - a); return [a, '+', b]; } const a = rint(2, 10), b = rint(1, a); return [a, '-', b]; },
  p20nb() { const plus = Math.random() < .5, e = rint(1, 8); if (plus) { const b = rint(1, 9 - e); return [10 + e, '+', b]; } const b = rint(1, e); return [10 + e, '-', b]; },
  p20b() { const plus = Math.random() < .5; if (plus) { const a = rint(5, 9), b = rint(11 - a, 9); return [a, '+', b]; } const a = rint(11, 18), b = rint(a - 9, 9); return a - b < 10 && (a % 10) < b ? [a, '-', b] : [13, '-', 5]; },
  p100te() { const r = rnd(3); if (r === 0) { const a = rint(11, 89), b = rint(2, 9); return [a, '+', b]; } if (r === 1) { const a = rint(20, 99), b = rint(2, 9); return [a, '-', b]; } const a = rint(10, 79), b = 10 * rint(1, Math.floor((99 - a) / 10)); return [a, '+', b]; },
  p100tete() { if (Math.random() < .5) { const a = rint(12, 70), b = rint(11, 99 - a); return [a, '+', b]; } const a = rint(40, 99), b = rint(11, a - 10); return [a, '-', b]; },
  p1000() { const r = rnd(3); if (r === 0) { const a = rint(10, 89) * 10, b = rint(1, 99 - a / 10) * 10; return [a, '+', b]; } if (r === 1) { const a = rint(20, 99) * 10, b = rint(1, a / 10 - 1) * 10; return [a, '-', b]; } const a = rint(100, 899), b = 100 * rint(1, Math.floor((999 - a) / 100)); return [a, '+', b]; },
  handig() { const r = rnd(3); if (r === 0) { const a = rint(2, 8) * 100 - pick([1, 2]), b = rint(1, 9) * 50; return [a, '+', b]; } if (r === 1) { const b = rint(101, 899); return [1000, '-', b]; } const a = rint(20, 90) * 100, b = rint(1, 9) * 100 + 99; return [a + b > 9999 ? 5000 : a, '+', b]; },
  dec2() { const a = r3(rint(100, 899) / 100), b = r3(rint(11, 99) / (Math.random() < .5 ? 10 : 100)); return Math.random() < .5 ? [a, '+', b] : (a > b ? [a, '-', b] : [b, '-', a]); },
  x10() { const f = pick([10, 100, 1000]), a = r3(rint(11, 999) / pick([10, 100])); return Math.random() < .5 ? [a, '×', f] : [r3(a * 10), ':', pick([10, 100])]; },
  mul() { const a = rint(12, 49), b = rint(3, 9); return Math.random() < .6 ? [a, '×', b] : [a * b, ':', b]; },
  spec() { const r = rnd(6); if (r === 0) { const a = 4 * rint(3, 40); return [a, '×', 25]; } if (r === 1) { const a = 2 * rint(3, 50); return [a, '×', 0.5]; }
    if (r === 2) { const a = rint(11, 99); return [a, ':', 0.5]; } if (r === 3) { const a = rint(12, 60); return [a, '×', 50]; }
    if (r === 4) { const a = r3(rint(11, 999) / 10); return [a, '×', 0.1]; } const a = rint(12, 30); return [a, '×', pick([4, 8])]; },
  decmul() { const b = pick([0.2, 0.4, 0.5, 0.25, 1.5, 2.5]), k = rint(2, 40), a = r3(rint(11, 99) / 10); return Math.random() < .5 ? [a, '×', b] : [r3(k * b), ':', b]; },
  dec3() { const a = r3(rint(1000, 9999) / 1000), b = r3(rint(1, 999) / 1000); return Math.random() < .5 ? [a, '+', b] : [a, '-', b]; }
};
const OPW = { '+': 'plus', '-': 'min', '×': 'maal', ':': 'gedeeld door' };
const calc = (a, o, b) => r3(o === '+' ? a + b : o === '-' ? a - b : o === '×' ? a * b : a / b);
G('sommen', 'wis', '🧮', 'Hoofdrekenen', 'Bewerkingen', {
  L1: ['Optellen en aftrekken tot 10 (niveau 1) en tot 20 zonder brug (niveau 2).', { g: 'p10' }, { g: 'p20nb' }],
  L2: ['Optellen en aftrekken tot 20 met brug (niveau 1) en tot 100 (niveau 2).', { g: 'p20b' }, { g: 'p100te' }, '2.2.16'],
  L3: ['Hoofdrekenen tot 100 (niveau 1) en met tientallen en honderdtallen tot 1000 (niveau 2).', { g: 'p100tete' }, { g: 'p1000' }, '2.2.18'],
  L4: ['Handig rekenen tot 1000 en 10 000 (niveau 1); kommagetallen tot op 1 honderdste optellen en aftrekken (niveau 2).', { g: 'handig' }, { g: 'dec2' }, '2.2.19–2.2.22'],
  L5: ['Vermenigvuldigen en delen met 10, 100, 1000 (niveau 1); TE × E en delen (niveau 2).', { g: 'x10' }, { g: 'mul' }],
  L6: ['Handig rekenen met 0,1 – 0,5 – 4 – 8 – 25 – 50 (niveau 1); kommagetallen tot op 1 duizendste (niveau 2).', { g: 'spec' }, { g: 'dec3' }, '2.2.6–2.2.9']
}, p => {
  const [a, o, b] = SUMS[p.g](), ans = calc(a, o, b);
  const c = ['×', ':'].includes(o) ? [r3(ans * 10), r3(ans / 10), r3(ans + b), ans + 1, ans - 1] : [ans + 1, ans - 1, ans + 10, ans - 10, r3(ans + 0.1), r3(ans - 0.01)];
  return { text: `Hoeveel is ${spk(a)} ${OPW[o]} ${spk(b)}?`, stage: expr(`${fmt(a)} ${o === '-' ? '−' : o} ${fmt(b)} = <span class="q">?</span>`), cols: 3,
    options: mkOpts(ans, (Number.isInteger(ans) ? c.filter(Number.isInteger) : shuffle(c)), 2) };
});

G('splitsen', 'wis', '🏠', 'Splitshuis', 'Getallen', {
  L1: ['Getallen splitsen tot 6 (niveau 1) en tot 10 (niveau 2).', { max: 6 }, { max: 10 }],
  L2: ['Splitsingen tot 10 paraat (niveau 1) en tot 20 (niveau 2).', { max: 10 }, { max: 20 }, '2.1.1']
}, p => {
  const n = p.tens ? 10 * rint(3, 10) : p.max === 20 ? rint(11, 20) : rint(2, p.max), a = p.tens ? 10 * rint(1, n / 10 - 1) : rint(0, n), ans = n - a;
  const roof = `<svg viewBox="0 0 220 200" class="svgm"><polygon points="110,6 214,80 6,80" fill="#ff7a59" stroke="#3a2e28" stroke-width="4"/><text x="110" y="66" text-anchor="middle" font-size="42" font-weight="800" fill="#fff">${n}</text>
    <rect x="16" y="80" width="94" height="110" fill="#fff" stroke="#3a2e28" stroke-width="4"/><rect x="110" y="80" width="94" height="110" fill="#fff" stroke="#3a2e28" stroke-width="4"/>
    <text x="63" y="152" text-anchor="middle" font-size="48" font-weight="800" fill="#3a2e28">${a}</text><text x="157" y="152" text-anchor="middle" font-size="48" font-weight="800" fill="#ff7a59">?</text></svg>`;
  return { text: `${cap(nw(n))} is ${nw(a)} en hoeveel?`, stage: roof, cols: 3, options: mkOpts(ans, shuffle(p.tens ? [ans + 10, ans - 10, ans + 1, a] : [ans + 1, ans - 1, ans + 2, a]), 2) };
});

G('tafels', 'wis', '✖️', 'Tafels', 'Bewerkingen', {
  L2: ['Maaltafels van 2, 5 en 10 (niveau 1); ook 3 en 4 en deeltafels (niveau 2).', { t: [2, 5, 10], ops: ['×'] }, { t: [2, 3, 4, 5, 10], ops: ['×', ':'] }],
  L3: ['Alle maaltafels van 1 tot 10 (niveau 1), ook de deeltafels (niveau 2).', { t: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ops: ['×'] }, { t: [2, 3, 4, 5, 6, 7, 8, 9, 10], ops: ['×', ':'] }],
  L4: ['Maal- en deeltafels van 1 tot 10 paraat (niveau 1); ontbrekende factor zoeken (niveau 2).', { t: [3, 4, 6, 7, 8, 9], ops: ['×', ':'] }, { t: [3, 4, 6, 7, 8, 9], ops: ['?'] }, '2.2.17']
}, p => {
  const a = pick(p.t), b = rint(1, 10), o = pick(p.ops);
  if (o === '×') {
    const [x, y] = Math.random() < .5 ? [a, b] : [b, a], ans = a * b;
    return { text: `Hoeveel is ${nw(x)} maal ${nw(y)}?`, stage: expr(`${x} × ${y} = <span class="q">?</span>`), cols: 3, options: mkOpts(ans, shuffle([(b + 1) * a, (b - 1) * a, ans + 1, ans - 1, ans + 10]), 2, numOpt, 1) };
  }
  if (o === ':') {
    const c = a * b;
    return { text: `Hoeveel is ${nw(c)} gedeeld door ${nw(a)}?`, stage: expr(`${c} : ${a} = <span class="q">?</span>`), cols: 3, options: mkOpts(b, shuffle([b + 1, b - 1, b + 2, a]), 2, numOpt, 1) };
  }
  const c = a * b;
  return { text: `Welk getal maal ${nw(a)} is ${nw(c)}?`, stage: expr(`<span class="q">?</span> × ${a} = ${c}`), cols: 3, options: mkOpts(b, shuffle([b + 1, b - 1, b + 2, c - a]), 2, numOpt, 1) };
});

G('klok', 'wis', '🕒', 'Klok kijken', 'Meten: tijd', {
  L1: ['Hele uren (niveau 1) en halve uren (niveau 2) op de klok.', { mode: 'pick', ms: [0] }, { mode: 'pick', ms: [0, 30] }],
  L2: ['Halve uren en kwartieren (niveau 1), per vijf minuten (niveau 2).', { mode: 'pick', ms: [0, 15, 30, 45] }, { mode: 'pick', ms: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] }],
  L3: ['De klok aflezen per vijf minuten (niveau 1) en tot op één minuut (niveau 2).', { mode: 'words', step: 5 }, { mode: 'words', step: 1 }],
  L4: ['Analoge en digitale klok tot op één minuut, 24-uursnotatie (niveau 1); tijdsduur berekenen (niveau 2).', { mode: 'dig' }, { mode: 'later' }, '2.3.37']
}, (p, L, g) => {
  const tk = (h, m) => `${h}:${m}`, parse = s => s.split(':').map(Number);
  if (p.mode === 'pick') {
    const h = rint(1, 12), m = pick(p.ms), ms = p.ms.length > 1 ? p.ms : [0];
    const c = shuffle([tk(h % 12 + 1, m), tk(h, pick(ms.filter(x => x !== m)) ?? m), tk((h + 5) % 12 + 1, m), tk(m === 0 ? 12 : Math.max(1, Math.round(m / 5)), h * 5 % 60)].filter(s => { const [a, b] = parse(s); return ms.includes(b) && a >= 1 && a <= 12; }));
    return { text: `Waar is het ${timeWords(h, m)}?`, stage: '', cols: 3, options: mkOpts(tk(h, m), c, 2, s => { const [a, b] = parse(s); return clockSVG(a, b, 'optsvg'); }) };
  }
  if (p.mode === 'words') {
    const h = rint(1, 12); let m; do { m = p.step === 5 ? 5 * rint(0, 11) : rint(1, 59); } while ((m >= 16 && m <= 19) || (m >= 41 && m <= 44));
    const c = shuffle([[h % 12 + 1, m], [h, (m + 30) % 60], [h, (m + (p.step === 5 ? 5 : 1)) % 60], [Math.max(1, Math.round(m / 5)) || 12, (h * 5) % 60]]).map(([a, b]) => timeWords(a, b));
    return { text: 'Hoe laat is het?', stage: clockSVG(h, m), cols: 2, tx: 1, options: mkOpts(timeWords(h, m), c, 3, txtOpt) };
  }
  if (p.mode === 'dig') {
    const part = pick(['morgens', 'namiddags', 'avonds']), h = part === 'morgens' ? rint(6, 11) : part === 'namiddags' ? rint(1, 5) : rint(6, 11), m = rint(1, 59);
    const h24 = part === 'morgens' ? h : h + 12, d = (hh, mm) => `${hh}:${pad2(mm)}`;
    const c = shuffle([d(h, m), d(h24 + 1, m), d(h24, (m + 30) % 60), d(h24 === 12 ? 11 : h24 - 1, m), d(h24, 60 - m)]);
    return { text: `Het is 's ${part}. Welke digitale klok toont dezelfde tijd?`, stage: clockSVG(h, m), cols: 2, options: mkOpts(d(h24, m), c, 3, numOpt0) };
  }
  if (p.mode === 'between') {
    const s0 = rint(7, 18) * 60 + rint(0, 11) * 5, dur = rint(4, 30) * 5, e0 = s0 + dur, d = t => `${Math.floor(t / 60)}:${pad2(t % 60)}`;
    return { text: `Een uitstap begint om ${d(s0)} en eindigt om ${d(e0)}. Hoeveel minuten duurt hij?`, stage: `<div class="bignr">${d(s0)} → ${d(e0)}</div>`, cols: 3,
      options: mkOpts(dur, shuffle([dur + 10, dur - 10, dur + 40, Math.abs((e0 % 60) - (s0 % 60)) + 100 * (Math.floor(e0 / 60) - Math.floor(s0 / 60))]), 2, unitOpt('min'), 1) };
  }
  const h = rint(7, 20), m = rint(0, 11) * 5, dur = pick([15, 25, 40, 45, 50, 75, 90, 105]);
  const tot = h * 60 + m + dur, d = t => `${Math.floor(t / 60) % 24}:${pad2(t % 60)}`;
  const c = shuffle([d(tot + 10), d(tot - 10), d(tot + 60), d(h * 60 + m + (dur % 60) + (dur >= 60 ? 100 : 0)), d(tot - 60)]);
  return { text: `Het is ${h}:${pad2(m)}. Hoe laat is het over ${dur} minuten?`, stage: `<div class="bignr">${h}:${pad2(m)}</div>`, cols: 2, options: mkOpts(d(tot), c, 3, numOpt0) };
});

G('geld', 'wis', '💶', 'Met geld', 'Meten: geld', {
  L1: ['Geld tellen tot 10 euro (niveau 1) en tot 20 euro (niveau 2).', { mode: 'count', den: [100, 200, 500], max: 1000 }, { mode: 'count', den: [100, 200, 500, 1000], max: 2000 }],
  L2: ['Geld tellen tot 50 euro (niveau 1) en tot 100 euro (niveau 2).', { mode: 'count', den: [100, 200, 500, 1000, 2000], max: 5000 }, { mode: 'count', den: [100, 200, 500, 1000, 2000, 5000], max: 10000 }],
  L3: ['Bedragen met centen tellen (niveau 1); teruggeven bij betalen (niveau 2).', { mode: 'count', den: [10, 20, 50, 100, 200], max: 1000 }, { mode: 'change', pay: [1000, 2000], unit: 10 }],
  L4: ['Betalen en tellen tot op 1 eurocent (niveau 1); wisselgeld berekenen (niveau 2).', { mode: 'count', den: [1, 2, 5, 10, 20, 50, 100, 200], max: 1000 }, { mode: 'change', pay: [2000, 5000], unit: 1 }, '2.3.29']
}, p => {
  if (p.mode === 'count') {
    const list = []; let tot = 0; const k = rint(3, 6);
    for (let i = 0; i < 40 && list.length < k; i++) { const c = pick(p.den); if (tot + c <= p.max) { list.push(c); tot += c; } }
    list.sort((a, b) => b - a);
    const sm = Math.min(...p.den);
    return { text: 'Hoeveel geld is dit?', stage: moneyPile(list), cols: 3, options: mkOpts(tot, shuffle([tot + sm, tot - sm, tot + 100, tot - list[list.length - 1], tot + 10 * sm]), 2, eurOpt, sm) };
  }
  if (p.two) {
    const pay = 5000, a = rint(500, 2400), b = rint(500, 2400), back = pay - a - b;
    return { text: `Je koopt een boek van ${eur(a)} en een spel van ${eur(b)}. Je betaalt met ${eur(pay)}. Hoeveel krijg je terug?`, say: `Je koopt een boek van ${eurSay(a)} en een spel van ${eurSay(b)}. Je betaalt met 50 euro. Hoeveel krijg je terug?`,
      stage: `<span class="bigemo">📘</span><span class="tag2">${eur(a)}</span><span class="bigemo">🎲</span><span class="tag2">${eur(b)}</span>` + moneySVG(pay), cols: 3,
      options: mkOpts(back, shuffle([back + 100, back - 100, a + b, back + 10, pay - a]), 2, eurOpt, 1) };
  }
  const pay = pick(p.pay), price = (p.unit === 1 ? rint(150, pay / 1 - 50) : rint(15, pay / 10 - 5) * 10), back = pay - price;
  const item = pick([['📘', 'een boek'], ['🧸', 'een knuffel'], ['⚽', 'een bal'], ['🎨', 'verf'], ['🪁', 'een vlieger']]);
  return { text: `Je koopt ${item[1]} van ${eur(price)} en betaalt met ${eur(pay)}. Hoeveel krijg je terug?`, say: `Je koopt ${item[1]} van ${eurSay(price)} en betaalt met ${eurSay(pay)}. Hoeveel krijg je terug?`,
    stage: `<span class="bigemo">${item[0]}</span><span class="tag2">${eur(price)}</span>` + moneySVG(pay), cols: 3,
    options: mkOpts(back, shuffle([back + 100, back - 100, back + 10, back - 10, price]), 2, eurOpt, 1) };
});

G('plaatswaarde', 'wis', '🔟', 'Waarde van een cijfer', 'Getallen', {
  L2: ['Tientallen en eenheden: de waarde van een cijfer tot 100.', { lo: 10, hi: 99, k: 2 }, { lo: 10, hi: 99, k: 3 }],
  L3: ['Honderdtallen, tientallen en eenheden tot 1000.', { lo: 100, hi: 999, k: 2 }, { lo: 100, hi: 999, k: 3 }],
  L4: ['Getallen tot 10 000 (niveau 1); kommagetallen tot op 1 honderdste (niveau 2).', { lo: 1000, hi: 9999, k: 3 }, { dec: 2, ip: 99, k: 3 }, '2.1.7, 2.1.19'],
  L5: ['Getallen tot 1 miljoen (niveau 1); kommagetallen tot op 1 duizendste (niveau 2).', { lo: 10000, hi: 999999, k: 3 }, { dec: 3, ip: 9, k: 3 }],
  L6: ['Getallen tot 10 miljard, met miljoen en miljard (niveau 1); kommagetallen (niveau 2).', { lo: 1e6, hi: 9999999999, k: 3 }, { dec: 3, ip: 999, k: 3 }, '2.1.1, 2.1.6']
}, p => {
  let s;
  if (p.dec) { s = String(rint(0, p.ip)) + '.' + Array.from({ length: p.dec }, () => rint(1, 9)).join(''); }
  else s = String(p.lo + Math.floor(Math.random() * (p.hi - p.lo + 1)));
  const [ip, dp] = s.split('.');
  const pos = []; for (let i = 0; i < ip.length; i++) if (ip[i] !== '0') pos.push(ip.length - 1 - i);
  if (dp) for (let i = 0; i < dp.length; i++) pos.push(-(i + 1));
  const e = pick(pos), digit = e >= 0 ? +ip[ip.length - 1 - e] : +dp[-e - 1], val = r3(digit * Math.pow(10, e));
  let html = '', idx = 0;
  const grp = ip.length > 4;
  for (let i = 0; i < ip.length; i++) { const pe = ip.length - 1 - i; if (grp && i > 0 && pe % 3 === 2) html += '&thinsp;'; html += pe === e ? `<span class="hl">${ip[i]}</span>` : ip[i]; }
  if (dp) { html += ','; for (let i = 0; i < dp.length; i++) html += -(i + 1) === e ? `<span class="hl">${dp[i]}</span>` : dp[i]; }
  const c = [1, -1, 2, -2, 3].map(d => r3(digit * Math.pow(10, e + d))).filter(v => p.dec || v >= 1);
  return { text: 'Wat is de waarde van het oranje cijfer?', stage: `<div class="bignr">${html}</div>`, cols: 2,
    options: mkOpts(val, c, p.k, numOpt) };
});

G('getallenas', 'wis', '📏', 'Getallenas', 'Getallen', {
  L2: ['Getallen tot 100 op de getallenas: per 10 (niveau 1) en per 5 (niveau 2).', { lo: 0, hi: 100, n: 10 }, { lo: 0, hi: 100, n: 20 }],
  L3: ['Getallen tot 1000 op de getallenas: per 100 (niveau 1) en per 50 (niveau 2).', { lo: 0, hi: 1000, n: 10 }, { lo: 0, hi: 1000, n: 20 }],
  L4: ['Getallen tot 10 000 (niveau 1) en kommagetallen tussen 0 en 1 (niveau 2) op de getallenas.', { lo: 0, hi: 10000, n: 10 }, { lo: 0, hi: 1, n: 10 }, '2.1.7'],
  L5: ['Negatieve getallen (niveau 1) en tienden tussen twee getallen (niveau 2).', { lo: -10, hi: 10, n: 20 }, { rand: 1, w: 1, n: 10 }],
  L6: ['Negatieve getallen tot −20 (niveau 1) en honderdsten (niveau 2) op de getallenas.', { lo: -20, hi: 20, n: 10 }, { rand: 0.1, w: 0.1, n: 10 }, '2.1.8']
}, p => {
  let lo = p.lo, hi = p.hi;
  if (p.rand) { lo = r3(rint(1, 9) * p.rand); hi = r3(lo + p.w); }
  const n = p.n, step = r3((hi - lo) / n);
  let i; do { i = rint(1, n - 1); } while (i * 2 === n);
  const ans = r3(lo + i * step);
  return { text: 'Welk getal hoort bij de pijl?', stage: numberLine(lo, hi, n, i, [0, n / 2, n]), cols: 3,
    options: mkOpts(ans, shuffle([r3(ans + step), r3(ans - step), r3(ans + 2 * step), r3(lo + i), r3(ans - 2 * step)]), 2, numOpt, Math.min(0, lo)) };
});

G('breuken', 'wis', '🍕', 'Breuken', 'Getallen: breuken', {
  L3: ['Breuken als deel van een geheel: halven, derden en vierden (niveau 1), tot achtsten (niveau 2).', { mode: 'pic', parts: [2, 3, 4] }, { mode: 'pic', parts: [3, 4, 5, 6, 8] }],
  L4: ['De breuken ½, ¼, ¾, ⅕, ⅒ en 1/100 en hun kommagetal paraat (niveau 1); gelijknamige breuken optellen (niveau 2).', { mode: 'dec' }, { mode: 'add' }, '2.1.15, 2.2.24'],
  L5: ['Een breuk van een getal nemen (niveau 1); gelijkwaardige breuken (niveau 2).', { mode: 'of' }, { mode: 'equiv' }],
  L6: ['Breuken vereenvoudigen (niveau 1); breuken vermenigvuldigen (niveau 2).', { mode: 'simp' }, { mode: 'mul' }, '2.2.15']
}, p => {
  const F = (a, b) => `${a}/${b}`;
  const val = s => { const [a, b] = s.split('/').map(Number); return a / b; };
  const distinct = (ans, cands) => cands.filter(c => { const [a, b] = c.split('/').map(Number); return a > 0 && b > 0 && Math.abs(val(c) - val(ans)) > 1e-9; });
  if (p.mode === 'pic') {
    const b = pick(p.parts), a = p.parts[0] === 2 ? 1 : rint(1, b - 1), ans = F(a, b);
    return { text: 'Welk deel is gekleurd?', stage: fracPic(a, b, Math.random() < .5), cols: 3, right: `Ja! ${cap(fracSay(a, b))}.`,
      options: mkOpts(ans, shuffle(distinct(ans, [F(a, b + 1), F(b - a, b), F(a, b - 1), F(b, a), F(a + 1, b)])), 2, fracOpt) };
  }
  if (p.mode === 'dec') {
    const P = [[1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75], [1, 5, 0.2], [1, 10, 0.1], [1, 100, 0.01]], [a, b, d] = pick(P);
    if (Math.random() < .5) return { text: `Welk kommagetal is gelijk aan ${fracSay(a, b)}?`, stage: expr(`${fracH(a, b)} = <span class="q">?</span>`), cols: 3, options: mkOpts(d, shuffle([0.5, 0.25, 0.75, 0.2, 0.1, 0.01, r3(a / 10 + b / 100), r3(b / 10)]), 2) };
    return { text: `Welke breuk is gelijk aan ${spk(d)}?`, stage: expr(`${fmt(d)} = <span class="q">?</span>`), cols: 3, options: mkOpts(F(a, b), shuffle(distinct(F(a, b), P.map(x => F(x[0], x[1])).concat([F(b, a), F(1, 3)])).filter(s => s !== F(b, a) || b !== 1)), 2, fracOpt) };
  }
  if (p.mode === 'add') {
    const n = rint(4, 20), a = rint(1, n - 2), b = rint(1, n - a - 1), ans = F(a + b, n);
    return { text: `Hoeveel is ${fracSay(a, n)} plus ${fracSay(b, n)}?`, stage: expr(`${fracH(a, n)} + ${fracH(b, n)} = <span class="q">?</span>`), cols: 3,
      options: mkOpts(ans, shuffle(distinct(ans, [F(a + b, 2 * n), F(a + b + 1, n), F(a + b - 1, n), F(a * b, n)])), 2, fracOpt) };
  }
  if (p.mode === 'of') {
    const b = pick([2, 3, 4, 5, 10]), k = rint(2, 12), whole = b * k; let a; do { a = rint(1, b - 1); } while (gcd(a, b) !== 1); const ans = a * k;
    return { text: `Hoeveel is ${fracSay(a, b)} van ${whole}?`, stage: expr(`${fracH(a, b)} van ${whole} = <span class="q">?</span>`), cols: 3,
      options: mkOpts(ans, shuffle([k, whole - ans, ans + k, whole / a | 0, ans - 1]), 2, numOpt, 1) };
  }
  if (p.mode === 'equiv') {
    const b = rint(2, 6), a = rint(1, b - 1), f = rint(2, 5), ans = a * f;
    return { text: `${cap(fracSay(a, b))} is gelijk aan hoeveel ${ORD[b * f] || b * f + 'ste'}?`, say: `${fracSay(a, b)} is gelijk aan hoeveel ${ORD[b * f] || (b * f) + 'ste'}?`,
      stage: expr(`${fracH(a, b)} = ${fracH('<span class="q">?</span>', b * f)}`), cols: 3, options: mkOpts(ans, shuffle([a + f, ans + 1, ans - 1, a * (f + 1), b * f - a]), 2, numOpt, 1) };
  }
  if (p.mode === 'simp') {
    let a, b; do { b = rint(3, 12); a = rint(1, b - 1); } while (gcd(a, b) !== 1);
    const f = rint(2, 6), ans = F(a, b);
    return { text: `Vereenvoudig zo ver als je kan.`, stage: expr(`${fracH(a * f, b * f)} = <span class="q">?</span>`), cols: 3,
      options: mkOpts(ans, shuffle(distinct(ans, [F(a + 1, b), F(a, b + 1), F(b, a), F(a * f, b), F(a, b * f)])), 2, fracOpt) };
  }
  if (p.mode === 'addun') {
    let b, d; do { b = pick([2, 3, 4, 5, 6, 8]); d = pick([2, 3, 4, 5, 6, 8]); } while (b === d);
    const a = rint(1, b - 1), c = rint(1, d - 1), num = a * d + c * b, den = b * d, gg = gcd(num, den), ans = F(num / gg, den / gg);
    return { text: `Hoeveel is ${fracSay(a, b)} plus ${fracSay(c, d)}? Vereenvoudig als het kan.`, stage: expr(`${fracH(a, b)} + ${fracH(c, d)} = <span class="q">?</span>`), cols: 3,
      options: mkOpts(ans, shuffle(distinct(ans, [F(a + c, b + d), F(a + c, den), F(num, den + 1), F(a * c, den)])), 2, fracOpt) };
  }
  const a = rint(1, 5), b = rint(a + 1, 9), c = rint(1, 5), d = rint(c + 1, 9), ans = F(a * c, b * d);
  return { text: `Hoeveel is ${fracSay(a, b)} maal ${fracSay(c, d)}?`, stage: expr(`${fracH(a, b)} × ${fracH(c, d)} = <span class="q">?</span>`), cols: 3,
    options: mkOpts(ans, shuffle(distinct(ans, [F(a + c, b + d), F(a * c, b + d), F(a * d, b * c), F(a + c, b * d)])), 2, fracOpt) };
});

G('procenten', 'wis', '％', 'Procenten', 'Getallen: procenten', {
  L5: ['50 %, 25 % en 10 % van een getal (niveau 1); ook 20 %, 75 %, 5 % en 1 % (niveau 2).', { mode: 'of', pcts: [50, 25, 10] }, { mode: 'of', pcts: [20, 75, 5, 1] }],
  L6: ['Procent, breuk en kommagetal omzetten (niveau 1); korting en prijsstijging berekenen (niveau 2).', { mode: 'conv' }, { mode: 'korting' }, '2.1.18, 2.2.17']
}, p => {
  if (p.mode === 'of') {
    const pc = pick(p.pcts), base = 100 / gcd(pc, 100), whole = base * rint(2, Math.max(2, Math.floor(400 / base))), ans = pc * whole / 100;
    return { text: `Hoeveel is ${pc} procent van ${whole}?`, stage: expr(`${pc} % van ${fmt(whole)} = <span class="q">?</span>`), cols: 3,
      options: mkOpts(ans, shuffle([whole - ans, r3(ans * 10), r3(ans / 10), ans + pc, r3(whole / pc)]), 2) };
  }
  if (p.mode === 'conv') {
    const P = [[50, '1/2', 0.5], [25, '1/4', 0.25], [75, '3/4', 0.75], [20, '1/5', 0.2], [10, '1/10', 0.1], [1, '1/100', 0.01], [40, '2/5', 0.4]];
    const [pc, fr, d] = pick(P);
    if (Math.random() < .5) return { text: `Welke breuk is gelijk aan ${pc} procent?`, stage: expr(`${pc} % = <span class="q">?</span>`), cols: 3,
      options: mkOpts(fr, shuffle(P.filter(x => x[0] !== pc).map(x => x[1]).concat([`1/${pc}`])), 2, fracOpt) };
    return { text: `Welk kommagetal is gelijk aan ${pc} procent?`, stage: expr(`${pc} % = <span class="q">?</span>`), cols: 3,
      options: mkOpts(d, shuffle([r3(d * 10), r3(d / 10), pc, r3(d + 0.05)]), 2) };
  }
  if (p.mode === 'pct') {
    const pc = pick([5, 10, 20, 25, 40, 50, 75]), base = 100 / gcd(pc, 100), whole = base * rint(1, Math.max(1, Math.floor(300 / base))), part = pc * whole / 100;
    return { text: `${part} van de ${whole} leerlingen ${part === 1 ? 'komt' : 'komen'} met de fiets naar school. Hoeveel procent is dat?`, stage: expr(`${part} van ${whole} = <span class="q">?</span> %`), cols: 3,
      options: mkOpts(pc, shuffle([pc + 5, pc - 5, 100 - pc, pc * 2, Math.round(part)]).filter(x => x > 0 && x <= 100), 2, v => `<span class="num s">${v} %</span>`, 1) };
  }
  const price = rint(2, 30) * 20, pc = pick([10, 20, 25, 50]), up = Math.random() < .3, k = price * pc / 100, ans = up ? price + k : price - k;
  const item = pick([['🚲', 'Een fiets'], ['🧥', 'Een jas'], ['🎮', 'Een spelconsole'], ['👟', 'Een paar sportschoenen']]);
  return { text: `${item[1]} kost ${price} euro. ${up ? `De prijs stijgt met ${pc} procent. Wat is de nieuwe prijs?` : `Je krijgt ${pc} procent korting. Hoeveel betaal je?`}`,
    stage: `<span class="bigemo">${item[0]}</span><span class="tag2">€ ${price}</span><span class="tag2">${up ? '+' : '−'} ${pc} %</span>`, cols: 3,
    options: mkOpts(ans, shuffle([k, up ? price - k : price + k, up ? price + pc : price - pc, price]), 2, v => numOpt0(eur(v * 100)), 1) };
});

G('vergelijken', 'ruimte', '📐', 'Groot, lang, zwaar', 'Meten', {
  K1: ['Groot en klein vergelijken: het grootste (niveau 1) en ook het kleinste (niveau 2) aanwijzen.', { kinds: ['groot'] }, { kinds: ['groot', 'klein'] }],
  K2: ['Grootte en lengte vergelijken (niveau 1), ook het kortste (niveau 2).', { kinds: ['groot', 'klein', 'lang'] }, { kinds: ['groot', 'klein', 'lang', 'kort'] }],
  K3: ['Lengte, massa en inhoud vergelijken: langst, kortst, zwaarst, volst (niveau 1), ook lichtst en leegst (niveau 2).', { kinds: ['lang', 'kort', 'zwaar', 'vol'] }, { kinds: ['lang', 'kort', 'zwaar', 'licht', 'vol', 'leeg'] }, '2.3.5–2.3.9']
}, p => {
  const kind = pick(p.kinds);
  if (kind === 'groot' || kind === 'klein') {
    const e = pick([['🐻', 'beer'], ['🌳', 'boom'], ['🍎', 'appel'], ['🏠', 'huis'], ['🐟', 'vis']]), sizes = p.n === 4 ? [30, 48, 68, 90] : sample([34, 58, 90], 3);
    const ans = kind === 'groot' ? Math.max(...sizes) : Math.min(...sizes);
    return { text: `Welke ${e[1]} is het ${kind === 'groot' ? 'grootst' : 'kleinst'}?`, stage: '', cols: sizes.length === 4 ? 4 : 3,
      options: shuffle(sizes).map(s => ({ html: `<span style="font-size:${s}px;line-height:1">${e[0]}</span>`, correct: s === ans })) };
  }
  if (kind === 'lang' || kind === 'kort') {
    const lens = p.n === 4 ? sample([60, 90, 120, 150, 180], 4) : sample([60, 100, 140, 180], 3), ans = kind === 'lang' ? Math.max(...lens) : Math.min(...lens), col = pick(['#ef4444', '#3b82f6', '#22c55e', '#a855f7']);
    const pencil = l => `<svg class="optsvg" viewBox="0 0 200 40"><rect x="10" y="10" width="${l}" height="20" rx="3" fill="${col}" stroke="#3a2e28" stroke-width="2"/><polygon points="${10 + l},10 ${10 + l + 18},20 ${10 + l},30" fill="#f5d0a9" stroke="#3a2e28" stroke-width="2"/></svg>`;
    return { text: `Welk potlood is het ${kind === 'lang' ? 'langst' : 'kortst'}?`, stage: '', cols: lens.length === 4 ? 4 : 3, options: lens.map(l => ({ html: pencil(l), correct: l === ans })) };
  }
  if (kind === 'zwaar' || kind === 'licht') {
    const sets = [[['🐘', 3], ['🐶', 2], ['🐭', 1]], [['🚚', 3], ['🚲', 2], ['🪶', 1]], [['🍉', 3], ['🍎', 2], ['🍓', 1]], [['🐄', 3], ['🐑', 2], ['🐥', 1]]];
    const s = pick(sets), ans = kind === 'zwaar' ? 3 : 1;
    return { text: `Wat is het ${kind === 'zwaar' ? 'zwaarst' : 'lichtst'}?`, stage: '', cols: 3, options: shuffle(s).map(x => ({ html: emoOpt(x[0]), correct: x[1] === ans })) };
  }
  const lv = p.n === 4 ? shuffle([0.15, 0.4, 0.65, 0.9]) : sample([0.15, 0.5, 0.9], 3), ans = kind === 'vol' ? 0.9 : 0.15;
  const glass = f => `<svg class="optsvg" viewBox="0 0 100 120"><path d="M20 10 L28 110 H72 L80 10" fill="#fff" stroke="#3a2e28" stroke-width="4"/><clipPath id="c${f * 100}"><path d="M20 10 L28 110 H72 L80 10 Z"/></clipPath><rect x="0" y="${110 - f * 100}" width="100" height="${f * 100}" fill="#7cc4f4" clip-path="url(#c${f * 100})"/><path d="M20 10 L28 110 H72 L80 10" fill="none" stroke="#3a2e28" stroke-width="4"/></svg>`;
  return { text: `Welk glas is het ${kind === 'vol' ? 'volst' : 'leegst'}?`, stage: '', cols: lv.length === 4 ? 4 : 3, options: lv.map(f => ({ html: glass(f), correct: f === ans })) };
});

const UNITS = [
  ['Een deur is 2 ___ hoog.', 'm', 'len'], ['Een potlood is 15 ___ lang.', 'cm', 'len'], ['Van Hasselt naar Brussel is het 80 ___.', 'km', 'len'],
  ['Een mier is 3 ___ lang.', 'mm', 'len'], ['Een voetbalveld is 100 ___ lang.', 'm', 'len'], ['Je duim is 2 ___ breed.', 'cm', 'len'],
  ['Een fles water bevat 1 ___.', 'l', 'inh'], ['Een glas bevat 25 ___.', 'cl', 'inh'], ['Een emmer bevat 10 ___.', 'l', 'inh'],
  ['Een tafel is 1 ___ hoog.', 'm', 'len'], ['Een gom is 4 ___ lang.', 'cm', 'len'], ['Een klaslokaal is 8 ___ lang.', 'm', 'len'], ['Een lepel is 15 ___ lang.', 'cm', 'len'],
  ['Een giraf is 5 ___ hoog.', 'm', 'len'], ['Een boek is 25 ___ hoog.', 'cm', 'len'], ['Een zwembad is 25 ___ lang.', 'm', 'len'], ['Een vork is 20 ___ lang.', 'cm', 'len'],
  ['Een baby weegt 4 ___.', 'kg', 'mas'], ['Een fiets weegt 12 ___.', 'kg', 'mas'], ['Een aardbei weegt 20 ___.', 'g', 'mas'], ['Een pak melk bevat 1 ___.', 'l', 'inh'], ['Een gieter bevat 5 ___.', 'l', 'inh'],
  ['Een appel weegt 150 ___.', 'g', 'mas'], ['Een zak aardappelen weegt 5 ___.', 'kg', 'mas'], ['Een olifant weegt 5000 ___.', 'kg', 'mas'], ['Een snoepje weegt 5 ___.', 'g', 'mas']
];
const UDIM = { len: ['mm', 'cm', 'm', 'km'], inh: ['cl', 'l'], mas: ['g', 'kg'] };
const CONV = [['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000], ['kg', 'g', 1000], ['l', 'cl', 100], ['m', 'mm', 1000]];
const CONV2 = [['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['m²', 'cm²', 10000], ['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['l', 'dm³', 1], ['l', 'ml', 1000]];
G('meten', 'ruimte', '📏', 'Maten en eenheden', 'Meten', {
  L2: ['De juiste maateenheid kiezen: meter of centimeter (niveau 1), ook kilogram en liter (niveau 2).', { mode: 'unit', units: ['m', 'cm'] }, { mode: 'unit', units: ['m', 'cm', 'kg', 'g', 'l'] }],
  L3: ['Maateenheden voor lengte, massa en inhoud kiezen, ook km, mm en cl.', { mode: 'unit', units: ['m', 'cm', 'km', 'kg', 'g', 'l'] }, { mode: 'unit', units: ['m', 'cm', 'km', 'mm', 'kg', 'g', 'l', 'cl'] }],
  L4: ['Herleiden binnen het metriek stelsel: lengte, massa en inhoud (niveau 1), met kommagetallen (niveau 2).', { mode: 'conv', dec: false }, { mode: 'conv', dec: true }, '2.3.6, 2.3.19'],
  L5: ['Oppervlakte- en inhoudsmaten herleiden (m², dm², cm², m³, dm³, l).', { mode: 'conv2', dec: false }, { mode: 'conv2', dec: true }],
  L6: ['Herleidingen met kommagetallen (niveau 1); snelheid en bruto, netto, tarra (niveau 2).', { mode: 'conv2', dec: true, all: true }, { mode: 'speed' }, '2.3.14, 2.3.22, 2.3.25']
}, p => {
  if (p.mode === 'unit') {
    const pool = UNITS.filter(u => p.units.includes(u[1])), [s, u, dim] = pick(pool);
    const same = UDIM[dim].filter(x => x !== u && p.units.includes(x)), other = p.units.filter(x => !UDIM[dim].includes(x));
    const wr = sample(same, 2).concat(sample(other, 2)).slice(0, 2);
    return { text: s.replace('___', '…'), say: s.replace('___', 'hoeveel wat') + ' Welke maat past?', stage: `<div class="sentence">${s.replace('___', BOX)}</div>`, cols: 3, tx: 1,
      options: txtChoices(u, wr.length === 2 ? wr : wr.concat(['uur']).slice(0, 2), v => `<span class="num s">${v}</span>`) };
  }
  if (p.mode === 'conv' || p.mode === 'conv2') {
    const list = p.mode === 'conv' ? CONV : (p.all ? CONV.concat(CONV2) : CONV2), [big, sm, f] = pick(list), down = !p.dec || Math.random() < .5;
    let v, ans, from, to;
    if (down) { v = p.dec ? r3(rint(11, 99) / 10) : rint(2, 9); ans = r3(v * f); from = big; to = sm; }
    else { ans = p.dec ? r3(rint(11, 99) / 10) : rint(2, 9); v = r3(ans * f); from = sm; to = big; }
    const c = [r3(ans * 10), r3(ans / 10), r3(ans * 100), r3(ans / 100), r3(ans * 1000)];
    const sayU = u => u.replace('m²', 'vierkante meter').replace('dm²', 'vierkante decimeter').replace('cm²', 'vierkante centimeter').replace('m³', 'kubieke meter').replace('dm³', 'kubieke decimeter').replace('cm³', 'kubieke centimeter');
    return { text: `${fmt(v)} ${from} = hoeveel ${to}?`, say: `${spk(v)} ${sayU(from)} is hoeveel ${sayU(to)}?`, stage: expr(`${fmt(v)} ${from} = <span class="q">?</span> ${to}`), cols: 3,
      options: mkOpts(ans, shuffle(c), 2, unitOpt(to)) };
  }
  if (p.hard) {
    const v = pick([40, 60, 80, 90, 120]), t = pick([0.5, 1.5, 2, 2.5, 3]), d = v * t;
    return { text: `Je rijdt ${d} km aan ${v} km per uur. Hoeveel uur duurt de rit?`, stage: '<span class="bigemo">🚗</span>', cols: 3,
      options: mkOpts(t, shuffle([r3(t + 0.5), r3(t * 2), r3(d / 10), r3(t + 1)]).filter(x => x > 0), 2, unitOpt('uur')) };
  }
  const r = rnd(3);
  if (r === 0) { const v = rint(4, 12) * 10, t = rint(2, 4), ans = v * t;
    return { text: `Een trein rijdt ${t} uur aan ${v} km per uur. Hoeveel kilometer legt hij af?`, stage: '<span class="bigemo">🚆</span>', cols: 3, options: mkOpts(ans, shuffle([v + t, ans + v, ans - v, v * (t + 1) + 10]), 2, unitOpt('km')) }; }
  if (r === 1) { const t = rint(2, 4), v = rint(10, 25), d = v * t;
    return { text: `Je fietst ${d} km in ${t} uur. Wat is je gemiddelde snelheid?`, stage: '<span class="bigemo">🚲</span>', cols: 3, options: mkOpts(v, shuffle([d * t, d - t, v + 5, v - 5]), 2, unitOpt('km/u')) }; }
  const tarra = rint(1, 3), bruto = rint(8, 25), net = bruto - tarra;
  return { text: `Een doos appelen weegt bruto ${bruto} kg. De lege doos (tarra) weegt ${tarra} kg. Wat is het nettogewicht?`, stage: '<span class="bigemo">📦🍎</span>', cols: 3,
    options: mkOpts(net, shuffle([bruto + tarra, bruto, net - 1, tarra]), 2, unitOpt('kg')) };
});

G('oppervlakte', 'ruimte', '⬛', 'Omtrek en oppervlakte', 'Meetkunde', {
  L3: ['Oppervlakte vergelijken door hokjes te tellen.', { mode: 'grid', ask: 'area', max: 5 }, { mode: 'grid', ask: 'area', max: 7 }],
  L4: ['Oppervlakte (niveau 1) en omtrek (niveau 2) van een rechthoek op een rooster.', { mode: 'grid', ask: 'area', max: 8 }, { mode: 'grid', ask: 'perim', max: 8 }, '2.3.18'],
  L5: ['Omtrek en oppervlakte van een rechthoek berekenen (niveau 1); samengestelde figuren (niveau 2).', { mode: 'rect' }, { mode: 'L' }],
  L6: ['Oppervlakte van driehoek en parallellogram (niveau 1); omtrek van een cirkel (niveau 2).', { mode: 'tri' }, { mode: 'circle' }, '2.3.10']
}, p => {
  if (p.mode === 'grid') {
    const w = rint(2, p.max), h = rint(2, Math.min(5, p.max)), A = w * h, P = 2 * (w + h);
    if (p.ask === 'area') return { text: 'Hoeveel hokjes is de oranje rechthoek groot?', stage: gridRect(w, h, p.max + 2, 7), cols: 3, options: mkOpts(A, shuffle([P, A + w, A - h, w + h]), 2, numOpt, 1), right: `Ja! ${A} hokjes.` };
    return { text: 'Elk hokje is 1 cm breed. Hoe lang is de omtrek van de oranje rechthoek?', stage: gridRect(w, h, p.max + 2, 7), cols: 3, options: mkOpts(P, shuffle([A, w + h, P + 2, P - 2]), 2, unitOpt('cm'), 1) };
  }
  if (p.mode === 'rect') {
    const w = rint(4, 15), h = rint(2, Math.min(9, w - 1)), area = Math.random() < .5, sc = Math.min(180 / w, 100 / h), rw = w * sc, rh = h * sc;
    const svg = `<svg class="svgm" viewBox="0 0 280 170"><rect x="${70 + (180 - rw) / 2}" y="${10 + (100 - rh) / 2}" width="${rw}" height="${rh}" fill="#ffd2c4" stroke="#ff7a59" stroke-width="4"/><text x="160" y="${10 + (100 + rh) / 2 + 30}" text-anchor="middle" font-size="22" font-weight="700">${w} m</text><text x="${62 + (180 - rw) / 2}" y="${66}" text-anchor="end" font-size="22" font-weight="700">${h} m</text></svg>`;
    const A = w * h, P = 2 * (w + h);
    return area ? { text: `Een rechthoek is ${w} m lang en ${h} m breed. Wat is de oppervlakte?`, stage: svg, cols: 3, options: mkOpts(A, shuffle([P, w + h, A + w]), 2, unitOpt('m²'), 1) }
      : { text: `Een rechthoek is ${w} m lang en ${h} m breed. Wat is de omtrek?`, stage: svg, cols: 3, options: mkOpts(P, shuffle([A, w + h, P + 2]), 2, unitOpt('m'), 1) };
  }
  if (p.mode === 'L') {
    const W = rint(6, 10), H = rint(5, 8), cw = rint(2, W - 3), ch = rint(2, H - 3), A = W * H - cw * ch, s = 20;
    const pts = `0,0 ${(W - cw) * s},0 ${(W - cw) * s},${ch * s} ${W * s},${ch * s} ${W * s},${H * s} 0,${H * s}`;
    const svg = `<svg class="svgm" viewBox="-50 -30 ${W * s + 100} ${H * s + 70}"><polygon points="${pts}" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/>
      <text x="${W * s / 2}" y="${H * s + 26}" text-anchor="middle" font-size="18" font-weight="700">${W} cm</text><text x="-8" y="${H * s / 2}" text-anchor="end" font-size="18" font-weight="700">${H} cm</text>
      <text x="${(W - cw) * s / 2}" y="-8" text-anchor="middle" font-size="18" font-weight="700">${W - cw} cm</text><text x="${W * s + 8}" y="${ch * s + (H - ch) * s / 2}" font-size="18" font-weight="700">${H - ch} cm</text></svg>`;
    return { text: 'Wat is de oppervlakte van deze figuur?', stage: svg, cols: 3, options: mkOpts(A, shuffle([W * H, A + cw, 2 * (W + H), A - ch]), 2, unitOpt('cm²'), 1) };
  }
  if (p.mode === 'tri') {
    const b = 2 * rint(2, 9), h = rint(3, 10), par = Math.random() < .4, A = par ? b * h : b * h / 2;
    const svg = par ? `<svg class="svgm" viewBox="0 0 260 170"><polygon points="20,140 180,140 240,30 80,30" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/><line x1="80" y1="30" x2="80" y2="140" stroke="#3a2e28" stroke-dasharray="6 5" stroke-width="2"/><text x="100" y="164" text-anchor="middle" font-size="18" font-weight="700">${b} cm</text><text x="88" y="92" font-size="18" font-weight="700">${h} cm</text></svg>`
      : `<svg class="svgm" viewBox="0 0 240 170"><polygon points="20,140 220,140 90,20" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/><line x1="90" y1="20" x2="90" y2="140" stroke="#3a2e28" stroke-dasharray="6 5" stroke-width="2"/><text x="120" y="164" text-anchor="middle" font-size="18" font-weight="700">${b} cm</text><text x="98" y="90" font-size="18" font-weight="700">${h} cm</text></svg>`;
    return { text: `Wat is de oppervlakte van ${par ? 'dit parallellogram' : 'deze driehoek'}? De basis is ${b} cm, de hoogte ${h} cm.`, stage: svg, cols: 3,
      options: mkOpts(A, shuffle(par ? [b * h / 2, b + h, 2 * (b + h)] : [b * h, b + h, b * h / 2 + b]), 2, unitOpt('cm²'), 1) };
  }
  if (p.mode === 'circlearea') {
    const rr = rint(2, 10), ans = r3(rr * rr * 3.14);
    return { text: `Een cirkel heeft een straal van ${rr} cm. Wat is de oppervlakte? Reken met pi is 3,14.`, stage: `<svg class="svgm" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#ffd2c4" stroke="#ff7a59" stroke-width="4"/><line x1="100" y1="100" x2="180" y2="100" stroke="#3a2e28" stroke-width="3"/><text x="140" y="92" text-anchor="middle" font-size="20" font-weight="700">${rr} cm</text></svg>`, cols: 3,
      options: mkOpts(ans, shuffle([r3(2 * rr * 3.14), r3(rr * 3.14), r3(4 * rr * rr * 3.14), r3(ans + 3.14)]), 2, unitOpt('cm²')) };
  }
  const d = rint(2, 20), ans = r3(d * 3.14);
  return { text: `Een cirkel heeft een diameter van ${d} cm. Hoe lang is de omtrek? Reken met pi is 3,14.`, stage: `<svg class="svgm" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#ffd2c4" stroke="#ff7a59" stroke-width="4"/><line x1="20" y1="100" x2="180" y2="100" stroke="#3a2e28" stroke-width="3"/><text x="100" y="92" text-anchor="middle" font-size="20" font-weight="700">${d} cm</text></svg>`, cols: 3,
    options: mkOpts(ans, shuffle([r3(d / 2 * 3.14), r3(d * d * 3.14), d * 3, r3(ans + 3.14)]), 2, unitOpt('cm')) };
});

G('hoeken', 'ruimte', '📐', 'Hoeken en lijnen', 'Meetkunde', {
  L4: ['Rechte, scherpe en stompe hoeken herkennen (niveau 1); loodrechte, evenwijdige en snijdende lijnen (niveau 2).', { mode: 'name' }, { mode: 'lines' }, '2.4.19'],
  L5: ['De grootte van een hoek schatten in graden.', { mode: 'est', set: [30, 45, 90, 135, 180] }, { mode: 'est', set: [30, 60, 90, 120, 150, 180] }],
  L6: ['Hoeken in graden: de derde hoek van een driehoek berekenen.', { mode: 'tri' }, { mode: 'tri' }, '2.3.35']
}, p => {
  if (p.mode === 'name') {
    const k = pick(['recht', 'scherp', 'stomp', 'gestrekt']), deg = k === 'recht' ? 90 : k === 'scherp' ? rint(2, 7) * 10 : k === 'stomp' ? rint(10, 16) * 10 : 180;
    const names = { recht: 'een rechte hoek', scherp: 'een scherpe hoek', stomp: 'een stompe hoek', gestrekt: 'een gestrekte hoek' };
    return { text: 'Wat voor hoek is dit?', stage: angleSVG(deg), cols: 2, tx: 1, options: txtChoices(names[k], Object.values(names).filter(x => x !== names[k])) };
  }
  if (p.mode === 'lines') {
    const k = pick(['lood', 'even', 'snij']);
    const svg = k === 'lood' ? '<line x1="20" y1="90" x2="220" y2="90" /><line x1="120" y1="10" x2="120" y2="170"/>'
      : k === 'even' ? '<line x1="20" y1="50" x2="220" y2="80"/><line x1="20" y1="110" x2="220" y2="140"/>' : '<line x1="20" y1="40" x2="220" y2="150"/><line x1="20" y1="140" x2="220" y2="90"/>';
    const names = { lood: 'loodrecht op elkaar', even: 'evenwijdig', snij: 'snijdend, maar niet loodrecht' };
    return { text: 'Hoe lopen deze twee lijnen?', stage: `<svg class="svgm" viewBox="0 0 240 180"><g stroke="#3a2e28" stroke-width="5" stroke-linecap="round" transform="rotate(${rint(-4, 4) * 10} 120 90)">${svg}</g></svg>`, cols: 1, tx: 1, options: txtChoices(names[k], Object.values(names).filter(x => x !== names[k])) };
  }
  if (p.mode === 'est') {
    const deg = pick(p.set), wr = sample(p.set.filter(x => Math.abs(x - deg) >= 30), 2);
    return { text: 'Hoeveel graden is deze hoek ongeveer?', stage: angleSVG(deg), cols: 3, options: txtChoices(deg + '°', wr.map(x => x + '°'), v => `<span class="num s">${v}</span>`) };
  }
  if (p.mode === 'iso') {
    const top = rint(4, 28) * 5, base = (180 - top) / 2;
    if (!Number.isInteger(base)) return { text: 'In een gelijkbenige driehoek is de tophoek 40 graden. Hoe groot is elke basishoek?', stage: '<svg class="svgm" viewBox="0 0 240 190"><polygon points="20,170 220,170 120,20" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/></svg>', cols: 3, options: mkOpts(70, [140, 50, 80], 2, v => `<span class="num s">${v}°</span>`, 1) };
    return { text: `In een gelijkbenige driehoek is de tophoek ${top} graden. Hoe groot is elke basishoek?`, stage: `<svg class="svgm" viewBox="0 0 240 190"><polygon points="20,170 220,170 120,20" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/><text x="120" y="62" text-anchor="middle" font-size="18" font-weight="700">${top}°</text><text x="48" y="160" font-size="22" font-weight="800" fill="#ff7a59">?</text><text x="182" y="160" font-size="22" font-weight="800" fill="#ff7a59">?</text></svg>`, cols: 3,
      options: mkOpts(base, shuffle([180 - top, 90 - top / 2 | 0, base + 10, base - 10, top]), 2, v => `<span class="num s">${v}°</span>`, 1) };
  }
  let a, b; do { a = rint(4, 18) * 5; b = rint(4, 18) * 5; } while (a + b > 160);
  const c = 180 - a - b, A = a * Math.PI / 180, B = b * Math.PI / 180, base = 220, hx = base * Math.tan(B) / (Math.tan(A) + Math.tan(B)), hy = hx * Math.tan(A);
  const sc = Math.min(1, 140 / hy), X = 20 + hx, Y = 160 - hy * sc;
  const svg = `<svg class="svgm" viewBox="0 0 260 190"><polygon points="20,160 240,160 ${X.toFixed(1)},${Y.toFixed(1)}" fill="#ffd2c4" stroke="#ff7a59" stroke-width="3"/><text x="34" y="152" font-size="18" font-weight="700">${a}°</text><text x="226" y="152" text-anchor="end" font-size="18" font-weight="700">${b}°</text><text x="${X.toFixed(1)}" y="${(Y + 30).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="800" fill="#ff7a59">?</text></svg>`;
  return { text: `Twee hoeken van een driehoek zijn ${a} graden en ${b} graden. Hoe groot is de derde hoek?`, stage: svg, cols: 3,
    options: mkOpts(c, shuffle([360 - a - b, a + b, c + 10, c - 10, 90 - c]), 2, v => `<span class="num s">${v}°</span>`, 1) };
});

G('vormen', 'ruimte', '🔷', 'Vormen', 'Meetkunde', {
  K1: ['Cirkel, vierkant en driehoek herkennen (niveau 1), ook ster en hart (niveau 2).', { set: ['cirkel', 'vierkant', 'driehoek'] }, { set: ['cirkel', 'vierkant', 'driehoek', 'ster', 'hart'] }],
  K2: ['Vlakke figuren herkennen: ook de rechthoek.', { set: ['cirkel', 'vierkant', 'driehoek', 'rechthoek'] }, { set: ['cirkel', 'vierkant', 'driehoek', 'rechthoek', 'ster', 'hart'] }],
  L1: ['Vlakke figuren benoemen (niveau 1) en hun hoeken tellen (niveau 2).', { set: ['cirkel', 'vierkant', 'driehoek', 'rechthoek', 'vijfhoek', 'zeshoek'] }, { mode: 'corners' }]
}, (p, L, g) => {
  const col = pick(COLORS.slice(0, 4));
  if (p.mode === 'corners') {
    const c = { driehoek: 3, vierkant: 4, rechthoek: 4, vijfhoek: 5, zeshoek: 6 }, s = pick(Object.keys(c)), ans = c[s];
    return { text: 'Hoeveel hoeken heeft deze figuur?', stage: shapeSVG({ s: SH(s), c: col }), cols: 3, options: mkOpts(ans, shuffle([ans + 1, ans - 1, ans + 2]), 2, numOpt, 1), right: `Ja! ${cap(SH(s).art)} ${s} heeft ${N[ans]} hoeken.` };
  }
  const t = pick(p.set), others = sample(p.set.filter(x => x !== t), g.id === 'K1' ? 2 : 3);
  const o = shuffle([t, ...others]);
  return { text: `Waar is ${SH(t).art} ${t}?`, stage: '', cols: o.length === 4 ? 4 : 3, options: o.map(s => ({ html: shapeSVG({ s: SH(s), c: col }), correct: s === t })) };
});

G('symmetrie', 'ruimte', '🦋', 'Symmetrie', 'Meetkunde', {
  L3: ['Een symmetrie-as herkennen in eenvoudige figuren.', { figs: ['tri', 'heart', 'house'] }, { figs: ['tri', 'heart', 'house', 'arrow', 'rect'] }],
  L4: ['Symmetrie-assen herkennen in figuren.', { figs: ['tri', 'heart', 'house', 'arrow', 'rect'] }, { figs: ['arrow', 'rect', 'house', 'kite'] }, '2.4.20']
}, p => {
  const FIG = {
    tri: ['<polygon points="50,10 90,90 10,90"/>', 'v', ['h', 'off']], heart: [`<path d="M50 88 C 12 62, 2 34, 24 18 C 38 9, 48 18, 50 28 C 52 18, 62 9, 76 18 C 98 34, 88 62, 50 88 Z"/>`, 'v', ['h', 'off']],
    house: ['<polygon points="50,8 88,40 88,92 12,92 12,40"/>', 'v', ['h', 'off']], arrow: ['<polygon points="8,35 60,35 60,15 94,50 60,85 60,65 8,65"/>', 'h', ['v', 'd']],
    rect: ['<rect x="8" y="28" width="84" height="44"/>', 'v', ['d', 'off']], kite: ['<polygon points="50,6 78,40 50,94 22,40"/>', 'v', ['h', 'd']]
  };
  const LN = { v: [50, 0, 50, 100], h: [0, 50, 100, 50], off: [34, 0, 34, 100], d: [8, 8, 92, 92] };
  const [shape, good, bad] = FIG[pick(p.figs)];
  const fill = pick(['#ffd2c4', '#d4ecff', '#dff5d8', '#fff0b8', '#ecdcff']);
  const draw = l => `<svg class="optsvg" viewBox="-5 -5 110 110"><g fill="${fill}" stroke="#3a2e28" stroke-width="3">${shape}</g><line x1="${LN[l][0]}" y1="${LN[l][1]}" x2="${LN[l][2]}" y2="${LN[l][3]}" stroke="#ff7a59" stroke-width="4" stroke-dasharray="8 6"/></svg>`;
  return { text: 'Bij welke figuur is de stippellijn een symmetrie-as?', stage: '', cols: 3, options: shuffle([good, ...bad]).map(l => ({ html: draw(l), correct: l === good })) };
});

const FRUIT = [{ e: '🍎', sg: 'de appel' }, { e: '🍌', sg: 'de banaan' }, { e: '🍓', sg: 'de aardbei' }, { e: '🍐', sg: 'de peer' }, { e: '🍇', sg: 'de druiven' }];
G('diagrammen', 'wis', '📊', 'Diagrammen', 'Data', {
  L3: ['Een staafdiagram aflezen (niveau 1) en verschillen vergelijken (niveau 2).', { mode: 'read', step: 1 }, { mode: 'diff', step: 1 }],
  L4: ['Staafdiagrammen met een schaal aflezen (niveau 1), totaal en verschil (niveau 2); lijndiagrammen.', { mode: 'read', step: 2 }, { mode: 'tot', step: 5 }, '2.5.2'],
  L5: ['Een lijndiagram aflezen en interpreteren.', { mode: 'line' }, { mode: 'linediff' }],
  L6: ['Gemiddelde (niveau 1) en mediaan (niveau 2) berekenen.', { mode: 'mean' }, { mode: 'median' }, '2.5.14']
}, p => {
  if (p.mode === 'meanbar') {
    const items = sample(FRUIT, 4), m = rint(3, 6); let vals; do { const dv = [rint(-2, 2), rint(-2, 2), rint(-2, 2)]; vals = [...dv, -dv.reduce((a, b) => a + b, 0)].map(x => m + x); } while (vals.some(x => x < 1 || x > 9) || new Set(vals).size < 2);
    return { text: 'Hoeveel kinderen kozen gemiddeld per fruitsoort?', stage: barChart(items, vals, 1, 'aantal kinderen'), cols: 3, options: mkOpts(m, shuffle([vals.reduce((a, b) => a + b, 0), m + 1, m - 1, Math.max(...vals)]), 2, numOpt, 1) };
  }
  if (['read', 'diff', 'tot'].includes(p.mode)) {
    const items = sample(FRUIT, 4); let vals; do { vals = items.map(() => p.step * rint(1, 8)); } while (new Set(vals).size < 3);
    const chart = barChart(items, vals, p.step, 'aantal kinderen');
    const i = rnd(4);
    if (p.mode === 'read') return { text: `Hoeveel kinderen kozen ${items[i].sg}?`, stage: chart, cols: 3, options: mkOpts(vals[i], shuffle([vals[i] + p.step, vals[i] - p.step, vals[(i + 1) % 4]]), 2, numOpt, 1) };
    if (p.mode === 'tot') { const t = vals.reduce((a, b) => a + b, 0); return { text: 'Hoeveel kinderen kozen er in totaal?', stage: chart, cols: 3, options: mkOpts(t, shuffle([t + p.step, t - p.step, Math.max(...vals), t + 10]), 2, numOpt, 1) }; }
    let a, b; do { a = rnd(4); b = rnd(4); } while (vals[a] <= vals[b]);
    const d = vals[a] - vals[b];
    return { text: `Hoeveel kinderen meer kozen ${items[a].sg} dan ${items[b].sg}?`, stage: chart, cols: 3, options: mkOpts(d, shuffle([vals[a], vals[b], d + p.step, vals[a] + vals[b]]), 2, numOpt, 1) };
  }
  if (p.mode === 'line' || p.mode === 'linediff') {
    const days = ['ma', 'di', 'wo', 'do', 'vr'], full = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'];
    let v; do { v = days.map(() => rint(4, 22)); } while (new Set(v).size < 5);
    const chart = lineChart(days, v, 2, 'temperatuur (°C)');
    if (p.mode === 'line') { const mx = v.indexOf(Math.max(...v)); return { text: 'Op welke dag was het het warmst?', stage: chart, cols: 3, tx: 1, options: txtChoices(full[mx], sample(full.filter((_, i) => i !== mx), 2)) }; }
    let a, b; do { a = rnd(5); b = rnd(5); } while (v[a] <= v[b]);
    const d = v[a] - v[b];
    return { text: `Hoeveel graden warmer was het op ${full[a]} dan op ${full[b]}?`, stage: chart, cols: 3, options: mkOpts(d, shuffle([v[a], v[b], d + 2, d - 2]), 2, v => `<span class="num s">${v}°</span>`, 1) };
  }
  const nm = pick(KIDS);
  if (p.mode === 'mean') {
    const m = rint(5, 9), devs = shuffle([-2, -1, 0, 1, 2].map(x => x * pick([1, 1, 2]))), adj = devs.reduce((a, b) => a + b, 0);
    devs[4] -= adj; const sc = devs.map(d => m + d);
    if (sc.some(x => x < 0 || x > 10)) return { text: `${nm[0]} haalde deze scores: 6, 7, 8, 9 en 10. Wat is het gemiddelde?`, stage: '<div class="sentence">6 – 7 – 8 – 9 – 10</div>', cols: 3, options: mkOpts(8, [40, 9, 7], 2) };
    const s = sc.reduce((a, b) => a + b, 0);
    return { text: `${nm[0]} haalde deze scores op 10. Wat is het gemiddelde?`, stage: `<div class="sentence">${sc.join(' – ')}</div>`, cols: 3, options: mkOpts(m, shuffle([s, m + 1, m - 1, Math.max(...sc)]), 2) };
  }
  let sc; do { sc = Array.from({ length: 5 }, () => rint(1, 20)); } while (new Set(sc).size < 5 || [...sc].sort((a, b) => a - b)[2] === sc[2]);
  const med = [...sc].sort((a, b) => a - b)[2];
  return { text: 'Wat is de mediaan van deze getallen?', stage: `<div class="sentence">${sc.join(' – ')}</div>`, cols: 3, options: mkOpts(med, shuffle([sc[2], Math.round(sc.reduce((a, b) => a + b, 0) / 5), Math.max(...sc), Math.min(...sc)]), 2) };
});

G('kansen', 'wis', '🎲', 'Kansen', 'Data', {
  L5: ['Zeker, mogelijk of onmogelijk: kans in woorden.', { mode: 'words' }, { mode: 'words' }],
  L6: ['Kans als breuk: knikkers in een zak (niveau 1) en een dobbelsteen (niveau 2).', { mode: 'bag' }, { mode: 'dice' }, '2.5.1, 2.5.4']
}, p => {
  const C = [['🔴', 'rode'], ['🔵', 'blauwe'], ['🟢', 'groene'], ['🟡', 'gele']];
  if (p.mode === 'words') {
    const kind = pick(['zeker', 'mogelijk', 'onmogelijk']), t = pick(C), o = pick(C.filter(c => c !== t));
    const bag = kind === 'zeker' ? Array(rint(3, 6)).fill(t[0]) : kind === 'onmogelijk' ? Array(rint(3, 6)).fill(o[0]) : shuffle([...Array(rint(1, 3)).fill(t[0]), ...Array(rint(1, 3)).fill(o[0])]);
    return { text: `Je neemt zonder kijken één knikker uit de zak. Hoe groot is de kans op een ${t[1]} knikker?`, stage: `<div class="bigemo" style="font-size:44px">👜 ${bag.join('')}</div>`, cols: 3, tx: 1, options: txtChoices(kind, ['zeker', 'mogelijk', 'onmogelijk'].filter(x => x !== kind)) };
  }
  const val = s => { const [a, b] = s.split('/').map(Number); return a / b; };
  if (p.mode === 'bag') {
    const cs = sample(C, 3), n = cs.map(() => rint(1, 5)), tot = n.reduce((a, b) => a + b, 0), i = rnd(3), ans = `${n[i]}/${tot}`;
    const bag = shuffle(cs.flatMap((c, k) => Array(n[k]).fill(c[0]))).join('');
    const cand = [`${n[i]}/${tot - n[i]}`, `${n[(i + 1) % 3]}/${tot}`, `${tot - n[i]}/${tot}`, `1/${tot}`, `1/3`].filter(s => Math.abs(val(s) - val(ans)) > 1e-9 && !s.endsWith('/0'));
    return { text: `Hoe groot is de kans op een ${cs[i][1]} knikker?`, stage: `<div class="bigemo" style="font-size:40px;max-width:640px">👜 ${bag}</div>`, cols: 3, options: mkOpts(ans, shuffle(cand), 2, fracOpt) };
  }
  if (p.mode === 'dice2') {
    const EV2 = [['een som van 7', 6], ['een som van 2', 1], ['een som van 12', 1], ['twee keer hetzelfde getal', 6], ['een som van 10', 3], ['een som van 4', 3]], [ev, k] = pick(EV2), ans = `${k}/36`;
    const cand = ['1/36', '2/36', '3/36', '4/36', '6/36', '5/36', '1/6', '1/12', '7/36'].filter(s2 => Math.abs(val(s2) - val(ans)) > 1e-9);
    return { text: `Je gooit met twee dobbelstenen. Hoe groot is de kans op ${ev}?`, stage: '<span class="bigemo">🎲🎲</span>', cols: 3, options: mkOpts(ans, shuffle(cand), 2, fracOpt) };
  }
  const EV = [['een even getal', 3], ['meer dan vier', 2], ['een zes', 1], ['minder dan drie', 2], ['een oneven getal', 3], ['meer dan één', 5], ['een getal kleiner dan zeven', 6]];
  const [ev, k] = pick(EV), ans = `${k}/6`;
  const cand = ['1/6', '2/6', '3/6', '4/6', '5/6', '6/6', `${k}/${6 - k || 1}`].filter(s => Math.abs(val(s) - val(ans)) > 1e-9);
  return { text: `Je gooit met een dobbelsteen. Hoe groot is de kans op ${ev}?`, stage: '<span class="bigemo">🎲</span>', cols: 3, options: mkOpts(ans, shuffle(cand), 2, fracOpt) };
});

G('dagen', 'wis', '📅', 'Dagen en maanden', 'Meten: tijd', {
  L2: ['De dagen van de week (niveau 1) en de maanden van het jaar (niveau 2) in volgorde.', { list: DAYS, w: 'dag' }, { list: MONTHS, w: 'maand' }]
}, p => {
  const i = rnd(p.list.length), after = Math.random() < .5, n = p.list.length, sk = p.skip || 1, ans = p.list[(i + (after ? sk : -sk) + n) % n];
  const wr = sample(p.list.filter(x => x !== ans && x !== p.list[i]), 2);
  return { text: sk > 1 ? `Welke ${p.w} komt ${N[sk]} ${p.w === 'dag' ? 'dagen' : 'maanden'} ${after ? 'na' : 'vóór'} ${p.list[i]}?` : `Welke ${p.w} komt ${after ? 'na' : 'vóór'} ${p.list[i]}?`, stage: '', cols: 3, tx: 1, options: txtChoices(ans, wr) };
});

/* vraagstukken */
const VS = {
  L2: [[
    () => { const [n, pr] = pick(KIDS), a = rint(5, 12), b = rint(2, 8); return { t: `${n} heeft ${a} knikkers. ${cap(pr)} wint er nog ${b}. Hoeveel knikkers heeft ${pr} nu?`, a: a + b, c: [a - b, a + b + 1, b] }; },
    () => { const a = rint(10, 20), b = rint(2, 9); return { t: `In de bus zitten ${a} kinderen. Bij de halte stappen er ${b} uit. Hoeveel kinderen zitten er nog in de bus?`, a: a - b, c: [a + b, a - b - 1, b] }; }
  ], [
    () => { const [n, pr] = pick(KIDS), a = rint(20, 60), b = rint(10, 35); return { t: `${n} heeft ${a} euro gespaard. ${cap(pr)} krijgt nog ${b} euro van oma. Hoeveel euro heeft ${pr} nu?`, a: a + b, c: [a - b, a + b + 10, a + b - 1] }; },
    () => { const [n, pr] = pick(KIDS), a = rint(40, 99), b = rint(11, a - 5); return { t: `Een boek heeft ${a} bladzijden. ${n} heeft er al ${b} gelezen. Hoeveel bladzijden moet ${pr} nog lezen?`, a: a - b, c: [a + b, a - b + 10, b] }; }
  ]],
  L3: [[
    () => { const a = rint(2, 9), b = rint(2, 10); return { t: `Er zijn ${a} zakjes met elk ${b} snoepjes. Hoeveel snoepjes zijn er in totaal?`, a: a * b, c: [a + b, a * b + b, a * b - a] }; },
    () => { const b = rint(2, 6), k = rint(2, 9); return { t: `${b * k} kinderen worden verdeeld in groepjes van ${b}. Hoeveel groepjes zijn er?`, a: k, c: [b, k + 1, b * k - b] }; }
  ], [
    () => { const [n, pr] = pick(KIDS), a = rint(2, 6), b = rint(3, 9); return { t: `Een doos eieren kost ${a} euro. ${n} koopt ${b} dozen. Hoeveel euro betaalt ${pr}?`, a: a * b, c: [a + b, a * b + a, a * (b - 1)] }; },
    () => { const [n] = pick(KIDS), b = rint(3, 8), k = rint(3, 9); return { t: `${n} verdeelt ${b * k} stickers eerlijk over ${b} vrienden. Hoeveel stickers krijgt elke vriend?`, a: k, c: [b, k + 1, b * k - b] }; }
  ]],
  L4: [[
    () => { const [n, pr] = pick(KIDS), a = rint(2, 5), b = rint(2, 6), note = a * b < 20 ? 20 : 50; return { t: `${n} koopt ${a} schriften van ${b} euro en betaalt met een briefje van ${note} euro. Hoeveel euro krijgt ${pr} terug?`, a: note - a * b, c: [a * b, note - a - b, note - a * b + b] }; },
    () => { const c = rint(3, 5), k = rint(4, 8), tot = c * k, a = rint(8, tot - 8); return { t: `Een klas met ${a} jongens en ${tot - a} meisjes gaat op uitstap. In elke auto kunnen ${c} kinderen. Hoeveel auto's zijn er nodig?`, a: k, c: [tot, k + 1, c] }; }
  ], [
    () => { const l = pick([1, 1.5, 2, 3]), g = pick([25, 50]), ans = l * 100 / g; return { t: `Een fles bevat ${fmt(l)} liter. Hoeveel glazen van ${g} centiliter kan je ermee vullen?`, a: ans, c: [ans * 10, ans / 2, l * g] }; },
    () => { const p = rint(3, 9) * 100, r = rint(2, 4); return { t: `Een fiets kost ${p} euro. Mama betaalt in ${r} gelijke delen. Hoeveel euro betaalt ze per keer?`, a: p / r, c: [p - r, p * r, p / r + 50] }; }
  ]],
  L5: [[
    () => { const [n, pr] = pick(KIDS), b = pick([2, 4, 5, 10]), k = rint(2, 10), w = b * k; let a; do { a = rint(1, b - 1); } while (gcd(a, b) !== 1); return { t: `${n} heeft ${w} euro. ${cap(pr)} geeft ${fracSay(a, b)} ervan uit aan een boek. Hoeveel kost het boek?`, a: a * k, c: [w - a * k, k, a * k + k] }; },
    () => { const p = rint(2, 20) * 10, pc = pick([10, 20, 25, 50]); return { t: `Een jas kost ${p} euro. In de solden krijg je ${pc} procent korting. Hoeveel euro korting krijg je?`, a: p * pc / 100, c: [p - p * pc / 100, pc, p * pc / 10] }; }
  ], [
    () => { const v = rint(5, 12) * 10, t = rint(2, 5); return { t: `Een auto rijdt ${v} kilometer per uur. Hoeveel kilometer rijdt hij in ${t} uur?`, a: v * t, c: [v + t, v * t + v, v * (t - 1)] }; },
    () => { const a = rint(2, 6), u = pick([1.5, 2, 2.5, 3, 1.2]); return { t: `${a} kilogram appelen kost ${fmt(r3(a * u))} euro. Hoeveel kost 1 kilogram?`, a: u, c: [r3(a * u * a), r3(u + 1), r3(a * u - a)] }; }
  ]],
  L6: [[
    () => { const a = rint(2, 6), u = rint(2, 5), b = rint(3, 12); return { t: `${a} schriften kosten samen ${a * u} euro. Hoeveel euro kosten ${b} schriften?`, a: b * u, c: [a * u + b, b * u + u, a * b] }; },
    () => { const a = pick([2, 4, 5]), g = pick([80, 100, 125]), b = pick([3, 6, 8, 10]); return { t: `Voor ${a} personen heb je ${a * g} gram pasta nodig. Hoeveel gram heb je nodig voor ${b} personen?`, a: b * g, c: [a * g + b, b * g + g, a * g * b] }; }
  ], [
    () => { const s = pick([1000, 5000, 10000]), c = rint(2, 12); return { t: `Op een kaart met schaal 1 op ${s} is een weg ${c} cm lang. Hoe lang is die weg in werkelijkheid, in meter?`, a: c * s / 100, c: [c * s, c * s / 1000, c * s / 10] }; },
    () => { const p = rint(2, 20) * 20, pc = pick([10, 20, 25]); return { t: `Een tablet kost ${p} euro. De prijs stijgt met ${pc} procent. Wat is de nieuwe prijs in euro?`, a: p + p * pc / 100, c: [p + pc, p * pc / 100, p - p * pc / 100] }; }
  ], [
    () => { const [n] = pick(KIDS), m = pick([15, 20, 30]), km = rint(2, 6); const per = km * 60 / m; return { t: `${n} fietst ${km} km in ${m} minuten. Hoeveel km fietst ${n} in 1 uur aan dezelfde snelheid?`, a: per, c: [km + 60 - m, r3(km * m / 60), km * 2 + 1] }; },
    () => { const kg = pick([2, 3, 4]), u = pick([1.5, 2, 2.5]), b = pick([5, 6, 7]); return { t: `${kg} kg appelen kost ${fmt(r3(kg * u))} euro. Hoeveel euro kost ${b} kg?`, a: r3(b * u), c: [r3(kg * u + b), r3(b * u + u), r3(kg * u * b)] }; },
    () => { const old = rint(3, 15) * 20, pc = pick([20, 25, 50]), nw2 = old * (100 - pc) / 100; return { t: `Na ${pc} procent korting kost een broek nog ${nw2} euro. Wat was de oude prijs?`, a: old, c: [nw2 + nw2 * pc / 100, nw2 + pc, nw2 * 2] }; }
  ]]
};
G('vraagstukken', 'wis', '🧩', 'Vraagstukken', 'Probleemoplossen', {
  L2: ['Eenvoudige vraagstukken met optellen en aftrekken tot 20 (niveau 1) en tot 100 (niveau 2).', { v: 'L2', i: 0 }, { v: 'L2', i: 1 }],
  L3: ['Vraagstukken met vermenigvuldigen en delen.', { v: 'L3', i: 0 }, { v: 'L3', i: 1 }],
  L4: ['Vraagstukken met twee bewerkingen; met maten en geld (niveau 2).', { v: 'L4', i: 0 }, { v: 'L4', i: 1 }, '2.6.1, 2.6.2'],
  L5: ['Vraagstukken met breuken en procenten (niveau 1), snelheid en eenheidsprijs (niveau 2).', { v: 'L5', i: 0 }, { v: 'L5', i: 1 }],
  L6: ['Samengestelde vraagstukken: regel van drie (niveau 1), schaal en procenten (niveau 2).', { v: 'L6', i: 0 }, { v: 'L6', i: 1 }, '2.6.2']
}, p => {
  const q = pick(VS[p.v][p.i])();
  return { text: q.t, stage: '', cols: 3, options: mkOpts(q.a, shuffle(q.c), 2, numOpt, 0) };
});
