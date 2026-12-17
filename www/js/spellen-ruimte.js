"use strict";
/* Uilenschool – Spelletjes: ruimte en vormen (kleuterklas) */
/* ============================ RUIMTE (kleuter) ============================ */

G('waar', 'ruimte', '📦', 'Waar is de bal?', 'Ruimte', {
  K1: ['Ruimtelijke begrippen op en onder (niveau 1), ook naast (niveau 2).', { set: ['op', 'onder'] }, { set: ['op', 'onder', 'naast'] }],
  K2: ['Op, onder en naast (niveau 1), ook boven (niveau 2).', { set: ['op', 'onder', 'naast'] }, { set: ['op', 'onder', 'naast', 'boven'] }],
  K3: ['Op, onder, naast (niveau 1), ook boven en voor (niveau 2).', { set: ['op', 'onder', 'naast'] }, { set: ['op', 'onder', 'naast', 'boven', 'voor'], k: 4 }]
}, p => {
  const set = p.k ? sample(p.set, p.k) : p.set, t = pick(set);
  const [obj, nm, vb] = pick([[null, 'de bal', 'Ligt'], ['🧸', 'de beer', 'Zit'], ['🐱', 'de poes', 'Zit'], ['🍎', 'de appel', 'Ligt'], ['🐶', 'de hond', 'Zit'], ['📚', 'de boeken', 'Liggen']]);
  /* juist/fout: natuurlijke ja/nee-vraag met het passende werkwoord */
  const tf = `${t === 'boven' ? (vb === 'Liggen' ? 'Zijn' : 'Is') : vb} ${nm} hier ${t} de tafel?`;
  return { text: `Tik op ${nm} ${t} de tafel.`, tf, stage: '', cols: set.length === 4 ? 4 : set.length, options: shuffle(set).map(x => ({ html: scene(x, obj), correct: x === t })) };
});

G('patronen', 'ruimte', '🧩', 'Patronen', 'Patronen', {
  K2: ['Een eenvoudig patroon AB (niveau 1), ook AAB (niveau 2) verderzetten.', { units: ['AB'] }, { units: ['AB', 'AAB'] }],
  K3: ['Patronen AB, AAB en ABB (niveau 1), ook ABC en AABB (niveau 2) verderzetten.', { units: ['AB', 'AAB', 'ABB'] }, { units: ['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABCC'] }],
  L1: ['Moeilijkere patronen herkennen en verderzetten.', { units: ['ABC', 'AABB', 'ABCC'] }, { units: ['ABBC', 'AABC', 'ABCD'] }]
}, (p, L) => {
  const u = pick(p.units), syms = [...new Set(u)], em = sample(PAT_POOL, syms.length + 1), map = {};
  syms.forEach((s, i) => map[s] = em[i]);
  const len = Math.max(u.length * 2, 6) + rnd(u.length), seq = [];
  for (let i = 0; i <= len; i++) seq.push(map[u[i % u.length]]);
  const ans = seq.pop();
  let opts = syms.map(s => map[s]); if (L === 2 || opts.length < 3) opts.push(em[syms.length]);
  opts = shuffle([...new Set(opts)]).slice(0, 4);
  if (!opts.includes(ans)) opts[0] = ans;
  return { text: 'Wat komt er nu?', stage: '<div class="seq">' + seq.map(e => `<span class="card">${e}</span>`).join('') + '<span class="card q">?</span></div>',
    cols: opts.length === 4 ? 4 : 3, options: opts.map(e => ({ html: emoOpt(e), correct: e === ans })) };
});
