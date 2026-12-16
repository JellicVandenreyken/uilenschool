"use strict";
/* Uilenschool – Schermen: wie speelt er, nest, stickerboek, klaskeuze, spelmenu */
/* schermen: wie speelt er, nest */
let whoMode = 'list', newCol = 'oranje', reId = null;
const newId = () => 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
function renderWho() {
  const box = $('#owlList');
  box.classList.toggle('many', whoMode === 'sym' || whoMode === 're' || profiles.length > 8);
  $('#who .hero p').textContent = whoMode === 're' ? 'Nieuwe klas! Kies een nieuw prentje of nummer.' : 'Wie speelt er? Tik op jouw uil.';
  /* na een nieuwe klas: zelf een nieuw kenteken kiezen (prentje of nummer), of het houden */
  if (whoMode === 're') {
    const st = stageOf(loadP(reId).feathers), card = (b, attr, label, extra) => `<button class="owlcard ${extra || ''}" ${attr}>${owlSVG(reId, st, 'card', b)}<span class="nm">${label}</span></button>`;
    box.innerHTML = `<button class="owlcard" data-rekeep>${owlSVG(reId, st, 'card')}<span class="nm">Zo houden</span></button>` +
      `<div class="pickhead">🧸 Een prentje</div>` + freeSyms().map(x => card(x[0], `data-resym="${x[0]}"`, cap(x[1].replace(/^(de|het) /, '')))).join('') +
      `<div class="pickhead">🔢 Een nummer</div>` + freeNrs().map(n => card(n, `data-renr="${n}"`, 'Nummer ' + n, 'nrcard')).join('');
    return;
  }
  if (whoMode === 'add') {
    box.innerHTML = OWLS.map(o => `<button class="owlcard" data-newowl="${o.id}">${owlBody(o.id, 3, 'card')}<span class="nm">${cap(o.n)} uil</span></button>`).join('') +
      `<button class="owlcard add" id="addBack"><span class="plus">↩️</span><span class="nm">Terug</span></button>`;
    return;
  }
  if (whoMode === 'sym') {
    box.innerHTML = `<div class="pickhead">🧸 Kleuters: kies een prentje</div>` +
      freeSyms().map(x => `<button class="owlcard" data-newsym="${x[0]}">${owlSVG(newCol, 3, 'card', x[0])}<span class="nm">${cap(x[1].replace(/^(de|het) /, ''))}</span></button>`).join('') +
      `<div class="pickhead">🔢 Lagere school: kies je klasnummer</div>` +
      freeNrs().map(n => `<button class="owlcard nrcard" data-newnr="${n}">${owlSVG(newCol, 3, 'card', n)}<span class="nm">Nummer ${n}</span></button>`).join('') +
      `<button class="owlcard add" id="addBack"><span class="plus">↩️</span><span class="nm">Terug</span></button>`;
    return;
  }
  const order = profiles.slice().sort((a, b) => ((badgeOf(a.id) || {}).t === 'nr' ? 1 : 0) - ((badgeOf(b.id) || {}).t === 'nr' ? 1 : 0) ||
    (((badgeOf(a.id) || {}).t === 'nr' && (badgeOf(b.id) || {}).t === 'nr') ? a.nr - b.nr : 0));
  box.innerHTML = order.map(p => { const q = loadP(p.id);
    return `<button class="owlcard" data-prof="${p.id}">${owlSVG(p.id, stageOf(q.feathers), 'card')}<span class="nm">${owlName(p.id)}</span><span class="sub">${FEATHER} ${q.feathers}${q.grade && GR(q.grade) ? ' · ' + GR(q.grade).name : ''}</span></button>`; }).join('') +
    (profiles.length < MAX_OWLS && (freeSyms().length || freeNrs().length) ? `<button class="owlcard add" id="addOwl"><span class="plus">➕</span><span class="nm">Nieuw uiltje</span></button>` : '');
}
function chooseProfile(id) {
  selectProfile(id);
  say(`Dag ${owlSpeak(id)}!`);
  if (settings.grade) { renderMenu(); show('menu'); } else { renderHome(); show('home'); }
}
let nestBack = 'menu';
function nestSpeech() {
  const f = P.feathers;
  return `Dit is het nest van de ${owlSpeak(P.id)}. Je uil is ${STAGES[stageOf(f)][1]}. Je hebt ${veer(f)}. ${goalText(f)[1]}`;
}
function renderNest() {
  const f = P.feathers, st = stageOf(f), its = itemsOf(f);
  $('#nestTitle').textContent = 'Het nest van de ' + owlName(P.id).replace(/^./, c => c.toLowerCase());
  const items = NEST.slice(0, its).map((x, i) => { const p = NEST_POS[i]; return `<text x="${p[0]}" y="${p[1]}" font-size="${p[2]}" text-anchor="middle">${x[1]}</text>`; }).join('');
  $('#nestScene').innerHTML = `<svg viewBox="0 0 400 280" role="img" aria-label="Het nest van je uil">` +
    `<rect width="400" height="280" fill="#dff0ff"/><circle cx="60" cy="40" r="80" fill="#eef7ff"/>` +
    `<path d="M-10 250 Q120 236 200 240 T410 232 L410 262 Q260 262 200 266 T-10 276 Z" fill="#a0703f" stroke="#7a5230" stroke-width="3"/>` +
    `<path d="M300 240 q30 -40 70 -50" stroke="#a0703f" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="372" cy="186" rx="14" ry="8" fill="#7cc576"/>` +
    `<ellipse cx="200" cy="226" rx="86" ry="26" fill="#b98550" stroke="#7a5230" stroke-width="3"/>` +
    `<svg x="135" y="92" width="130" height="130" viewBox="0 0 120 120">${owlBody(P.id, st).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>` +
    (badgeOf(P.id) ? badgeSVG(badgeOf(P.id), 358, 46, 34, true) : '') +
    `<path d="M118 224 q82 32 164 0 q-6 22 -82 26 q-76 -4 -82 -26z" fill="#c9965e" stroke="#7a5230" stroke-width="3"/>` +
    `<path d="M135 236 l30 -6 M180 244 l34 -8 M230 240 l32 -10 M150 246 l24 2" stroke="#7a5230" stroke-width="2.5" stroke-linecap="round"/>` +
    items + '</svg>';
  $('#nestInfo').innerHTML = `<div class="fcount">${FEATHER} ${f}</div><div>Je uil is ${STAGES[st][1]}.</div>${progHTML(f)}`;
  const g = settings.grade && GR(settings.grade);
  let h = '';
  if (g) h += `<div class="badges">${AREAS.map(a => { const s2 = badgeState(g.id, a.id); return s2 ? badgeHTML(g.id, a.id, Math.max(s2.lvl, P.badges[g.id + '_' + a.id] || 0), true) : ''; }).join('')}</div>`;
  const other = Object.entries(P.badges).filter(([k, v]) => v > 0 && (!g || !k.startsWith(g.id + '_')));
  if (other.length) h += `<p class="small">Uit andere klassen:</p><div class="badges">${other.map(([k, v]) => { const [gid, a] = k.split('_'); return GR(gid) && AREA(a) ? badgeHTML(gid, a, v) : ''; }).join('')}</div>`;
  if (!h) h = '<p class="small">Kies eerst een klas. Speel elk spelletje van een domein en verdien een badge.</p>';
  const gems = Object.entries(P.best).filter(([k, v]) => k.endsWith('_3') && v === 3).length;
  if (gems) h += `<p class="nestinfo">💎 ${gems} ${gems === 1 ? 'uitdaging' : 'uitdagingen'} gehaald</p>`;
  $('#badgeList').innerHTML = h;
  renderAlbum();
}
let albumGrade = null;
function renderAlbum() {
  const gid = albumGrade || settings.grade || 'K1', g = GR(gid);
  const lv = [1, 2, 3].map(L => forestOf(gid, L)), all = lv.flatMap(f => [...f.spots, f.fin]), got = all.filter(x => hasSticker(x.id)).length;
  const cell = x => hasSticker(x.id) ? `<span title="${x.name}">${x.e}</span>` : `<span class="no" title="Nog te vinden"><i class="sil">${x.e}</i></span>`;
  const counts = GRADES.map(x => { const n = [1, 2, 3].flatMap(L => { const f = forestOf(x.id, L); return [...f.spots, f.fin]; }).filter(y => hasSticker(y.id)).length; return [x, n]; });
  let h = `<div class="album"><div class="small">${got} van de ${all.length} stickers uit ${forestName(gid)} van ${deHet(g)} ${g.name}</div>`;
  h += [1, 2, 3].map(L => `<h3>${'⭐'.repeat(L)} ${L === 1 ? 'Begin' : L === 2 ? 'Einde schooljaar' : 'Uitdaging'}</h3><div class="stickers">${[...lv[L - 1].spots, lv[L - 1].fin].map(cell).join('')}</div>`).join('');
  h += `<div class="small" style="margin-top:8px">Andere bossen:</div><div class="albumnav">${counts.map(([x, n]) => `<button data-album="${x.id}" class="${x.id === gid ? 'on' : ''}">${x.ico} ${n}</button>`).join('')}</div>`;
  const old = P.stickers || [];
  if (old.length) h += `<h3>🎁 Verrassingsstickers</h3><div class="stickers">${old.map(e => `<span>${e}</span>`).join('')}</div>`;
  $('#stickerList').innerHTML = h + '</div>';
}
function openNest() {
  if (!P) return;
  nestBack = document.querySelector('.screen.on').id; if (nestBack === 'nest') nestBack = 'menu';
  albumGrade = null; renderNest(); show('nest'); say(nestSpeech());
}

function renderHome() {
  const band = (title, list) => `<div class="band"><h2>${title}</h2><div class="classes">` + list.map(g =>
    `<button class="cls ${g.k ? 'k' : 'l'}" data-grade="${g.id}"><span class="ico">${g.ico}</span><span class="nm">${g.name}</span><span class="sub">${gamesFor(g.id).length} spelletjes</span></button>`).join('') + '</div></div>';
  $('#classList').innerHTML = band('Kleuterschool', GRADES.filter(g => g.k)) + band('Lagere school', GRADES.filter(g => !g.k));
  $('#homeOwl').innerHTML = myOwl();
}
function renderMenu() {
  const g = GR(settings.grade), L = levelOf(g.id);
  $('#menuTitle').textContent = g.ico + ' ' + g.name;
  $('#lvSwitch').innerHTML = [1, 2, 3].map(n => `<button class="lvbtn ${n === L ? 'on' : ''}" data-level="${n}" aria-label="Niveau ${n}" title="${['', 'Begin schooljaar', 'Einde schooljaar', 'Uitdaging'][n]}">${'⭐'.repeat(n)}</button>`).join('');
  const view = P.view || (g.k || g.id === 'L1' ? 'pad' : 'tegels');
  $('#viewSw').innerHTML = [['pad', '🗺️', 'Avonturenpad'], ['tegels', '🔲', 'Alle spelletjes per domein']].map(v =>
    `<button class="lvbtn ${v[0] === view ? 'on' : ''}" data-view="${v[0]}" aria-label="${v[2]}" title="${v[2]}">${v[1]}</button>`).join('');
  $('#menuOwl').innerHTML = myOwl();
  if (view === 'pad') {
    $('#groups').innerHTML = reviewHTML(g) + padHTML(g, L, padList(g.id));
    return;
  }
  $('#groups').innerHTML = reviewHTML(g) + AREAS.map(a => {
    const list = gamesFor(g.id).filter(x => x.area === a.id); if (!list.length) return '';
    return `<div class="group g-${a.id}"><h2>${a.ico} ${(g.k && AREAS_K[a.id]) || a.title}</h2><div class="tiles">` +
      list.map(x => `<button class="tile" data-game="${x.id}">${(sp => sp && !hasSticker(sp.id) ? `<span class="fr" title="${sp.name}">${sp.e}</span>` : '')(forestOf(g.id, L).spots.find(sp => sp.game === x.id))}<span class="ico">${x.ico}</span><span class="nm">${x.name}</span><span class="st">${starHTML(best[x.id + '_' + g.id + '_' + L] || 0)}${gemHTML(x, g.id)}</span></button>`).join('') + '</div></div>';
  }).join('');
}
function openGrade(id) { settings.grade = id; save(); renderMenu(); show('menu'); }
