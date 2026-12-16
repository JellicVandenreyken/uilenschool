"use strict";
/* Uilenschool – Spelletjes: Nederlands */
/* ============================ TAAL ============================ */

G('woordjes', 'ned', '🗣️', 'Woordjes', 'Woordenschat', {
  K1: ['Woordenschat: dieren, eten en vervoer (niveau 1), ook kleren en lichaam (niveau 2). Kiezen uit drie prenten.', { themes: ['dieren', 'eten', 'vervoer'], n: 3 }, { themes: ['dieren', 'eten', 'vervoer', 'kleren', 'lichaam'], n: 3 }],
  K2: ['Woordenschat rond alle thema\'s, kiezen uit drie (niveau 1) of vier prenten (niveau 2).', { n: 3 }, { n: 4 }],
  K3: ['Woordenschat rond alle thema\'s (niveau 1); kiezen tussen woorden uit hetzelfde thema (niveau 2).', { n: 4 }, { n: 4, same: true }, '1.4.1 (te bereiken)']
}, p => {
  const themes = p.themes || Object.keys(VOCAB), th = pick(themes), t = pick(VOCAB[th]);
  const others = p.same ? sample(VOCAB[th].filter(x => x !== t), p.n - 1) : sample(themes.filter(x => x !== th).concat(Object.keys(VOCAB).filter(x => x !== th && !themes.includes(x))), p.n - 1).map(x => pick(VOCAB[x]));
  const o = shuffle([t, ...others]), v = t[2] ? 'zijn' : 'is';
  return { text: `Waar ${v} ${t[1]}?`, stage: '', cols: o.length === 4 ? 4 : 3, options: o.map(x => ({ html: emoOpt(x[0]), correct: x === t })), right: `Ja, dat ${v} ${t[1]}!` };
});

G('luisteren', 'ned', '👂', 'Goed luisteren', 'Luisteren', {
  K1: ['Een opdracht met één kenmerk begrijpen: de kleur (drie of vier figuren).', { feat: 'c', n: 3 }, { feat: 'c', n: 4 }],
  K2: ['Een opdracht met twee kenmerken begrijpen: kleur en vorm.', { feat: 'cs', n: 4 }, { feat: 'cs', n: 4 }],
  K3: ['Opdrachten met kleur en vorm (niveau 1), ook groot en klein (niveau 2).', { feat: 'cs', n: 4 }, { feat: 'csz', n: 6 }, 'luisterbegrip (te bereiken)']
}, p => {
  const base = SHAPES.slice(0, 5);
  if (p.feat === 'c') {
    const s = pick(base), cs = sample(COLORS, p.n), t = cs[0];
    return { text: `Tik op ${s.art === 'het' ? 'het' : 'de'} ${t.a} ${s.n}.`, stage: '', cols: p.n, options: shuffle(cs).map(c => ({ html: shapeSVG({ c, s }), correct: c === t })) };
  }
  const useSize = p.feat === 'csz', key = o => o.c.n + '|' + o.s.n + '|' + (useSize ? o.big : '');
  const t = { c: pick(COLORS), s: pick(base), big: useSize ? Math.random() < .5 : true }, items = [t], keys = new Set([key(t)]);
  const add = o => { if (!keys.has(key(o))) { keys.add(key(o)); items.push(o); } };
  add({ c: t.c, s: pick(base.filter(s => s !== t.s)), big: useSize ? Math.random() < .5 : true });
  add({ c: pick(COLORS.filter(c => c !== t.c)), s: t.s, big: useSize ? Math.random() < .5 : true });
  if (useSize) add({ c: t.c, s: t.s, big: !t.big });
  let guard = 0;
  while (items.length < p.n && guard++ < 200) add({ c: pick(COLORS), s: pick(base), big: useSize ? Math.random() < .5 : true });
  const adj = t.s.art === 'het' && !useSize ? t.c.a : t.c.a;
  return { text: `Tik op ${t.s.art} ${useSize ? (t.big ? 'grote ' : 'kleine ') : ''}${adj} ${t.s.n}.`, stage: '', cols: p.n === 6 ? 6 : 4, options: shuffle(items).map(o => ({ html: shapeSVG(o), correct: o === t })) };
});

G('rijmen', 'ned', '🎵', 'Rijmen', 'Klankbewustzijn', {
  K2: ['Horen welke twee woorden rijmen, kiezen uit twee (niveau 1) of drie (niveau 2).', { n: 2 }, { n: 3 }],
  K3: ['Rijm herkennen, kiezen uit drie (niveau 1) of vier (niveau 2).', { n: 3 }, { n: 4 }, '1.1.1'],
  L1: ['Rijmwoorden herkennen.', { n: 4 }, { n: 4 }]
}, p => {
  const pi = rnd(RHYMES.length), pair = RHYMES[pi], d = rnd(2), w = pair[d], ans = pair[1 - d];
  const others = sample(RHYMES.filter((_, i) => i !== pi), p.n - 1).map(q => q[rnd(2)]), o = shuffle([ans, ...others]);
  return { text: `Wat rijmt op ${w[0]}?`, say: `Wat rijmt op ${w[0]}? ${listWords(o.map(x => x[0]))}`, stage: `<div class="bigemo" data-say="${w[0]}">${w[1]}</div>`,
    cols: o.length === 4 ? 4 : o.length, options: o.map(x => ({ html: emoOpt(x[1]), correct: x === ans })), right: `Ja! ${cap(w[0])} en ${ans[0]} rijmen.` };
});

G('beginklank', 'ned', '🔤', 'Beginklank', 'Klankbewustzijn', {
  K3: ['Woorden herkennen die met dezelfde klank beginnen, kiezen uit drie (niveau 1) of vier (niveau 2).', { n: 3 }, { n: 4 }, '1.1 (na te streven)']
}, p => {
  const letters = Object.keys(SOUNDS).filter(l => SOUNDS[l].length >= 2), l = pick(letters), [ref, ans] = sample(SOUNDS[l], 2);
  const others = sample(letters.filter(x => x !== l), p.n - 1).map(x => pick(SOUNDS[x])), o = shuffle([ans, ...others]);
  return { text: `Wat begint zoals ${ref[0]}?`, say: `Welk woord begint met dezelfde klank als ${ref[0]}? ${listWords(o.map(x => x[0]))}`,
    stage: `<div class="bigemo" data-say="${ref[0]}">${ref[1]}</div>`, cols: o.length === 4 ? 4 : 3, options: o.map(x => ({ html: emoOpt(x[1]), correct: x === ans })), right: `Ja! ${cap(ref[0])} en ${ans[0]} beginnen hetzelfde.` };
});

G('letters', 'ned', '🅰️', 'Letters', 'Lezen', {
  K3: ['Letters herkennen bij de beginklank van een woord (minstens 15 letters), kiezen uit drie (niveau 1) of vier (niveau 2).', { pos: 'begin', n: 3 }, { pos: 'begin', n: 4 }, '1.1.4'],
  L1: ['Klank-tekenkoppeling: de eerste letter (niveau 1) en de laatste letter (niveau 2) van een woord.', { pos: 'begin', n: 4 }, { pos: 'eind', n: 4 }]
}, p => {
  if (p.pos === 'eind') {
    const [w, e, l] = pick(ENDS), wr = sample(['s', 't', 'n', 'l', 'm', 'p', 'r', 'k'].filter(x => x !== l), p.n - 1);
    return { text: 'Welke letter hoor je op het einde van dit woord?', say: `Welke letter hoor je op het einde van ${w}?`, stage: `<div class="bigemo" data-say="${w}">${e}</div>`, cols: 4, options: txtChoices(l, wr, letterOpt), right: `Ja! ${cap(w)} eindigt op ${l}.` };
  }
  const l = pick(Object.keys(SOUNDS)), [w, e] = pick(SOUNDS[l]), wr = sample(Object.keys(SOUNDS).filter(x => x !== l), p.n - 1);
  return { text: 'Met welke letter begint dit woord?', say: `Met welke letter begint ${w}?`, stage: `<div class="bigemo" data-say="${w}">${e}</div>`, cols: p.n, options: txtChoices(l, wr, letterOpt), right: `Ja! ${cap(w)} begint met ${l}.` };
});

const NIETBIJ = ['dieren', 'eten', 'kleren', 'vervoer', 'lichaam'];
G('nietbij', 'ned', '🙃', 'Wat hoort er niet bij?', 'Woordenschat', {
  K3: ['Eenvoudige betekenisrelaties: welk woord hoort niet bij de groep?', { n: 4 }, { n: 4 }, '1.4.1'],
  L1: ['Woorden ordenen in categorieën: wat hoort er niet bij?', { n: 4 }, { n: 5 }]
}, p => {
  const th = pick(NIETBIJ), ot = pick(NIETBIJ.filter(x => x !== th)), same = sample(VOCAB[th], p.n - 1), odd = pick(VOCAB[ot]);
  const o = shuffle([...same, odd]);
  return { text: 'Wat hoort er niet bij?', stage: '', cols: o.length === 4 ? 4 : 3, options: o.map(x => ({ html: emoOpt(x[0]), correct: x === odd })), right: `Ja! ${cap(odd[1])} hoort niet bij ${THEME_LABEL[th]}.` };
});

const READ = {
  L1a: [['vis', '🐟'], ['kat', '🐱'], ['bal', '⚽'], ['kip', '🐔'], ['bus', '🚌'], ['pan', '🍳'], ['mes', '🔪'], ['sok', '🧦'], ['jas', '🧥'], ['tas', '👜'], ['bed', '🛏️'], ['pen', '🖊️']],
  L1b: [['maan', '🌙'], ['boom', '🌳'], ['roos', '🌹'], ['peer', '🍐'], ['beer', '🐻'], ['muis', '🐭'], ['huis', '🏠'], ['neus', '👃'], ['vuur', '🔥'], ['ei', '🥚'], ['zeep', '🧼'], ['koe', '🐮']],
  L2a: [['fiets', '🚲'], ['ster', '⭐'], ['slang', '🐍'], ['trein', '🚆'], ['tent', '⛺'], ['banaan', '🍌'], ['tomaat', '🍅'], ['konijn', '🐰'], ['olifant', '🐘'], ['paraplu', '☂️'], ['schildpad', '🐢'], ['vlinder', '🦋']],
  L2b: [['brandweerwagen', '🚒'], ['tandenborstel', '🪥'], ['boekentas', '🎒'], ['sneeuwman', '⛄'], ['regenboog', '🌈'], ['paddenstoel', '🍄'], ['aardbei', '🍓'], ['ijsje', '🍦'], ['helikopter', '🚁'], ['vliegtuig', '✈️'], ['pinguïn', '🐧'], ['handschoen', '🧤']]
};
G('lezen', 'ned', '📖', 'Woordjes lezen', 'Lezen', {
  L1: ['Klankzuivere korte woorden lezen (niveau 1), woorden met lange klanken en tweetekenklanken (niveau 2).', { list: 'L1a', n: 3 }, { list: 'L1b', n: 4 }],
  L2: ['Langere woorden vlot lezen (niveau 1) en samenstellingen (niveau 2).', { list: 'L2a', n: 4 }, { list: 'L2b', n: 4 }, '1.1.2']
}, p => {
  const list = READ[p.list], t = pick(list), o = shuffle([t, ...sample(list.filter(x => x !== t), p.n - 1)]);
  return { text: 'Lees het woord. Welke prent past erbij?', stage: `<div class="word">${t[0]}</div>`, cols: o.length === 4 ? 4 : 3, options: o.map(x => ({ html: emoOpt(x[1]), correct: x === t })), right: `Ja! Dat is ${t[0]}.` };
});

/* woordenschat (vanaf 2de leerjaar, met tekst) – [vraag, juist, [fout, fout]] */
const WS = {
  L2a: [['groot', 'klein', ['lang', 'dik']], ['warm', 'koud', ['nat', 'heet']], ['open', 'dicht', ['leeg', 'licht']], ['snel', 'traag', ['stil', 'kort']], ['vol', 'leeg', ['dicht', 'klein']],
    ['dag', 'nacht', ['avond', 'zon']], ['boven', 'onder', ['naast', 'achter']], ['nat', 'droog', ['koud', 'schoon']], ['lachen', 'huilen', ['praten', 'zingen']], ['vroeg', 'laat', ['snel', 'eerst']]].map(([w, a, b]) => [`Wat is het tegenovergestelde van ${w}?`, a, b]),
  L2b: [[['appel', 'peer', 'banaan'], 'stoel'], [['rood', 'blauw', 'groen'], 'zacht'], [['hond', 'kat', 'koe'], 'fiets'], [['maandag', 'dinsdag', 'vrijdag'], 'januari'],
    [['broek', 'jas', 'trui'], 'lepel'], [['trein', 'bus', 'auto'], 'boom'], [['hamer', 'zaag', 'tang'], 'boterham'], [['viool', 'gitaar', 'trommel'], 'potlood']].map(([g, odd]) => ['Welk woord hoort er niet bij?', odd, g, 1]),
  L3a: [['blij', 'vrolijk', ['boos', 'moe']], ['snel', 'vlug', ['traag', 'sterk']], ['praten', 'spreken', ['zwijgen', 'lopen']], ['beginnen', 'starten', ['stoppen', 'wachten']], ['mooi', 'prachtig', ['lelijk', 'groot']],
    ['bang', 'angstig', ['dapper', 'blij']], ['groot', 'reusachtig', ['klein', 'zwaar']], ['kapot', 'stuk', ['nieuw', 'heel']], ['rennen', 'hollen', ['slapen', 'wandelen']], ['eindigen', 'stoppen', ['beginnen', 'winnen']]].map(([w, a, b]) => [`Welk woord betekent hetzelfde als ${w}?`, a, b]),
  L3b: [['dapper', 'bang', ['sterk', 'moedig']], ['gierig', 'vrijgevig', ['rijk', 'arm']], ['winnen', 'verliezen', ['spelen', 'vinden']], ['vragen', 'antwoorden', ['zeggen', 'roepen']], ['zacht', 'hard', ['warm', 'glad']],
    ['zwaar', 'licht', ['groot', 'dik']], ['ondiep', 'diep', ['breed', 'hoog']], ['vergeten', 'onthouden', ['leren', 'denken']], ['vriend', 'vijand', ['buur', 'kennis']]].map(([w, a, b]) => [`Wat is het tegenovergestelde van ${w}?`, a, b]),
  L4a: [['klein', 'kleiner', 'kleinst', ['kleinest', 'meer klein']], ['goed', 'beter', 'best', ['goedst', 'beterst']], ['veel', 'meer', 'meest', ['veelst', 'meerst']], ['mooi', 'mooier', 'mooist', ['mooiest', 'meer mooi']],
    ['dik', 'dikker', 'dikst', ['dikkerst', 'dikest']], ['graag', 'liever', 'liefst', ['graagst', 'gragerst']], ['groot', 'groter', 'grootst', ['grotest', 'meer groot']]].map(([a, b, c, w]) => [`Vul aan: ${a} – ${b} – …`, c, w]),
  L4b: [['Hij heeft twee linkerhanden.', 'Hij is erg onhandig.', ['Hij heeft geen rechterhand.', 'Hij schrijft met links.']],
    ['Het regent pijpenstelen.', 'Het regent heel hard.', ['Er vallen buizen uit de lucht.', 'Het regent een beetje.']],
    ['Hij zit op zijn praatstoel.', 'Hij praat heel veel.', ['Hij zit op een stoel.', 'Hij zwijgt.']],
    ['Ze staat met haar mond vol tanden.', 'Ze weet niet wat ze moet zeggen.', ['Ze heeft veel tanden.', 'Ze eet te veel.']],
    ['Iemand een hart onder de riem steken.', 'Iemand moed geven.', ['Iemand pijn doen.', 'Iemand een riem geven.']],
    ['De kat uit de boom kijken.', 'Eerst afwachten wat er gebeurt.', ['Naar een kat kijken.', 'In een boom klimmen.']],
    ['Ze heeft een gat in haar hand.', 'Ze geeft snel veel geld uit.', ['Ze heeft zich bezeerd.', 'Ze laat alles vallen.']]].map(([z, a, b]) => [`Wat betekent: "${z}"`, a, b, 0, 1]),
  L5a: [['Al doende leert men.', 'Door iets te doen, leer je het.', ['Wie veel doet, wordt moe.', 'Je moet altijd luisteren.']],
    ['Oefening baart kunst.', 'Als je veel oefent, word je er goed in.', ['Kunstenaars oefenen nooit.', 'Oefenen is saai.']],
    ['Haastige spoed is zelden goed.', 'Als je je te veel haast, maak je fouten.', ['Snel zijn is altijd beter.', 'Je moet altijd op tijd komen.']],
    ['Beter een vogel in de hand dan tien in de lucht.', 'Iets zeker hebben is beter dan veel misschien hebben.', ['Vogels moet je vasthouden.', 'Tien is meer dan één.']],
    ['Na regen komt zonneschijn.', 'Na een moeilijke tijd komt er weer een goede tijd.', ['Het regent nooit lang.', 'Na de zomer komt de winter.']],
    ['Wie zijn billen brandt, moet op de blaren zitten.', 'Je moet zelf de gevolgen van je daden dragen.', ['Je mag niet met vuur spelen.', 'Blaren doen pijn.']]].map(([z, a, b]) => [`Wat betekent het spreekwoord: "${z}"`, a, b, 0, 1]),
  L5b: [['niet eerlijk', 'oneerlijk', ['ontheerlijk', 'eerloos']], ['iemand die bakt', 'bakker', ['bakking', 'gebak']], ['een kleine hond', 'hondje', ['hondtje', 'hondpje']], ['vol vreugde', 'vreugdevol', ['vreugdeloos', 'ontvreugd']],
    ['kan je wassen', 'wasbaar', ['wasvol', 'gewassen']], ['niet mogelijk', 'onmogelijk', ['mogelijkloos', 'ontmogelijk']], ['zonder fouten', 'foutloos', ['foutvol', 'onfout']]].map(([d, a, b]) => [`Welk woord betekent: ${d}?`, a, b]),
  L6a: [['vogel', 'mus', ['vlinder', 'vleermuis']], ['boom', 'eik', ['roos', 'gras']], ['groente', 'prei', ['peer', 'kers']], ['vervoermiddel', 'tram', ['station', 'weg']],
    ['muziekinstrument', 'fluit', ['noot', 'podium']], ['gereedschap', 'tang', ['spijker', 'plank']], ['zoogdier', 'dolfijn', ['haai', 'pinguïn']], ['meubel', 'kast', ['deur', 'raam']]].map(([c, a, b]) => [`Welk woord is een soort ${c}?`, a, b]),
  L6b: [['Geachte mevrouw, graag had ik meer informatie ontvangen.', ['Hoi! Stuur me eens wat info.', 'Yo, heb je meer info voor mij?']],
    ['Kunt u mij zeggen hoe laat het is?', ['Hoe laat is het, man?', 'Hé, weet jij hoe laat het is?']], ['Met vriendelijke groeten,', ['Groetjes!', 'Doei!']],
    ['Mag ik u iets vragen?', ['Mag ik je effe iets vragen?', 'Zeg, ik moet je iets vragen.']], ['Wij danken u voor uw bestelling.', ['Merci voor je bestelling!', 'Top dat je iets kocht!']]].map(([a, b]) => ['Welke zin is het meest formeel?', a, b, 0, 1]),
  L6c: [['vergroten', 'uitbreiden', ['verkleinen', 'verbieden']], ['onmiddellijk', 'meteen', ['later', 'soms']], ['ontdekken', 'vinden', ['verliezen', 'verbergen']], ['voorzichtig', 'behoedzaam', ['roekeloos', 'haastig']],
    ['gevolg', 'resultaat', ['oorzaak', 'begin']], ['nauwkeurig', 'precies', ['slordig', 'snel']], ['zelden', 'bijna nooit', ['vaak', 'altijd']], ['tijdelijk', 'voor even', ['voor altijd', 'te laat']]].map(([w, a, b]) => [`Welk woord of welke woordgroep betekent hetzelfde als ${w}?`, a, b])
};
G('woordenschat', 'ned', '📚', 'Woordenschat', 'Woordenschat', {
  L2: ['Tegenstellingen (niveau 1); woorden in categorieën (niveau 2).', { b: 'L2a' }, { b: 'L2b' }],
  L3: ['Synoniemen (niveau 1) en antoniemen (niveau 2).', { b: 'L3a' }, { b: 'L3b' }],
  L4: ['Trappen van vergelijking (niveau 1) en figuurlijk taalgebruik (niveau 2).', { b: 'L4a' }, { b: 'L4b' }, '1.4.2, 1.4.3'],
  L5: ['Spreekwoorden (niveau 1) en afleidingen (niveau 2).', { b: 'L5a' }, { b: 'L5b' }],
  L6: ['Hyponiemen (niveau 1) en formeel versus informeel taalgebruik (niveau 2).', { b: 'L6a' }, { b: 'L6b' }, '1.4.1, 1.4.2']
}, p => {
  const [q, a, wr, , long] = pick(WS[p.b]), w = wr.length > 2 ? sample(wr, 3) : wr;
  return { text: q, stage: '', cols: long ? 1 : w.length + 1 === 4 ? 2 : 3, tx: 1, options: txtChoices(a, w) };
});

/* spelling – [woord, emoji, juist, [fout, fout], vraagtype] */
const SP = {
  L2a: [['ijsje', '🍦', ['eisje', 'ijsjje']], ['ei', '🥚', ['ij', 'eij']], ['trein', '🚆', ['trijn', 'train']], ['pijl', '🏹', ['peil', 'pail']], ['vijf', '5️⃣', ['veif', 'vijv']],
    ['zout', '🧂', ['zaut', 'zoud']], ['blauw', '🔵', ['blouw', 'blau']], ['touw', '🪢', ['tauw', 'tou']], ['koud', '🥶', ['kaud', 'kout']], ['muis', '🐭', ['meus', 'muiz']], ['neus', '👃', ['nuis', 'neuz']]],
  L2b: [['hond', '🐶', ['hont', 'hondt']], ['bed', '🛏️', ['bet', 'bedt']], ['paard', '🐴', ['paart', 'paardt']], ['hand', '✋', ['hant', 'handt']], ['brood', '🍞', ['broot', 'broodt']],
    ['web', '🕸️', ['wep', 'webb']], ['krab', '🦀', ['krap', 'krabb']], ['kat', '🐱', ['kad', 'katt']], ['rood', '🔴', ['root', 'roodt']], ['wind', '💨', ['wint', 'windt']]],
  L3a: [['boom', '🌳', 'bomen', ['boomen', 'booms']], ['bal', '⚽', 'ballen', ['balen', 'bals']], ['vis', '🐟', 'vissen', ['visen', 'viss']], ['auto', '🚗', "auto's", ['autos', 'autoos']], ['ster', '⭐', 'sterren', ['steren', 'sterns']],
    ['kip', '🐔', 'kippen', ['kipen', 'kips']], ['roos', '🌹', 'rozen', ['roosen', 'rosen']], ['muis', '🐭', 'muizen', ['muisen', 'muiss']], ['oor', '👂', 'oren', ['ooren', 'oors']], ['slak', '🐌', 'slakken', ['slaken', 'slaks']]],
  L3b: [['boom', '🌳', 'boompje', ['boomtje', 'boomje']], ['huis', '🏠', 'huisje', ['huistje', 'huispje'], 'het'], ['bal', '⚽', 'balletje', ['balltje', 'baltje']], ['ster', '⭐', 'sterretje', ['stertje', 'sterje']],
    ['vis', '🐟', 'visje', ['vistje', 'vissie']], ['auto', '🚗', 'autootje', ['autotje', 'autoje']], ['ring', '💍', 'ringetje', ['ringje', 'ringtje']], ['bloem', '🌷', 'bloempje', ['bloemtje', 'bloemje']],
    ['vogel', '🐦', 'vogeltje', ['vogelje', 'vogelpje']], ['deur', '🚪', 'deurtje', ['deurje', 'deuretje']]],
  L4a: [['Lien woont in Hasselt.', ['lien woont in hasselt.', 'Lien woont in hasselt.']], ['Op maandag gaan we naar Gent.', ['Op Maandag gaan we naar Gent.', 'op maandag gaan we naar gent.']],
    ['Mijn hond heet Max.', ['Mijn Hond heet Max.', 'mijn hond heet max.']], ['In juli gaan we naar Frankrijk.', ['In Juli gaan we naar Frankrijk.', 'In juli gaan we naar frankrijk.']],
    ['De Schelde stroomt door Antwerpen.', ['De schelde stroomt door antwerpen.', 'de Schelde stroomt door Antwerpen.']], ['Juf Ann leest een boek voor.', ['juf Ann leest een boek voor.', 'Juf ann leest een boek voor.']]],
  L4b: [['kind', '👧', 'kinderen', ['kinden', 'kinds']], ['ei', '🥚', 'eieren', ['eien', "ei's"]], ['baby', '👶', "baby's", ['babys', 'babies']], ['menu', '📋', "menu's", ['menus', 'menuen']],
    ['lamp', '💡', 'lampen', ['lamps', 'lampens']], ['tafel', '🍽️', 'tafels', ['tafelen', "tafel's"]], ['radio', '📻', "radio's", ['radios', 'radioos']], ['lepel', '🥄', 'lepels', ['lepelen', "lepel's"]],
    ['oma', '👵', "oma's", ['omas', 'omaas']], ['lam', '🐑', 'lammeren', ['lammen', 'lams']]],
  L5a: [['maan', '🌙', 'manen', ['maanen', 'mannen']], ['man', '👨', 'mannen', ['manen', 'mans']], ['been', '🦵', 'benen', ['beenen', 'bennen']], ['bom', '💣', 'bommen', ['bomen', 'boms']],
    ['boom', '🌳', 'bomen', ['boomen', 'bommen']], ['pot', '🍯', 'potten', ['poten', 'pots']], ['poot', '🐾', 'poten', ['pooten', 'potten']], ['raam', '🪟', 'ramen', ['raamen', 'rammen']],
    ['bus', '🚌', 'bussen', ['busen', 'buss']], ['muur', '🧱', 'muren', ['muuren', 'murren']]],
  L5b: [['gezellig', ['gezellich', 'gezelig']], ['vriendelijk', ['vriendelik', 'vrindelijk']], ['lachen', ['lagen', 'lacchen']], ['prachtig', ['prachtich', 'pragtig']], ['eindelijk', ['eindelik', 'ijndelijk']],
    ['bijzonder', ['beizonder', 'bijsonder']], ['natuurlijk', ['natuurlek', 'natuurlik']], ['zeker', ['zeeker', 'zekker']], ['gevaarlijk', ['gevaarlik', 'gevarelijk']]],
  L6a: [['station', ['stasion', 'statsjon']], ['actie', ['aksie', 'aktie']], ['cadeau', ['kado', 'cado']], ['politie', ['polietsie', 'polisie']], ['garage', ['garaasje', 'garasje']],
    ['computer', ['kompjoeter', 'computter']], ['chauffeur', ['sjofeur', 'chaufeur']], ['restaurant', ['restorant', 'restaurang']], ['douche', ['doesj', 'douce']], ['vakantie', ['vakansie', 'vacantie']]],
  L6b: [['pannenkoek', ['pannekoek', 'panenkoek']], ['zonnebril', ['zonnenbril', 'zonebril']], ['boekenkast', ['boekekast', 'boekkast']], ['hondenhok', ['hondehok', 'honnenhok']],
    ['paardenbloem', ['paardebloem', 'paardbloem']], ['kippensoep', ['kippesoep', 'kipensoep']], ['ruggengraat', ['ruggegraat', 'rugengraat']], ['zonneschijn', ['zonnenschijn', 'zoneschijn']]],
  L6c: [['zeeën', ['zeeen', 'zeëen']], ['ruïne', ['ruine', 'rüine']], ['naïef', ['naief', 'naiëf']], ['zee-egel', ['zeeegel', 'zee egel']], ['oud-leerling', ['oudleerling', 'oud leerling']],
    ['Noord-Amerika', ['Noord Amerika', 'noord-Amerika']], ['e-mail', ['email', 'e mail']], ['coördinaat', ['coordinaat', 'coörrdinaat']]]
};
G('spelling', 'ned', '✍️', 'Spelling', 'Spelling', {
  L2: ['Klankzuivere woorden met ei/ij, au/ou, ui en eu (niveau 1); eindletter d of t, b of p (niveau 2).', { b: 'L2a', k: 'word' }, { b: 'L2b', k: 'word' }],
  L3: ['Meervouden (niveau 1) en verkleinwoorden (niveau 2).', { b: 'L3a', k: 'mv' }, { b: 'L3b', k: 'vk' }],
  L4: ['Hoofdletters bij namen, maanden en dagen (niveau 1); meervoud op -s, \'s, -en en -eren (niveau 2).', { b: 'L4a', k: 'zin' }, { b: 'L4b', k: 'mv' }, '1.2.5, 1.2.8'],
  L5: ['Open en gesloten lettergrepen (niveau 1); -ig, -lijk, ch/g en ei/ij (niveau 2).', { b: 'L5a', k: 'mv' }, { b: 'L5b', k: 'hoe' }],
  L6: ['Leenwoorden die anders klinken dan ze geschreven worden (niveau 1); samenstellingen met of zonder tussen-n (niveau 2).', { b: 'L6a', k: 'hoe' }, { b: 'L6b', k: 'hoe' }, '1.2.4']
}, p => {
  const it = pick(SP[p.b]);
  if (p.k === 'word') return { text: 'Hoe schrijf je dit woord? Luister goed.', say: `Hoe schrijf je ${it[0]}?`, stage: `<div class="bigemo" data-say="${it[0]}">${it[1]}</div>`, cols: 3, tx: 1, options: txtChoices(it[0], it[2]), right: `Zo schrijf je ${it[0]}.` };
  if (p.k === 'mv') return { text: `Eén ${it[0]}, twee …`, say: `Eén ${it[0]}, twee... Hoe schrijf je dat?`, stage: `<div class="bigemo">${it[1]} ${it[1]}</div>`, cols: 3, tx: 1, options: txtChoices(it[2], it[3]) };
  if (p.k === 'vk') return { text: `Een ${it[4] ? 'klein' : 'kleine'} ${it[0]} is een …`, say: `Een ${it[4] ? 'klein' : 'kleine'} ${it[0]} is een... Hoe schrijf je dat?`, stage: `<div class="bigemo" style="font-size:60px">${it[1]}</div>`, cols: 3, tx: 1, options: txtChoices(it[2], it[3]) };
  if (p.k === 'zin') return { text: 'Welke zin is juist geschreven?', stage: '', cols: 1, tx: 1, options: txtChoices(it[0], it[1]) };
  return { text: 'Hoe schrijf je dit woord? Luister goed.', say: `Hoe schrijf je ${it[0]}?`, stage: `<div class="bigemo" data-say="${it[0]}">🔊</div>`, cols: 3, tx: 1, options: txtChoices(it[0], it[1]), right: `Zo schrijf je ${it[0]}.` };
});

/* werkwoordspelling – [zin met ___, juist, [fout, fout]] */
const WW = {
  L4a: [['Hij ___ zijn boek niet. (vinden)', 'vindt', ['vind', 'vint']], ['Ik ___ elke dag naar school. (fietsen)', 'fiets', ['fietst', 'fietsd']], ['___ jij morgen mee? (rijden)', 'Rijd', ['Rijdt', 'Rijt']],
    ['Jij ___ een mooie tekening. (maken)', 'maakt', ['maak', 'maakd']], ['Mama ___ de deur. (sluiten)', 'sluit', ['sluitt', 'sluid']], ['Wat ___ jij later? (worden)', 'word', ['wordt', 'wort']],
    ['Jij ___ steeds groter. (worden)', 'wordt', ['word', 'wort']], ['Het water ___. (koken)', 'kookt', ['kook', 'kookd']], ['De hond ___ naar de bal. (rennen)', 'rent', ['rend', 'rennt']]],
  L4b: [['Gisteren ___ ik naar de bakker. (lopen)', 'liep', ['loopte', 'liepte']], ['Vorige week ___ wij een film. (zien)', 'zagen', ['zieden', 'zaagden']], ['Toen ik klein was, ___ ik veel. (slapen)', 'sliep', ['slaapte', 'sliepte']],
    ['Gisteren ___ hij een brief. (schrijven)', 'schreef', ['schrijfde', 'schreefte']], ['Gisteren ___ ze een ijsje. (eten)', 'at', ['eette', 'atte']], ['Vorig jaar ___ we naar zee. (gaan)', 'gingen', ['gaanden', 'gingden']],
    ['Gisteren ___ ik een cadeau. (krijgen)', 'kreeg', ['krijgde', 'kreegde']], ['Gisteren ___ wij een liedje. (zingen)', 'zongen', ['zingden', 'zongden']]],
  L5a: [['Gisteren ___ hij in de tuin. (werken)', 'werkte', ['werkde', 'werktte']], ['Vorige zomer ___ wij naar Brugge. (fietsen)', 'fietsten', ['fietsden', 'fietste']], ['Gisteren ___ ze heel lang. (praten)', 'praatte', ['praatde', 'praadde']],
    ['Toen ___ ik op de bus. (wachten)', 'wachtte', ['wachtde', 'wachte']], ['Gisteren ___ wij voetbal. (spelen)', 'speelden', ['speelten', 'speelde']], ['Gisteren ___ het hard. (regenen)', 'regende', ['regente', 'regendde']],
    ['Vorige week ___ oma een taart. (bakken)', 'bakte', ['bakde', 'bakkte']], ['Gisteren ___ ik mijn kamer. (poetsen)', 'poetste', ['poetsde', 'poetsdte']]],
  L5b: [['Ik heb mijn huiswerk ___. (maken)', 'gemaakt', ['gemaakd', 'gemaaktt']], ['Wat is er ___? (gebeuren)', 'gebeurd', ['gebeurt', 'gebeurdt']], ['Hij heeft het hele verhaal ___. (vertellen)', 'verteld', ['vertelt', 'vertelld']],
    ['We hebben de hele dag ___. (fietsen)', 'gefietst', ['gefietsd', 'gefiets']], ['Ik heb de deur ___. (verven)', 'geverfd', ['geverft', 'geverfdt']], ['Ze heeft het ___. (beloven)', 'beloofd', ['belooft', 'beloovd']],
    ['Heb je de vraag ___? (beantwoorden)', 'beantwoord', ['beantwoordt', 'beantwoorded']], ['De les is ___. (eindigen)', 'geëindigd', ['geëindigt', 'geeindigd']]],
  L6a: [['Hij ___ gisteren zijn fiets. (verkopen)', 'verkocht', ['verkoopte', 'verkochtte']], ['___ jij al moe? (worden)', 'Word', ['Wordt', 'Wort']], ['Hij ___ het boek gisteren. (vinden)', 'vond', ['vondt', 'vinde']],
    ['___ hij morgen mee? (rijden)', 'Rijdt', ['Rijd', 'Rijt']], ['Het ___ me niets. (verbazen)', 'verbaast', ['verbaasd', 'verbaas']], ['Ik ben erg ___. (verbazen)', 'verbaasd', ['verbaast', 'verbaazd']],
    ['De taart ___ door oma gebakken. (worden)', 'wordt', ['word', 'wort']], ['Lotte ___ gisteren naar huis. (fietsen)', 'fietste', ['fietsde', 'fietsten']], ['Morgen ___ het mooi weer worden. (zullen)', 'zal', ['zalt', 'zul']]],
  L6b: [['Ik eet een ___ ei. (koken)', 'gekookt', ['gekookte', 'gekookd']], ['De ___ appel smaakt lekker. (bakken)', 'gebakken', ['gebakte', 'gebakkene']], ['Een ___ hond luistert niet. (verwennen)', 'verwende', ['verwendde', 'verwente']],
    ['De ___ brief ligt op tafel. (verscheuren)', 'verscheurde', ['verscheurte', 'verscheurdde']], ['___ snel naar huis! (lopen)', 'Loop', ['Loopt', 'Lopen']], ['___ de deur toe, alsjeblieft! (doen)', 'Doe', ['Doet', 'Doen']],
    ['Het ___ paard rent weg. (schrikken)', 'geschrokken', ['geschrikte', 'geschrokte']], ['Een ___ vaas. (breken)', 'gebroken', ['gebreekte', 'gebrookte']]],
  L6c: [['Het ___ veel geld. (kosten)', 'kost', ['kostt', 'kosd']], ['Hij ___ zich gisteren. (vergissen)', 'vergiste', ['vergisde', 'vergistte']], ['___ jij je huiswerk al? (maken)', 'Maak', ['Maakt', 'Maakd']],
    ['De vergeten tas ___ gisteren teruggevonden. (worden)', 'werd', ['werdt', 'wierd']], ['Zij ___ de bal gisteren. (vangen)', 'ving', ['vangde', 'vong']], ['Het ___ me niets uit. (maken)', 'maakt', ['maak', 'maakd']],
    ['Wat ___ jij morgen doen? (zullen)', 'zul', ['zult', 'zuld']], ['Gisteren ___ wij de hele dag. (dansen)', 'dansten', ['dansden', 'danste']]]
};
G('werkwoorden', 'ned', '🖊️', 'Werkwoorden', 'Spelling', {
  L4: ['Werkwoorden in de tegenwoordige tijd (niveau 1); sterke werkwoorden in de verleden tijd (niveau 2).', { b: 'L4a' }, { b: 'L4b' }, '1.2.6, 1.2.7'],
  L5: ['Verleden tijd van zwakke werkwoorden (niveau 1); voltooid deelwoord (niveau 2).', { b: 'L5a' }, { b: 'L5b' }],
  L6: ['Werkwoorden in vier tijden met d/t-valkuilen (niveau 1); bijvoeglijk gebruikt voltooid deelwoord en gebiedende wijs (niveau 2).', { b: 'L6a' }, { b: 'L6b' }, '1.2.5']
}, p => {
  const [z, a, w] = pick(WW[p.b]), m = z.match(/\(([^)]+)\)$/), base = z.replace(/\s*\([^)]+\)$/, '');
  return { text: `Welk woord past op de open plaats? Het werkwoord is ${m[1]}.`, stage: `<div class="sentence">${base.replace('___', BOX)}</div>`, cols: 3, tx: 1, options: txtChoices(a, w) };
});

/* zinsdelen */
const ZD = [
  [['De hond', 'ow'], ['blaft', 'pv'], ['luid', 'bwb']], [['Mijn zus', 'ow'], ['leest', 'pv'], ['een spannend boek', 'lv']], [['Morgen', 'bwb'], ['gaan', 'pv'], ['wij', 'ow'], ['naar zee', 'bwb']],
  [['Oma', 'ow'], ['geeft', 'pv'], ['de kinderen', 'mv'], ['een snoepje', 'lv']], [['De juf', 'ow'], ['heeft', 'pv'], ['de toetsen', 'lv'], ['nagekeken', 'wg']], [['In de tuin', 'bwb'], ['spelen', 'pv'], ['de kinderen', 'ow']],
  [['Gisteren', 'bwb'], ['heeft', 'pv'], ['Tom', 'ow'], ['zijn fiets', 'lv'], ['hersteld', 'wg']], [['De kat', 'ow'], ['slaapt', 'pv'], ['op de zetel', 'bwb']],
  [['Wij', 'ow'], ['sturen', 'pv'], ['een kaartje', 'lv'], ['naar opa', 'mv']], [['De leerlingen', 'ow'], ['schrijven', 'pv'], ['een brief', 'lv'], ['aan de burgemeester', 'mv']],
  [['Na school', 'bwb'], ['eet', 'pv'], ['ik', 'ow'], ['een appel', 'lv']], [['Lotte', 'ow'], ['vertelt', 'pv'], ['haar vriendin', 'mv'], ['een geheim', 'lv']],
  [['Zondag', 'bwb'], ['zijn', 'pv'], ['wij', 'ow'], ['naar de film', 'bwb'], ['geweest', 'wg']], [['Papa', 'ow'], ['heeft', 'pv'], ['de auto', 'lv'], ['gewassen', 'wg']]
];
const ZDN = { bwb: 'de bijwoordelijke bepaling', pv: 'de persoonsvorm', ow: 'het onderwerp', lv: 'het lijdend voorwerp', mv: 'het meewerkend voorwerp', wg: 'het andere deel van het werkwoordelijk gezegde' };
G('zinsdelen', 'ned', '🔍', 'Zinsontleding', 'Taalbeschouwing', {
  L4: ['De persoonsvorm (niveau 1) en het onderwerp (niveau 2) vinden.', { roles: ['pv'] }, { roles: ['ow'] }, '1.4.10'],
  L5: ['Persoonsvorm, onderwerp en werkwoordelijk gezegde (niveau 1); lijdend voorwerp (niveau 2).', { roles: ['pv', 'ow', 'wg'] }, { roles: ['lv'] }],
  L6: ['Lijdend en meewerkend voorwerp (niveau 1); alle zinsdelen door elkaar (niveau 2).', { roles: ['lv', 'mv'] }, { roles: ['pv', 'ow', 'lv', 'mv', 'wg'] }, '1.4.8']
}, p => {
  const role = pick(p.roles), zin = pick(ZD.filter(z => z.filter(d => d[1] === role).length === 1));
  return { text: `Tik op ${ZDN[role]}.`, stage: '', cols: 'flex', tx: 1,
    options: zin.map((d, i) => ({ html: txtOpt(i === 0 ? d[0] : d[0]) + (i === zin.length - 1 ? '<span class="txt">.</span>' : ''), correct: d[1] === role })) };
});

const WSO = {
  zn: ['tafel', 'hond', 'boom', 'school', 'appel', 'stoel', 'huis', 'bloem', 'vriend', 'juf'], ww: ['lopen', 'zingen', 'springen', 'lezen', 'zwemmen', 'slapen', 'denken', 'schrijven'],
  bn: ['groot', 'mooi', 'rood', 'blij', 'zacht', 'snel', 'koud', 'lief', 'vrolijk'], lw: ['de', 'het', 'een'], tw: ['twee', 'vijf', 'tien', 'honderd', 'derde', 'eerste', 'zeven'],
  vz: ['op', 'onder', 'naast', 'achter', 'in', 'met', 'tussen', 'door'], vw: ['en', 'maar', 'want', 'omdat', 'of', 'dus'],
  pvnw: ['ik', 'jij', 'hij', 'wij', 'jullie'], bvnw: ['mijn', 'jouw', 'onze', 'uw']
};
const WSON = { zn: 'een zelfstandig naamwoord', ww: 'een werkwoord', bn: 'een bijvoeglijk naamwoord', lw: 'een lidwoord', tw: 'een telwoord', vz: 'een voorzetsel', vw: 'een voegwoord', pvnw: 'een persoonlijk voornaamwoord', bvnw: 'een bezittelijk voornaamwoord' };
G('woordsoorten', 'ned', '🏷️', 'Woordsoorten', 'Taalbeschouwing', {
  L3: ['Zelfstandig naamwoord en werkwoord (niveau 1), ook bijvoeglijk naamwoord (niveau 2).', { cats: ['zn', 'ww'] }, { cats: ['zn', 'ww', 'bn'] }],
  L4: ['Woordsoorten: ook lidwoord (niveau 1), telwoord, voorzetsel en voegwoord (niveau 2).', { cats: ['zn', 'ww', 'bn', 'lw'] }, { cats: ['zn', 'ww', 'bn', 'lw', 'tw', 'vz', 'vw'] }, '1.4.9'],
  L5: ['Alle woordsoorten uit de vorige jaren door elkaar.', { cats: ['zn', 'ww', 'bn', 'lw', 'tw', 'vz', 'vw'] }, { cats: ['zn', 'ww', 'bn', 'lw', 'tw', 'vz', 'vw'] }],
  L6: ['Voornaamwoorden: persoonlijk en bezittelijk.', { cats: ['pvnw', 'bvnw', 'zn', 'lw'] }, { cats: ['pvnw', 'bvnw', 'zn', 'vz', 'vw'] }, '1.4.6']
}, p => {
  const tc = pick(p.cats.slice(0, p.cats.includes('pvnw') && !p.any ? 2 : p.cats.length)), t = pick(WSO[tc]);
  const others = sample(p.cats.filter(c => c !== tc), Math.min(3, p.cats.length - 1)).map(c => pick(WSO[c]));
  return { text: `Welk woord is ${WSON[tc]}?`, stage: '', cols: others.length + 1 === 3 ? 3 : 2, tx: 1, options: txtChoices(t, others) };
});

const LT = {
  a: [['Hoe laat is het', '?'], ['Wat een mooie tekening', '!'], ['Ik ga naar school', '.'], ['Waar woon jij', '?'], ['Hoera, we hebben gewonnen', '!'], ['De zon schijnt', '.'], ['Heb jij een hond', '?'], ['Mijn broer is acht jaar', '.']].map(([z, a]) => [z + '⬚', a]),
  b: [['Ik koop appels⬚ peren en bananen.', ','], ['Lien⬚ kom je spelen?', ','], ['Ja⬚ ik kom eraan.', ','], ['Neem dit mee⬚ een pen, een schrift en een boek.', ':'], ['Papa zei⬚ "Kom binnen!"', ':'], ['Op de lijst staat⬚ melk, kaas en brood.', ':'], ['Wat een mooie dag⬚', '!'], ['Ga je mee naar het zwembad⬚', '?']]
};
G('leestekens', 'ned', '❓', 'Leestekens', 'Taalbeschouwing', {
  L3: ['Punt, vraagteken en uitroepteken (niveau 1), ook de komma (niveau 2).', { b: 'a', opts: ['.', '?', '!'] }, { b: 'b', opts: ['.', '?', '!', ','], only: ['.', '?', '!', ','] }],
  L4: ['Interpunctie: punt, vraagteken, uitroepteken, komma en dubbele punt.', { b: 'b', opts: ['.', '?', '!', ',', ':'] }, { b: 'b', opts: ['.', '?', '!', ',', ':'] }, '1.4.8']
}, p => {
  const pool = LT[p.b].filter(x => !p.only || p.only.includes(x[1])), [z, a] = pick(pool), w = sample(p.opts.filter(x => x !== a), p.k || 2);
  return { text: 'Welk leesteken hoort in het vakje?', stage: `<div class="sentence">${z.replace('⬚', '<span class="box">&nbsp;</span>')}</div>`, cols: w.length === 3 ? 4 : 3, options: txtChoices(a, w, v => `<span class="num">${v}</span>`) };
});

/* begrijpend lezen */
const BL = {
  L2: [['Tim heeft een rode fiets. Hij fietst naar de bakker.', 'Waar fietst Tim naartoe?', '🥖', ['🏫', '🏊']], ['Op de boerderij woont een koe. De koe eet gras.', 'Wat eet de koe?', '🌿', ['🥕', '🍎']],
    ['Het regent. Lien neemt haar paraplu mee.', 'Wat neemt Lien mee?', '☂️', ['🎒', '🧢']], ['De kat slaapt in een mand. De hond ligt bij de deur.', 'Wie slaapt in de mand?', '🐱', ['🐶', '🐭']],
    ['Mats bakt met oma een taart. Hij legt er aardbeien op.', 'Wat legt Mats op de taart?', '🍓', ['🍌', '🍫']], ['In de winter maken we een sneeuwman. Hij krijgt een wortel als neus.', 'Wat is de neus van de sneeuwman?', '🥕', ['🍌', '🍒']],
    ['Noor gaat met de trein naar zee. Daar bouwt ze een zandkasteel.', 'Hoe gaat Noor naar zee?', '🚆', ['🚗', '🚲']], ['De vogel bouwt een nest in de boom. Er liggen drie eitjes in.', 'Waar bouwt de vogel een nest?', '🌳', ['🏠', '🚗']]],
  M: [['Sara gaat elke woensdagmiddag zwemmen. Haar mama brengt haar met de auto naar het zwembad. Na het zwemmen krijgt Sara altijd een warme chocomelk.',
      ['Wanneer gaat Sara zwemmen?', 'op woensdagmiddag', ['op zaterdag', 'elke ochtend']], ['Welke titel past het best bij de tekst?', 'Sara gaat zwemmen', ['Een dag op school', 'Mama koopt een auto']]],
    ['De egel is een klein dier met stekels. Overdag slaapt hij. \'s Nachts zoekt hij naar slakken en wormen. In de winter houdt de egel een winterslaap.',
      ['Wat eet de egel?', 'slakken en wormen', ['gras en bladeren', 'appels en peren']], ['Wanneer zoekt de egel eten?', "'s nachts", ['overdag', 'alleen in de winter']]],
    ['Jonas en Emma bouwen een hut in het bos. Ze gebruiken takken en bladeren. Plots begint het te regenen. Gelukkig blijven ze droog in hun hut.',
      ['Waarmee bouwen Jonas en Emma een hut?', 'met takken en bladeren', ['met stenen', 'met dozen']], ['Waarom blijven de kinderen droog?', 'Ze zitten in hun hut.', ['Ze hebben een paraplu.', 'Het regent niet.']]],
    ['Op zaterdag is er markt op het plein. Opa koopt er vis, kaas en verse groenten. Bij de kraam met bloemen koopt hij tulpen voor oma.',
      ['Wat koopt opa voor oma?', 'tulpen', ['kaas', 'vis']], ['Welke titel past het best bij de tekst?', 'Opa op de markt', ['Oma is jarig', 'Een dag aan zee']]],
    ['Een vlinder begint zijn leven als een rups. De rups eet heel veel bladeren. Daarna maakt ze een pop. Na een paar weken komt er een vlinder uit de pop.',
      ['Wat eet de rups?', 'bladeren', ['nectar', 'zaadjes']], ['Wat komt er na de rups?', 'de pop', ['het ei', 'de bloem']]],
    ['Liam heeft een nieuwe puppy. Hij heet Bobby. Elke ochtend gaat Liam met Bobby wandelen, voor hij naar school gaat.',
      ['Hoe heet de puppy?', 'Bobby', ['Liam', 'Max']], ['Wanneer gaat Liam met Bobby wandelen?', 'voor school', ['na school', "'s avonds"]]]],
  H: [['Toen Fien thuiskwam, droop het water uit haar haren. Ze trok snel haar natte jas uit en ging bij de verwarming zitten.',
      ['Hoe was het weer toen Fien naar huis kwam?', 'Het regende.', ['De zon scheen.', 'Het was warm.']], ['Waarom ging Fien bij de verwarming zitten?', 'Ze had het koud.', ['Ze wilde slapen.', 'Ze moest koken.']]],
    ['Wout keek voor de derde keer op de klok. Het was al half vijf en zijn vriend was er nog steeds niet. Hij zuchtte en legde de voetbal terug in de kast.',
      ['Hoe voelt Wout zich?', 'teleurgesteld', ['blij', 'bang']], ['Wat had Wout willen doen?', 'voetballen met zijn vriend', ['een boek lezen', 'gaan slapen']]],
    ['De Schelde is een rivier die ontspringt in Frankrijk. Ze stroomt door België en mondt uit in de Noordzee, in Nederland. Grote schepen varen over de Schelde naar de haven van Antwerpen.',
      ['Waar mondt de Schelde uit?', 'in de Noordzee', ['in Frankrijk', 'in de haven van Antwerpen']], ['Door hoeveel landen stroomt de Schelde volgens de tekst?', 'drie', ['twee', 'één']]],
    ['Elke ochtend zet Mia haar wekker een kwartier vroeger dan haar broer. Zo is zij als eerste in de badkamer.',
      ['Waarom zet Mia haar wekker vroeger?', 'Zo kan ze als eerste in de badkamer.', ['Ze moet vroeger op school zijn.', 'Haar wekker is kapot.']], ['Wat kan je afleiden uit de tekst?', 'Mia en haar broer gebruiken dezelfde badkamer.', ['Mia heeft geen broer.', 'Mia slaapt graag lang.']]],
    ['In de bibliotheek fluistert iedereen. Op de bordjes staat een tekening van een mond met een vinger ervoor. Toch hoort Lukas plots een gsm afgaan.',
      ['Wat betekent het bordje?', 'Je moet stil zijn.', ['Je mag hier eten.', 'Je moet je gsm aanzetten.']], ['Waarom valt het geluid van de gsm zo op?', 'Omdat het er heel stil is.', ['Omdat het een nieuwe gsm is.', 'Omdat Lukas belt.']]],
    ['Inhoud\n1  Dieren in het bos ........ blz. 4\n2  Dieren op de boerderij ... blz. 12\n3  Dieren in de zee ......... blz. 20',
      ['Op welke bladzijde begint het hoofdstuk over dieren in de zee?', 'bladzijde 20', ['bladzijde 12', 'bladzijde 3']], ['Waar zoek je informatie over koeien?', 'vanaf bladzijde 12', ['vanaf bladzijde 4', 'vanaf bladzijde 20']]],
    ['Na de wedstrijd had Kobe modder tot aan zijn knieën. Toch straalde hij: zijn ploeg had met 3-2 gewonnen en hij had het winnende doelpunt gemaakt.',
      ['Welke sport speelde Kobe waarschijnlijk?', 'voetbal', ['zwemmen', 'schaken']], ['Hoe voelde Kobe zich na de wedstrijd?', 'trots en blij', ['boos', 'verdrietig']]]],
  X: [['Elk jaar vliegen duizenden zwaluwen in de herfst naar Afrika. Daar is het warmer en vinden ze meer insecten. In de lente komen ze terug naar België om te broeden. Zwaluwen zijn de mooiste vogels die er bestaan.',
      ['Waarom vliegen zwaluwen naar Afrika?', 'Daar is het warmer en vinden ze meer voedsel.', ['Ze zoeken een nieuw nest.', 'In België mogen ze niet broeden.']], ['Welke zin uit de tekst is een mening?', 'Zwaluwen zijn de mooiste vogels die er bestaan.', ['Zwaluwen eten insecten.', 'Zwaluwen broeden in België.']]],
    ['De gemeente vernieuwt de speeltuin in het park. Er komen nieuwe schommels en een klimrek. De werken duren van maart tot juni. Tijdens de werken is de speeltuin gesloten.',
      ['Wanneer kan je niet in de speeltuin spelen?', 'van maart tot juni', ['het hele jaar', 'alleen in juli']], ['Wat is het doel van deze tekst?', 'informeren', ['overtuigen', 'amuseren']]],
    ['Koop nu de nieuwe Turbo-step! Hij is de snelste step van het land en kost maar 49 euro. Alleen deze week in de winkel!',
      ['Wat wil de schrijver dat je doet?', 'de step kopen', ['een step huren', 'een step tekenen']], ['Welke soort tekst is dit?', 'een reclametekst', ['een gedicht', 'een verslag']]]]
};
G('begrijpendlezen', 'ned', '🧐', 'Begrijpend lezen', 'Lezen', {
  L2: ['Korte zinnen lezen en een vraag beantwoorden met een prent.', { b: 'L2' }, { b: 'L2' }],
  L3: ['Een korte tekst lezen en expliciete informatie terugvinden.', { b: 'M', q: [0] }, { b: 'M', q: [0, 1] }],
  L4: ['Expliciete informatie weergeven (niveau 1) en beoordelen of een titel past (niveau 2).', { b: 'M', q: [0, 1] }, { b: 'M', q: [1] }, '1.1.5, 1.1.8'],
  L5: ['Informatie terugvinden (niveau 1) en afleiden wat niet letterlijk in de tekst staat (niveau 2).', { b: 'H', q: [0] }, { b: 'H', q: [1] }],
  L6: ['Expliciete en impliciete informatie combineren; tekstconventies zoals een inhoudsopgave.', { b: 'H', q: [0, 1] }, { b: 'H', q: [1] }, '1.1.3, 1.1.8']
}, p => {
  if (p.b === 'L2') {
    const [t, q, a, w] = pick(BL.L2);
    return { text: q, say: `Lees de zinnen. ${q}`, stage: `<div class="reading">${t}</div>`, cols: 3, options: txtChoices(a, w, emoOpt) };
  }
  const tx = pick(BL[p.b]), [q, a, w] = tx[1 + pick(p.q)];
  return { text: q, say: `Lees de tekst. ${q}`, stage: `<div class="reading">${tx[0]}</div>`, cols: 1, tx: 1, options: txtChoices(a, w) };
});
