"use strict";
/* Uilenschool – Tocht naar de volgende klas */
/* tocht naar de volgende klas: het uiltje wandelt verder en wordt groter */
const CLASS_BONUS = 10;
const deHet = g => g.k ? 'de' : 'het';  /* de kleuterklas, het leerjaar */
const classScale = i => (0.45 + i * 0.09).toFixed(2);
function journeyTo(nx, preview, from) {
  const g0 = from || GR(settings.grade), i0 = GRADES.indexOf(g0), i1 = GRADES.indexOf(nx);
  const f0 = P.feathers, st0 = stageOf(f0), st1 = stageOf(f0 + (preview ? 0 : CLASS_BONUS));
  if (!preview) { P.feathers += CLASS_BONUS; settings.grade = nx.id; if (!settings.levels[nx.id]) settings.levels[nx.id] = 1; save(); }
  /* start- en eindpunt in pixels: het uiltje stopt net vóór het bordje, ook als het groot is */
  const W = innerWidth, h0 = 75 * classScale(i0), h1 = 75 * classScale(i1);
  const jx0 = Math.max(0.16 * W, h0 + 6), jx1 = Math.max(jx0 + 40, Math.min(0.70 * W, 0.84 * W - 48 - h1));
  const ov = document.createElement('div'); ov.id = 'journey';
  ov.innerHTML = `<div class="jtop"><div class="jtitle">Op weg naar ${deHet(nx)} ${nx.name}!</div>` +
    `<div class="jtrack">${GRADES.map((x, i) => `<span class="${i <= i0 ? 'past' : ''} ${i === i1 ? 'to' : ''}" title="${x.name}">${x.ico}</span>`).join('')}</div></div>` +
    `<div class="jsun">☀️</div><div class="jcloud" style="top:30%;animation-duration:26s">☁️</div><div class="jcloud" style="top:40%;animation-duration:34s;animation-delay:-14s;font-size:54px">☁️</div>` +
    `<div class="jroad"></div>` +
    `<div class="jsign" style="left:16%"><span>${g0.ico}</span>${g0.name}</div>` +
    `<div class="jsign next" style="left:84%"><span>${nx.ico}</span>${nx.name}</div>` +
    `<div class="jowl" style="left:${jx0}px;--s:${classScale(i0)}"><div class="jstep">${owlSVG(P.id, st0, 'big')}</div></div>` +
    `<div class="jbottom"><div class="jbonus"></div><div class="jbtns"><button class="bigbtn" id="jGo" style="visibility:hidden">▶️ Verder</button>${preview ? '' : '<button class="bigbtn alt" id="jBadge" style="visibility:hidden">🎨 Ander prentje of nummer</button>'}</div></div>`;
  document.body.appendChild(ov);
  stopSpeech(); say(`Op weg naar ${deHet(nx)} ${nx.name}!`);
  const owl = ov.querySelector('.jowl');
  requestAnimationFrame(() => requestAnimationFrame(() => { owl.style.left = jx1 + 'px'; owl.style.setProperty('--s', classScale(i1)); }));
  if (st1 > st0) setTimeout(() => { owl.querySelector('.jstep').innerHTML = owlSVG(P.id, st1, 'big'); }, 2000);
  const arrive = setTimeout(() => {
    if (!ov.isConnected) return;
    owl.classList.add('arrived'); ov.querySelector('.jsign.next').classList.add('pop');
    ov.querySelector('.jtitle').textContent = `Welkom in ${deHet(nx)} ${nx.name}!`;
    ov.querySelector('.jbonus').innerHTML = preview ? 'Voorbeeld: er is niets veranderd.' : `+${CLASS_BONUS} ${FEATHER} klasbonus`;
    ov.querySelector('#jGo').style.visibility = 'visible'; if (!preview) ov.querySelector('#jBadge').style.visibility = 'visible'; sfx('win');
    const bits = ['⭐', '🎉', '🪶', nx.ico, '✨'];
    for (let i = 0; i < 40; i++) { const c = document.createElement('div'); c.className = 'confetti'; c.textContent = pick(bits);
      c.style.left = rnd(100) + 'vw'; c.style.animationDuration = (2 + Math.random() * 2) + 's'; c.style.animationDelay = Math.random() + 's'; ov.appendChild(c); }
    say(`Welkom in ${deHet(nx)} ${nx.name}! Je uil is weer wat groter geworden.${st1 > st0 ? ' Hij is nu ' + STAGES[st1][1] + '.' : ''} Tien extra veertjes!${preview ? '' : ' Wil je een nieuw prentje of nummer? Tik dan op de knop.'}`);
  }, 4300);
  ov.querySelector('#jGo').onclick = () => { clearTimeout(arrive); ov.remove(); stopSpeech(); if (preview) return; renderMenu(); show('menu');
    say(`Dit is het avonturenpad van ${deHet(nx)} ${nx.name}. Begin bij de eerste halte.`); };
  if (!preview) ov.querySelector('#jBadge').onclick = () => { clearTimeout(arrive); ov.remove(); stopSpeech();
    reId = P.id; whoMode = 're'; renderWho(); show('who'); say('Je bent in een nieuwe klas! Kies een nieuw prentje of nummer voor je uiltje, of houd het zoals het is.'); };
}
