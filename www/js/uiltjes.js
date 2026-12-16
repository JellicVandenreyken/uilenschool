"use strict";
/* Uilenschool – Uiltjes: profielen, kenteken, veertjes, nest, badges, tijdrace, herhaling, pad-rondes */
/* =====================================================================
   Uiltjes: één profiel per kind (geen namen), veertjes, nest, badges, herhaling
   ===================================================================== */
const OWLS = [
  { id: 'oranje', c: '#ff9f68', d: '#d9703f', n: 'oranje' }, { id: 'blauw', c: '#6aa9f0', d: '#3f7fc9', n: 'blauwe' },
  { id: 'groen', c: '#63c27a', d: '#3d9a55', n: 'groene' }, { id: 'paars', c: '#a98be0', d: '#7d5fc0', n: 'paarse' },
  { id: 'roze', c: '#f28bb5', d: '#cf5f8d', n: 'roze' }, { id: 'geel', c: '#f2c94c', d: '#c49a1c', n: 'gele' }];
/* prentjes: zo kan een hele klas elk een eigen uiltje hebben (kleur + prentje); het uiltje zelf blijft groeien */
const SYMS = [['🚜', 'de tractor'], ['🍦', 'het ijsje'], ['🧸', 'het beertje'], ['🚂', 'de trein'], ['⚽', 'de bal'], ['🚀', 'de raket'],
  ['🌈', 'de regenboog'], ['🐞', 'het lieveheersbeestje'], ['🍓', 'de aardbei'], ['🦋', 'de vlinder'], ['🌻', 'de zonnebloem'], ['🐟', 'de vis'],
  ['🎈', 'de ballon'], ['🍎', 'de appel'], ['🚲', 'de fiets'], ['⭐', 'de ster'], ['🦕', 'de dino'], ['🐢', 'de schildpad'],
  ['🍉', 'de watermeloen'], ['🎸', 'de gitaar'], ['🚒', 'de brandweerwagen'], ['🐸', 'de kikker'], ['🌙', 'de maan'], ['🍄', 'de paddenstoel'],
  ['🐝', 'de bij'], ['🐳', 'de walvis'], ['🍒', 'de kersen'], ['🦊', 'de vos'], ['🐧', 'de pinguïn'], ['🎨', 'het verfpalet'], ['🚁', 'de helikopter'], ['🍩', 'de donut']];
const profOf = pid => (typeof profiles !== 'undefined' && profiles ? profiles : []).find(p => p.id === pid);
const colOf = pid => { const p = profOf(pid); return (p && p.col) || pid; };
const symOf = pid => { const p = profOf(pid); return p && p.sym ? SYMS.find(x => x[0] === p.sym) || null : null; };
const OWL = id => OWLS.find(o => o.id === colOf(id)) || OWLS[0];
/* kleuters herkennen hun uiltje aan een prentje, vanaf het 1ste leerjaar aan hun klasnummer */
const MAX_NR = 40;
const isLager = pid => { const p = profOf(pid), g = p && p.grade && GR(p.grade); return !!(g && !g.k); };
function badgeOf(pid) {
  const p = profOf(pid); if (!p) return null;
  /* zelf gekozen na een nieuwe klas (of door de juf): dat kenteken gaat voor */
  if (p.pref === 'sym' && symOf(pid)) { const sy = symOf(pid); return { t: 'sym', v: sy[0], name: sy[1] }; }
  if (p.pref === 'nr' && p.nr) return { t: 'nr', v: p.nr };
  if (p.nr && (isLager(pid) || !p.sym)) return { t: 'nr', v: p.nr };
  const sy = symOf(pid); if (sy) return { t: 'sym', v: sy[0], name: sy[1] };
  return p.nr ? { t: 'nr', v: p.nr } : null;
}
const freeNrs = () => { const used = new Set(profiles.map(p => p.nr).filter(Boolean)); return Array.from({ length: MAX_NR }, (_, i) => i + 1).filter(n => !used.has(n)); };
function ensureNr(e) { const g = e && e.grade && GR(e.grade); if (g && !g.k && !e.nr && e.pref !== 'sym') e.nr = freeNrs()[0]; }
const owlName = id => { const b = badgeOf(id); return cap(OWL(id).n) + ' uil' + (b ? (b.t === 'nr' ? ' nr. ' + b.v : ' ' + b.v) : ''); };
const owlSpeak = id => { const b = badgeOf(id); return OWL(id).n + ' uil' + (b ? (b.t === 'nr' ? ' nummer ' + nw(b.v) : ' met ' + b.name) : ''); };
const freeSyms = () => SYMS.filter(x => !profiles.some(p => p.sym === x[0]));
const MAX_OWLS = MAX_NR;
/* het kenteken op het uiltje: een prentje of een nummer */
function badgeSVG(b, cx, cy, r, big) {
  const ink = '#3a2e28';
  const txt = b.t === 'nr'
    ? `<text x="${cx}" y="${cy + r * .36}" font-size="${(String(b.v).length > 1 ? 1.02 : 1.2) * r}" font-weight="900" font-family="Nunito,Trebuchet MS,system-ui,sans-serif" fill="${ink}" text-anchor="middle">${b.v}</text>`
    : `<text x="${cx}" y="${cy + r * .42}" font-size="${r * 1.17}" text-anchor="middle">${b.v}</text>`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${b.t === 'nr' ? '#fff3b8' : '#fff'}" stroke="${ink}" stroke-width="${big ? 3 : 2.5}"/>` + txt;
}
let profiles = store.get('profiles', null);
if (!Array.isArray(profiles) || !profiles.length) {
  /* eerste keer met uiltjes: de bestaande sterren gaan naar het oranje uiltje */
  profiles = [{ id: 'oranje' }]; store.set('profiles', profiles);
  if (!store.get('p_oranje', null)) store.set('p_oranje', { best, grade: settings.grade, levels: settings.levels || {} });
}
let P = null;
const blankP = () => ({ best: {}, feathers: 0, badges: {}, review: {}, grade: null, levels: {}, view: null, rec: {}, stickers: [] });
const loadP = id => Object.assign(blankP(), store.get('p_' + id, {}), { id });
function saveP() { if (P) store.set('p_' + P.id, P); }
function selectProfile(id) {
  P = loadP(id); best = P.best; settings.grade = P.grade && GR(P.grade) ? P.grade : null; settings.levels = P.levels;
  store.set('cur', id); save();
}
/* dagnummer in lokale tijd */
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };

/* groei en nest */
const STAGES = [[0, 'een ei'], [5, 'een kuikentje'], [20, 'een jonge uil'], [50, 'een echte uil'], [100, 'een wijze uil'], [200, 'een meesteruil']];
const NEST = [[3, '🍂', 'herfstblaadjes'], [10, '🍄', 'een paddenstoel'], [18, '🌸', 'een bloem'], [27, '🏮', 'een lampje'], [37, '📚', 'boekjes'],
  [48, '🐞', 'een lieveheersbeestje'], [60, '🎈', 'een ballon'], [73, '🔭', 'een verrekijker'], [87, '🌙', 'de maan'], [102, '⭐', 'een ster'],
  [118, '🦋', 'een vlinder'], [135, '🎀', 'een strik'], [153, '🍎', 'een appel'], [172, '🌈', 'een regenboog']];
const NEST_POS = [[45, 240, 30], [332, 236, 34], [92, 242, 28], [300, 128, 34], [372, 240, 30], [258, 230, 22], [66, 120, 40], [352, 182, 30],
  [292, 72, 36], [236, 40, 26], [112, 66, 30], [200, 244, 22], [150, 244, 24], [160, 50, 44]];
const stageOf = f => STAGES.filter(x => f >= x[0]).length - 1;
const itemsOf = f => NEST.filter(x => f >= x[0]).length;
function nextGoal(f) {
  const g = STAGES.find(x => x[0] > f), it = NEST.find(x => x[0] > f);
  if (!g && !it) return null;
  const grow = g && (!it || g[0] <= it[0]), to = grow ? g[0] : it[0];
  const all = [0, ...STAGES.map(x => x[0]), ...NEST.map(x => x[0])].filter(x => x <= f);
  return { need: to - f, from: Math.max(...all), to, grow };
}
const FEATHER = '<svg class="fea" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 2.5C12 3.5 6 9 5 17l-2 4 1 1 4-2c8-1 12.5-7 12.5-17.5z" fill="#ffc93c" stroke="#3a2e28" stroke-width="1.4" stroke-linejoin="round"/><path d="M5.5 19.5 16 8" stroke="#3a2e28" stroke-width="1.4" stroke-linecap="round"/></svg>';
const veer = n => n === 1 ? 'één veertje' : nw(n) + ' veertjes';
function goalText(f) {
  const ng = nextGoal(f);
  if (!ng) return ['Je uil is helemaal volgroeid. Het nest is vol!', 'Je uil is helemaal volgroeid en je nest is vol. Knap!'];
  const w = ng.grow ? 'je uil groeit' : 'er komt iets nieuws in je nest';
  return [`Nog ${ng.need} ${ng.need === 1 ? 'veertje' : 'veertjes'} en ${w}.`, `Nog ${veer(ng.need)} en ${w}.`];
}
function progHTML(f) {
  const ng = nextGoal(f), pct = ng ? Math.round(100 * (f - ng.from) / (ng.to - ng.from)) : 100;
  return `<div class="prog" role="img" aria-label="${goalText(f)[0]}"><i style="width:${pct}%"></i></div><div class="small">${goalText(f)[0]}</div>`;
}

/* de uil zelf: getekend in SVG, groeit mee */
function owlSVG(id, st, cls, symE) {
  const b = symE !== undefined ? (typeof symE === 'number' ? { t: 'nr', v: symE } : { t: 'sym', v: symE }) : badgeOf(id);
  /* keuzekaartjes: kleiner uiltje, groot kenteken, zodat kinderen hun uiltje snel herkennen */
  if (b && /\bcard\b/.test(cls || '')) {
    const inner = owlBody(id, st).replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return `<svg class="owlsvg ${cls}" viewBox="0 0 120 120" aria-hidden="true"><svg x="0" y="4" width="80" height="80" viewBox="0 0 120 120">${inner}</svg>${badgeSVG(b, 84, 84, 33, true)}</svg>`;
  }
  return owlBody(id, st, cls).replace(/<\/svg>$/, (b ? badgeSVG(b, 97, 97, 20) : '') + '</svg>');
}
function owlBody(id, st, cls) {
  const o = OWL(id), ink = '#3a2e28';
  if (st <= 0) return `<svg class="owlsvg ${cls || ''}" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="72" rx="34" ry="42" fill="#fff8e8" stroke="${ink}" stroke-width="3"/>` +
    `<circle cx="46" cy="58" r="7" fill="${o.c}"/><circle cx="72" cy="80" r="9" fill="${o.c}"/><circle cx="52" cy="96" r="5" fill="${o.c}"/><circle cx="76" cy="50" r="4" fill="${o.c}"/>` +
    `<path d="M38 70 l8 -6 l7 7 l8 -7 l7 6" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  const sc = [0, .62, .76, .88, 1, 1][st];
  let g = '';
  if (st >= 2) g += `<polygon points="28,40 30,12 48,32" fill="${o.d}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><polygon points="92,40 90,12 72,32" fill="${o.d}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
  else g += `<path d="M52 30 q4 -12 8 0 q4 -12 8 0" fill="${o.c}" stroke="${ink}" stroke-width="2.5"/>`;
  g += `<ellipse cx="60" cy="68" rx="40" ry="44" fill="${o.c}" stroke="${ink}" stroke-width="3"/>`;
  g += `<ellipse cx="22" cy="78" rx="9" ry="22" fill="${o.d}" stroke="${ink}" stroke-width="2.5" transform="rotate(12 22 78)"/><ellipse cx="98" cy="78" rx="9" ry="22" fill="${o.d}" stroke="${ink}" stroke-width="2.5" transform="rotate(-12 98 78)"/>`;
  g += `<ellipse cx="60" cy="84" rx="25" ry="25" fill="#fff3e0" stroke="${ink}" stroke-width="2"/>`;
  if (st >= 3) g += `<path d="M50 80 q4 4 8 0 M62 80 q4 4 8 0 M56 92 q4 4 8 0" fill="none" stroke="${o.d}" stroke-width="2.4" stroke-linecap="round"/>`;
  g += `<circle cx="44" cy="54" r="14" fill="#fff" stroke="${ink}" stroke-width="2.5"/><circle cx="76" cy="54" r="14" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
  g += `<circle cx="46" cy="56" r="6.5" fill="${ink}"/><circle cx="74" cy="56" r="6.5" fill="${ink}"/><circle cx="48" cy="53" r="2.2" fill="#fff"/><circle cx="76" cy="53" r="2.2" fill="#fff"/>`;
  if (st >= 4) g += `<circle cx="44" cy="54" r="17" fill="none" stroke="${ink}" stroke-width="3"/><circle cx="76" cy="54" r="17" fill="none" stroke="${ink}" stroke-width="3"/><path d="M59 52 q1 -3 2 0" stroke="${ink}" stroke-width="3" fill="none"/>`;
  g += `<polygon points="53,66 67,66 60,77" fill="#ffb020" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`;
  g += `<ellipse cx="48" cy="111" rx="7" ry="4" fill="#ffb020" stroke="${ink}" stroke-width="2"/><ellipse cx="72" cy="111" rx="7" ry="4" fill="#ffb020" stroke="${ink}" stroke-width="2"/>`;
  if (st >= 5) g += `<polygon points="60,4 92,16 60,28 28,16" fill="${ink}"/><rect x="44" y="18" width="32" height="12" fill="${ink}"/><path d="M90 16 v14" stroke="#ffc93c" stroke-width="3"/><circle cx="90" cy="32" r="3.5" fill="#ffc93c"/>`;
  return `<svg class="owlsvg ${cls || ''}" viewBox="0 0 120 120" aria-hidden="true"><g transform="translate(60 116) scale(${sc}) translate(-60 -116)">${g}</g></svg>`;
}
const myOwl = cls => owlSVG(P.id, stageOf(P.feathers), cls);

/* badges per leerdomein en klas */
const BADGE_NAME = { wis: 'Rekenuil', ruimte: 'Meetuil', ned: 'Taaluil', fr: 'Franse uil', en: 'Engelse uil', de: 'Duitse uil', test: 'Schoolklare uil' };
const badgeName = (a, g) => a === 'ruimte' && g.k ? 'Vormenuil' : BADGE_NAME[a];
const AREA = id => AREAS.find(a => a.id === id);
function badgeState(gid, area, b) {
  b = b || best;
  const list = gamesFor(gid).filter(x => x.area === area); if (!list.length) return null;
  const mx = (x, ls) => Math.max(0, ...ls.map(L => b[x.id + '_' + gid + '_' + L] || 0));
  const played = list.filter(x => mx(x, [1, 2, 3]) > 0).length, gold = list.filter(x => mx(x, [2, 3]) >= 3).length;
  return { total: list.length, played, gold, lvl: gold === list.length ? 2 : played === list.length ? 1 : 0 };
}
function newBadges(gid) {
  const out = [];
  AREAS.forEach(a => { const st = badgeState(gid, a.id), k = gid + '_' + a.id;
    if (st && st.lvl > (P.badges[k] || 0)) { P.badges[k] = st.lvl; out.push([a.id, st.lvl]); } });
  return out;
}
function badgeHTML(gid, area, lvl, noGrade) {
  const g = GR(gid);
  return `<div class="badge l${lvl}"><span class="medal">${AREA(area).ico}</span><span class="bn">${badgeName(area, g)}</span><span class="bl">${lvl === 2 ? '🏆 Kampioen' : lvl === 1 ? 'Ontdekker' : 'nog niet'}${noGrade ? '' : ' · ' + g.name}</span></div>`;
}

/* tijdrace en combo's (4de–6de leerjaar), stickers */
const raceOn = g => ['L4', 'L5', 'L6'].includes(g.id) && settings.race !== false;
const mmss = ms => { const t = Math.round(ms / 1000); return Math.floor(t / 60) + ':' + pad2(t % 60); };
const tijdSay = ms => { const t = Math.round(ms / 1000), m = Math.floor(t / 60), x = t % 60; return (m ? (m === 1 ? 'één minuut' : nw(m) + ' minuten') + (x ? ' en ' : '') : '') + (x || !m ? (x === 1 ? 'één seconde' : nw(x) + ' seconden') : ''); };
let raceTimer = null;
function stopRace() { if (raceTimer) clearInterval(raceTimer); raceTimer = null; }
function tickRace() { const c = $('#raceChip'); if (c && cur) c.textContent = '⏱️ ' + mmss(Date.now() - cur.t0); }
function showCombo() { const c = $('#comboChip'); if (!c) return; const n = cur && cur.race ? cur.combo : 0;
  c.textContent = n >= 2 ? `🔥 ${n} op rij` : ''; c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
const STICKERS = [['🐬', 'een dolfijn'], ['🦊', 'een vos'], ['🐢', 'een schildpad'], ['🦄', 'een eenhoorn'], ['🚀', 'een raket'], ['🌻', 'een zonnebloem'],
  ['🐙', 'een octopus'], ['🦖', 'een dinosaurus'], ['🍩', 'een donut'], ['🎸', 'een gitaar'], ['🐝', 'een bij'], ['🦔', 'een egel'],
  ['🐧', 'een pinguïn'], ['🍉', 'een watermeloen'], ['🦒', 'een giraf'], ['🐳', 'een walvis'], ['🏰', 'een kasteel'], ['🦁', 'een leeuw'],
  ['🐿️', 'een eekhoorn'], ['🌵', 'een cactus'], ['⚽', 'een voetbal'], ['🧁', 'een cupcake'], ['🐸', 'een kikker'], ['🐼', 'een panda']];
const STICKER_CHANCE = 0.25;
const DANCES = ['d-hop', 'd-spin', 'd-wiggle', 'd-flap'];
const gemHTML = (x, gid) => best[x.id + '_' + gid + '_3'] === 3 ? '<span class="gem" title="Uitdaging gehaald">💎</span>' : '';

/* nog eens oefenen: spelletjes met 1 ster komen na twee dagen terug */
const REVIEW_DAYS = 2;
const dueReviews = gid => Object.values(P.review).filter(r => r.grade === gid && r.due <= today() && gamesFor(gid).some(x => x.id === r.game));
function reviewHTML(g) {
  const due = dueReviews(g.id).slice(0, 3); if (!due.length) return '';
  return `<div class="review"><button class="round say" data-say="De uil wil nog eens oefenen. Tik op een spelletje en verdien extra veertjes." aria-label="Voorlezen">🦉</button>` +
    `<div class="rtx">De uil wil nog eens oefenen!<div class="small">Speel opnieuw en verdien extra veertjes ${FEATHER}</div></div><div class="rtiles">` +
    due.map(r => { const x = GAMES.find(y => y.id === r.game);
      return `<button class="tile" data-game="${x.id}" data-lvl="${r.L}"><span class="ico">${x.ico}</span><span class="nm">${x.name}</span><span class="small">niveau ${'⭐'.repeat(r.L)}</span></button>`; }).join('') + '</div></div>';
}

/* avonturenpad: volgorde van de haltes, en de halte na een spel */
const padList = gid => { const all = []; AREAS.forEach(a => all.push(...gamesFor(gid).filter(x => x.area === a.id))); return all; };
function nextOnPad(game, gid) { const l = padList(gid), i = l.findIndex(x => x.id === game.id); return i >= 0 && i < l.length - 1 ? l[i + 1] : null; }

/* ronde op het pad: welke haltes zijn in deze ronde al gespeeld */
const runKey = (gid, L) => gid + '_' + L;
function padRun(gid, L) {
  P.run = P.run || {}; const k = runKey(gid, L);
  if (!P.run[k]) P.run[k] = padList(gid).filter(x => best[x.id + '_' + gid + '_' + L] > 0).map(x => x.id);
  return P.run[k];
}
const LVNAME = ['', 'niveau één', 'niveau twee', 'niveau drie'];
const padComplete = (gid, L) => { const run = padRun(gid, L); return padList(gid).every(x => run.includes(x.id)); };
/* waar brengt de beker je heen? eerst een niveau dat nog niet uitgespeeld is, daarna de volgende klas */
function trophyTarget(gid, L) {
  for (const l of [L + 1, L + 2, 1, 2, 3]) if (l >= 1 && l <= 3 && l !== L && !padComplete(gid, l)) return { lv: l };
  const nx = GRADES[GRADES.findIndex(x => x.id === gid) + 1];
  return nx ? { gr: nx } : { round: true };
}
