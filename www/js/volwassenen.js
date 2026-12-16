"use strict";
/* Uilenschool – Voor juf, meester en ouders */
/* ---------- volwassenen ---------- */
function fillVoiceSelect() {
  renderLangs();
  const sel = $('#voice'); if (!sel) return;
  const nl = dutchVoices();
  sel.innerHTML = '<option value="">Automatisch (bij voorkeur Vlaams)</option>' +
    nl.map(v => `<option value="${String(v.voiceURI).replace(/"/g, '&quot;')}">${v.name} (${v.lang})</option>`).join('');
  sel.value = settings.voiceURI || '';
  $('#voiceInfo').textContent = nl.length ? nl.length + ' Nederlandstalige stem(men) gevonden op dit toestel.'
    : 'Geen Nederlandstalige stem gevonden op dit toestel. Installeer er een via de instellingen voor tekst-naar-spraak van het toestel.';
}
function renderGoals() {
  const gid = $('#goalGrade').value, g = GR(gid);
  const head = `<tr><th>Spel</th><th>Domein</th><th>Wat oefent het kind?</th><th>Minimumdoel</th></tr>`;
  $('#goalTable').innerHTML = `<caption class="small" style="text-align:left;padding:6px 0">${IJKG[gid] ? 'Dit is een ijkpunt: de doelen gelden voor het ' + IJK(gid) + '.' : 'Opstap naar de doelen voor het ' + IJK(gid) + '.'}</caption>` + head +
    gamesFor(gid).map(x => { const c = x.grades[gid];
      const doel = x.lang === 'fr' ? `Frans (einde lager onderwijs) · ${c[3]}` : x.lang ? 'vrij aanbod, geen minimumdoelen' : c[3] ? (IJKG[gid] ? '' : 'opstap · ') + c[3] : 'opstap naar ' + IJK(gid);
      return `<tr><td>${x.lang ? LANGS[x.lang].ico + ' ' : ''}${x.ico} ${x.name}</td><td><span class="tag ${x.area}">${x.tag}</span></td><td>${c[0]}<br><span class="small">⭐⭐⭐ Niveau 3: ${n3Text(x, gid)}</span></td><td class="small">${doel}</td></tr>`; }).join('');
}
const VOICE_HELP = 'Voor Frans kiest het spel bij voorkeur een stem uit Frankrijk (fr-FR); getallen worden altijd in het Frans van Frankrijk uitgesproken (soixante-dix, quatre-vingt-dix). iPad/iPhone: Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen. Android: Instellingen › Toegankelijkheid › Tekst-naar-spraak › taal of stemgegevens installeren. Windows: Instellingen › Tijd en taal › Spraak › Stemmen toevoegen.';
function renderLangs() {
  const box = $('#langList'); if (!box) return;
  box.innerHTML = Object.keys(LANGS).map(l => { const v = voiceFor(l);
    return `<div class="langrow"><label><input type="checkbox" data-lang="${l}" ${settings.langs[l] !== false ? 'checked' : ''}> ${LANGS[l].ico} <b>${LANGS[l].name}</b></label>
      <span class="small">${v ? '✅ stem gevonden: ' + v.name + ' (' + v.lang + ')' : '⚠️ geen ' + LANGS[l].name.toLowerCase().replace('frans', 'Franse').replace('engels', 'Engelse').replace('duits', 'Duitse') + ' stem op dit toestel: de woorden worden dan op het scherm getoond in plaats van voorgelezen.'}</span></div>`; }).join('');
}
function renderGrown() {
  $('#vary').checked = settings.vary !== false; $('#race').checked = settings.race !== false; $('#tKoala').checked = settings.tests.koala !== false; $('#tToeter').checked = settings.tests.toeter !== false;
  $('#rate').value = settings.rate; $('#sfx').checked = settings.sfx; fillVoiceSelect(); renderLangs(); $('#voiceHelp').textContent = VOICE_HELP;
  $('#goalGrade').innerHTML = GRADES.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
  $('#goalGrade').value = settings.grade || 'K3';
  renderGoals(); renderProfAdmin(); updateMute();
  const cg = $('#classGrade'); if (!cg.options.length) { cg.innerHTML = GRADES.map(g => `<option value="${g.id}">${g.name}</option>`).join(''); cg.value = settings.grade || 'K3'; }
}
function renderProfAdmin() {
  $('#profAdmin').innerHTML = profiles.map(p => { const q = loadP(p.id);
    const nrs = [p.nr, ...freeNrs()].filter(Boolean).sort((a, b) => a - b);
    return `<div class="adminrow">${owlSVG(p.id, stageOf(q.feathers))}<b>${owlName(p.id)}</b>` +
      `<label class="small">nr. <select data-nrsel="${p.id}"><option value="">–</option>${nrs.map(n => `<option ${n === p.nr ? 'selected' : ''}>${n}</option>`).join('')}</select></label><span class="small">${q.feathers} veertjes · ${q.grade && GR(q.grade) ? GR(q.grade).name : 'nog geen klas'}</span>` +
      `<button class="linkbtn" data-reset="${p.id}">Voortgang wissen</button>${profiles.length > 1 ? `<button class="linkbtn" data-del="${p.id}">Uiltje verwijderen</button>` : ''}</div>`; }).join('');
  const pp = $('#progProf'), keep = pp.value;
  pp.innerHTML = profiles.map(p => `<option value="${p.id}">${owlName(p.id)}</option>`).join('');
  pp.value = profiles.some(p => p.id === keep) ? keep : (P ? P.id : profiles[0].id);
  const q = loadP(pp.value), pg = $('#progGrade');
  if (!pg.options.length) pg.innerHTML = GRADES.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
  if (!pg.dataset.touched) pg.value = q.grade && GR(q.grade) ? q.grade : (settings.grade || 'K3');
  renderProg();
}
function renderProg() {
  const q = loadP($('#progProf').value), gid = $('#progGrade').value, g = GR(gid);
  const rows = AREAS.map(a => { const st = badgeState(gid, a.id, q.best); if (!st) return '';
    const lvl = Math.max(st.lvl, q.badges[gid + '_' + a.id] || 0);
    const rv = Object.values(q.review).filter(r => r.grade === gid && GAMES.find(x => x.id === r.game && x.area === a.id))
      .map(r => { const x = GAMES.find(y => y.id === r.game); return `${x.ico} ${x.name} (${'⭐'.repeat(r.L)}${r.due <= today() ? ', nu' : ', over ' + (r.due - today()) + ' d.'})`; });
    return `<tr><td>${a.ico} ${(g.k && AREAS_K[a.id]) || a.title}</td><td>${lvl === 2 ? '🏆 Kampioen' : lvl === 1 ? '🥉 Ontdekker' : '–'}</td><td>${st.played}/${st.total}</td><td>${st.gold}/${st.total}</td><td class="small">${rv.join('<br>') || '–'}</td></tr>`; }).join('');
  $('#progTable').innerHTML = `<tr><th>Domein</th><th>Badge</th><th>Gespeeld</th><th>3 sterren op ⭐⭐/⭐⭐⭐</th><th>Nog eens oefenen</th></tr>` + rows;
}
let grownBack = 'home';
