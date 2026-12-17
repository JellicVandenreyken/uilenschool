"use strict";
/* Uilenschool – Inhoud: woorden, beelden, kleuren en vormen voor de spelletjes */
/* ---------- inhoud (woorden en beelden) ---------- */
const ITEMS = [
  {e:'🍎',sg:'appel',pl:'appels'},{e:'🐞',sg:'lieveheersbeestje',pl:'lieveheersbeestjes'},{e:'⭐',sg:'ster',pl:'sterren'},
  {e:'🐟',sg:'vis',pl:'vissen'},{e:'🚗',sg:'auto',pl:"auto's"},{e:'🌷',sg:'bloem',pl:'bloemen'},{e:'🎈',sg:'ballon',pl:'ballonnen'},
  {e:'🐥',sg:'kuikentje',pl:'kuikentjes'},{e:'🍓',sg:'aardbei',pl:'aardbeien'},{e:'⚽',sg:'bal',pl:'ballen'},
  {e:'🦆',sg:'eend',pl:'eenden'},{e:'🍪',sg:'koekje',pl:'koekjes'}
];
const qty = (n, it) => n === 1 ? 'één ' + it.sg : N[n] + ' ' + it.pl;
const isAre = n => n === 1 ? 'Er is' : 'Er zijn';
const VOCAB = {
  dieren: [['🐶','de hond'],['🐱','de kat'],['🐮','de koe'],['🐷','het varken'],['🐑','het schaap'],['🐴','het paard'],['🐔','de kip'],
    ['🦆','de eend'],['🐘','de olifant'],['🦒','de giraf'],['🦁','de leeuw'],['🐒','de aap'],['🦉','de uil'],['🦋','de vlinder'],
    ['🐌','de slak'],['🐟','de vis'],['🐸','de kikker'],['🦔','de egel'],['🦊','de vos'],['🐰','het konijn'],['🐭','de muis'],
    ['🐻','de beer'],['🐧','de pinguïn'],['🐢','de schildpad'],['🐝','de bij']],
  eten: [['🍎','de appel'],['🍐','de peer'],['🍌','de banaan'],['🍇','de druiven',1],['🍓','de aardbei'],['🥕','de wortel'],
    ['🍅','de tomaat'],['🍞','het brood'],['🧀','de kaas'],['🥚','het ei'],['🥛','de melk'],['🎂','de taart'],['🍦','het ijsje'],
    ['🍋','de citroen'],['🍒','de kersen',1],['🍍','de ananas'],['🍕','de pizza'],['🥦','de broccoli']],
  kleren: [['🧥','de jas'],['🧦','de sokken',1],['🧢','de pet'],['🎩','de hoed'],['👖','de broek'],['👗','het kleedje'],
    ['👟','de schoen'],['🧤','de handschoenen',1],['🧣','de sjaal'],['👕','de t-shirt'],['👢','de laars'],['👓','de bril']],
  vervoer: [['🚗','de auto'],['🚌','de bus'],['🚲','de fiets'],['🚆','de trein'],['✈️','het vliegtuig'],['⛵','de boot'],
    ['🚜','de tractor'],['🚒','de brandweerwagen'],['🚑','de ziekenwagen'],['🚁','de helikopter'],['🚚','de vrachtwagen'],
    ['🛴','de step'],['🚀','de raket'],['🚓','de politiewagen']],
  lichaam: [['👂','het oor'],['👃','de neus'],['👄','de mond'],['✋','de hand'],['🦶','de voet'],['🦷','de tand'],['🦵','het been'],['👀','de ogen',1]],
  'huis en klas': [['🛏️','het bed'],['🪑','de stoel'],['🚪','de deur'],['✂️','de schaar'],['✏️','het potlood'],['📖','het boek'],
    ['🔑','de sleutel'],['💡','de lamp'],['🕐','de klok'],['☂️','de paraplu'],['🎒','de boekentas'],['🪥','de tandenborstel'],
    ['🧼','de zeep'],['🧩','de puzzel'],['🥁','de trommel'],['🎸','de gitaar']],
  natuur: [['☀️','de zon'],['🌙','de maan'],['⭐','de ster'],['☁️','de wolk'],['⛄','de sneeuwman'],['🌳','de boom'],
    ['🌷','de bloem'],['🍁','het blad'],['🍄','de paddenstoel'],['🌈','de regenboog'],['🔥','het vuur'],['⛰️','de berg']]
};
const THEME_LABEL = { dieren:'de dieren', eten:'het eten', kleren:'de kleren', vervoer:'de voertuigen', lichaam:'je lichaam' };
const RHYMES = [
  [['muis','🐭'],['huis','🏠']], [['maan','🌙'],['banaan','🍌']], [['beer','🐻'],['veer','🪶']], [['hond','🐶'],['mond','👄']],
  [['taart','🎂'],['paard','🐴']], [['kip','🐔'],['schip','🚢']], [['pan','🍳'],['man','👨']], [['sok','🧦'],['klok','🕐']],
  [['jas','🧥'],['tas','👜']], [['kat','🐱'],['bad','🛁']], [['boot','⛵'],['brood','🍞']]
];
const SOUNDS = {
  m: [['maan','🌙'],['muis','🐭'],['man','👨'],['mond','👄'],['melk','🥛']],
  b: [['bal','⚽'],['boom','🌳'],['beer','🐻'],['banaan','🍌'],['bed','🛏️']],
  k: [['kat','🐱'],['kip','🐔'],['kaas','🧀'],['koe','🐮'],['klok','🕐']],
  s: [['sok','🧦'],['ster','⭐'],['slak','🐌'],['slang','🐍']],
  v: [['vis','🐟'],['vork','🍴'],['vlinder','🦋'],['vos','🦊']],
  p: [['paard','🐴'],['pan','🍳'],['peer','🍐'],['pinguïn','🐧'],['pizza','🍕']],
  h: [['hond','🐶'],['huis','🏠'],['hart','❤️'],['hoed','🎩']],
  t: [['tas','👜'],['taart','🎂'],['tent','⛺'],['trein','🚆'],['tomaat','🍅']],
  r: [['roos','🌹'],['raket','🚀'],['regenboog','🌈'],['ring','💍']],
  l: [['lamp','💡'],['leeuw','🦁'],['lepel','🥄'],['laars','👢']],
  z: [['zon','☀️'],['zeep','🧼'],['zebra','🦓']],
  d: [['deur','🚪'],['duif','🕊️'],['das','🧣']],
  w: [['wolk','☁️'],['walvis','🐋'],['wortel','🥕']],
  n: [['neus','👃'],['noot','🌰']],
  f: [['fiets','🚲'],['fles','🍼']]
};
/* woorden die eindigen op een duidelijke klank */
const ENDS = [['vis','🐟','s'],['kat','🐱','t'],['maan','🌙','n'],['bal','⚽','l'],['boom','🌳','m'],['kip','🐔','p'],['beer','🐻','r'],
  ['sok','🧦','k'],['jas','🧥','s'],['pan','🍳','n'],['bus','🚌','s'],['ster','⭐','r'],['klok','🕐','k'],['raam','🪟','m'],['roos','🌹','s']];
const COLORS = [{n:'rood',a:'rode',c:'#ef4444'},{n:'blauw',a:'blauwe',c:'#3b82f6'},{n:'geel',a:'gele',c:'#facc15'},
  {n:'groen',a:'groene',c:'#22c55e'},{n:'paars',a:'paarse',c:'#a855f7'},{n:'oranje',a:'oranje',c:'#fb923c'}];
const SHAPES = [{n:'cirkel',art:'de'},{n:'vierkant',art:'het'},{n:'driehoek',art:'de'},{n:'ster',art:'de'},{n:'hart',art:'het'},
  {n:'rechthoek',art:'de'},{n:'vijfhoek',art:'de'},{n:'zeshoek',art:'de'}];
const SH = n => SHAPES.find(s => s.n === n);
const PAT_POOL = ['🍎','🍌','🐶','🐱','⭐','🌙','🔴','🔵','🟡','🟢','🚗','🚲','🌷','🍄','🐟','🐸','🎈','☀️'];
const KIDS = [['Lien','zij'],['Mats','hij'],['Noor','zij'],['Wout','hij'],['Emma','zij'],['Jonas','hij'],['Fien','zij'],['Liam','hij'],['Sara','zij'],['Kobe','hij']];
const DAYS = ['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'];
const MONTHS = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const listWords = ws => ws.join('... ') + '?';
