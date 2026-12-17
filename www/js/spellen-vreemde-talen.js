"use strict";
/* Uilenschool – Spelletjes: Frans, Engels en Duits (vanaf het 3de leerjaar) */
/* ============================ VREEMDE TALEN (vanaf 3de leerjaar) ============================
   Frans is verplicht in het 5de en 6de leerjaar; Frans, Engels en Duits mogen vanaf het 3de leerjaar.
   Elke taal is aan/uit te zetten in "Voor juf, meester en ouders". Zonder stem op het toestel
   toont het spel de woorden op het scherm in plaats van ze voor te lezen. */
const VL = { fr: 1, en: 2, de: 3 };
const VOC_L = [
  ['🐶', 'le chien', 'the dog', 'der Hund', 'dieren'], ['🐱', 'le chat', 'the cat', 'die Katze', 'dieren'], ['🐭', 'la souris', 'the mouse', 'die Maus', 'dieren'],
  ['🐦', "l'oiseau", 'the bird', 'der Vogel', 'dieren'], ['🐟', 'le poisson', 'the fish', 'der Fisch', 'dieren'], ['🐴', 'le cheval', 'the horse', 'das Pferd', 'dieren'],
  ['🐮', 'la vache', 'the cow', 'die Kuh', 'dieren'], ['🐰', 'le lapin', 'the rabbit', 'das Kaninchen', 'dieren'], ['🐷', 'le cochon', 'the pig', 'das Schwein', 'dieren'],
  ['🍎', 'la pomme', 'the apple', 'der Apfel', 'eten'], ['🍌', 'la banane', 'the banana', 'die Banane', 'eten'], ['🍞', 'le pain', 'the bread', 'das Brot', 'eten'],
  ['🧀', 'le fromage', 'the cheese', 'der Käse', 'eten'], ['🥛', 'le lait', 'the milk', 'die Milch', 'eten'], ['🥚', "l'œuf", 'the egg', 'das Ei', 'eten'],
  ['🍓', 'la fraise', 'the strawberry', 'die Erdbeere', 'eten'], ['🥕', 'la carotte', 'the carrot', 'die Karotte', 'eten'], ['🍰', 'le gâteau', 'the cake', 'der Kuchen', 'eten'],
  ['📖', 'le livre', 'the book', 'das Buch', 'school'], ['✏️', 'le crayon', 'the pencil', 'der Bleistift', 'school'], ['🎒', 'le cartable', 'the schoolbag', 'die Schultasche', 'school'],
  ['🪑', 'la chaise', 'the chair', 'der Stuhl', 'school'], ['🏫', "l'école", 'the school', 'die Schule', 'school'], ['📏', 'la règle', 'the ruler', 'das Lineal', 'school'],
  ['👕', 'le t-shirt', 'the T-shirt', 'das T-Shirt', 'kleren'], ['👖', 'le pantalon', 'the trousers', 'die Hose', 'kleren'], ['🧥', 'le manteau', 'the coat', 'der Mantel', 'kleren'],
  ['👟', 'la chaussure', 'the shoe', 'der Schuh', 'kleren'], ['👗', 'la robe', 'the dress', 'das Kleid', 'kleren'], ['🧦', 'les chaussettes', 'the socks', 'die Socken', 'kleren'],
  ['👃', 'le nez', 'the nose', 'die Nase', 'lichaam'], ['👂', "l'oreille", 'the ear', 'das Ohr', 'lichaam'], ['✋', 'la main', 'the hand', 'die Hand', 'lichaam'],
  ['🦶', 'le pied', 'the foot', 'der Fuß', 'lichaam'], ['👄', 'la bouche', 'the mouth', 'der Mund', 'lichaam'], ['👀', 'les yeux', 'the eyes', 'die Augen', 'lichaam'],
  ['🏠', 'la maison', 'the house', 'das Haus', 'rond'], ['☀️', 'le soleil', 'the sun', 'die Sonne', 'rond'], ['🌳', "l'arbre", 'the tree', 'der Baum', 'rond'],
  ['🚗', 'la voiture', 'the car', 'das Auto', 'rond'], ['🚲', 'le vélo', 'the bike', 'das Fahrrad', 'rond'], ['🌙', 'la lune', 'the moon', 'der Mond', 'rond'],
  ['🌷', 'la fleur', 'the flower', 'die Blume', 'rond'], ['⚽', 'le ballon', 'the ball', 'der Ball', 'rond']
];
/* kleur + vorm */
const CSL = {
  fr: { c: { rood: ['rouge', 'rouge'], blauw: ['bleu', 'bleue'], geel: ['jaune', 'jaune'], groen: ['vert', 'verte'], paars: ['violet', 'violette'] },
    s: { cirkel: ['cercle', 'm'], vierkant: ['carré', 'm'], driehoek: ['triangle', 'm'], ster: ['étoile', 'f'], hart: ['cœur', 'm'] },
    phrase(c, s, z) { const [n, g] = this.s[s], f = g === 'f', adj = this.c[c][f ? 1 : 0];
      if (z) return `${f ? 'la' : 'le'} ${z === 'big' ? (f ? 'grande' : 'grand') : (f ? 'petite' : 'petit')} ${n} ${adj}`;
      return (/^[aeéiouœ]/.test(n) ? "l'" : (f ? 'la ' : 'le ')) + n + ' ' + adj; } },
  en: { c: { rood: 'red', blauw: 'blue', geel: 'yellow', groen: 'green', paars: 'purple' }, s: { cirkel: 'circle', vierkant: 'square', driehoek: 'triangle', ster: 'star', hart: 'heart' },
    phrase(c, s, z) { return `the ${z ? (z === 'big' ? 'big ' : 'small ') : ''}${this.c[c]} ${this.s[s]}`; } },
  de: { c: { rood: 'rote', blauw: 'blaue', geel: 'gelbe', groen: 'grüne', paars: 'violette' }, s: { cirkel: ['Kreis', 'der'], vierkant: ['Quadrat', 'das'], driehoek: ['Dreieck', 'das'], ster: ['Stern', 'der'], hart: ['Herz', 'das'] },
    phrase(c, s, z) { const [n, a] = this.s[s]; return `${a} ${z ? (z === 'big' ? 'große ' : 'kleine ') : ''}${this.c[c]} ${n}`; } }
};
/* getallen in woorden (alleen nodig als er geen stem is) */
const NUMW = {
  /* Frans van Frankrijk: soixante-dix, quatre-vingts, quatre-vingt-dix */
  fr(n) {
    const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'],
      T = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
    const two = (n, end) => {
      if (n < 20) return U[n];
      const t = Math.floor(n / 10), u = n % 10;
      if (t === 7) return u === 1 ? 'soixante et onze' : 'soixante-' + U[10 + u];
      if (t === 8) return u === 0 ? (end ? 'quatre-vingts' : 'quatre-vingt') : 'quatre-vingt-' + U[u];
      if (t === 9) return 'quatre-vingt-' + U[10 + u];
      return u === 0 ? T[t] : u === 1 ? T[t] + ' et un' : T[t] + '-' + U[u];
    };
    if (n === 1000) return 'mille';
    if (n < 100) return two(n, true);
    const h = Math.floor(n / 100), r = n % 100, hw = h === 1 ? 'cent' : U[h] + (r === 0 ? ' cents' : ' cent');
    return r === 0 ? hw : hw + ' ' + two(r, true);
  },
  en(n) {
    const U = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'],
      T = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const two = n => n < 20 ? U[n] : T[Math.floor(n / 10)] + (n % 10 ? '-' + U[n % 10] : '');
    if (n === 1000) return 'one thousand';
    if (n < 100) return two(n);
    const h = Math.floor(n / 100), r = n % 100;
    return U[h] + ' hundred' + (r ? ' and ' + two(r) : '');
  },
  de(n) {
    const U = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'],
      T = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
    const two = n => { if (n < 20) return U[n]; const t = Math.floor(n / 10), u = n % 10; return u ? (u === 1 ? 'ein' : U[u]) + 'und' + T[t] : T[t]; };
    if (n === 1000) return 'tausend';
    if (n < 100) return two(n);
    const h = Math.floor(n / 100), r = n % 100;
    return (h === 1 ? 'hundert' : (h === 1 ? 'ein' : U[h]) + 'hundert') + (r ? two(r) : '');
  }
};
/* vragen en antwoorden – [vraag, juist antwoord, [fout, fout]] */
const QA = {
  fr: [["Comment tu t'appelles ?", "Je m'appelle Lien.", ["J'ai dix ans.", 'Il fait beau.']], ['Quel âge as-tu ?', "J'ai dix ans.", ["Je m'appelle Mats.", "J'habite à Gand."]],
    ['Où habites-tu ?', "J'habite à Hasselt.", ["J'ai un chat.", 'Ça va bien.']], ['Comment ça va ?', 'Ça va bien, merci !', ["Je m'appelle Noor.", "J'ai deux sœurs."]],
    ['Tu as un animal ?', "Oui, j'ai un chien.", ['Il est trois heures.', "Non, c'est lundi."]], ['Quelle heure est-il ?', 'Il est trois heures.', ["J'ai trois ans.", "C'est un crayon."]],
    ["Qu'est-ce que c'est ?", "C'est un livre.", ['Il est huit heures.', 'Je suis content.']], ['Quel temps fait-il ?', 'Il pleut.', ["J'ai faim.", "C'est lundi."]],
    ['Tu aimes le chocolat ?', "Oui, j'adore ça !", ["J'habite en Belgique.", 'Il est midi.']]],
  en: [["What's your name?", 'My name is Lien.', ["I'm ten years old.", "It's sunny."]], ['How old are you?', "I'm ten years old.", ['My name is Mats.', 'I live in Ghent.']],
    ['Where do you live?', 'I live in Hasselt.', ['I have a cat.', "I'm fine."]], ['How are you?', "I'm fine, thank you!", ['My name is Noor.', 'I have two sisters.']],
    ['Have you got a pet?', 'Yes, I have a dog.', ["It's three o'clock.", "No, it's Monday."]], ['What time is it?', "It's three o'clock.", ["I'm three years old.", "It's a pencil."]],
    ["What's this?", "It's a book.", ["It's eight o'clock.", "I'm happy."]], ["What's the weather like?", "It's raining.", ["I'm hungry.", "It's Monday."]],
    ['Do you like chocolate?', 'Yes, I love it!', ['I live in Belgium.', "It's twelve o'clock."]]],
  de: [['Wie heißt du?', 'Ich heiße Lien.', ['Ich bin zehn Jahre alt.', 'Es ist sonnig.']], ['Wie alt bist du?', 'Ich bin zehn Jahre alt.', ['Ich heiße Mats.', 'Ich wohne in Gent.']],
    ['Wo wohnst du?', 'Ich wohne in Hasselt.', ['Ich habe eine Katze.', 'Mir geht es gut.']], ['Wie geht es dir?', 'Gut, danke!', ['Ich heiße Noor.', 'Ich habe zwei Schwestern.']],
    ['Hast du ein Haustier?', 'Ja, ich habe einen Hund.', ['Es ist drei Uhr.', 'Nein, es ist Montag.']], ['Wie spät ist es?', 'Es ist drei Uhr.', ['Ich bin drei Jahre alt.', 'Das ist ein Bleistift.']],
    ['Was ist das?', 'Das ist ein Buch.', ['Es ist acht Uhr.', 'Ich bin froh.']], ['Wie ist das Wetter?', 'Es regnet.', ['Ich habe Hunger.', 'Es ist Montag.']],
    ['Magst du Schokolade?', 'Ja, sehr gern!', ['Ich wohne in Belgien.', 'Es ist zwölf Uhr.']]]
};
/* vertalen – [Nederlands, Frans, Engels, Duits] */
const TR = [
  ['Ik heb een hond.', "J'ai un chien.", 'I have a dog.', 'Ich habe einen Hund.'], ['De kat is zwart.', 'Le chat est noir.', 'The cat is black.', 'Die Katze ist schwarz.'],
  ['Ik woon in België.', "J'habite en Belgique.", 'I live in Belgium.', 'Ich wohne in Belgien.'], ['Wij spelen voetbal.', 'Nous jouons au football.', 'We play football.', 'Wir spielen Fußball.'],
  ['Het regent vandaag.', "Il pleut aujourd'hui.", "It's raining today.", 'Es regnet heute.'], ['Mijn zus is tien jaar.', 'Ma sœur a dix ans.', 'My sister is ten years old.', 'Meine Schwester ist zehn Jahre alt.'],
  ['Ik eet een appel.', 'Je mange une pomme.', "I'm eating an apple.", 'Ich esse einen Apfel.'], ['Waar is de school?', "Où est l'école ?", 'Where is the school?', 'Wo ist die Schule?'],
  ['Ik hou van chocolade.', "J'aime le chocolat.", 'I like chocolate.', 'Ich mag Schokolade.'], ['Hij heeft geen fiets.', "Il n'a pas de vélo.", "He hasn't got a bike.", 'Er hat kein Fahrrad.']
];
/* werkwoorden – [zin met ___, juist, [fout, fout]] */
const WWL = {
  fr: [[['Je ___ un chien. (avoir)', 'ai', ['as', 'a']], ['Tu ___ dix ans. (avoir)', 'as', ['ai', 'avons']], ['Nous ___ au foot. (jouer)', 'jouons', ['jouez', 'jouent']],
    ['Vous ___ français. (parler)', 'parlez', ['parlons', 'parle']], ['Ils ___ une pomme. (manger)', 'mangent', ['mange', 'mangez']], ['Je ___ content. (être)', 'suis', ['es', 'est']],
    ['Elle ___ à Gand. (habiter)', 'habite', ['habites', 'habitons']], ['Nous ___ en classe. (être)', 'sommes', ['êtes', 'sont']], ['Tu ___ la télé. (regarder)', 'regardes', ['regarde', 'regardent']]],
    [["Hier, j'___ mangé une pizza.", 'ai', ['suis', 'as']], ['Hier, nous ___ joué au foot.', 'avons', ['sommes', 'ont']], ['Demain, je ___ jouer au tennis.', 'vais', ['vas', 'va']],
    ['Demain, ils ___ partir en vacances.', 'vont', ['vais', 'allons']], ['Hier, tu ___ regardé un film.', 'as', ['es', 'a']], ['Demain, nous ___ manger chez mamie.', 'allons', ['allez', 'vont']]]],
  en: [[['He ___ football. (play)', 'plays', ['play', 'playing']], ['I ___ ten years old. (be)', 'am', ['is', 'are']], ['They ___ a cat. (have)', 'have', ['has', 'haves']],
    ['She ___ in Hasselt. (live)', 'lives', ['live', 'living']], ['We ___ happy. (be)', 'are', ['is', 'am']], ['My dad ___ a car. (have)', 'has', ['have', 'haves']], ['It ___ every day. (rain)', 'rains', ['rain', 'raines']]],
    [['Yesterday I ___ to school. (go)', 'went', ['goed', 'go']], ['Last week we ___ a film. (see)', 'saw', ['seed', 'see']], ['Yesterday she ___ football. (play)', 'played', ['plaid', 'plays']],
    ['Yesterday I ___ an apple. (eat)', 'ate', ['eated', 'eat']], ['Last summer they ___ to the sea. (go)', 'went', ['goed', 'goes']], ['Yesterday we ___ pizza. (have)', 'had', ['haved', 'has']]]],
  de: [[['Ich ___ Fußball. (spielen)', 'spiele', ['spielst', 'spielt']], ['Du ___ zehn Jahre alt. (sein)', 'bist', ['bin', 'ist']], ['Wir ___ in Hasselt. (wohnen)', 'wohnen', ['wohnt', 'wohnst']],
    ['Er ___ einen Hund. (haben)', 'hat', ['habt', 'habe']], ['Ihr ___ Deutsch. (lernen)', 'lernt', ['lernen', 'lernst']], ['Ich ___ müde. (sein)', 'bin', ['bist', 'ist']], ['Meine Mutter ___ gern. (singen)', 'singt', ['singe', 'singen']]],
    [['Gestern ___ ich Fußball gespielt.', 'habe', ['bin', 'hat']], ['Gestern ___ wir nach Hause gegangen.', 'sind', ['haben', 'seid']], ['Gestern ___ du einen Film gesehen.', 'hast', ['bist', 'hat']],
    ['Gestern ___ er Pizza gegessen.', 'hat', ['ist', 'habe']], ['Letzte Woche ___ ich nach Köln gefahren.', 'bin', ['habe', 'ist']]]]
};

function LG(lang, id, ico, name, tag, grades, make) {
  G(lang + '_' + id, lang, ico, name, tag, grades, (p, L, g) => make(p, L, g, lang));
  GAMES[GAMES.length - 1].lang = lang;
}
for (const lang of ['fr', 'en', 'de']) {
  const T = LANGS[lang].name, TE = T + 'e', fr = lang === 'fr', ref = c => fr ? c : undefined;
  const word = row => row[VL[lang]];

  LG(lang, 'woordjes', '👂', 'Luisteren: woordjes', 'Luisteren', {
    L3: [`Een ${T} woord horen en de juiste prent kiezen: dieren en eten (niveau 1), ook school en kleren (niveau 2).`, { th: ['dieren', 'eten'], n: 3 }, { th: ['dieren', 'eten', 'school', 'kleren'], n: 3 }, ref('10.1.1')],
    L4: [`Aangeleerde ${TE} woorden herkennen bij het luisteren, uit alle thema's.`, { n: 4 }, { n: 4, same: true }, ref('10.1.1')],
    L5: [`Woordenschat ${T} herkennen bij het luisteren, ook binnen hetzelfde thema.`, { n: 4, same: true }, { n: 4, same: true }, ref('10.1.1')]
  }, (p, L, g, lang) => {
    const pool = p.th ? VOC_L.filter(r => p.th.includes(r[4])) : VOC_L, t = pick(pool);
    const others = p.same && pool.filter(r => r[4] === t[4] && r !== t).length >= p.n - 1 ? sample(pool.filter(r => r[4] === t[4] && r !== t), p.n - 1) : sample(pool.filter(r => r !== t), p.n - 1);
    const o = shuffle([t, ...others]), v = hasVoice(lang);
    return { text: v ? 'Luister. Welke prent past bij het woord?' : `Welke prent past bij: ${word(t)}?`, say: [['Luister. Welke prent past bij het woord?'], [word(t), lang]],
      stage: v ? `<div class="bigemo" data-sayl="${lang}" data-say="${word(t)}">🔊</div>` : `<div class="word" data-sayl="${lang}" data-say="${word(t)}">${word(t)}</div>`,
      cols: o.length === 4 ? 4 : 3, options: o.map(r => ({ html: emoOpt(r[0]), correct: r === t })), right: [[word(t), lang]] };
  });

  LG(lang, 'lezen', '📖', 'Lezen: woordjes', 'Lezen', {
    L4: [`${TE} woorden lezen en de juiste prent kiezen; het woord wordt ook voorgelezen.`, { n: 3 }, { n: 4 }, ref('10.2.1')],
    L5: [`${TE} woorden lezen, kiezen binnen hetzelfde thema.`, { n: 4, same: true }, { n: 4, same: true }, ref('10.2.1')],
    L6: [`Woordenschat ${T} lezen binnen hetzelfde thema.`, { n: 4, same: true }, { n: 4, same: true }, ref('10.2.1')]
  }, (p, L, g, lang) => {
    const t = pick(VOC_L), same = VOC_L.filter(r => r[4] === t[4] && r !== t);
    const o = shuffle([t, ...(p.same && same.length >= p.n - 1 ? sample(same, p.n - 1) : sample(VOC_L.filter(r => r !== t), p.n - 1))]);
    const instr = p.silent ? 'Lees het woord zelf. Welke prent past erbij?' : 'Lees en luister. Welke prent past bij het woord?';
    return { text: instr, say: p.silent ? instr : [[instr], [word(t), lang]], stage: `<div class="word" data-sayl="${lang}" data-say="${word(t)}">${word(t)}</div>`,
      cols: o.length === 4 ? 4 : 3, options: o.map(r => ({ html: emoOpt(r[0]), correct: r === t })), right: [[word(t), lang]] };
  });

  LG(lang, 'kleurvorm', '🎨', 'Luisteren: kleuren en vormen', 'Luisteren', {
    L3: [`Een korte ${TE} opdracht begrijpen: kleur en vorm.`, { feat: 'cs', n: 4 }, { feat: 'cs', n: 4 }, ref('10.1.2')],
    L4: [`${TE} opdrachten met kleur en vorm (niveau 1), ook groot en klein (niveau 2).`, { feat: 'cs', n: 4 }, { feat: 'csz', n: 6 }, ref('10.1.2')]
  }, (p, L, g, lang) => {
    const cols5 = COLORS.slice(0, 5), base = SHAPES.slice(0, 5), useSize = p.feat === 'csz';
    const key = o => o.c.n + '|' + o.s.n + '|' + (useSize ? o.big : '');
    const t = { c: pick(cols5), s: pick(base), big: useSize ? Math.random() < .5 : true }, items = [t], keys = new Set([key(t)]);
    const add = o => { if (!keys.has(key(o))) { keys.add(key(o)); items.push(o); } };
    add({ c: t.c, s: pick(base.filter(s => s !== t.s)), big: useSize ? Math.random() < .5 : true });
    add({ c: pick(cols5.filter(c => c !== t.c)), s: t.s, big: useSize ? Math.random() < .5 : true });
    if (useSize) add({ c: t.c, s: t.s, big: !t.big });
    let guard = 0; while (items.length < p.n && guard++ < 300) add({ c: pick(cols5), s: pick(base), big: useSize ? Math.random() < .5 : true });
    const phrase = CSL[lang].phrase(t.c.n, t.s.n, useSize ? (t.big ? 'big' : 'small') : null), v = hasVoice(lang);
    return { text: v ? 'Luister en tik op de juiste figuur.' : `Tik op: ${phrase}`, say: [['Luister en tik op de juiste figuur.'], [phrase, lang]],
      stage: `<div class="bigemo" style="font-size:60px" data-sayl="${lang}" data-say="${phrase}">🔊</div>`, cols: p.n === 6 ? 6 : 4,
      options: shuffle(items).map(o => ({ html: shapeSVG(o), correct: o === t })), right: [[phrase, lang]] };
  });

  LG(lang, 'getallen', '🔢', 'Getallen', 'Luisteren', {
    L3: [`${TE} getallen tot 10 (niveau 1) en tot 20 (niveau 2) herkennen.`, { max: 10 }, { max: 20 }, ref('10.1.1')],
    L4: [`${TE} getallen tot 20 (niveau 1) en tot 100 (niveau 2) herkennen.`, { max: 20 }, { max: 100 }, ref('10.1.1')],
    L5: [`${TE} getallen tot 100 (niveau 1) en tot 1000 (niveau 2) herkennen.`, { max: 100 }, { max: 1000, min: 100 }, ref('10.1.1')],
    L6: [`${TE} getallen tot 1000 herkennen.`, { max: 1000, min: 20 }, { max: 1000, min: 100 }, ref('10.1.1')]
  }, (p, L, g, lang) => {
    const n = rint(p.min || 1, p.max), v = hasVoice(lang), w = NUMW[lang](n), step = p.max > 100 ? 100 : 10;
    const sw = n < 100 ? (n % 10) * 10 + Math.floor(n / 10) : Math.floor(n / 100) + (n % 10) * 100 + (Math.floor(n / 10) % 10) * 10;
    const c = shuffle([n + 1, n - 1, n + step, n - step, sw, n + 10, n - 10, n + 2, n + 20].filter(x => x >= 0 && x <= Math.max(p.max, 20) && x !== n));
    return { text: v ? 'Welk getal hoor je?' : `Welk getal is: ${w}?`, say: [['Welk getal hoor je?'], [w, lang]],
      stage: v ? `<div class="bigemo" data-sayl="${lang}" data-say="${w}">🔊</div>` : `<div class="word" style="font-size:clamp(26px,6vw,54px)" data-sayl="${lang}" data-say="${w}">${w}</div>`,
      cols: p.k === 3 ? 2 : 3, options: mkOpts(n, c, p.k || 2), right: [[w, lang]] };
  });

  LG(lang, 'vragen', '💬', 'Vragen en antwoorden', 'Mondeling interageren', {
    L4: [`Eenvoudige ${TE} vragen begrijpen en het passende antwoord kiezen.`, {}, {}, ref('10.4.1')],
    L5: [`Vragen met vraagwoorden begrijpen en beantwoorden.`, {}, {}, ref('10.4.1–10.4.2')],
    L6: [`Ja/nee-vragen en vraagwoordvragen beantwoorden in een gesprekje.`, {}, {}, ref('10.4.1–10.4.2')]
  }, (p, L, g, lang) => {
    const [q, a, w] = pick(QA[lang]), listen = p.listen && hasVoice(lang);
    const instr = listen ? 'Luister naar de vraag en kies het beste antwoord.' : 'Kies het beste antwoord op de vraag.';
    return { text: instr, say: [[instr], [q, lang]], stage: listen ? `<div class="bigemo" data-sayl="${lang}" data-say="${q}">🔊</div>` : `<div class="sentence" lang="${lang}" data-sayl="${lang}" data-say="${q}">${q}</div>`,
      cols: 1, tx: 1, options: txtChoices(a, w), right: [[a, lang]] };
  });

  LG(lang, 'vertalen', '🔄', 'Vertalen', 'Lezen en spreken', {
    L5: [`Een ${TE} zin begrijpen en naar het Nederlands vertalen (niveau 1); een Nederlandse zin in het ${T} kiezen (niveau 2).`, { dir: 'nl' }, { dir: 'vt' }, ref('10.1.6, 10.2.6, 10.3.7')],
    L6: [`Zinnen vertalen in beide richtingen.`, { dir: 'mix' }, { dir: 'vt' }, ref('10.1.6, 10.3.7')]
  }, (p, L, g, lang) => {
    const dir = p.dir === 'mix' ? pick(['nl', 'vt']) : p.dir, t = pick(TR), w = sample(TR.filter(x => x !== t), p.k || 2), i = VL[lang];
    if (dir === 'nl') return { text: 'Wat betekent deze zin in het Nederlands?', say: [['Wat betekent deze zin in het Nederlands?'], [t[i], lang]], stage: `<div class="sentence" data-sayl="${lang}" data-say="${t[i]}">${t[i]}</div>`, cols: 1, tx: 1, options: txtChoices(t[0], w.map(x => x[0])), right: [[t[i], lang]] };
    return { text: `Hoe zeg je dit in het ${T}?`, say: `Hoe zeg je dit in het ${T}? ${t[0]}`, stage: `<div class="sentence">${t[0]}</div>`, cols: 1, tx: 1, options: txtChoices(t[i], w.map(x => x[i])), right: [[t[i], lang]] };
  });

  LG(lang, 'werkwoorden', '✍️', 'Werkwoorden', 'Schrijven', {
    L5: [fr ? 'Werkwoordsuitgangen in de indicatif présent, ook être en avoir.' : `Werkwoorden in de tegenwoordige tijd in het ${T}.`, { i: 0 }, { i: 0 }, ref('10.5.1')],
    L6: [fr ? 'Indicatif présent (niveau 1); passé composé en futur proche (niveau 2).' : `Tegenwoordige tijd (niveau 1) en verleden tijd (niveau 2) in het ${T}.`, { i: 0 }, { i: 1 }, ref('10.3.6, 10.5.1')]
  }, (p, L, g, lang) => {
    const pool = p.i === 2 ? WWL[lang][0].concat(WWL[lang][1]) : WWL[lang][p.i];
    const [z, a, w] = pick(pool), m = z.match(/\(([^)]+)\)$/), base = z.replace(/\s*\([^)]+\)$/, '');
    const instr = m ? `Welke vorm past op de open plaats? Het werkwoord is ${m[1]}.` : 'Welke vorm past op de open plaats?';
    return { text: instr, say: [[instr], [base.replace('___', '...'), lang]], stage: `<div class="sentence">${base.replace('___', BOX)}</div>`, cols: 3, tx: 1,
      options: txtChoices(a, w), right: [[base.replace('___', a), lang]] };
  });
}
