"use strict";
/* Uilenschool – Spelletjes: KOALA- en TOETER-stijl (3de kleuterklas) */
/* ============================ OEFENMODULES 3DE KLEUTERKLAS ============================
   In de stijl van de KOALA-taalscreening (luistervaardigheid) en de TOETER(S)-test
   (taal- en rekenvoorwaarden). Dit zijn GEEN officiële testitems en er wordt geen score
   gegeven: het zijn speelse oefeningen rond dezelfde vaardigheden. Beide zijn aan/uit te
   zetten in "Voor juf, meester en ouders". */

/* ---------- KOALA-stijl: luisteren ---------- */
const KO_VERHAAL = [
  ['Het konijntje Pluis had honger. Het huppelde naar de tuin en at een grote wortel. Daarna ging het slapen.', 'Wat at Pluis?', '🥕', ['🍎', '🧀']],
  ['Lotte gaat naar de zee. Ze neemt haar emmer en schepje mee. Ze bouwt een groot zandkasteel.', 'Wat bouwt Lotte?', '🏰', ['🚗', '⛄']],
  ['Het regent. Bram trekt zijn laarzen aan en neemt zijn paraplu mee. Hij springt in alle plassen.', 'Wat neemt Bram mee?', '☂️', ['🕶️', '🪁']],
  ['De juf is jarig. De kinderen zingen een liedje en de juf krijgt een taart met kaarsjes.', 'Wat krijgt de juf?', '🎂', ['🍕', '🥕']],
  ['De poes zit hoog in de boom. Ze durft niet naar beneden. De brandweer komt met een grote ladder.', 'Wie komt de poes helpen?', '🚒', ['🚑', '🚌']],
  ['Opa en Mila gaan vissen. Mila vangt een kleine vis. Ze zet de vis terug in het water.', 'Wat vangt Mila?', '🐟', ['🐸', '🦆']],
  ['Na het turnen heeft Noah dorst. Hij drinkt een groot glas melk.', 'Wat drinkt Noah?', '🥛', ['🧃', '☕']],
  ['In de herfst vallen de blaadjes van de bomen. Sam maakt een grote hoop blaadjes en springt erin.', 'Waarin springt Sam?', '🍂', ['❄️', '🌊']],
  ['Ella zoekt haar knuffelbeer. Hij ligt niet in haar bed. Ze vindt hem onder de tafel.', 'Wat zocht Ella?', '🧸', ['⚽', '🐶']],
  ['Het is nacht. De uil wordt wakker en vliegt over het bos. De maan schijnt helder.', 'Wie wordt wakker in de nacht?', '🦉', ['🐔', '🐝']]
];
const KO_MEDEDELING = [
  ['Morgen gaan we naar het bos. Neem je laarzen mee.', 'Wat moet je meenemen?', '👢', ['🩴', '🎩']],
  ['Vandaag gaan we zwemmen. Vergeet je zwempak niet.', 'Wat mag je niet vergeten?', '🩱', ['🧥', '🧣']],
  ['Morgen is het fruitdag. Iedereen brengt een stuk fruit mee.', 'Wat breng je morgen mee?', '🍎', ['🍫', '🍟']],
  ['Het is koud buiten. Doe je handschoenen aan voor je gaat spelen.', 'Wat moet je aandoen?', '🧤', ['🩳', '🕶️']],
  ['Na de speeltijd wassen we onze handen met zeep.', 'Waarmee was je je handen?', '🧼', ['🪥', '🍴']],
  ['We gaan tekenen. Neem je kleurpotloden uit je bak.', 'Wat neem je uit je bak?', '🖍️', ['✂️', '📏']],
  ['Straks komt de dokter op bezoek in de klas.', 'Wie komt er op bezoek?', '🩺', ['🚜', '🎸']]
];
const KO_VRAAG = [
  ['Waarmee knip je papier?', '✂️', ['🖍️', '🥄']], ['Waarmee schrijf je?', '✏️', ['🍴', '🔑']], ['Wat doe je aan je voeten?', '👟', ['🧤', '🎩']],
  ['Waarmee bel je iemand op?', '📱', ['📖', '⚽']], ['Waarin slaap je?', '🛏️', ['🛁', '🪑']], ['Waarmee eet je soep?', '🥄', ['✂️', '🔑']],
  ['Waarmee open je de deur?', '🔑', ['🥄', '🧦']], ['Wat zet je op als de zon fel schijnt?', '🕶️', ['🧤', '🧣']], ['Waarin doe je je boeken voor school?', '🎒', ['🛁', '🪣']]
];
const KO_OBJ = [['🍎', 'de appel', 'ligt'], ['🧸', 'de beer', 'zit'], ['🐱', 'de poes', 'zit'], ['📚', 'de boeken', 'liggen'], ['⚽', 'de bal', 'ligt']];
const KO_TAP = [['🍌', 'de banaan'], ['⚽', 'de bal'], ['🍎', 'de appel'], ['🧸', 'de beer'], ['✏️', 'het potlood'], ['🚗', 'de auto'], ['🌷', 'de bloem'], ['🐶', 'de hond']];

G('koala', 'test', '🐨', 'Luisteren (KOALA-stijl)', 'Luistervaardigheid', {
  K3: ['Oefenen in de stijl van de KOALA-taalscreening: korte verhaaltjes, mededelingen en vragen begrijpen (niveau 1); ook zoek- en doe-opdrachten (niveau 2). Geen officiële test en geen score.',
    { kinds: ['verhaal', 'mededeling', 'vraag'], n: 3 }, { kinds: ['verhaal', 'mededeling', 'vraag', 'zoek', 'doe'], n: 4, steps: 2 }, 'luistervaardigheid (te bereiken)']
}, p => {
  const kind = pick(p.kinds);
  if (kind === 'verhaal' || kind === 'mededeling') {
    const [t, q, a, w] = pick(kind === 'verhaal' ? KO_VERHAAL : KO_MEDEDELING), ws = w.slice(0, p.n - 1);
    const extra = p.n > 3 ? pick(['🚲', '🎈', '🍦', '🐢'].filter(x => x !== a && !w.includes(x))) : null;
    const opts = shuffle([a, ...ws, ...(extra ? [extra] : [])]);
    return { text: kind === 'verhaal' ? `Luister naar het verhaaltje. ${q}` : `Luister goed naar de juf. ${q}`, say: `${t} ... ${q}`,
      stage: `<div class="bigemo" data-say="${t} ... ${q}">${kind === 'verhaal' ? '📖' : '👩‍🏫'}</div>`, cols: opts.length === 4 ? 4 : 3,
      options: opts.map(e => ({ html: emoOpt(e), correct: e === a })) };
  }
  if (kind === 'vraag') {
    const [q, a, w] = pick(KO_VRAAG), extra = p.n > 3 ? pick(['🚲', '🎈', '🍦', '🐢']) : null, opts = shuffle([a, ...w, ...(extra ? [extra] : [])]);
    return { text: q, stage: '', cols: opts.length === 4 ? 4 : 3, options: opts.map(e => ({ html: emoOpt(e), correct: e === a })) };
  }
  if (kind === 'zoek') {
    const [e, nm, ww] = pick(KO_OBJ), pos = pick(['op', 'onder', 'naast']), other = pick(KO_OBJ.filter(o => o[0] !== e));
    const poss = ['op', 'onder', 'naast'].filter(x => x !== pos);
    const items = shuffle([[e, pos, true], ...poss.map(x => [e, x, false]), [other[0], pos, false]]);
    return { text: `Zoek de prent waar ${nm} ${pos} de tafel ${ww}.`, stage: '', cols: 4, options: items.map(([o, ps, ok]) => ({ html: scene(ps, o), correct: ok })) };
  }
  const n = p.steps || 2, pool = sample(KO_TAP, 4), seq = pool.slice(0, n);
  const words = ['eerst', 'dan', 'en daarna'];
  const text = 'Tik ' + seq.map((x, i) => `${words[i]} op ${x[1]}`).join(', ') + '.';
  const opts = shuffle(pool);
  return { text, stage: '', cols: 4, seq: true, noTF: true, options: opts.map(x => ({ html: emoOpt(x[0]), correct: seq.includes(x), order: seq.indexOf(x) })) };
});

/* ---------- TOETER-stijl: taal- en rekenvoorwaarden ---------- */
const TO_PAREN = [['kat', 'kam'], ['bal', 'bal'], ['pen', 'pin'], ['vis', 'vis'], ['huis', 'muis'], ['beer', 'peer'], ['tak', 'tas'], ['boom', 'boom'], ['mes', 'mus'], ['deur', 'deur'], ['pan', 'pen'], ['roos', 'roos'], ['bed', 'bad'], ['kip', 'kip']];
const TO_WOORD = Object.values(VOCAB).flat().filter(x => !x[2]);
G('toeter', 'test', '📯', 'Klaar voor het 1ste leerjaar (TOETER-stijl)', 'Taal- en rekenvoorwaarden', {
  K3: ['Oefenen in de stijl van de TOETER-test: klanken onderscheiden, woordjes onthouden, ordenen, sorteren, visueel vergelijken en hoeveelheden (zelfde of anders). Geen officiële test en geen score.',
    { kinds: ['klank', 'geheugen', 'orde', 'sorteer', 'zelfde', 'hoeveel'], mem: 2, neg: false }, { kinds: ['klank', 'geheugen', 'orde', 'sorteer', 'zelfde', 'hoeveel'], mem: 3, neg: true }, 'rekenvoorwaarden en klankbewustzijn']
}, p => {
  const kind = pick(p.kinds);
  if (kind === 'klank') {
    const [a, b] = pick(TO_PAREN), same = a === b;
    return { text: 'Luister goed. Klinken de twee woorden hetzelfde?', say: `Luister goed. ${a} ... ${b}. Klinken ze hetzelfde? Tik op de twee groene bolletjes als ze hetzelfde klinken. Tik op groen en rood als ze anders klinken.`,
      stage: `<div class="bigemo" data-say="${a} ... ${b}">👂</div>`, cols: 2, noTF: true,
      options: [{ html: emoOpt('🟢🟢'), correct: same }, { html: emoOpt('🟢🔴'), correct: !same }], right: same ? 'Ze klinken hetzelfde.' : `${cap(a)} en ${b} klinken anders.` };
  }
  if (kind === 'geheugen') {
    const words = sample(TO_WOORD, p.mem + 2), said = words.slice(0, p.mem), notSaid = words.slice(p.mem);
    const list = said.map(w => w[1].replace(/^(de|het) /, '')).join('... ');
    if (p.neg) {
      const odd = notSaid[0], opts = shuffle([...said, odd]);
      return { text: 'Luister goed. Welke prent heb je NIET gehoord?', say: `Luister goed. ${list}. Welke prent heb je niet gehoord?`, stage: `<div class="bigemo" data-say="${list}">👂</div>`,
        cols: opts.length === 4 ? 4 : 3, options: opts.map(w => ({ html: emoOpt(w[0]), correct: w === odd })) };
    }
    const t = pick(said), opts = shuffle([t, ...notSaid]);
    return { text: 'Luister goed. Welke prent heb je gehoord?', say: `Luister goed. ${list}. Welke prent heb je gehoord?`, stage: `<div class="bigemo" data-say="${list}">👂</div>`,
      cols: 3, options: opts.map(w => ({ html: emoOpt(w[0]), correct: w === t })) };
  }
  if (kind === 'orde') {
    const e = pick(['🐻', '🌳', '🏠', '🐟', '🍎', '⭐']), up = Math.random() < .5, sz = [28, 42, 58, 76, 96], seq = up ? sz.slice(0, 3) : sz.slice(2).reverse(), ans = up ? sz[3] : sz[1];
    const opts = shuffle([ans, seq[0], seq[1]]); /* foute keuzes zijn altijd duidelijk fout: ze horen eerder in de rij */
    return { text: up ? 'Van klein naar groot. Welke komt er nu?' : 'Van groot naar klein. Welke komt er nu?',
      stage: '<div class="seq">' + seq.map(s => `<span class="card" style="font-size:${s}px">${e}</span>`).join('') + '<span class="card q">?</span></div>', cols: 3,
      options: opts.map(s => ({ html: `<span style="font-size:${s}px;line-height:1">${e}</span>`, correct: s === ans })) };
  }
  if (kind === 'sorteer') {
    const th = pick(NIETBIJ), grp = sample(VOCAB[th], 4), others = sample(NIETBIJ.filter(x => x !== th), 2).map(x => pick(VOCAB[x])), t = grp[3];
    const opts = shuffle([t, ...others]);
    return { text: 'Welke prent hoort bij deze groep?', stage: '<div class="seq">' + grp.slice(0, 3).map(w => `<span class="card">${w[0]}</span>`).join('') + '</div>', cols: 3,
      options: opts.map(w => ({ html: emoOpt(w[0]), correct: w === t })), right: `Ja! ${cap(t[1])} hoort bij ${THEME_LABEL[th]}.` };
  }
  if (kind === 'zelfde') {
    const pal = sample(['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'], 3), n = p.neg ? 4 : 3, row = Array.from({ length: n }, () => pick(pal));
    while (new Set(row).size < 2) row[rnd(n)] = pick(pal);
    const key = r => r.join(''), seen = new Set([key(row)]), wrongs = [];
    let guard = 0; while (wrongs.length < 3 && guard++ < 100) { const w = row.slice(); const i = rnd(n); w[i] = pick(pal.filter(c => c !== w[i])); if (Math.random() < .4) { const j = rnd(n); [w[i], w[j]] = [w[j], w[i]]; } if (!seen.has(key(w))) { seen.add(key(w)); wrongs.push(w); } }
    const opts = shuffle([row, ...wrongs]);
    return { text: 'Welke rij is precies hetzelfde als de bovenste?', stage: `<div class="bigemo" style="font-size:44px">${key(row)}</div>`, cols: 2,
      options: opts.map(r => ({ html: `<span style="font-size:clamp(26px,5vw,40px)">${key(r)}</span>`, correct: r === row })) };
  }
  const a = rint(3, 7), kindH = pick(['zelfde', 'meer', 'minder']), b = kindH === 'zelfde' ? a : kindH === 'meer' ? a - rint(1, 2) : a + rint(1, 2);
  const rowA = `<div style="display:flex;gap:28px;font-size:30px">${'<span>🔵</span>'.repeat(a)}</div>`;
  const rowB = `<div style="display:flex;gap:4px;font-size:30px">${'<span>🔴</span>'.repeat(b)}</div>`;
  const ans = a === b ? 'zelfde' : a > b ? 'boven' : 'onder';
  return { text: 'Zijn er meer blauwe of meer rode bolletjes? Of zijn het er evenveel?', say: 'Zijn er meer blauwe bolletjes, meer rode bolletjes, of zijn het er evenveel? Tik op de blauwe bol voor meer blauwe, op de rode bol voor meer rode, en op het gelijkteken voor evenveel.',
    stage: `<div style="display:flex;flex-direction:column;gap:18px;align-items:center">${rowA}${rowB}</div>`, cols: 3, noTF: true,
    options: [['boven', '🔵'], ['onder', '🔴'], ['zelfde', '🟰']].map(([k, e]) => ({ html: emoOpt(e), correct: k === ans })), right: a === b ? 'Het zijn er evenveel, ook al staan ze anders.' : '' };
});
