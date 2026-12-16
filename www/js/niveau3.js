"use strict";
/* Uilenschool – Niveau 3: uitdagingen */
/* =====================================================================
   Niveau 3 – uitdaging
   Voor de hoogste klas van elk spel staat hier een eigen uitdaging.
   In lagere klassen gebruikt niveau 3 automatisch de opdrachten van de volgende klas (opstap).
   N3[spel][klas] = [params, omschrijving]
   ===================================================================== */
const N3 = {
  tellen: { K3: [{ max: 12 }, 'Tellen tot 12.'] },
  getalbeelden: { K3: [{ max: 10, noDigit: true, k: 3 }, 'Een gehoord getal tot 10 (zonder cijfer) koppelen aan het getalbeeld, kiezen uit vier.'] },
  meerminder: { K3: [{ max: 12, minD: 1, ask: ['meer', 'minder'] }, 'Hoeveelheden tot 12 vergelijken, ook met een verschil van één.'] },
  erbij: { K3: [{ max: 10, k: 5, ops: ['+', '-'] }, 'Erbij en eraf tot 10, met maximaal vijf.'] },
  vergelijken: { K3: [{ kinds: ['groot', 'klein', 'lang', 'kort', 'vol', 'leeg'], n: 4 }, 'Vergelijken met vier voorwerpen in plaats van drie.'] },
  woordjes: { K3: [{ n: 6, same: true }, 'Kiezen uit zes prenten van hetzelfde thema.'] },
  luisteren: { K3: [{ feat: 'csz', n: 8 }, 'Opdrachten met kleur, vorm en grootte, kiezen uit acht figuren.'] },
  beginklank: { K3: [{ n: 5 }, 'Beginklank herkennen, kiezen uit vijf.'] },
  waar: { K3: [{ set: ['op', 'onder', 'naast', 'boven', 'voor'] }, 'Alle vijf ruimtelijke begrippen door elkaar.'] },
  patronen: { L1: [{ units: ['AABBC', 'ABCBA', 'ABACA'] }, 'Lange patronen met vijf elementen.'] },
  rijmen: { L1: [{ n: 5 }, 'Rijm herkennen, kiezen uit vijf.'] },
  letters: { L1: [{ pos: 'eind', n: 6 }, 'De laatste letter kiezen uit zes letters.'] },
  nietbij: { L1: [{ n: 6 }, 'Wat hoort er niet bij, kiezen uit zes.'] },
  vormen: { L1: [{ set: ['cirkel', 'vierkant', 'driehoek', 'rechthoek', 'vijfhoek', 'zeshoek', 'ster', 'hart'] }, 'Alle vlakke figuren door elkaar.'] },
  lezen: { L2: [{ list: 'L2b', n: 6 }, 'Lange woorden lezen, kiezen uit zes prenten.'] },
  splitsen: { L2: [{ tens: true }, 'Tientallen splitsen tot 100.'] },
  dagen: { L2: [{ list: MONTHS, w: 'maand', skip: 2 }, 'Twee maanden verder of terug tellen.'] },
  tafels: { L4: [{ t: [11, 12, 15, 20, 25], ops: ['×', ':', '?'] }, 'Tafels van 11, 12, 15, 20 en 25, ook met een ontbrekende factor.'] },
  klok: { L4: [{ mode: 'between' }, 'Tijdsduur tussen twee tijdstippen berekenen.'] },
  geld: { L4: [{ mode: 'change', two: true }, 'Twee dingen kopen en het wisselgeld berekenen.'] },
  symmetrie: { L4: [{ figs: ['tri', 'heart', 'house', 'arrow', 'rect', 'kite'] }, 'Symmetrie-assen in alle figuren.'] },
  leestekens: { L4: [{ b: 'b', opts: ['.', '?', '!', ',', ':'], k: 3 }, 'Leestekens kiezen uit vier mogelijkheden.'] },
  getallenrij: { L6: [{ lo: -50, hi: 50, steps: [0.5, 1.5, 2.5, 7] }, 'Reeksen met negatieve getallen en kommagetallen.'] },
  sommen: { L6: [{ g: 'decmul' }, 'Vermenigvuldigen en delen met kommagetallen (bv. 2,4 × 0,5 en 3 : 0,25).'] },
  plaatswaarde: { L6: [{ dec: 3, ip: 999999, k: 3 }, 'Grote kommagetallen tot op 1 duizendste.'] },
  getallenas: { L6: [{ rand: 0.01, w: 0.01, n: 10 }, 'Duizendsten op de getallenas.'] },
  breuken: { L6: [{ mode: 'addun' }, 'Ongelijknamige breuken optellen en vereenvoudigen.'] },
  procenten: { L6: [{ mode: 'pct' }, 'Een deel van een geheel omzetten naar procent.'] },
  meten: { L6: [{ mode: 'speed', hard: true }, 'Reistijd berekenen uit afstand en snelheid.'] },
  oppervlakte: { L6: [{ mode: 'circlearea' }, 'Oppervlakte van een cirkel berekenen.'] },
  hoeken: { L6: [{ mode: 'iso' }, 'Basishoeken van een gelijkbenige driehoek berekenen.'] },
  diagrammen: { L6: [{ mode: 'meanbar' }, 'Het gemiddelde aflezen uit een staafdiagram.'] },
  kansen: { L6: [{ mode: 'dice2' }, 'Kansen met twee dobbelstenen.'] },
  vraagstukken: { L6: [{ v: 'L6', i: 2 }, 'Samengestelde vraagstukken: snelheid, eenheidsprijs en terugrekenen na korting.'] },
  woordenschat: { L6: [{ b: 'L6c' }, 'Moeilijkere synoniemen en omschrijvingen.'] },
  spelling: { L6: [{ b: 'L6c', k: 'hoe' }, 'Trema, koppelteken en hoofdletters in samenstellingen.'] },
  werkwoorden: { L6: [{ b: 'L6c' }, 'Gemengde werkwoordvormen met d/t-valkuilen.'] },
  zinsdelen: { L6: [{ roles: ['pv', 'ow', 'lv', 'mv', 'wg', 'bwb'] }, 'Alle zinsdelen, ook de bijwoordelijke bepaling.'] },
  woordsoorten: { L6: [{ cats: ['pvnw', 'bvnw', 'zn', 'ww', 'bn', 'lw', 'tw', 'vz', 'vw'], any: true }, 'Alle woordsoorten door elkaar, ook voornaamwoorden.'] },
  begrijpendlezen: { L6: [{ b: 'X', q: [0, 1] }, 'Feit of mening, tekstdoel en tekstsoort herkennen.'] }
};
N3.koala = { K3: [{ kinds: ['zoek', 'doe', 'verhaal', 'mededeling'], n: 4, steps: 3 }, 'Doe-opdrachten in drie stappen en zoekopdrachten met vier prenten.'] };
N3.toeter = { K3: [{ kinds: ['klank', 'geheugen', 'orde', 'sorteer', 'zelfde', 'hoeveel'], mem: 4, neg: true }, 'Vier woordjes onthouden en langere rijen vergelijken.'] };
/* spelletjes waarbij "juist of fout" niet werkt (je moet alle keuzes samen zien) */
['meerminder', 'vergelijken', 'nietbij'].forEach(id => { const g = GAMES.find(x => x.id === id); if (g) g.noTF = true; });
GAMES.filter(x => ['koala', 'toeter'].includes(x.id)).forEach(x => { x.test = x.id; });
for (const l of ['fr', 'en', 'de']) {
  N3[l + '_woordjes'] = { L5: [{ n: 6, same: true }, 'Kiezen uit zes prenten van hetzelfde thema.'] };
  N3[l + '_lezen'] = { L6: [{ n: 6, same: true, silent: true }, 'Zelf lezen zonder voorlezen, kiezen uit zes prenten.'] };
  N3[l + '_kleurvorm'] = { L4: [{ feat: 'csz', n: 8 }, 'Kleur, vorm en grootte, kiezen uit acht figuren.'] };
  N3[l + '_getallen'] = { L6: [{ max: 1000, min: 100, k: 3 }, 'Getallen tot 1000, kiezen uit vier dicht bij elkaar liggende getallen.'] };
  N3[l + '_vragen'] = { L6: [{ listen: true }, 'De vraag alleen horen, niet lezen.'] };
  N3[l + '_vertalen'] = { L6: [{ dir: 'vt', k: 3 }, 'Nederlandse zin vertalen, kiezen uit vier.'] };
  N3[l + '_werkwoorden'] = { L6: [{ i: 2 }, 'Alle tijden door elkaar.'] };
}
