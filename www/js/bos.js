"use strict";
/* Uilenschool – Het bos: bosvriendjes, stickers per leeftijd, avonturenpad */
/* ============ het bos: vaste bosvriendjes en een eindpunt per niveau, elk een sticker ============ */
const FRIENDS = [['🦊', 'het vosje'], ['🦔', 'het egeltje'], ['🐿️', 'het eekhoorntje'], ['🐻', 'het beertje'], ['🦌', 'het hertje'], ['🐇', 'het konijntje'],
  ['🐸', 'het kikkertje'], ['🐞', 'het lieveheersbeestje'], ['🦋', 'de vlinder'], ['🐌', 'het slakje'], ['🐝', 'het bijtje'], ['🦡', 'de das'],
  ['🐗', 'het everzwijntje'], ['🐦', 'het vogeltje'], ['🦆', 'het eendje'], ['🐢', 'het schildpadje'], ['🐛', 'het rupsje'], ['🐁', 'het muisje'],
  ['🍄', 'de paddenstoel'], ['🌰', 'de kastanje'], ['🍓', 'de bosaardbei'], ['🐜', 'het miertje'], ['🦎', 'de hagedis'], ['🐟', 'het visje']];
/* vanaf het 1ste leerjaar: per leerjaar een eigen bos met stickers die bij de leeftijd passen; kleuters houden de bosvriendjes */
const THEMES = {
  L1: ['het dinobos', [['🦕', 'de brontosaurus'], ['🦖', 'de T-rex'], ['🥚', 'het dino-ei'], ['🌋', 'de vulkaan'], ['🦴', 'het dinobot'], ['🐊', 'de krokodil'],
    ['🦎', 'de hagedis'], ['🐢', 'de schildpad'], ['🌴', 'de palmboom'], ['🐉', 'de draak'], ['👣', 'de voetafdruk'], ['🌿', 'de varen'],
    ['🐸', 'de kikker'], ['🐍', 'de slang'], ['🏝️', 'het eiland'], ['☄️', 'de komeet'], ['🦜', 'de papegaai'], ['🐒', 'het aapje']]],
  L2: ['het ridderbos', [['🐉', 'de draak'], ['👑', 'de kroon'], ['🛡️', 'het schild'], ['🐴', 'het paard'], ['🗝️', 'de sleutel'], ['🧙', 'de tovenaar'],
    ['🧚', 'de fee'], ['🦄', 'de eenhoorn'], ['💎', 'de edelsteen'], ['📜', 'de perkamentrol'], ['🧝', 'de elf'], ['🐸', 'de kikkerprins'],
    ['🍎', 'de toverappel'], ['🕯️', 'de kaars'], ['🔮', 'de glazen bol'], ['⚗️', 'het toverdrankje'], ['🧜', 'de zeemeermin'], ['🧞', 'de geest uit de lamp']]],
  L3: ['het piratenbos', [['🏴‍☠️', 'de piratenvlag'], ['🦜', 'de papegaai'], ['🧭', 'het kompas'], ['💰', 'de buidel goud'], ['🗺️', 'de schatkaart'], ['⚓', 'het anker'],
    ['🐙', 'de octopus'], ['🦀', 'de krab'], ['🏝️', 'het eiland'], ['🔭', 'de verrekijker'], ['⛵', 'het zeilschip'], ['🐚', 'de schelp'],
    ['🦈', 'de haai'], ['🐳', 'de walvis'], ['🍍', 'de ananas'], ['🥥', 'de kokosnoot'], ['🌊', 'de golf'], ['🐠', 'de tropische vis']]],
  L4: ['het sportbos', [['⚽', 'de voetbal'], ['🏀', 'de basketbal'], ['🏐', 'de volleybal'], ['🎾', 'de tennisbal'], ['🏓', 'het pingpongbatje'], ['🏸', 'de shuttle'],
    ['🥅', 'het doel'], ['🛹', 'het skateboard'], ['🚴', 'de wielrenner'], ['🏊', 'de zwemmer'], ['⛸️', 'de schaats'], ['🎿', 'de ski'],
    ['🥇', 'de gouden medaille'], ['🥈', 'de zilveren medaille'], ['🥉', 'de bronzen medaille'], ['🤸', 'de radslag'], ['🧗', 'de klimmer'], ['🛶', 'de kano']]],
  L5: ['het ruimtebos', [['🚀', 'de raket'], ['🛸', 'de vliegende schotel'], ['🪐', 'de ringplaneet'], ['🌍', 'de aarde'], ['🌙', 'de maan'], ['☄️', 'de komeet'],
    ['👽', 'het ruimtewezentje'], ['🛰️', 'de satelliet'], ['🔭', 'de telescoop'], ['⭐', 'de ster'], ['👩‍🚀', 'de astronaut'], ['🌞', 'de zon'],
    ['🌌', 'de melkweg'], ['🌠', 'de vallende ster'], ['🤖', 'de ruimterobot'], ['📡', 'de schotelantenne'], ['🌗', 'de halve maan'], ['🌑', 'de nieuwe maan']]],
  L6: ['het uitvindersbos', [['🎧', 'de koptelefoon'], ['🎸', 'de elektrische gitaar'], ['🎮', 'de spelcomputer'], ['🤖', 'de robot'], ['📷', 'het fototoestel'], ['🔬', 'de microscoop'],
    ['🧪', 'de proefbuis'], ['💡', 'de lamp'], ['🎬', 'de filmklapper'], ['🎤', 'de microfoon'], ['🥁', 'de drum'], ['🎹', 'het keyboard'],
    ['💻', 'de laptop'], ['🧲', 'de magneet'], ['⚙️', 'het tandwiel'], ['🧬', 'de DNA-streng'], ['🔋', 'de batterij'], ['🎨', 'het verfpalet']]]};
const forestName = gid => (THEMES[gid] || ['het bos'])[0];
const LANDMARK = [null, ['🔥', 'het kampvuur'], ['⛺', 'het tentje'], ['🏰', 'het kasteel']];
const DECOS = ['🌲', '🌳', '🌲', '🌿', '🌼', '🌷', '🍄', '🌾', '🍀', '🌲', '🌳', '🌻'];
/* vaste willekeur: elk bos ziet er altijd hetzelfde uit */
const seedRng = str => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const stickerId = (gid, L, slot) => gid + '_' + L + '_' + slot;
function forestOf(gid, L) {
  const list = padList(gid), n = list.length, f = Math.max(2, Math.min(6, Math.round(n / 4)));
  const th = THEMES[gid], r = seedRng('bos' + gid + L), pool = (th ? th[1] : FRIENDS).slice();
  /* kleuters: bosvriendjes in vaste willekeurige volgorde; leerjaren: de reeks in volgorde (de bekendste eerst), elk niveau verder in de reeks */
  if (!th) for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pk = k => th ? pool[((L - 1) * f + k - 1) % pool.length] : pool[k - 1];
  const spots = [], used = new Set();
  for (let k = 1; k <= f && k <= n; k++) { let i = Math.min(n - 1, Math.max(0, Math.round(k * n / (f + 1)) - 1)); while (used.has(i) && i < n - 1) i++;
    if (used.has(i)) continue; used.add(i); spots.push({ i, game: list[i].id, slot: k, e: pk(k)[0], name: pk(k)[1], id: stickerId(gid, L, k), obj: !!th }); }
  return { spots, fin: { e: LANDMARK[L][0], name: LANDMARK[L][1], id: stickerId(gid, L, 'f') } };
}
const hasSticker = id => (P.forest || []).includes(id);
function friendSay(name, got, fin, obj) {
  if (obj || fin) return got ? `${cap(name)} zit al in je stickerboek.` :
    fin ? `Hier staat ${name}. Speel het hele pad uit en ${name} komt in je stickerboek.` : `Hier wacht ${name}. Speel dit spelletje uit en ${name} komt in je stickerboek.`;
  return got ? `Hallo! Ik ben ${name}. Ik zit al in je stickerboek.` :
    fin ? `Hier staat ${name}. Speel het hele pad uit en ${name} komt in je stickerboek.` : `Hallo! Ik ben ${name}. Speel dit spelletje uit en ik kom in je stickerboek.`;
}

/* avonturenpad als bospad */
function padHTML(g, L, list) {
  const H = 156, xs = [24, 50, 76, 50], n = list.length + 1;
  const pts = Array.from({ length: n }, (_, i) => [xs[i % 4], i * H + 170]);
  const run = padRun(g.id, L), nextI = list.findIndex(x => !run.includes(x.id)), wins = (P.wins || {})[runKey(g.id, L)] || 0;
  const due = new Set(dueReviews(g.id).filter(r => r.L === L).map(r => r.game));
  /* kronkelend aarden pad met zachte bochten */
  const d = `M50 10 C50 40 ${pts[0][0]} ${pts[0][1] - 60} ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p, i) => { const q = pts[i];
    return `C${q[0]} ${q[1] + H * .55} ${p[0]} ${p[1] - H * .55} ${p[0]} ${p[1]}`; }).join(' ');
  const ns = 'fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"';
  /* bomen, struiken en bloemen aan de kant waar geen halte of vriendje staat */
  const r = seedRng('deco' + g.id), forest = forestOf(g.id, L), spotAt = {}; forest.spots.forEach(sp => spotAt[sp.i] = sp);
  let deco = '';
  pts.forEach((p, i) => { const fx = p[0] <= 50 ? p[0] + 19 : p[0] - 19, free = p[0] === 24 ? [66, 96] : p[0] === 76 ? [4, 34] : (spotAt[i] || i === n - 1 ? [4, 30] : [70, 96]);
    const k = 3 + Math.floor(r() * 2);
    for (let j = 0; j < k; j++) { const x = free[0] + r() * (free[1] - free[0]), y = p[1] - H / 2 + 18 + r() * (H - 36), e = DECOS[Math.floor(r() * DECOS.length)];
      if (Math.abs(x - fx) < 10 && Math.abs(y - p[1]) < 40) continue;
      deco += `<span class="deco" style="left:${x.toFixed(1)}%;top:${y.toFixed(0)}px;font-size:${(28 + r() * 18).toFixed(0)}px">${e}</span>`; } });
  const fr = forest.spots.map(sp => { const p = pts[sp.i], x = p[0] <= 50 ? p[0] + 19 : p[0] - 19, got = hasSticker(sp.id);
    return `<button class="friend ${got ? 'got' : 'wait'}" data-friend="${encodeURIComponent(friendSay(sp.name, got, false, sp.obj))}" style="left:${x}%;top:${p[1] + 6}px" aria-label="${sp.name}">${sp.e}<span class="bub2">${got ? '✓' : '!'}</span></button>`; }).join('');
  const lp = pts[n - 1], lx = lp[0] <= 50 ? lp[0] + 22 : lp[0] - 22, lgot = hasSticker(forest.fin.id);
  const land = `<button class="land ${lgot ? 'got' : ''}" data-friend="${encodeURIComponent(friendSay(forest.fin.name, lgot, true))}" style="left:${lx}%;top:${lp[1] + 4}px" aria-label="${forest.fin.name}">${forest.fin.e}<span class="bub2">${lgot ? '✓' : '!'}</span></button>`;
  return `<div class="pad" style="height:${n * H + 120}px"><svg viewBox="0 0 100 ${n * H + 120}" preserveAspectRatio="none" aria-hidden="true">` +
    `<path d="${d}" ${ns} stroke="#9c6b3a" stroke-width="30"/><path d="${d}" ${ns} stroke="#d9b27a" stroke-width="22"/>` +
    `<path d="${d}" ${ns} stroke="#ecd3a3" stroke-width="5" stroke-dasharray="2 22"/></svg>` +
    `<div class="gate">🌲 ${cap(forestName(g.id))} van ${deHet(g)} ${g.name} 🌲</div>` + deco + fr + land +
    list.map((x, i) => { const s = best[x.id + '_' + g.id + '_' + L] || 0;
      return `<button class="stop a-${x.area} ${run.includes(x.id) ? 'done' : ''} ${i === nextI ? 'next' : ''}" data-game="${x.id}" style="left:${pts[i][0]}%;top:${pts[i][1]}px" aria-label="${x.name}">` +
        `${i === nextI ? `<span class="here">${myOwl('mini')}</span>` : ''}${due.has(x.id) ? '<span class="rev">🔁</span>' : ''}${gemHTML(x, g.id)}<span class="bub">${x.ico}</span><span class="nm">${x.name}</span><span class="st">${starHTML(s)}</span></button>`; }).join('') +
    `<button class="flag ${nextI < 0 ? 'win' : ''}" data-flag style="left:${pts[n - 1][0]}%;top:${pts[n - 1][1]}px" aria-label="${nextI < 0 ? (L < 3 ? 'Beker: naar het volgende niveau' : 'Beker: opnieuw beginnen') : 'Finish'}">` +
    `${nextI < 0 ? `<span class="here">${myOwl('mini')}</span>🏆${(t => t.lv ? `<span class="wins go">▶️ ${'⭐'.repeat(t.lv)}</span>` : t.gr ? `<span class="wins go">▶️ ${t.gr.ico} ${t.gr.name}</span>` : '')(trophyTarget(g.id, L))}` : '🏁'}${wins ? `<span class="wins">🏆 × ${wins}</span>` : ''}</button></div>`;
}
