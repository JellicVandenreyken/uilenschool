"use strict";
/* Uilenschool – Knoppen, vraagvenster, klasmodus en opstarten */
/* ---------- events ---------- */
document.addEventListener('click', e => {
  const gr = e.target.closest('[data-grade]'); if (gr) return openGrade(gr.dataset.grade);
  const pf = e.target.closest('[data-prof]'); if (pf) return chooseProfile(pf.dataset.prof);
  const no = e.target.closest('[data-newowl]'); if (no) { newCol = no.dataset.newowl; whoMode = 'sym'; renderWho(); return say('Kies nu een prentje voor je uiltje.'); }
  const rk = e.target.closest('[data-rekeep],[data-resym],[data-renr]'); if (rk && reId) { const pr = profOf(reId), keep = rk.hasAttribute('data-rekeep');
    if (rk.dataset.resym) { pr.sym = rk.dataset.resym; pr.pref = 'sym'; delete pr.nr; }
    else if (rk.dataset.renr) { pr.nr = +rk.dataset.renr; pr.pref = 'nr'; delete pr.sym; }
    store.set('profiles', profiles); whoMode = 'list'; renderMenu(); show('menu');
    return say(keep ? `Oké, je blijft de ${owlSpeak(reId)}. Begin bij de eerste halte.` : `Mooi! Je bent nu de ${owlSpeak(reId)}. Begin bij de eerste halte.`); }
  const nn = e.target.closest('[data-newnr]'); if (nn) { const id = newId(); profiles.push({ id, col: newCol, nr: +nn.dataset.newnr }); store.set('profiles', profiles); whoMode = 'list'; return chooseProfile(id); }
  const ns = e.target.closest('[data-newsym]'); if (ns) { const id = newId(); profiles.push({ id, col: newCol, sym: ns.dataset.newsym }); store.set('profiles', profiles); whoMode = 'list'; return chooseProfile(id); }
  if (e.target.closest('#addOwl')) { whoMode = 'add'; renderWho(); return say('Kies een kleur voor je nieuwe uiltje.'); }
  if (e.target.closest('#addBack')) { whoMode = 'list'; return renderWho(); }
  if (e.target.closest('[data-nest]')) return openNest();
  const fd = e.target.closest('[data-friend]'); if (fd) return say(decodeURIComponent(fd.dataset.friend), false, true);
  const ab = e.target.closest('[data-album]'); if (ab) { albumGrade = ab.dataset.album; return renderAlbum(); }
  if (e.target.closest('[data-flag]')) { const g = GR(settings.grade), L = levelOf(g.id), pl = padList(g.id), run = padRun(g.id, L);
    if (pl.every(x => run.includes(x.id))) {
      const t = trophyTarget(g.id, L);
      if (t.lv) { settings.levels[g.id] = t.lv; save(); renderMenu(); show('menu'); sfx('win');
        return say(`Knap! Je gaat nu naar ${LVNAME[t.lv]}. Begin bij de eerste halte.`, false, true); }
      if (t.gr) return journeyTo(t.gr);
      P.run[runKey(g.id, L)] = []; saveP(); renderMenu(); show('menu'); sfx('win');
      return say('Je hebt alle klassen uitgespeeld! Een nieuwe ronde op de uitdaging. Je sterren blijven bewaard.', false, true); }
    const left = pl.filter(x => !run.includes(x.id)).length;
    return say(`Nog ${left === 1 ? 'één halte' : nw(left) + ' haltes'} tot de beker.`, false, true); }
  const vw = e.target.closest('[data-view]'); if (vw) { P.view = vw.dataset.view; saveP(); return renderMenu(); }
  const rs = e.target.closest('[data-reset]'); if (rs) { const id = rs.dataset.reset;
    ask('Alle sterren, veertjes en badges van de ' + owlSpeak(id) + ' wissen?', 'Ja, wissen', true, id).then(ok => { if (!ok) return;
      const q = loadP(id), fresh = Object.assign(blankP(), { id: q.id, grade: q.grade, levels: q.levels }); store.set('p_' + q.id, fresh);
      if (P && P.id === q.id) selectProfile(q.id); renderProfAdmin(); }); return; }
  const dl = e.target.closest('[data-del]'); if (dl) { const id = dl.dataset.del; if (profiles.length < 2) return;
    ask('De ' + owlSpeak(id) + ' en al zijn voortgang verwijderen?', 'Ja, verwijderen', true, id).then(ok => { if (!ok) return;
      profiles = profiles.filter(p => p.id !== id); store.set('profiles', profiles); try { localStorage.removeItem('uil_p_' + id); } catch (x) {}
      if (P && P.id === id) { P = null; selectProfile(profiles[0].id); grownBack = 'who'; } renderProfAdmin(); }); return; }
  const t = e.target.closest('[data-game]'); if (t) return startGame(t.dataset.game, t.dataset.lvl ? +t.dataset.lvl : undefined);
  const lv = e.target.closest('[data-level]'); if (lv) { settings.levels[settings.grade] = +lv.dataset.level; save(); return renderMenu(); }
  const o = e.target.closest('.opt'); if (o) return answer(+o.dataset.i, o);
  const ky = e.target.closest('[data-key]'); if (ky) return keyPress(ky.dataset.key);
  const tp = e.target.closest('[data-tap]'); if (tp) { if (cur && !cur.locked) { tp.classList.toggle('on'); sfx('tap'); } return; }
  if (e.target.closest('#tapDone')) return tapDone();
  const s = e.target.closest('[data-say]'); if (s) return say(s.dataset.sayl ? [[s.dataset.say, s.dataset.sayl]] : s.dataset.say, false, true);
  if (e.target.closest('[data-mute]')) return toggleMute();
  const gw = e.target.closest('[data-grown]'); if (gw) { grownBack = document.querySelector('.screen.on').id; renderGrown(); return show('grown'); }
});
$('#sayBtn').onclick = () => cur && say(cur.q.say || cur.q.text, false, true);
$('#homeBtn').onclick = () => { stopSpeech(); stopRace(); renderMenu(); show('menu'); };
$('#toClasses').onclick = () => { renderHome(); show('home'); };
$('#rewardHome').onclick = () => { renderMenu(); show('menu'); };
$('#againBtn').onclick = () => startGame(cur.game.id, cur.L);
$('#rewardNext').onclick = e => { const id = e.currentTarget.dataset.next; if (id) return startGame(id); renderMenu(); show('menu'); };
$('#nestBack').onclick = () => { stopSpeech(); if (nestBack === 'reward' || nestBack === 'menu') { if (settings.grade) { renderMenu(); return show('menu'); } } if (nestBack === 'home' || !settings.grade) { renderHome(); return show('home'); } renderMenu(); show('menu'); };
/* vraagvenster: ask(tekst, knop, gevaarlijk, uiltje) geeft true of false terug; tell(tekst) toont enkel een bericht */
function ask(text, yes = 'Ja', danger = false, pid = null, noBtn = true) {
  return new Promise(res => {
    const d = $('#dlg'), y = $('#dlgYes'), n = $('#dlgNo');
    $('#dlgTx').textContent = text; $('#dlgImg').innerHTML = pid ? owlSVG(pid, stageOf(loadP(pid).feathers), 'card') : '';
    y.textContent = yes; y.classList.toggle('danger', danger); n.hidden = !noBtn; d.hidden = false; y.focus();
    const done = v => { d.hidden = true; y.onclick = n.onclick = d.onclick = null; document.removeEventListener('keydown', key); res(v); };
    const key = e => { if (e.key === 'Escape') done(false); };
    y.onclick = () => done(true); n.onclick = () => done(false); d.onclick = e => { if (e.target === d) done(false); };
    document.addEventListener('keydown', key);
  });
}
const tell = text => ask(text, 'OK', false, null, false);
$('#makeClass').onclick = async () => {
  const gid = $('#classGrade').value, lager = !GR(gid).k, free = lager ? freeNrs() : freeSyms();
  if (!free.length || profiles.length >= MAX_OWLS) return tell(lager ? 'Er zijn geen vrije klasnummers meer. Verwijder eerst uiltjes die niet meer nodig zijn.' : 'Alle 32 prentjes zijn al in gebruik. Verwijder eerst uiltjes die niet meer nodig zijn.');
  const n = Math.max(1, Math.min(+$('#classN').value || 0, free.length, MAX_OWLS - profiles.length));
  if (!await ask(`${n} nieuwe uiltjes maken voor ${deHet(GR(gid))} ${GR(gid).name}?${lager ? ' Ze krijgen de klasnummers ' + free[0] + ' tot ' + free[n - 1] + '.' : ''}`, 'Ja, maak ze')) return;
  for (let i = 0; i < n; i++) { const id = newId() + 'k' + i, e = { id, col: OWLS[profiles.length % OWLS.length].id, grade: gid };
    if (lager) e.nr = free[i]; else e.sym = free[i][0];
    profiles.push(e); store.set('p_' + id, Object.assign(blankP(), { id, grade: gid, levels: {} })); }
  store.set('profiles', profiles); renderProfAdmin(); tell(`${n} uiltjes gemaakt. Druk nu de kaartjes af en schrijf er de namen op.`);
};
$('#printCards').onclick = () => {
  $('#printSheet').innerHTML = profiles.map(p => { const q = loadP(p.id);
    return `<div class="pcard">${owlSVG(p.id, stageOf(q.feathers), 'card')}<b>${owlName(p.id)}</b><div class="ln">Naam:</div></div>`; }).join('');
  try { window.print(); } catch (e) { tell('Afdrukken lukt hier niet. Open Uilenschool in een gewone browser of in de app.'); }
};
$('#clearAll').onclick = async () => {
  if (!await ask('Alle uiltjes en al hun voortgang wissen? Dit kan niet ongedaan gemaakt worden.', 'Ja, alles wissen', true)) return;
  profiles.forEach(p => { try { localStorage.removeItem('uil_p_' + p.id); } catch (x) {} });
  profiles = [{ id: 'oranje' }]; store.set('profiles', profiles); store.set('p_oranje', blankP()); P = null; selectProfile('oranje'); grownBack = 'who'; renderProfAdmin();
};
$('#previewJourney').onclick = () => { if (!P) return; const g0 = GR(settings.grade) || GRADES[0], i = GRADES.indexOf(g0), nx = GRADES[Math.min(i + 1, GRADES.length - 1)]; journeyTo(nx, true, nx === g0 ? GRADES[i - 1] : g0); };
$('#nestSay').onclick = () => say(nestSpeech(), false, true);
$('#switchOwl').onclick = () => { stopSpeech(); whoMode = 'list'; renderWho(); show('who'); say('Wie speelt er? Tik op jouw uil.'); };
document.addEventListener('change', e => { const sel = e.target.closest('[data-nrsel]'); if (!sel) return;
  const pr = profOf(sel.dataset.nrsel); if (!pr) return;
  if (sel.value) { pr.nr = +sel.value; pr.pref = 'nr'; } else { delete pr.nr; if (pr.pref === 'nr') delete pr.pref; }
  store.set('profiles', profiles); renderProfAdmin(); });
$('#progProf').onchange = () => { $('#progGrade').dataset.touched = ''; delete $('#progGrade').dataset.touched; renderProfAdmin(); };
$('#progGrade').onchange = () => { $('#progGrade').dataset.touched = '1'; renderProg(); };
$('#grownHome').onclick = () => { const b = P ? grownBack : 'who';
  if (b === 'menu' && settings.grade) { renderMenu(); return show('menu'); }
  if (b === 'nest') { renderNest(); return show('nest'); }
  if (b === 'home') { renderHome(); return show('home'); }
  whoMode = 'list'; renderWho(); show('who'); };
$('#goalGrade').onchange = renderGoals;
$('#vary').onchange = e => { settings.vary = e.target.checked; save(); };
$('#race').onchange = e => { settings.race = e.target.checked; save(); };
$('#tKoala').onchange = e => { settings.tests.koala = e.target.checked; save(); renderGoals(); };
$('#tToeter').onchange = e => { settings.tests.toeter = e.target.checked; save(); renderGoals(); };
$('#langList').onchange = e => { const c = e.target.closest('[data-lang]'); if (!c) return; settings.langs[c.dataset.lang] = c.checked; save(); renderGoals(); };
$('#rate').oninput = e => { settings.rate = +e.target.value; save(); };
$('#voice').onchange = e => { settings.voiceURI = e.target.value; save(); };
$('#sfx').onchange = e => { settings.sfx = e.target.checked; save(); };
$('#muteAll').onchange = e => { if (!!settings.mute !== e.target.checked) toggleMute(); };
$('#testVoice').onclick = () => say('Hallo! Ik ben de uil van de Uilenschool. Zullen we samen spelen?', false, true);

/* bestaande uiltjes: klas overnemen in de lijst en een klasnummer geven vanaf het 1ste leerjaar */
profiles.forEach(e => { if (e.grade === undefined) e.grade = store.get('p_' + e.id, {}).grade || null; ensureNr(e); }); store.set('profiles', profiles);
renderWho(); updateMute();
window.__uil = { GAMES, GRADES, makeQ, paramsFor, n3Text, formsFor, transformQ, typAble, owlSVG, badgeState, today, STAGES, NEST, getP: () => P, STICKERS, forestOf, journeyTo, trophyTarget };
