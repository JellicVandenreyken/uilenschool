"use strict";
/* Uilenschool – Spelverloop: spelvormen, juist/fout-vragen, vragen tonen, antwoorden, beloning */
/* ---------- spelvormen: bij elke nieuwe reeks een andere vorm ---------- */
const FORMS = { kies: ['👆', 'Kiezen'], ballon: ['🎈', 'Ballonnen'], juistfout: ['✅', 'Juist of fout?'], typ: ['⌨️', 'Zelf intypen'], tik: ['✋', 'Zelf aantikken'] };
const typAble = q => !q.seq && q.options.length > 1 && q.options.every(o => o.num && Number.isInteger(o.val) && o.val >= 0 && o.val < 1e7);
function formsFor(game, g, L) {
  const f = ['kies'];
  if (settings.vary === false) return f;
  const qs = []; try { for (let i = 0; i < 8; i++) qs.push(makeQ(game, g, L)); } catch (e) { return f; }
  if (qs.every(q => q.tap)) f.push('tik');
  if (g.read < 2) f.push('ballon');
  if (!game.noTF && qs.filter(q => !q.seq && !q.noTF).length >= 6) f.push('juistfout');
  if (g.read >= 1 && qs.every(typAble)) f.push('typ');
  return f;
}
/* juist/fout: maak van de vraag een echte ja/nee-vraag over de getoonde prent */
const tfPlural = x => { const w = x.split(' ').find(v => !/e$/.test(v)) || x; return /'s$/.test(w) || (/en$/.test(w) && !/^(kussen|deken|keuken|teken|wagen|molen|oven|regen|ijzeren)$/.test(w)); };
const TF_RULES = [
  [/Waar is het ((?:[^?]* )?(?:uur|half|kwart)(?: [^?]*)?)\?$/, 'Is het hier $1?'],
  [/Waar zijn (?:de )?([^?]+)\?$/, 'Zijn dit $1?'],
  [/Waar is (?:de|het) ([^?]+)\?$/, 'Is dit een $1?'],
  [/Hoeveel ([^?]+) zie je\?$/, 'Zie je zoveel $1?'],
  [/Hoeveel zijn het er nu\?$/, 'Zijn het er nu zoveel?'],
  [/Hoeveel blijven er over\?$/, 'Blijven er zoveel over?'],
  [/^(\S+) is (\S+) en hoeveel\?$/, '$1 is $2 en ... Past dit getal?'],
  [/Welk getal hoort op de plaats van het vraagteken\?$/, 'Hoort dit getal op de plaats van het vraagteken?'],
  [/Hoe laat is het over ([^?]+)\?$/, 'Is het zo laat over $1?'],
  [/Hoe laat is het\?$/, 'Is het zo laat?'],
  [/Welke digitale klok toont dezelfde tijd\?$/, 'Toont deze digitale klok dezelfde tijd?'],
  [/Hoeveel hoeken heeft deze figuur\?$/, 'Heeft deze figuur zoveel hoeken?'],
  [/Welke (dag|maand) komt (.*?)(na|vóór) ([^?]+)\?$/, 'Komt deze $1 $2$3 $4?'],
  [/Wat betekent deze zin in het Nederlands\?$/, 'Is dit de juiste vertaling?'],
  [/Welk woord hoort er niet bij\?$/, 'Hoort dit woord er niet bij?'],
  [/Welk woord betekent hetzelfde als ([^?]+)\?$/, 'Betekent dit woord hetzelfde als $1?'],
  [/Welke zin is juist geschreven\?$/, 'Is deze zin juist geschreven?'],
  [/Welke titel past het best bij de tekst\?$/, 'Past deze titel het best bij de tekst?'],
  [/Welke breuk is gelijk aan ([^?]+)\?$/, 'Is deze breuk gelijk aan $1?'],
  [/Welk kommagetal is gelijk aan ([^?]+)\?$/, 'Is dit kommagetal gelijk aan $1?'],
  [/Welke komt er nu\?$/, 'Komt deze er nu?'],
  [/Welke prent hoort bij deze groep\?$/, 'Hoort deze prent bij deze groep?'],
  [/Welke rij is precies hetzelfde als de bovenste\?$/, 'Is deze rij precies hetzelfde als de bovenste?'],
  [/Welke prent heb je NIET gehoord\?$/, 'Is dit de prent die je NIET gehoord hebt?'],
  [/Welke prent heb je gehoord\?$/, 'Heb je deze prent gehoord?'],
  [/Hoe zeg je dit in het (\S+)\?$/, 'Zeg je het zo in het $1?'],
  [/Luister naar de vraag en kies het beste antwoord\.$/, 'Luister naar de vraag. Is dit het beste antwoord?'],
  [/Kies het beste antwoord op de vraag\.$/, 'Is dit het beste antwoord op de vraag?'],
  [/Waar zie je ([^?]+)\?$/, 'Zie je hier $1?'],
  [/Luister en tik op de juiste figuur\.$/, 'Luister. Is dit de juiste figuur?'],
  [/Tik op (de|het) ([^.?]+)\.$/, (m, a, x) => `${tfPlural(x) ? 'Zijn' : 'Is'} dit ${a} ${x}?`],
  [/Welke prent past (bij het woord|erbij)\?$/, 'Past deze prent $1?'],
  [/Welk getal hoor je\?$/, 'Hoor je dit getal?'],
  [/Wat rijmt op ([^?]+)\?.*$/, 'Rijmt dit op $1?'],
  [/Welk woord begint met dezelfde klank als ([^?]+)\?.*$/, 'Begint dit met dezelfde klank als $1?'],
  [/Wat begint zoals ([^?]+)\?$/, 'Begint dit zoals $1?'],
  [/Met welke letter begint ([^?]+)\?$/, 'Begint $1 met deze letter?'],
  [/Welke letter hoor je op het einde van ([^?]+)\?$/, 'Hoor je deze letter op het einde van $1?'],
  [/Hoe schrijf je ([^?]+)\?/, 'Schrijf je $1 zo?'],
  [/Wat is het tegenovergestelde van ([^?]+)\?$/, 'Is dit het tegenovergestelde van $1?'],
  [/Welke dag komt (na|vóór) ([^?]+)\?$/, 'Komt deze dag $1 $2?'],
  [/Welk getal komt (na|vóór) ([^?]+)\?$/, 'Komt dit getal $1 $2?'],
  [/Welk getal hoort bij de pijl\?$/, 'Hoort dit getal bij de pijl?'],
  [/Welk woord is een ([^?]+)\?$/, 'Is dit woord een $1?'],
  [/Welk woord past op de open plaats\?/, 'Past dit woord op de open plaats?'],
  [/Welke vorm past op de open plaats\?/, 'Past deze vorm op de open plaats?'],
  [/Welk leesteken hoort in het vakje\?$/, 'Hoort dit leesteken in het vakje?'],
  [/Bij welke figuur is de stippellijn een symmetrie-as\?$/, 'Is de stippellijn bij deze figuur een symmetrie-as?'],
  [/Wat komt er nu\?$/, 'Komt dit er nu?'],
  [/Welke maat past\?$/, 'Past deze maat?']];
/* is het getoonde antwoord een getal, zet het dan in de vraag: "Zijn dit drie appels?" */
const tfNum = (t, v) => /\d/.test(t) ? String(v).replace('.', ',') : nw(v);
const sgOf = pl => { const it = ITEMS.find(i => i.pl === pl); return it ? it.sg : null; };
const TF_NUM = [
  [/Hoeveel ([^?]+) zie je\?$/, (t, m, v) => v === 1 ? (sgOf(m[1]) ? `Is dit één ${sgOf(m[1])}?` : null) : `Zijn dit ${tfNum(t, v)} ${m[1]}?`],
  [/Hoeveel zijn het er nu\?$/, (t, m, v) => v === 1 ? 'Is het er nu één?' : `Zijn het er nu ${tfNum(t, v)}?`],
  [/Hoeveel blijven er over\?$/, (t, m, v) => v === 0 ? 'Blijft er niets over?' : v === 1 ? 'Blijft er één over?' : `Blijven er ${tfNum(t, v)} over?`],
  [/Welk getal komt (na|vóór) ([^?]+)\?$/, (t, m, v) => `Komt ${tfNum(t, v)} ${m[1]} ${m[2]}?`],
  [/Welk getal hoort op de plaats van het vraagteken\?$/, (t, m, v) => `Hoort ${tfNum(t, v)} op de plaats van het vraagteken?`],
  [/Welk getal hoort bij de pijl\?$/, (t, m, v) => `Hoort ${tfNum(t, v)} bij de pijl?`],
  [/^(\S+) is (\S+) en hoeveel\?$/, (t, m, v) => `Is ${m[1].toLowerCase()} ${m[2]} en ${tfNum(t, v)}?`],
  [/Hoeveel is ([^?]+)\?$/, (t, m, v) => `Is ${m[1]} gelijk aan ${tfNum(t, v)}?`],
  [/Wat is de waarde van het oranje cijfer\?$/, (t, m, v) => `Is de waarde van het oranje cijfer ${tfNum(t, v)}?`],
  [/Hoeveel kinderen meer kozen ([^?]+) dan ([^?]+)\?$/, (t, m, v) => v === 1 ? `Koos er één kind meer ${m[1]} dan ${m[2]}?` : `Kozen er ${tfNum(t, v)} kinderen meer ${m[1]} dan ${m[2]}?`],
  [/Hoeveel kinderen kozen ([^?]+)\?$/, (t, m, v) => v === 1 ? `Koos één kind ${m[1]}?` : `Kozen ${tfNum(t, v)} kinderen ${m[1]}?`]];
function tfRewrite(t, cand) {
  if (cand && typeof cand.val === 'number' && Number.isFinite(cand.val))
    for (const [re, fn] of TF_NUM) { const m = t.match(re); if (m) { const r = fn(t, m, cand.val); if (r) return t.slice(0, m.index) + r; } }
  for (const [re, to] of TF_RULES) if (re.test(t)) return t.replace(re, to);
  return null;
}
function tfText(t, cand) {
  const r = tfRewrite(t, cand); if (r) return r;
  return t + (/…/.test(t) && !/\?\s*$/.test(t) ? ' Past dit op de open plaats?' : ' Klopt dit?');
}
function tfSay(q, text2, cand) {
  if (q.say === undefined || q.say === q.text) return text2;
  if (typeof q.say === 'string') return tfText(q.say, cand);
  const arr = q.say.map(x => x.slice()); const i = arr.findIndex(x => (!x[1] || /^nl/.test(x[1])) && tfRewrite(x[0], cand));
  if (i >= 0) {
    /* eerst de inleiding en het woord of de zin in de andere taal, pas daarna de ja/nee-vraag */
    const r = tfRewrite(arr[i][0], cand), m = r.match(/^(.*?[.!])?\s*([^.!]*\?)$/), lead = m && m[1] ? m[1].trim() : '', ask = m ? m[2].trim() : r;
    const rest = arr.slice(i + 1);
    if (!rest.length || !/\?$/.test(r)) { arr[i][0] = r; return arr; }
    return [...arr.slice(0, i), ...(lead ? [[lead]] : []), ...rest, [ask]];
  }
  return [...arr, [/…/.test(q.text) ? 'Past dit op de open plaats?' : 'Klopt dit?']];
}
function transformQ(q, form, g) {
  if (form === 'juistfout' && !q.seq && !q.noTF) {
    const cand = Math.random() < .5 ? q.options.find(o => o.correct) : pick(q.options.filter(o => !o.correct));
    /* zinsdelen: de zin bovenaan tonen, één zinsdeel beoordelen */
    if (q.cols === 'flex') q = Object.assign({}, q, { stage: `<div class="sentence">${q.options.map(o => o.html.replace(/<[^>]+>/g, '')).join(' ').replace(' .', '.')}</div>` });
    const lab = (e, w) => `<span class="emo">${e}</span>${g.read >= 2 ? `<span class="txt">&nbsp;${w}</span>` : ''}`;
    const text2 = q.tf || tfText(q.text, cand);
    return Object.assign({}, q, { form, text: text2, say: q.tf || tfSay(q, text2, cand),
      stage: (q.stage || '') + `<div class="cand">${cand.html}</div>`, cols: 2, tx: 0,
      options: [{ html: lab('✅', 'Ja, juist'), correct: !!cand.correct }, { html: lab('❌', 'Nee, fout'), correct: !cand.correct }] });
  }
  if (form === 'typ' && typAble(q)) return Object.assign({}, q, { form, keypad: true, ans: q.options.find(o => o.correct).val });
  if (form === 'tik' && q.tap) return Object.assign({}, q, { form, tapq: true, text: q.tap.text, say: q.tap.text, stage: '' });
  return Object.assign({}, q, { form: form === 'ballon' ? 'ballon' : 'kies' });
}
function startGame(id, Lover) {
  const g = GR(settings.grade), game = GAMES.find(x => x.id === id), L = Lover || levelOf(g.id);
  const forms = formsFor(game, g, L), fk = game.id + '_' + g.id, rot = store.get('forms', {}), idx = rot[fk] || 0;
  rot[fk] = idx + 1; store.set('forms', rot);
  cur = { game, g, L, form: forms[idx % forms.length], idx: 0, score: 0, results: [], seen: new Set(), race: raceOn(g), combo: 0, maxCombo: 0, t0: Date.now() };
  stopRace(); $('#raceChip').textContent = ''; showCombo();
  if (cur.race) { tickRace(); raceTimer = setInterval(tickRace, 1000); }
  show('play'); nextQ();
}
/* niveau 3: eigen uitdaging (N3) of opstap naar de volgende klas waarin het spel bestaat */
function nextGradeOf(game, gid) { const i = GRADES.findIndex(x => x.id === gid); return GRADES.slice(i + 1).find(x => game.grades[x.id]) || null; }
function paramsFor(game, gid, L) {
  const cfg = game.grades[gid];
  if (L < 3) return cfg[L];
  if (N3[game.id] && N3[game.id][gid]) return N3[game.id][gid][0];
  const nx = nextGradeOf(game, gid);
  if (nx) { const c = game.grades[nx.id]; return JSON.stringify(c[1]) !== JSON.stringify(cfg[2]) ? c[1] : c[2]; }
  return cfg[2];
}
function n3Text(game, gid) {
  if (N3[game.id] && N3[game.id][gid]) return N3[game.id][gid][1];
  const nx = nextGradeOf(game, gid);
  if (nx) { const c = game.grades[nx.id], lv = JSON.stringify(c[1]) !== JSON.stringify(game.grades[gid][2]) ? 1 : 2; return `opstap: de opdrachten van niveau ${lv} in ${nx.k ? 'de' : 'het'} ${nx.name}.`; }
  return 'zoals niveau 2.';
}
function makeQ(game, g, L) {
  return game.make(paramsFor(game, g.id, L), L, g);
}
function nextQ() {
  if (cur.idx >= ROUNDS) return finish();
  /* geen dubbele vragen in één reeks: vergelijk tekst, beeld, voorlezen én antwoorden */
  let q, k, tries = 0;
  do { q = makeQ(cur.game, cur.g, cur.L); k = qKey(q); tries++; } while (cur.seen.has(k) && tries < 60);
  for (let t = 0; k === cur.lastKey && t < 40; t++) { q = makeQ(cur.game, cur.g, cur.L); k = qKey(q); }
  cur.seen.add(k); cur.lastKey = k;
  cur.q = transformQ(q, cur.form, cur.g); cur.first = true; cur.locked = false; cur.step = 0; cur.typed = ''; renderQ();
}
const qKey = q => [q.text, q.stage || '', Array.isArray(q.say) ? JSON.stringify(q.say) : (q.say || ''), q.options.map(o => o.html + (o.correct ? '*' : '')).sort().join('#')].join('|');
function renderDots() {
  $('#dots').innerHTML = Array.from({ length: ROUNDS }, (_, i) =>
    `<i class="${cur.results[i] === 2 ? 'ok' : cur.results[i] === 1 ? 'half' : ''} ${i === cur.idx ? 'now' : ''}"></i>`).join('');
}
function renderQ() {
  const q = cur.q;
  $('#prompt').textContent = q.text;
  $('#stage').innerHTML = q.stage || '';
  $('#stage').style.display = q.stage ? '' : 'none';
  const box = $('#opts');
  const fc = FORMS[cur.form] || FORMS.kies; $('#formChip').textContent = fc[0] + ' ' + fc[1];
  if (q.keypad) {
    box.className = 'opts c1';
    box.innerHTML = `<div class="typed" id="typed">&nbsp;</div><div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'].map(k => `<button class="key ${k === '✔' ? 'ok' : ''}" data-key="${k}">${k}</button>`).join('')}</div>`;
  } else if (q.tapq) {
    $('#stage').style.display = '';
    $('#stage').innerHTML = `<div class="tapgrid">${Array.from({ length: q.tap.max }, (_, i) => `<button class="tapit" data-tap="${i}">${q.tap.e}</button>`).join('')}</div>`;
    box.className = 'opts c1';
    box.innerHTML = `<button class="bigbtn" id="tapDone" style="justify-self:center">✔ Klaar</button>`;
  } else {
    box.className = 'opts ' + (q.cols === 'flex' ? 'flex' : 'c' + (q.cols || 3)) + (q.tx ? ' tx' : '') + (q.form === 'ballon' ? ' ballon' : '');
    box.innerHTML = q.options.map((o, i) => `<button class="opt" data-i="${i}">${o.html}</button>`).join('');
  }
  renderDots();
  say(q.say || q.text);
}
function answer(i, btn) {
  if (!cur || cur.locked || btn.classList.contains('wrong') || btn.classList.contains('right')) return;
  const o = cur.q.options[i];
  if (cur.q.seq) {
    if (o.order === cur.step) {
      btn.classList.add('right'); cur.step++;
      if (cur.step < cur.q.options.filter(x => x.correct).length) { sfx('good'); return; }
      return result(true, null);
    }
    cur.first = false; cur.combo = 0; showCombo(); cur.step = 0; btn.classList.add('wrong'); sfx('bad');
    document.querySelectorAll('#opts .opt.right').forEach(b => b.classList.remove('right'));
    setTimeout(() => btn.classList.remove('wrong'), 700);
    say('Oei, opnieuw. Luister goed.'); say(cur.q.say || cur.q.text, true); return;
  }
  result(o.correct, btn);
}
function result(ok, btn) {
  if (ok) {
    cur.locked = true; if (btn) btn.classList.add('right'); sfx('good');
    cur.results[cur.idx] = cur.first ? 2 : 1; if (cur.first) cur.score++;
    cur.combo = cur.first ? cur.combo + 1 : 0; cur.maxCombo = Math.max(cur.maxCombo, cur.combo); showCombo();
    const pr = (cur.race && cur.first && cur.combo >= 3 ? cap(nw(cur.combo)) + ' op rij! ' : '') + pick(PRAISE);
    if (Array.isArray(cur.q.right)) say([[pr], ...cur.q.right]); else say(pr + ' ' + (cur.q.right || ''));
    const me = cur;
    afterSpeech(() => { if (cur !== me || !document.getElementById('play').classList.contains('on')) return; cur.idx++; nextQ(); }, 1300, 25000);
  } else {
    cur.first = false; cur.combo = 0; showCombo(); if (btn) btn.classList.add('wrong'); sfx('bad');
    say(pick(RETRY)); say(cur.q.say || cur.q.text, true);
  }
}
function keyPress(k) {
  if (!cur || cur.locked) return;
  const box = $('#typed');
  if (k === '⌫') cur.typed = cur.typed.slice(0, -1);
  else if (k === '✔') {
    if (!cur.typed) return;
    if (cur.typed === String(cur.q.ans)) { box.classList.add('ok'); return result(true, null); }
    box.classList.remove('wrong'); void box.offsetWidth; box.classList.add('wrong'); cur.typed = ''; box.innerHTML = '&nbsp;'; return result(false, null);
  } else if (cur.typed.length < 7) cur.typed += k;
  box.classList.remove('wrong'); box.textContent = cur.typed ? fmt(+cur.typed) : '\u00a0';
}
function tapDone() {
  if (!cur || cur.locked) return;
  const n = document.querySelectorAll('.tapit.on').length;
  if (n === cur.q.tap.n) { document.querySelectorAll('.tapit.on').forEach(b => b.classList.add('done')); return result(true, null); }
  result(false, null);
  if (n > cur.q.tap.n) say('Dat zijn er te veel. Tik er een paar weer uit.', true); else say('Dat zijn er nog te weinig.', true);
}
function finish() {
  const s = cur.score >= 5 ? 3 : cur.score >= 3 ? 2 : 1, key = cur.game.id + '_' + cur.g.id + '_' + cur.L;
  if (s > (best[key] || 0)) best[key] = s;
  /* veertjes, herhaling, groei, nest en badges */
  const f0 = P.feathers, rv = P.review[key]; let bonus = 0;
  if (s === 1) { if (!rv) P.review[key] = { game: cur.game.id, grade: cur.g.id, L: cur.L, due: today() + REVIEW_DAYS }; else if (rv.due <= today()) rv.due = today() + REVIEW_DAYS; }
  else if (rv) { if (rv.due <= today()) bonus = 2; delete P.review[key]; }
  stopRace();
  const extra = [];  /* [veertjes, tekst op scherm, voorleestekst] */
  if (cur.race && cur.maxCombo >= 3) extra.push([1, `🔥 Combo: ${cur.maxCombo} op rij! +1 ${FEATHER}`, `Combo! ${cap(nw(cur.maxCombo))} op rij. Een extra veertje.`]);
  if (cur.race && cur.score === ROUNDS) {
    const ms = Date.now() - cur.t0, old = P.rec[key];
    if (!old) { P.rec[key] = ms; extra.push([0, `⏱️ Je eerste tijd: ${mmss(ms)}. Kan je sneller?`, `Je deed er ${tijdSay(ms)} over. Kan je dat de volgende keer sneller?`]); }
    else if (ms < old) { P.rec[key] = ms; extra.push([1, `⏱️ ${mmss(ms)} · Nieuw record! (was ${mmss(old)}) +1 ${FEATHER}`, `Nieuw record! ${cap(tijdSay(ms))}.`]); }
    else extra.push([0, `⏱️ ${mmss(ms)} · Je record: ${mmss(old)}`, '']);
  } else if (cur.race) extra.push([0, '⏱️ Een reeks zonder fouten telt voor je record.', '']);
  if (cur.L === 3 && s === 3) extra.push([2, `💎 Uitdaging gehaald! +2 ${FEATHER}`, 'Uitdaging gehaald! Twee extra veertjes.']);
  const pl = padList(cur.g.id), run = padRun(cur.g.id, cur.L), wasDone = pl.every(x => run.includes(x.id));
  if (!run.includes(cur.game.id)) run.push(cur.game.id);
  const padWin = !wasDone && pl.length > 1 && pl.every(x => run.includes(x.id));
  if (padWin) { P.wins = P.wins || {}; const wk = runKey(cur.g.id, cur.L); P.wins[wk] = (P.wins[wk] || 0) + 1;
    extra.push([5, `🏆 Het hele avonturenpad uitgespeeld! +5 ${FEATHER}`, 'Je hebt het hele avonturenpad uitgespeeld! Vijf extra veertjes. ' + (t => t.lv ? 'Tik op de beker op het pad en ga naar ' + LVNAME[t.lv] + '.' : t.gr ? 'Tik op de beker op het pad en wandel naar ' + deHet(t.gr) + ' ' + t.gr.name + '!' : 'Je hebt alle klassen uitgespeeld! Tik op de beker om opnieuw te beginnen.')(trophyTarget(cur.g.id, cur.L))]); }
  /* stickers uit het bos: het vriendje bij deze halte, en het eindpunt als het pad uitgespeeld is */
  const forest = forestOf(cur.g.id, cur.L), found = [];
  P.forest = P.forest || [];
  forest.spots.filter(sp => sp.game === cur.game.id && !P.forest.includes(sp.id)).forEach(sp => { P.forest.push(sp.id); found.push(sp); });
  if (padWin && !P.forest.includes(forest.fin.id)) { P.forest.push(forest.fin.id); found.push(Object.assign({ fin: true }, forest.fin)); }
  const xb = extra.reduce((a, x) => a + x[0], 0);
  bonus += xb;
  P.feathers += s + bonus;
  const f1 = P.feathers, grew = stageOf(f1) > stageOf(f0), items = NEST.slice(itemsOf(f0), itemsOf(f1)), badges = newBadges(cur.g.id);
  saveP();
  $('#rewardOwl').innerHTML = owlSVG(P.id, stageOf(f1), 'big');
  $('#rewardStars').innerHTML = starHTML(s);
  const news = [];
  let ex = `<div class="gain">+${s + bonus} ${FEATHER}</div>` + (bonus - xb ? '<div class="small">Extra veertjes omdat je nog eens oefende!</div>' : '') +
    extra.map(x => `<div class="bonus">${x[1]}</div>`).join('') + progHTML(f1);
  if (padWin) news.push(`<div class="newscard"><span class="emo">🏆</span><span>Avonturenpad uitgespeeld!</span></div>`);
  found.forEach(sp => news.push(`<div class="newscard"><span class="emo">${sp.e}</span><span>Sticker: ${sp.name}</span></div>`));
  if (grew) news.push(`<div class="newscard">${owlSVG(P.id, stageOf(f1), 'mid')}<span>Je uil is gegroeid!</span></div>`);
  items.forEach(x => news.push(`<div class="newscard"><span class="emo">${x[1]}</span><span>Nieuw in je nest</span></div>`));
  badges.forEach(b => news.push(`<div class="newscard">${badgeHTML(cur.g.id, b[0], b[1])}</div>`));
  $('#rewardExtra').innerHTML = ex + (news.length ? `<div class="news">${news.join('')}</div>` : '');
  const nx = nextOnPad(cur.game, cur.g.id), nb = $('#rewardNext');
  nb.dataset.next = nx ? nx.id : '';
  nb.innerHTML = nx ? `▶️ ${nx.ico} ${nx.name}` : padComplete(cur.g.id, cur.L) ? (t => t.lv ? '🏆 Naar de beker en ' + '⭐'.repeat(t.lv) : t.gr ? `🏆 Naar de beker en ${t.gr.ico} ${t.gr.name}` : '🏆 Naar de beker')(trophyTarget(cur.g.id, cur.L)) : '🏁 Terug naar het pad';
  $('#reward h2').textContent = padWin ? 'Proficiat!' : 'Goed gedaan!';
  nb.setAttribute('aria-label', nx ? 'Volgend spelletje: ' + nx.name : 'Terug naar het pad');
  show('reward'); sfx('win');
  let sp = `${padWin ? 'Proficiat' : 'Goed gedaan'}! Je hebt ${N[s]} ${s === 1 ? 'ster' : 'sterren'} en ${veer(s + bonus)}.`;
  if (bonus - xb) sp += ' Extra veertjes, omdat je nog eens oefende!';
  extra.forEach(x => { if (x[2]) sp += ' ' + x[2]; });
  if (grew) sp += ` Hoera! Je uil is gegroeid. Het is nu ${STAGES[stageOf(f1)][1]}.`;
  items.forEach(x => sp += ` Er is iets nieuws in je nest: ${x[2]}.`);
  badges.forEach(b => sp += b[1] === 2 ? ` Je bent kampioen! Gouden badge: ${badgeName(b[0], cur.g)}.` : ` Je hebt een nieuwe badge: ${badgeName(b[0], cur.g)}.`);
  found.forEach(f => sp += f.fin ? ` Je bent bij ${f.name} aangekomen! ${cap(f.name)} zit nu in je stickerboek.` : ` Je hebt ${f.name} gevonden! ${cap(f.name)} zit nu in je stickerboek.`);
  say(sp);
  const ro = $('#rewardOwl'); ro.className = ''; void ro.offsetWidth; ro.className = padWin ? 'd-hop' : pick(DANCES);
  if (padWin) setTimeout(() => { if (document.getElementById('reward').classList.contains('on')) { ro.className = ''; void ro.offsetWidth; ro.className = 'd-spin'; } }, 2200);
  const bits = ['⭐', '🎉', '🌟', '🎈', '✨'];
  for (let i = 0; i < (padWin ? 70 : 26); i++) {
    const c = document.createElement('div'); c.className = 'confetti'; c.textContent = padWin && i % 4 === 0 ? '🏆' : pick(bits);
    c.style.left = rnd(100) + 'vw'; c.style.animationDuration = (2 + Math.random() * 2) + 's'; c.style.animationDelay = Math.random() + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 5000);
  }
}
