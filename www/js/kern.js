"use strict";
/* Uilenschool – Kern: hulpjes, voorlezen, geluidjes, tekenfuncties */
/* =====================================================================
   Uilenschool – kern: hulpjes, voorlezen, geluid, tekenfuncties
   ===================================================================== */
const $ = s => document.querySelector(s);
const rnd = n => Math.floor(Math.random() * n);
const rint = (a, b) => a + rnd(b - a + 1);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const r3 = x => Math.round(x * 1000) / 1000;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const N = ['nul','één','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf','dertien','veertien','vijftien','zestien','zeventien','achttien','negentien','twintig'];
const nw = n => (Number.isInteger(n) && n >= 0 && n <= 20) ? N[n] : spk(n);

/* getallen tonen (Belgische notatie: decimale komma, spatie als duizendtalscheiding) */
function fmt(v) {
  if (typeof v !== 'number') return String(v);
  const neg = v < 0; let s = String(r3(Math.abs(v)));
  if (s.includes('e')) s = Math.abs(v).toFixed(0);
  let [i, d] = s.split('.');
  if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + i + (d ? ',' + d : '');
}
/* getallen voorlezen */
const spk = v => (v < 0 ? 'min ' : '') + String(r3(Math.abs(v))).replace('.', ',');
const pad2 = n => String(n).padStart(2, '0');

/* geld in cent */
const eur = c => c % 100 ? `€ ${Math.floor(c / 100)},${pad2(c % 100)}` : `€ ${c / 100}`;
const eurSay = c => c < 100 ? `${c} cent` : `${Math.floor(c / 100)} euro${c % 100 ? ' ' + (c % 100) : ''}`;

/* breuken */
const ORD = {2:'tweede',3:'derde',4:'vierde',5:'vijfde',6:'zesde',7:'zevende',8:'achtste',9:'negende',10:'tiende',12:'twaalfde',15:'vijftiende',16:'zestiende',20:'twintigste',100:'honderdste'};
const fracSay = (a, b) => (a === 1 && b === 2) ? 'een half' : `${a === 1 ? 'een' : nw(a)} ${ORD[b] || b + 'ste'}`;
const fracH = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

/* opslag */
const store = {
  get(k, d) { try { const v = localStorage.getItem('uil_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('uil_' + k, JSON.stringify(v)); } catch (e) {} }
};
const settings = Object.assign({ grade: null, levels: {}, rate: 0.9, voiceURI: '', sfx: true }, store.get('settings', {}));
settings.langs = Object.assign({ fr: true, en: true, de: true }, settings.langs || {});
settings.tests = Object.assign({ koala: true, toeter: true }, settings.tests || {});
if (settings.vary === undefined) settings.vary = true;
if (settings.mute === undefined) settings.mute = false;
function updateMute() {
  document.querySelectorAll('[data-mute]').forEach(b => { b.textContent = settings.mute ? '🔇' : '🔈'; b.classList.toggle('off', !!settings.mute);
    b.setAttribute('aria-label', settings.mute ? 'Geluid aan' : 'Geluid uit'); b.title = settings.mute ? 'Geluid aanzetten' : 'Geluid uitzetten'; });
  const c = document.getElementById('muteAll'); if (c) c.checked = !!settings.mute;
}
function toggleMute() {
  settings.mute = !settings.mute; save(); updateMute();
  if (settings.mute) stopSpeech(); else say('Het geluid staat weer aan.');
}
let best = store.get('best', {});

/* ---------- voorlezen ---------- */
/* In de Android/iPhone-app gebruiken we de spraak van het toestel via de native plugin
   (de Android-WebView ondersteunt de webspraak niet). In de browser gebruiken we speechSynthesis. */
const NATIVE_TTS = (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()
  && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech) || null;
let voices = [];
function loadVoices() {
  if (NATIVE_TTS) {
    NATIVE_TTS.getSupportedVoices().then(r => {
      voices = (r.voices || []).map((v, i) => Object.assign({}, v, { idx: i, voiceURI: v.voiceURI || v.name + '|' + i }));
      if (typeof fillVoiceSelect === "function") fillVoiceSelect();
    }).catch(() => {});
    return;
  }
  try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  if (typeof fillVoiceSelect === "function") fillVoiceSelect();
}
function dutchVoices() { return voices.filter(v => /^nl/i.test(v.lang)); }
function pickVoice() {
  if (settings.voiceURI) { const v = voices.find(v => v.voiceURI === settings.voiceURI); if (v) return v; }
  return voices.find(v => /nl[-_]BE/i.test(v.lang)) || voices.find(v => /^nl/i.test(v.lang)) || null;
}
/* wachten tot de stem klaar is (met een kleine pauze), dan pas verder */
let nativeBusy = 0, speechStart = 0;
function isSpeaking() {
  if (NATIVE_TTS) return nativeBusy > 0;
  try { return 'speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending); } catch (e) { return false; }
}
function afterSpeech(cb, minMs, maxMs) {
  const t0 = Date.now(); let quietSince = 0;
  const tick = () => {
    const el = Date.now() - t0;
    if (el > (maxMs || 25000)) return cb();
    if (isSpeaking()) quietSince = 0; else if (!quietSince) quietSince = Date.now();
    if (el >= (minMs || 0) && quietSince && Date.now() - quietSince >= 450) return cb();
    setTimeout(tick, 150);
  };
  setTimeout(tick, 250);
}
function stopSpeech() {
  nativeBusy = 0;
  try { if (NATIVE_TTS) NATIVE_TTS.stop(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
}
/* vreemde talen: voorkeursstemmen */
const LANGS = {
  fr: { name: 'Frans', ico: '🇫🇷', code: 'fr-FR', pref: [/^fr[-_]FR/i, /^fr/i] },
  en: { name: 'Engels', ico: '🇬🇧', code: 'en-GB', pref: [/^en[-_]GB/i, /^en/i] },
  de: { name: 'Duits', ico: '🇩🇪', code: 'de-DE', pref: [/^de[-_]DE/i, /^de/i] }
};
function refreshVoices() { if (!NATIVE_TTS && !voices.length) { try { voices = speechSynthesis.getVoices() || []; } catch (e) {} } }
function voiceFor(lang) {
  refreshVoices();
  if (!lang || lang === 'nl') return pickVoice();
  for (const re of LANGS[lang].pref) { const v = voices.find(x => re.test(x.lang)); if (v) return v; }
  return null;
}
/* stem beschikbaar? Is de stemlijst (nog) leeg, zoals op iPad vaak gebeurt, dan gaan we ervan uit dat het toestel de taal kan uitspreken. */
const hasVoice = lang => { refreshVoices(); return !voices.length || !!voiceFor(lang); };
/* say(tekst) of say([[tekst, taal], …]) – vreemde taal zonder stem wordt overgeslagen (het spel toont dan de tekst) */
function say(text, queue, force) {
  if (!text || (settings.mute && !force)) return;
  if (Array.isArray(text)) { text.forEach((seg, i) => sayOne(seg[0], seg[1] || 'nl', queue || i > 0)); return; }
  sayOne(text, 'nl', queue);
}
function sayOne(text, lang, queue) {
  if (!text) return;
  text = String(text).replace(/<[^>]+>/g, ' ').replace(/€\s?/g, '').replace(/___/g, '...').replace(/\s+/g, ' ');
  const v = voiceFor(lang);
  /* geen passende stem in de lijst: toch uitspreken met de juiste taalcode, het toestel kiest dan zelf een stem */
  const code = v ? v.lang : (lang === 'nl' ? 'nl-BE' : LANGS[lang].code);
  if (NATIVE_TTS) {
    const opt = { text, lang: code, rate: settings.rate, pitch: 1.05, volume: 1, category: 'playback', queueStrategy: queue ? 1 : 0 };
    if (v) opt.voice = v.idx;
    nativeBusy++; speechStart = Date.now();
    NATIVE_TTS.speak(opt).catch(() => {}).then(() => { nativeBusy = Math.max(0, nativeBusy - 1); });
    return;
  }
  if (!('speechSynthesis' in window)) return;
  try {
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = code; u.rate = settings.rate;
    speechStart = Date.now();
    speechSynthesis.speak(u);
  } catch (e) {}
}
if (NATIVE_TTS) loadVoices();
else if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

/* ---------- geluidjes ---------- */
let actx = null;
function tone(f, t0, dur, type) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type || 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, actx.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.25, actx.currentTime + t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t0 + dur);
  o.connect(g).connect(actx.destination); o.start(actx.currentTime + t0); o.stop(actx.currentTime + t0 + dur + 0.05);
}
function sfx(kind) {
  if (!settings.sfx || settings.mute) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (kind === 'good') { tone(660, 0, .15); tone(880, .12, .25); }
    else if (kind === 'bad') { tone(240, 0, .25, 'triangle'); }
    else if (kind === 'tap') { tone(520, 0, .07); }
    else if (kind === 'win') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .3)); }
  } catch (e) {}
}

/* ---------- opties bouwen ---------- */
const keyOf = v => typeof v === 'number' ? fmt(v) : String(v);
/* ans + k afleiders uit cands (unieke, geldige waarden), aangevuld met ans±1, ±2 … indien nodig */
function mkOpts(ans, cands, k, render, lo) {
  render = render || numOpt; lo = lo === undefined ? 0 : lo;
  const seen = new Set([keyOf(ans)]), out = [ans];
  for (const c of cands) {
    if (out.length > k) break;
    if (c === undefined || c === null || (typeof c === 'number' && (!isFinite(c) || c < lo))) continue;
    const kk = keyOf(c); if (!seen.has(kk)) { seen.add(kk); out.push(c); }
  }
  let d = 1;
  while (out.length <= k && typeof ans === 'number' && d < 60) {
    for (const c of [r3(ans + d), r3(ans - d)]) { const kk = keyOf(c); if (out.length <= k && c >= lo && !seen.has(kk)) { seen.add(kk); out.push(c); } }
    d++;
  }
  return shuffle(out).map(v => ({ html: render(v), correct: keyOf(v) === keyOf(ans), val: v, num: render === numOpt }));
}
/* opties uit een vaste lijst tekst: correct + foute */
const txtChoices = (correct, wrongs, render) => shuffle([correct, ...wrongs]).map(v => ({ html: (render || txtOpt)(v), correct: v === correct }));

/* ---------- weergave ---------- */
function numOpt(v) { const s = fmt(v); return `<span class="num ${s.length > 8 ? 'xs' : s.length > 4 ? 's' : ''}">${s}</span>`; }
const txtOpt = s => `<span class="txt">${s}</span>`;
const emoOpt = e => `<span class="emo">${e}</span>`;
const letterOpt = l => `<span class="letter">${l}</span>`;
const eurOpt = c => numOpt0(eur(c));
const numOpt0 = s => `<span class="num ${s.length > 8 ? 'xs' : s.length > 4 ? 's' : ''}">${s}</span>`;
const unitOpt = u => v => txtOpt(`<span style="font-size:1.4em">${fmt(v)}</span> ${u}`);
const fracOpt = s => { const [a, b] = s.split('/'); return `<span class="num s">${fracH(a, b)}</span>`; };
const expr = s => `<div class="expr">${s}</div>`;
const BOX = '<span class="box">?</span>';

function pile(e, n, cls, mark) {
  const cols = n <= 5 ? Math.max(n, 1) : Math.ceil(n / 2);
  let s = `<div class="pile ${cls || ''}" style="grid-template-columns:repeat(${cols},auto)">`;
  for (let i = 0; i < n; i++) s += `<span class="${mark ? mark(i) : ''}">${e}</span>`;
  return s + '</div>';
}
function tenframe(n) {
  let s = '<svg class="tf" viewBox="0 0 210 90" role="img" aria-label="' + n + '">';
  for (let i = 0; i < 10; i++) {
    const x = 5 + (i % 5) * 40, y = 5 + Math.floor(i / 5) * 40;
    s += `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#5b4a3f" stroke-width="3"/>`;
    if (i < n) s += `<circle cx="${x + 20}" cy="${y + 20}" r="13" fill="#ff7a59"/>`;
  }
  return s + '</svg>';
}
function polyPts(n, r, cx, cy, rot) {
  const p = []; for (let i = 0; i < n; i++) { const a = (rot || -Math.PI / 2) + i * 2 * Math.PI / n; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); } return p.join(' ');
}
function starPts() {
  const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 44, a = -Math.PI / 2 + i * Math.PI / 5; p.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (54 + r * Math.sin(a)).toFixed(1)); } return p.join(' ');
}
const STAR = starPts();
function shapeInner(name, f, st) {
  switch (name) {
    case 'cirkel': return `<circle cx="50" cy="50" r="40" fill="${f}" ${st}/>`;
    case 'vierkant': return `<rect x="12" y="12" width="76" height="76" rx="4" fill="${f}" ${st}/>`;
    case 'rechthoek': return `<rect x="5" y="27" width="90" height="46" rx="4" fill="${f}" ${st}/>`;
    case 'driehoek': return `<polygon points="50,8 93,88 7,88" fill="${f}" ${st} stroke-linejoin="round"/>`;
    case 'vijfhoek': return `<polygon points="${polyPts(5, 44, 50, 54)}" fill="${f}" ${st} stroke-linejoin="round"/>`;
    case 'zeshoek': return `<polygon points="${polyPts(6, 44, 50, 50, 0)}" fill="${f}" ${st} stroke-linejoin="round"/>`;
    case 'ster': return `<polygon points="${STAR}" fill="${f}" ${st} stroke-linejoin="round"/>`;
    case 'hart': return `<path d="M50 88 C 12 62, 2 34, 24 18 C 38 9, 48 18, 50 28 C 52 18, 62 9, 76 18 C 98 34, 88 62, 50 88 Z" fill="${f}" ${st}/>`;
  }
  return '';
}
function shapeSVG(o) {
  const sc = o.big === false ? 0.5 : 1, st = 'stroke="#3a2e28" stroke-width="' + (3 / sc).toFixed(1) + '"';
  return `<svg class="shape" viewBox="0 0 100 100"><g transform="translate(50 50) scale(${sc}) translate(-50 -50)">${shapeInner(o.s.n, o.c.c, st)}</g></svg>`;
}
function scene(pos, obj) {
  const table = '<rect x="30" y="52" width="100" height="10" rx="3" fill="#b07a4a"/><rect x="38" y="62" width="8" height="38" fill="#8d5e36"/><rect x="114" y="62" width="8" height="38" fill="#8d5e36"/>';
  const floor = '<line x1="2" y1="100" x2="158" y2="100" stroke="#cdb894" stroke-width="3"/>';
  const ball = (x, y, r) => obj ? `<text x="${x}" y="${y + r * 0.75}" text-anchor="middle" font-size="${r * 2.3}">${obj}</text>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#ef4444" stroke="#3a2e28" stroke-width="2"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 4}" fill="#fff" opacity=".7"/>`;
  let after = '';
  switch (pos) {
    case 'op': after = ball(80, 41, 11); break;
    case 'onder': after = ball(80, 89, 11); break;
    case 'naast': after = ball(146, 89, 11); break;
    case 'boven': after = ball(80, 16, 11) + '<path d="M66 30 q-4 4 0 8 M94 30 q4 4 0 8" stroke="#7a6a5f" stroke-width="2" fill="none"/>'; break;
    case 'voor': after = ball(48, 86, 14); break;
  }
  return `<svg class="scene" viewBox="0 0 160 106">${floor}${table}${after}</svg>`;
}
/* analoge klok */
function clockSVG(h, m, cls) {
  let s = `<svg class="${cls || 'clock'}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#3a2e28" stroke-width="6"/>`;
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, r1 = i % 5 ? 84 : 78;
    s += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + 90 * Math.sin(a)).toFixed(1)}" y2="${(100 - 90 * Math.cos(a)).toFixed(1)}" stroke="#3a2e28" stroke-width="${i % 5 ? 1.5 : 4}"/>`;
  }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${(100 + 64 * Math.sin(a)).toFixed(1)}" y="${(100 - 64 * Math.cos(a) + 8).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="700" fill="#3a2e28">${i}</text>`; }
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  s += `<line x1="100" y1="100" x2="${(100 + 44 * Math.sin(ha)).toFixed(1)}" y2="${(100 - 44 * Math.cos(ha)).toFixed(1)}" stroke="#3a2e28" stroke-width="9" stroke-linecap="round"/>`;
  s += `<line x1="100" y1="100" x2="${(100 + 72 * Math.sin(ma)).toFixed(1)}" y2="${(100 - 72 * Math.cos(ma)).toFixed(1)}" stroke="#ff7a59" stroke-width="5" stroke-linecap="round"/>`;
  return s + '<circle cx="100" cy="100" r="7" fill="#3a2e28"/></svg>';
}
/* tijd in woorden (h = 1..12) */
function timeWords(h, m) {
  const nh = h % 12 + 1;
  if (m === 0) return `${N[h]} uur`;
  if (m < 15) return `${N[m]} over ${N[h]}`;
  if (m === 15) return `kwart over ${N[h]}`;
  if (m < 30) return `${N[30 - m]} voor half ${N[nh]}`;
  if (m === 30) return `half ${N[nh]}`;
  if (m < 45) return `${N[m - 30]} over half ${N[nh]}`;
  if (m === 45) return `kwart voor ${N[nh]}`;
  return `${N[60 - m]} voor ${N[nh]}`;
}
/* munten en briefjes (in cent) */
function moneySVG(c) {
  if (c >= 500) {
    const col = { 500: '#9ca3af', 1000: '#ef8a8a', 2000: '#7aa7e8', 5000: '#f2a65a' }[c];
    return `<svg viewBox="0 0 120 64" width="120" height="64"><rect x="2" y="2" width="116" height="60" rx="6" fill="${col}" stroke="#3a2e28" stroke-width="2"/><rect x="10" y="10" width="100" height="44" rx="4" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><text x="60" y="42" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" stroke="#3a2e28" stroke-width=".6">${c / 100} €</text></svg>`;
  }
  const big = c >= 100, r = { 200: 30, 100: 28, 50: 27, 20: 25, 10: 22, 5: 23, 2: 20, 1: 18 }[c];
  const fill = c >= 100 ? '#e5c76b' : c >= 10 ? '#e8c14d' : '#c47a45', rim = c === 200 ? '#cfd3d6' : c === 100 ? '#e5c76b' : fill;
  const inner = c === 100 ? '#cfd3d6' : fill, sz = 2 * r + 4;
  return `<svg viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}"><circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="${rim}" stroke="#3a2e28" stroke-width="2"/><circle cx="${sz / 2}" cy="${sz / 2}" r="${r * .68}" fill="${inner}"/><text x="${sz / 2}" y="${sz / 2 + 6}" text-anchor="middle" font-size="${big ? 17 : 15}" font-weight="800" fill="#3a2e28">${big ? c / 100 + '€' : c + 'c'}</text></svg>`;
}
const moneyPile = list => `<div class="money">${list.map(moneySVG).join('')}</div>`;

/* getallenas: lo..hi in n stukjes, pijl bij index i */
function numberLine(lo, hi, n, i, labels) {
  const W = 600, x0 = 30, x1 = 570, step = (x1 - x0) / n;
  let s = `<svg class="svgw" viewBox="0 0 ${W} 110"><line x1="${x0 - 15}" y1="60" x2="${x1 + 15}" y2="60" stroke="#3a2e28" stroke-width="3"/>`;
  for (let k = 0; k <= n; k++) {
    const x = x0 + k * step, big = k === 0 || k === n || k * 2 === n;
    s += `<line x1="${x}" y1="${big ? 46 : 52}" x2="${x}" y2="${big ? 74 : 68}" stroke="#3a2e28" stroke-width="${big ? 3 : 2}"/>`;
    if (labels.includes(k)) s += `<text x="${x}" y="100" text-anchor="middle" font-size="22" font-weight="700" fill="#3a2e28">${fmt(r3(lo + (hi - lo) * k / n))}</text>`;
  }
  const xa = x0 + i * step;
  s += `<path d="M${xa} 40 l-10 -18 h20 z" fill="#ff7a59"/>`;
  return s + '</svg>';
}
/* breukprent: cirkel of strook in b delen, a gekleurd */
function fracPic(a, b, round) {
  if (round) {
    let s = '<svg class="svgm" viewBox="0 0 200 200">';
    for (let k = 0; k < b; k++) {
      const a0 = -Math.PI / 2 + k * 2 * Math.PI / b, a1 = a0 + 2 * Math.PI / b;
      const p = `M100 100 L${(100 + 90 * Math.cos(a0)).toFixed(1)} ${(100 + 90 * Math.sin(a0)).toFixed(1)} A90 90 0 0 1 ${(100 + 90 * Math.cos(a1)).toFixed(1)} ${(100 + 90 * Math.sin(a1)).toFixed(1)} Z`;
      s += `<path d="${p}" fill="${k < a ? '#ff7a59' : '#fff'}" stroke="#3a2e28" stroke-width="3"/>`;
    }
    return s + '</svg>';
  }
  const w = 400 / b; let s = '<svg class="svgw" viewBox="0 0 420 90">';
  for (let k = 0; k < b; k++) s += `<rect x="${10 + k * w}" y="10" width="${w}" height="70" fill="${k < a ? '#ff7a59' : '#fff'}" stroke="#3a2e28" stroke-width="3"/>`;
  return s + '</svg>';
}
/* staafdiagram */
function barChart(items, vals, step, unitLabel) {
  const max = Math.max(...vals), top = Math.ceil(max / step) * step + step, H = 220, x0 = 60, bw = 70, gap = 40;
  const W = x0 + items.length * (bw + gap) + 10;
  let s = `<svg class="svgw" viewBox="0 0 ${W} 300">`;
  for (let v = 0; v <= top; v += step) {
    const y = 20 + H - v / top * H;
    s += `<line x1="${x0}" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#ecd9b8" stroke-width="2"/><text x="${x0 - 8}" y="${y + 6}" text-anchor="end" font-size="18" fill="#3a2e28">${v}</text>`;
  }
  items.forEach((it, k) => {
    const x = x0 + gap / 2 + k * (bw + gap), h = vals[k] / top * H;
    s += `<rect x="${x}" y="${20 + H - h}" width="${bw}" height="${h}" rx="4" fill="${['#ff7a59', '#ffc93c', '#2bb673', '#3b82f6', '#a855f7'][k % 5]}"/>`;
    s += `<text x="${x + bw / 2}" y="${20 + H + 44}" text-anchor="middle" font-size="36">${it.e}</text>`;
  });
  s += `<line x1="${x0}" y1="20" x2="${x0}" y2="${20 + H}" stroke="#3a2e28" stroke-width="3"/><line x1="${x0}" y1="${20 + H}" x2="${W - 10}" y2="${20 + H}" stroke="#3a2e28" stroke-width="3"/>`;
  if (unitLabel) s += `<text x="${x0}" y="14" font-size="16" fill="#7a6a5f">${unitLabel}</text>`;
  return s + '</svg>';
}
/* lijndiagram */
function lineChart(labels, vals, step, unitLabel) {
  const lo = Math.floor(Math.min(...vals) / step) * step - step, hi = Math.ceil(Math.max(...vals) / step) * step + step;
  const H = 200, x0 = 60, dx = 100, W = x0 + dx * (labels.length - 1) + 60;
  let s = `<svg class="svgw" viewBox="0 0 ${W} 270">`;
  for (let v = lo; v <= hi; v += step) {
    const y = 20 + H - (v - lo) / (hi - lo) * H;
    s += `<line x1="${x0}" y1="${y}" x2="${W - 20}" y2="${y}" stroke="#ecd9b8" stroke-width="2"/><text x="${x0 - 8}" y="${y + 6}" text-anchor="end" font-size="18" fill="#3a2e28">${v}</text>`;
  }
  const pts = vals.map((v, k) => [x0 + 30 + k * dx, 20 + H - (v - lo) / (hi - lo) * H]);
  s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#ff7a59" stroke-width="4"/>`;
  pts.forEach((p, k) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#ff7a59"/><text x="${p[0]}" y="${20 + H + 36}" text-anchor="middle" font-size="18" font-weight="700" fill="#3a2e28">${labels[k]}</text>`; });
  s += `<line x1="${x0}" y1="20" x2="${x0}" y2="${20 + H}" stroke="#3a2e28" stroke-width="3"/>`;
  if (unitLabel) s += `<text x="${x0}" y="14" font-size="16" fill="#7a6a5f">${unitLabel}</text>`;
  return s + '</svg>';
}
/* hoek tekenen */
function angleSVG(deg) {
  const r = 120, a = deg * Math.PI / 180, cx = 40, cy = 150;
  const x2 = cx + r * Math.cos(-a), y2 = cy + r * Math.sin(-a), ar = 34;
  const ax = cx + ar * Math.cos(-a), ay = cy + ar * Math.sin(-a);
  const arc = deg === 90 ? `<path d="M${cx + 26} ${cy} v-26 h-26" fill="none" stroke="#ff7a59" stroke-width="4"/>`
    : `<path d="M${cx + ar} ${cy} A${ar} ${ar} 0 ${deg > 180 ? 1 : 0} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#ff7a59" stroke-width="4"/>`;
  const minX = Math.min(0, x2 - 10);
  return `<svg class="svgm" viewBox="${minX} 0 ${200 - minX} 180"><line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#3a2e28" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#3a2e28" stroke-width="5" stroke-linecap="round"/>${arc}</svg>`;
}
/* rechthoek op rooster */
function gridRect(w, h, cols, rows, cell) {
  cell = cell || 28; const W = cols * cell + 4, H = rows * cell + 4, ox = Math.floor((cols - w) / 2), oy = Math.floor((rows - h) / 2);
  let s = `<svg class="svgw" style="max-width:${Math.min(W * 1.4, 560)}px" viewBox="0 0 ${W} ${H}">`;
  s += `<rect x="${2 + ox * cell}" y="${2 + oy * cell}" width="${w * cell}" height="${h * cell}" fill="#ffd2c4"/>`;
  for (let x = 0; x <= cols; x++) s += `<line x1="${2 + x * cell}" y1="2" x2="${2 + x * cell}" y2="${H - 2}" stroke="#cdb894" stroke-width="1"/>`;
  for (let y = 0; y <= rows; y++) s += `<line x1="2" y1="${2 + y * cell}" x2="${W - 2}" y2="${2 + y * cell}" stroke="#cdb894" stroke-width="1"/>`;
  s += `<rect x="${2 + ox * cell}" y="${2 + oy * cell}" width="${w * cell}" height="${h * cell}" fill="none" stroke="#ff7a59" stroke-width="4"/>`;
  return s + '</svg>';
}
