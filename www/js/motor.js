"use strict";
/* Uilenschool – Motor: klassen, domeinen, instellingen bewaren, schermen wisselen */
/* =====================================================================
   Motor en schermen
   ===================================================================== */
const GRADES = [
  { id: 'K1', name: '1ste kleuterklas', ico: '🐣', read: 0, k: 1 }, { id: 'K2', name: '2de kleuterklas', ico: '🐥', read: 0, k: 1 }, { id: 'K3', name: '3de kleuterklas', ico: '🦉', read: 0, k: 1 },
  { id: 'L1', name: '1ste leerjaar', ico: '✏️', read: 1 }, { id: 'L2', name: '2de leerjaar', ico: '📘', read: 2 }, { id: 'L3', name: '3de leerjaar', ico: '🔬', read: 2 },
  { id: 'L4', name: '4de leerjaar', ico: '🧭', read: 2 }, { id: 'L5', name: '5de leerjaar', ico: '🌍', read: 2 }, { id: 'L6', name: '6de leerjaar', ico: '🎓', read: 2 }
];
const GR = id => GRADES.find(g => g.id === id);
const IJK = id => id[0] === 'K' ? 'einde kleuteronderwijs' : ['L1', 'L2', 'L3', 'L4'].includes(id) ? 'einde 4de leerjaar' : 'einde lager onderwijs';
const IJKG = { K3: 1, L4: 1, L6: 1 };
const AREAS = [{ id: 'wis', title: 'Rekenen', ico: '🔢' }, { id: 'ruimte', title: 'Meten en meetkunde', ico: '🧭' }, { id: 'ned', title: 'Taal', ico: '💬' },
  { id: 'fr', title: 'Frans', ico: '🇫🇷' }, { id: 'en', title: 'Engels', ico: '🇬🇧' }, { id: 'de', title: 'Duits', ico: '🇩🇪' },
  { id: 'test', title: 'Klaar voor het 1ste leerjaar (oefentesten)', ico: '🎒' }];
const AREAS_K = { ruimte: 'Ruimte en vormen' };
const PRAISE = ['Super!', 'Goed zo!', 'Knap!', 'Prima!', 'Hoera!', 'Dat klopt!', 'Fantastisch!', 'Schitterend!'];
const RETRY = ['Probeer nog eens.', 'Bijna! Kijk nog eens goed.', 'Oei, nog een keer proberen.'];
const ROUNDS = 5;
let cur = null;

const levelOf = gid => settings.levels[gid] || 1;
const gamesFor = gid => GAMES.filter(x => x.grades[gid] && (!x.lang || settings.langs[x.lang] !== false) && (!x.test || settings.tests[x.test] !== false));
const save = () => { store.set('settings', settings); if (P) { P.grade = settings.grade; P.levels = settings.levels; saveP();
  try { const e = profiles.find(x => x.id === P.id);
    if (e && (e.grade !== P.grade || (!e.nr && P.grade && GR(P.grade) && !GR(P.grade).k))) { e.grade = P.grade; ensureNr(e); store.set('profiles', profiles); } } catch (x) {} } };
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0);
  /* avonturenpad: meteen naar de halte waar het uiltje staat (tenzij de uil eerst iets wil herhalen) */
  if (id === 'menu' && !document.querySelector('#groups .review')) {
    const st = document.querySelector('#groups .stop.next') || (cur && document.querySelector(`#groups .stop[data-game="${cur.game.id}"]`));
    if (st) { const r = st.getBoundingClientRect(); if (r.bottom > innerHeight - 20) window.scrollTo(0, Math.max(0, r.top + scrollY - innerHeight / 2 + r.height / 2)); }
  }
}
function starHTML(n) { return [0, 1, 2].map(i => i < n ? '<b>★</b>' : '★').join(''); }
