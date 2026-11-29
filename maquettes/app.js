/*
  Maquette P0 — L'Atelier du Chasse-Brume (app.js)
  Rôle : interactions de démonstration (navigation, carte, timeline, chapitre, scène, tableau blanc, panneau Bible,
         palette Ctrl+K, copilote IA simulé, export vers la vidéo). Données fictives marquées « exemple ».
  Prérequis : aucun (JavaScript natif, pas de dépendance).
  Exécution : ouvrir maquettes/index.html ; vues directes #carte #timeline #chapitre #scene #tableau ; ajouter "?bible" pour ouvrir la Bible.
*/
(() => {
'use strict';
const A = 'assets/';
const $ = (s, r = document) => r.querySelector(s);

/* ---------- Icônes (traits inspirés de Lucide) ---------- */
const ICO = {
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
  timeline:'<path d="M3 12h18"/><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 6v4M12 14v4M18 6v4"/>',
  board:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h5M7 12h8"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  check:'<path d="m5 12 5 5L20 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  text:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  pin:'<path d="M12 17v5M8 3h8l-1 6 3 4H6l3-4z"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 12H3a9 9 0 0 0 18 0h-2M8 11h8"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
  wave:'<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  scope:'<path d="m3 14 13-7 2 4-13 7zM16 7l3-1 2 4-3 1M8 17l-2 4M10 16l2 5"/>',
  sail:'<path d="M12 3v15M12 4l7 12h-7M12 7l-5 9h5M3 19h18l-2 2H5z"/>',
  island:'<path d="M3 18c3-1 5-6 9-6s6 5 9 6"/><path d="M12 12V5M12 5c2 0 4 1 5 3M12 5c-2 0-4 1-5 3"/>',
  focus:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  export:'<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .5 3 2.5 3 5"/>',
  grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  bold:'<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>',
  italic:'<path d="M10 5h8M6 19h8M14 5l-4 14"/>',
  quote:'<path d="M5 7h5v5H6l-1 5M14 7h5v5h-4l-1 5"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  pen:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',
  arrow:'<path d="M5 19 19 5M10 5h9v9"/>',
  note:'<path d="M5 3h14v12l-6 6H5z"/><path d="M13 21v-6h6"/>',
  cursor:'<path d="m5 3 14 7-6 2-2 6z"/>',
  disk:'<path d="M5 3h12l2 2v16H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  minus:'<path d="M5 12h14"/>'
};
const ico = n => `<i data-ico="${n}"><svg viewBox="0 0 24 24">${ICO[n] || ''}</svg></i>`;
const hydrateIcons = (root = document) => root.querySelectorAll('i[data-ico]:empty').forEach(el => { el.innerHTML = `<svg viewBox="0 0 24 24">${ICO[el.dataset.ico] || ''}</svg>`; });

/* ---------- Données (Bible réelle + exemples Atelier) ---------- */
const EL = {
  marc:{t:'perso',src:'bible',nm:'Marc',ds:'Plombier, ~44 ans',img:'REF_PERSO_Marc.png'},
  claire:{t:'perso',src:'bible',nm:'Claire',ds:'Infirmière, ~42 ans',img:'REF_PERSO_Claire.png'},
  helene:{t:'perso',src:'bible',nm:'Hélène',ds:'Boulangère, 46 ans',img:'REF_PERSO_Helene.png'},
  thomas:{t:'perso',src:'bible',nm:'Thomas',ds:'Terrassier, ~48 ans',img:'REF_PERSO_Thomas.png'},
  catherine:{t:'perso',src:'bible',nm:'Catherine',ds:'Cheffe de chantier, ~47 ans',img:'REF_PERSO_Catherine.png'},
  etienne:{t:'perso',src:'bible',nm:'Étienne',ds:'Archiviste, ~53 ans',img:'REF_PERSO_Etienne.png'},
  gardien:{t:'perso',src:'atelier',nm:'Le Gardien des relais',ds:'Exemple — fiche Atelier',img:null},
  z_plage:{t:'lieu',src:'bible',nm:'Grève de galets noirs',ds:'Île 01 · zone 1',img:'REF_DECOR_PlageGaletsNoirs.png'},
  z_poteau:{t:'lieu',src:'bible',nm:'Rivage au poteau de brume',ds:'Île 01 · zone 2',img:'REF_DECOR_RivagePoteauBrume.png'},
  z_pente:{t:'lieu',src:'bible',nm:'Versant aux isolateurs',ds:'Île 01 · zone 3',img:'REF_DECOR_PenteIsolateurs.png'},
  z_sommet:{t:'lieu',src:'atelier',nm:'Sommet de la lueur',ds:'Exemple — zone Atelier',img:null},
  o_verre:{t:'objet',src:'bible',nm:'Verre cathodique ambré',ds:'Glossaire · Ép. 01',img:null},
  o_lueur:{t:'objet',src:'bible',nm:'Lueur ambrée',ds:'Glossaire · Ép. 01',img:null},
  o_isol:{t:'objet',src:'bible',nm:'Isolateurs & conduite de plomb',ds:'Glossaire · Ép. 01',img:null},
  o_poteau:{t:'objet',src:'bible',nm:"Poteau d'amarrage",ds:'Glossaire · Ép. 01',img:null},
  o_disk:{t:'objet',src:'bible',nm:'Disquette de résurrection',ds:'Lore Lock',img:null},
  o_lanterne:{t:'objet',src:'atelier',nm:'Lanterne-relais',ds:'Exemple — objet Atelier',img:null}
};
const TYPE_LBL = {perso:'Personnages', lieu:'Lieux & zones', objet:'Objets'};
const TYPE_ICO = {perso:'users', lieu:'island', objet:'disk'};

const ISLES = [
  {id:'ile01', nm:'Île 01', sub:'Grève des Galets Noirs', src:'bible', x:520, y:560, r:95, seed:3, img:'REF_DECOR_PlageGaletsNoirs.png', statut:'Visitée',
   txt:"Rétropunk côtier froid et silencieux ; brume grise immobile, ni vent, ni marée, ni oiseaux. Sous les galets : mâchefer, câbles coaxiaux et verre cathodique."},
  {id:'ile02', nm:'Île 02', sub:'Le Relais des Lanternes', src:'atelier', x:1080, y:330, r:80, seed:8, img:null, statut:'À venir',
   txt:"(Exemple) Une île hérissée de pylônes où chaque lanterne répète un fragment de message."},
  {id:'ile03', nm:'Île ?', sub:'Sans nom', src:'atelier', x:1300, y:720, r:60, seed:13, img:null, statut:'À venir', fog:true,
   txt:"(Exemple) Silhouette aperçue dans la brume."}
];

const SIT = {ile:{l:'Sur l’île',i:'island'}, depart:{l:'Départ',i:'sail'}, pleine:{l:'Pleine mer',i:'wave'}, approche:{l:'Approche',i:'scope'}, accostage:{l:'Accostage',i:'anchor'}};
const STATUTS = {idee:'Idée', ecriture:'En écriture', pret:'Prêt vidéo', produit:'Produit'};

const CH = [
  {id:'c1', titre:'Le Réveil sur la Plage de Galets Noirs', date:'Jour 1 — aube grise', sit:'ile', ile:'ile01', statut:'produit', img:'REF_DECOR_PlageGaletsNoirs.png',
   syn:'Six inconnus se réveillent sur une grève morte et décident de remonter la file d’isolateurs.',
   el:['marc','claire','helene','thomas','catherine','etienne','z_plage','z_poteau','z_pente','o_verre','o_isol'], scenes:[
     {id:'s1-1', titre:'Le réveil de Marc', img:'REF_DECOR_PlageGaletsNoirs.png', el:['marc','claire','z_plage']},
     {id:'s1-2', titre:'Le poteau dans la brume', img:'REF_DECOR_RivagePoteauBrume.png', el:['marc','claire','helene','thomas','catherine','etienne','z_poteau','o_poteau']},
     {id:'s1-3', titre:'La file d’isolateurs', img:'REF_DECOR_PenteIsolateurs.png', el:['marc','claire','helene','thomas','catherine','etienne','z_pente','o_isol']}]},
  {id:'c2', titre:'La Lueur au sommet', date:'Jour 1 — midi blanc', sit:'ile', ile:'ile01', statut:'ecriture', img:'REF_DECOR_PenteIsolateurs.png',
   syn:'L’ascension vers la lueur ambrée force chacun à dire qui il était.',
   el:['marc','claire','helene','thomas','catherine','etienne','z_pente','z_sommet','o_lueur','o_isol'], scenes:[
     {id:'s2-1', titre:'Présentations sur le versant', img:'REF_DECOR_PenteIsolateurs.png', el:['helene','thomas','catherine','marc','claire','etienne','z_pente','o_isol'], inh:true},
     {id:'s2-2', titre:'Le câble de plomb', img:null, el:['thomas','catherine','z_pente','o_isol'], inh:true},
     {id:'s2-3', titre:'La source de la lueur', img:null, el:['marc','claire','helene','thomas','catherine','etienne','z_sommet','o_lueur'], inh:true}]},
  {id:'c3', titre:'Premier départ', date:'Jour 2 — ?', sit:'depart', ile:'ile01', statut:'idee', img:null, syn:'(Exemple) Le groupe quitte l’île 01.', el:['marc','claire','helene','thomas','catherine','etienne'], scenes:[], pos:{x:700,y:470}},
  {id:'c4', titre:'Le silence du large', date:'Jour 3', sit:'pleine', ile:null, statut:'idee', img:null, syn:'(Exemple) Une journée entière sans terre en vue.', el:['marc','claire','helene','thomas','catherine','etienne'], scenes:[], pos:{x:840,y:330}},
  {id:'c5', titre:'Les lanternes à l’horizon', date:'Jour 4 — crépuscule', sit:'approche', ile:'ile02', statut:'idee', img:null, syn:'(Exemple) Le Relais des Lanternes se dessine.', el:['marc','claire','helene','thomas','catherine','etienne','o_lanterne'], scenes:[], pos:{x:965,y:345}},
  {id:'c6', titre:'Retour à la grève', date:'Jour 9', sit:'ile', ile:'ile01', statut:'idee', img:null, syn:'(Exemple) Ils reviennent sur l’île 01 : quelque chose a changé.', el:['marc','claire','etienne'], scenes:[]}
];
const CH_ON_ILE02 = {id:'c5b'}; // réservé

const TEXT_C2 = `<p>La pente ne finissait pas. Les isolateurs se succédaient comme des vertèbres, blancs et fêlés, et le câble de plomb les reliait avec une patience de chose morte.</p>
<p>Hélène s'arrêta la première. Elle regarda ses mains, la farine encore prise dans les plis de la laine.</p>
<span class="dl"><b>HÉLÈNE</b>Hélène. Boulangère. Enfin… je l'étais encore ce matin, je crois.</span>
<span class="dl"><b>THOMAS</b>Thomas. Je retourne la terre. Ici, y'a que du fer dessous.</span>
<p>Catherine, elle, ne regardait personne. Elle comptait les isolateurs.</p>`;

const IDEAS = {
  suite:["Au sommet, la lueur ambrée provient d’un vieux relais dont l’écran CRT n’affiche qu’un mot clignotant : AMARRAGE.",
    "Catherine trace sur un galet le plan des isolateurs : ce n’est pas un chemin, c’est le schéma d’un circuit.",
    "Étienne remarque que les fêlures des isolateurs se répètent selon un motif — un code, peut-être le premier message du réseau.",
    "Hélène sent une odeur de pain chaud près du sommet. Souvenir, hallucination ou appât du réseau ?"],
  etsi:["Et si la brume reculait d’un pas chaque fois que l’un d’eux disait une vérité sur sa vie d’avant ?",
    "Et si l’un des six n’avait aucun souvenir de son extraction — et le cachait ?",
    "Et si la lueur réagissait aux voix, s’intensifiant quand le groupe parle à l’unisson ?"],
  retour:["La lueur ne les attend pas : elle s’éloigne à mesure qu’ils montent, comme un horizon.",
    "Le câble de plomb ne mène pas à la lueur : il en part. Elle alimente l’île, pas l’inverse.",
    "Arrivés au sommet, ils découvrent la grève en contrebas… et six silhouettes qui s’y réveillent encore."]
};
const LINES = [
  ['HÉLÈNE',"Hélène. Boulangère. Enfin… je l'étais encore ce matin, je crois."],
  ['THOMAS',"Thomas. Je retourne la terre. Ici, y'a que du fer dessous."],
  ['CATHERINE',"Catherine, cheffe de chantier. Et ce câble-là, quelqu'un l'a posé avec méthode."],
  ['CLAIRE',"Vous voyez ? On est déjà une équipe. Perdue, mais une équipe."],
  ['ÉTIENNE',"Six métiers, six raisons d'avoir été choisis. Rien n'est rangé au hasard."],
  ['MARC',"Ou alors on était juste au mauvais endroit au mauvais moment."],
  ['THOMAS',"Choisis ou pas, faudra bien marcher."],
  ['HÉLÈNE',"Quand on sera là-haut, je veux savoir qui a éteint ma radio."]
];
const TASKS_DEF = ['Synopsis du chapitre en une phrase','Escale et zones définies','Personnages présents et leur état (vivant / 💾)',
  'Rappels de continuité du chapitre précédent traités','Scènes découpées (titre + intention)','Dialogues rédigés',
  'Nouveaux éléments hors Bible listés','Références visuelles manquantes identifiées','Ouverture accrocheuse (< 10 s)',
  'Nouvelles voix à caster ?','Ambiance sonore / thème musical envisagés','Statut « Prêt vidéo » + export du brief'];

const S = {view:'carte', ch:'c2', sc:'s2-1', isle:null, tf:{x:0,y:0,k:1}, adding:false, route:true, fog:true,
  mode:'suite', ideas:[], kept:[{tag:'Pistes',txt:"Hélène, Thomas et Catherine doivent se présenter à l’écran (rappel de continuité de l’Ép. 01)."}],
  lines:[], tasks:{c2:new Set([0,1,2,3,4])}, gtasks:[{t:'Imaginer l’arrivée du bateau',d:false},{t:'Nommer l’île 03',d:false},{t:'Relire le chapitre 1 dans la Bible',d:true}],
  tasksTab:'chap', bibleRead:null, cost:0.41, cntIdea:0};

/* ---------- Utilitaires ---------- */
const chap = id => CH.find(c => c.id === id);
const scene = id => CH.flatMap(c => c.scenes).find(s => s.id === id);
const isle = id => ISLES.find(i => i.id === id);
const imgUrl = f => f ? `${A}${f}` : '';
const chipAv = e => e.img ? `<img src="${imgUrl(e.img)}" alt="">` : `<span class="av">${ico(TYPE_ICO[e.t])}</span>`;
function toast(m){ const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200); }
function saved(){ const s = $('#save'); s.classList.add('saving'); s.lastElementChild.textContent = 'Sauvegarde…'; clearTimeout(s._h); s._h = setTimeout(() => { s.classList.remove('saving'); s.lastElementChild.textContent = 'Sauvegardé'; }, 700); }
function escHTML(s){ return s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function escaleLabel(c){ const s = SIT[c.sit]; const i = c.ile ? isle(c.ile) : null; return `${ico(s.i)}<span>${c.sit==='ile' ? (i ? i.nm+' — '+i.sub : '') : s.l + (i ? ' · '+i.nm : '')}</span>`; }
function bandClass(c){ if (c.sit !== 'ile') return 'band-mer'; return c.ile === 'ile01' ? 'band-ile' : 'band-ile2'; }
function statusPill(st){ return `<span class="status st-${st}">${STATUTS[st]}</span>`; }

/* ---------- Navigation ---------- */
function go(view, opts = {}){
  Object.assign(S, opts); S.view = view;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.view === view || (view==='chapitre'||view==='scene') && t.dataset.view==='timeline'));
  history.replaceState(null, '', '#' + view + (document.body.classList.contains('bible-open') ? '?bible' : ''));
  render();
  $('#main').scrollTop = 0;
}
function crumbs(parts){ return `<div class="crumbs">${parts.map((p,i) => (i ? '<span class="sep">›</span>' : '') + (p.a ? `<a data-action="${p.a}" ${p.d||''}>${p.l}</a>` : `<span>${p.l}</span>`)).join('')}</div>`; }
function render(){
  const m = $('#main');
  m.innerHTML = ({carte:vCarte, timeline:vTimeline, chapitre:vChapitre, scene:vScene, tableau:vTableau})[S.view]();
  hydrateIcons(m);
  if (S.view === 'carte') initMap();
  if (S.view === 'tableau') initBoard();
}

/* ---------- Vue : Carte de l'archipel ---------- */
function rng(seed){ let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function blob(cx, cy, r, seed, n = 12){
  const R = rng(seed), p = [];
  for (let i = 0; i < n; i++){ const a = i / n * Math.PI * 2, rr = r * (.72 + .45 * R()); p.push([cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr * .85]); }
  let d = '';
  for (let i = 0; i < n; i++){ const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += (i ? ' Q' : 'M' + ((p[n-1][0]+a[0])/2) + ' ' + ((p[n-1][1]+a[1])/2) + ' Q') + `${a[0]} ${a[1]} ${m[0]} ${m[1]}`; }
  return d + 'Z';
}
function chPos(c){ if (c.pos) return c.pos; const i = isle(c.ile); return {x:i.x, y:i.y}; }
function routePath(pts){
  if (pts.length < 2) return '';
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++){
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = {x:p1.x + (p2.x - p0.x) / 6, y:p1.y + (p2.y - p0.y) / 6}, c2 = {x:p2.x - (p3.x - p1.x) / 6, y:p2.y - (p3.y - p1.y) / 6};
    d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p2.x} ${p2.y}`;
  }
  return d;
}
function vCarte(){
  const pts = CH.map(c => { const p = chPos(c); return c.sit === 'ile' && c.id === 'c6' ? {x:p.x - 40, y:p.y + 70} : (c.sit==='ile' && c.id==='c2' ? {x:p.x+60,y:p.y-50} : p); });
  // retour c6 : boucle depuis c5 vers l'île 01
  const doneIdx = CH.findIndex(c => c.statut !== 'produit');
  const isles = ISLES.map(i => {
    const fog = i.fog && S.fog;
    return `<g class="isle ${fog ? 'fog' : ''} ${S.isle === i.id ? 'sel' : ''}" data-isle="${i.id}" transform="translate(0 0)">
      <path class="shape" d="${blob(i.x, i.y, i.r, i.seed)}"/>
      <path d="${blob(i.x - 6, i.y - 4, i.r * .55, i.seed + 4, 9)}" fill="rgba(229,152,56,.06)" stroke="rgba(142,155,151,.35)" stroke-width="1"/>
      ${i.src === 'bible' ? `<circle cx="${i.x}" cy="${i.y - i.r * .2}" r="5" fill="#E59838" filter="url(#glow)"><animate attributeName="opacity" values="1;.35;1" dur="3s" repeatCount="indefinite"/></circle>` : ''}
      <text class="name" x="${i.x}" y="${i.y + i.r + 26}" text-anchor="middle">${i.nm.toUpperCase()}</text>
      <text class="sub" x="${i.x}" y="${i.y + i.r + 46}" text-anchor="middle">${i.sub}</text>
      ${fog ? `<ellipse class="fogcloud" cx="${i.x}" cy="${i.y}" rx="${i.r * 2}" ry="${i.r}"/>` : ''}
    </g>`;
  }).join('');
  const beacons = CH.filter(c => c.sit !== 'ile').map(c => { const p = chPos(c); return `<g class="beacon" data-ch="${c.id}">
      <circle cx="${p.x}" cy="${p.y}" r="14"/><g transform="translate(${p.x - 8} ${p.y - 8}) scale(.67)" stroke="#E59838" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICO[SIT[c.sit].i]}</g>
      <text class="bl" x="${p.x}" y="${p.y + 32}" text-anchor="middle">Ch.${CH.indexOf(c) + 1} · ${SIT[c.sit].l}</text></g>`; }).join('');
  const done = pts.slice(0, Math.max(doneIdx, 1) + 1);
  return `<div class="map-wrap">
    <svg id="map" role="img" aria-label="Carte de l'archipel">
      <defs>
        <radialGradient id="sea" cx="45%" cy="45%" r="75%"><stop offset="0" stop-color="#2a3d36"/><stop offset=".6" stop-color="#1d2b26"/><stop offset="1" stop-color="#121a17"/></radialGradient>
        <radialGradient id="landGrad" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#5a4a3b"/><stop offset=".55" stop-color="#4A3728"/><stop offset="1" stop-color="#2f3b35"/></radialGradient>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="rgba(155,183,196,.07)" stroke-width="1"/><circle cx="0" cy="0" r="1.5" fill="rgba(229,152,56,.18)"/></pattern>
        <pattern id="waves" width="120" height="40" patternUnits="userSpaceOnUse"><path d="M0 20c15-8 30-8 45 0s30 8 45 0" fill="none" stroke="rgba(155,183,196,.05)" stroke-width="1.2"/></pattern>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="blur"><feGaussianBlur stdDeviation="28"/></filter>
      </defs>
      <rect x="-5000" y="-5000" width="10000" height="10000" fill="url(#sea)"/>
      <g id="world">
        <rect x="-2000" y="-2000" width="5600" height="4400" fill="url(#waves)"/>
        <rect x="-2000" y="-2000" width="5600" height="4400" fill="url(#grid)"/>
        <g opacity=".5" transform="translate(1450 150)" stroke="#8C533E" fill="none" stroke-width="1.5"><circle r="58"/><circle r="44" stroke-dasharray="2 6"/><path d="M0-80 8 0 0 80-8 0zM-80 0 0-8 80 0 0 8z" fill="rgba(140,83,62,.25)"/><text y="-90" text-anchor="middle" fill="#8C533E" stroke="none" font-family="IBM Plex Mono, monospace" font-size="14">N</text></g>
        ${S.route ? `<path class="route route-done" d="${routePath(done)}"/><path class="route" d="${routePath(pts)}"/>` : ''}
        ${isles}
        ${S.route ? beacons : ''}
        <ellipse class="fogcloud" cx="300" cy="200" rx="380" ry="120"/><ellipse class="fogcloud b" cx="1200" cy="900" rx="460" ry="140"/><ellipse class="fogcloud" cx="1500" cy="500" rx="300" ry="110"/>
      </g>
    </svg>
    <div class="map-tools">
      <div class="toolcard"><h3>L’Archipel</h3>
        <button class="btn" data-action="addIsle" style="width:100%;justify-content:center">${ico('plus')} Placer une île</button>
        <div style="height:10px"></div>
        <label class="toggle"><input type="checkbox" data-action="tRoute" ${S.route ? 'checked' : ''}> Trajet du Chasse-Brume</label>
        <label class="toggle"><input type="checkbox" data-action="tFog" ${S.fog ? 'checked' : ''}> Brouillard (îles non visitées)</label>
      </div>
      <div class="toolcard legend">
        <span><svg width="26" height="6"><path d="M0 3h26" stroke="#E59838" stroke-width="2.5" opacity=".55"/></svg> Trajet écrit (produit)</span>
        <span><svg width="26" height="6"><path d="M0 3h26" stroke="#E59838" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/></svg> Trajet en projet</span>
        <span>${ico('wave')} Chapitre en mer</span>
        <span style="color:var(--bleu)">● Île de la Bible</span><span style="color:var(--ambre)">● Île de l’Atelier</span>
      </div>
    </div>
    <div class="zoom"><button class="icon-btn toolcard" data-action="zin" title="Zoom avant">${ico('plus')}</button><button class="icon-btn toolcard" data-action="zout" title="Zoom arrière">${ico('minus')}</button></div>
    <div class="hint">${S.adding ? 'Cliquez sur la mer pour placer la nouvelle île · Échap pour annuler' : 'Glisser pour naviguer · molette pour zoomer · cliquer une île ou une balise · glisser une île pour la déplacer'}</div>
    ${S.isle ? islePanel(isle(S.isle)) : ''}
  </div>`;
}
function islePanel(i){
  const visits = CH.filter(c => c.ile === i.id);
  const nV = visits.filter(c => c.sit === 'ile').length;
  const statut = nV > 1 ? 'Revisitée' : i.statut;
  return `<div class="isle-panel" role="dialog" aria-label="${i.nm}">
    <div class="cover ${i.img ? '' : 'empty'}" ${i.img ? `style="background-image:url(${imgUrl(i.img)})"` : 'data-action="fakeImg"'}>${i.img ? '' : ico('image') + ' Associer une image'}
      <button class="icon-btn close" data-action="closeIsle" title="Fermer">${ico('x')}</button></div>
    <div class="body">
      <div><span class="label">${i.src === 'bible' ? 'Escale de la Bible · lecture seule' : 'Escale de l’Atelier'}</span>
        <h2 class="h-title" style="font-size:28px" ${i.src === 'atelier' ? 'contenteditable="true" data-save' : ''}>${i.nm} — ${i.sub}</h2></div>
      <div class="row"><span class="status ${statut === 'À venir' ? 'st-idee' : 'st-produit'}">${statut}</span><span class="muted">${visits.length} chapitre(s) lié(s)</span></div>
      <textarea class="textarea" data-save ${i.src === 'bible' ? 'readonly' : ''}>${i.txt}</textarea>
      <div><div class="group-l">Visites & chapitres</div><div style="display:grid;gap:8px">
        ${visits.map(c => `<div class="visit" data-action="openCh" data-ch="${c.id}"><span class="n">${CH.indexOf(c) + 1}</span><div><div class="serif" style="font-size:16px">${c.titre}</div><div class="escale">${escaleLabel(c)}</div></div><span style="margin-left:auto">${statusPill(c.statut)}</span></div>`).join('') || '<div class="muted">Aucun chapitre pour l’instant.</div>'}
      </div></div>
      ${nV > 1 ? `<div><div class="group-l">Ce qui a changé depuis la dernière visite</div><textarea class="textarea" data-save placeholder="Ex. : la brume s’est levée, le poteau a disparu…">(Exemple) Le poteau d’amarrage est couvert de givre ambré.</textarea></div>` : ''}
      <div class="row"><button class="btn" data-action="newChHere" data-isle="${i.id}">${ico('plus')} Chapitre sur cette île</button>
      ${i.src === 'bible' ? `<button class="btn-ghost" data-action="bibleOpen" data-ref="ile01">${ico('book')} Fiche Bible</button>` : `<button class="btn-ghost" data-action="aiIsle">${ico('spark')} Imaginer cette île</button>`}</div>
    </div></div>`;
}
function initMap(){
  const svg = $('#map'), world = $('#world');
  const apply = () => world.setAttribute('transform', `translate(${S.tf.x} ${S.tf.y}) scale(${S.tf.k})`);
  if (!S._fitted){ const w = svg.clientWidth, h = svg.clientHeight; S.tf.k = Math.min(w / 1650, h / 1000); S.tf.x = (w - 1650 * S.tf.k) / 2 + 40; S.tf.y = (h - 1000 * S.tf.k) / 2; S._fitted = true; }
  apply();
  svg.classList.toggle('adding', S.adding);
  const toWorld = (cx, cy) => { const r = svg.getBoundingClientRect(); return {x:(cx - r.left - S.tf.x) / S.tf.k, y:(cy - r.top - S.tf.y) / S.tf.k}; };
  svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, f = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    const k = Math.min(3, Math.max(.35, S.tf.k * f)); S.tf.x = mx - (mx - S.tf.x) * k / S.tf.k; S.tf.y = my - (my - S.tf.y) * k / S.tf.k; S.tf.k = k; apply(); }, {passive:false});
  let drag = null;
  svg.addEventListener('pointerdown', e => {
    const g = e.target.closest('.isle'), b = e.target.closest('.beacon');
    if (S.adding){ const p = toWorld(e.clientX, e.clientY); const n = ISLES.length + 1;
      ISLES.push({id:'ile' + Date.now(), nm:'Île ' + String(n).padStart(2, '0'), sub:'Nouvelle île', src:'atelier', x:p.x, y:p.y, r:65, seed:n * 7, img:null, statut:'À venir', txt:''});
      S.adding = false; S.isle = ISLES[ISLES.length - 1].id; saved(); toast('Île placée — nommez-la dans le panneau'); render(); return; }
    drag = {x:e.clientX, y:e.clientY, tx:S.tf.x, ty:S.tf.y, isle:g ? isle(g.dataset.isle) : null, beacon:b, moved:false};
    if (drag.isle){ drag.ox = drag.isle.x; drag.oy = drag.isle.y; }
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (!drag.moved) return;
    if (drag.isle){ drag.isle.x = drag.ox + dx / S.tf.k; drag.isle.y = drag.oy + dy / S.tf.k; const g = svg.querySelector(`[data-isle="${drag.isle.id}"]`); g.setAttribute('transform', `translate(${dx / S.tf.k} ${dy / S.tf.k})`); }
    else { svg.classList.add('panning'); S.tf.x = drag.tx + dx; S.tf.y = drag.ty + dy; apply(); }
  });
  svg.addEventListener('pointerup', () => {
    if (!drag) return; svg.classList.remove('panning');
    if (!drag.moved){ if (drag.isle){ S.isle = drag.isle.id; render(); } else if (drag.beacon){ go('chapitre', {ch:drag.beacon.dataset.ch}); } }
    else if (drag.isle){ saved(); render(); }
    drag = null;
  });
}

/* ---------- Vue : Timeline ---------- */
function vTimeline(){
  const cols = CH.map((c, idx) => {
    const persos = c.el.filter(e => EL[e].t === 'perso').slice(0, 6);
    return `<div class="ch-col">
      <div class="ch-band ${bandClass(c)}"><span class="ch-dot"></span>${escaleLabel(c)}</div>
      <article class="ch-card" draggable="true" data-drag-ch="${c.id}" data-action="openCh" data-ch="${c.id}" tabindex="0">
        <div class="img ${c.img ? '' : 'empty'}" ${c.img ? `style="background-image:url(${imgUrl(c.img)})"` : ''}>${c.img ? '' : ico('image')}<span class="num">${idx + 1}</span></div>
        <div class="c-body"><h3>${c.titre}</h3><div class="muted serif" style="font-style:italic;font-size:15px">${c.date}</div>
          <div class="meta">${statusPill(c.statut)}<div class="persos">${persos.map(p => `<img src="${imgUrl(EL[p].img)}" alt="${EL[p].nm}" title="${EL[p].nm}">`).join('')}</div></div>
          <div class="muted" style="font-size:11px">${c.scenes.length} scène(s)</div></div>
      </article></div>${idx < CH.length - 1 ? `<button class="insert" data-action="newCh" data-at="${idx + 1}" title="Insérer un chapitre ici">${ico('plus')}</button>` : ''}`;
  }).join('');
  return `${crumbs([{l:'Archipel', a:'go', d:'data-view="carte"'}, {l:'Timeline'}])}
    <div class="tl-head"><div><span class="label">Fil chronologique de l’histoire</span><h1 class="h-title">Le voyage du Chasse-Brume</h1></div>
      <div class="row"><div class="tl-filters"><span class="chip">${ico('island')} Île 01</span><span class="chip">${ico('island')} Île 02</span><span class="chip">${ico('wave')} En mer</span></div>
      <button class="btn" data-action="newCh" data-at="${CH.length}">${ico('plus')} Nouveau chapitre</button></div></div>
    <div class="track" id="track">${cols}<button class="insert" data-action="newCh" data-at="${CH.length}" title="Ajouter à la fin" style="margin-top:110px">${ico('plus')}</button></div>`;
}

/* ---------- Vue : Chapitre ---------- */
function elementsBlock(ids, ctx, inheritedFrom){
  const groups = ['perso', 'lieu', 'objet'].map(t => {
    const list = ids.filter(id => EL[id].t === t);
    return `<div class="group-l">${TYPE_LBL[t]}</div><div class="chips">${list.map(id => { const e = EL[id];
      return `<span class="chip ${e.src}">${chipAv(e)}<span>${e.nm}</span><span class="src">${e.src}</span>${inheritedFrom && inheritedFrom.includes(id) ? '<span class="herite">hérité</span>' : ''}<button class="x" data-action="rmEl" data-ctx="${ctx}" data-el="${id}" title="Retirer">${ico('x')}</button></span>`; }).join('')}
      <span class="chip add" data-action="addEl" data-ctx="${ctx}" data-type="${t}">${ico('plus')} Ajouter</span></div>`;
  }).join('');
  return `<div class="dropzone" data-drop="${ctx}">${groups}<div class="muted" style="font-size:11px;margin-top:10px">Astuce : glissez un élément depuis le panneau Bible ${ico('book')} pour le relier.</div></div>`;
}
function copilotPanel(ctxLabel){
  const modes = [['suite','Pistes pour la suite'], ['etsi','Et si… ?'], ['retour','Retournement']];
  return `<div class="copilot" style="display:grid;gap:12px">
    <h3>${ico('spark')} Copilote</h3>
    <div class="muted" style="font-size:11px">Contexte injecté : Bible + chapitres 1→${CH.indexOf(chap(S.ch))} + ${ctxLabel}</div>
    <div class="modes">${modes.map(([k, l]) => `<button class="mode ${S.mode === k ? 'on' : ''}" data-action="mode" data-mode="${k}">${l}</button>`).join('')}</div>
    <div class="slider"><span>Léger</span><input type="range" min="0" max="10" value="6" aria-label="Ton"><span>Lourd</span></div>
    <button class="btn" data-action="gen" style="justify-content:center">${ico('spark')} Générer 3 idées</button>
    <div id="ideas" style="display:grid;gap:10px">${S.ideas.map(ideaCard).join('')}</div>
    <div><div class="group-l">${ico('pin')} Idées gardées (${S.kept.length})</div><div id="kept" style="display:grid;gap:10px">${S.kept.map((k, i) => `<div class="idea kept"><span class="tag">${k.tag}</span>${k.txt}<div class="acts"><button class="icon-btn" data-action="keptToText" data-i="${i}" title="Insérer dans le texte">${ico('text')}</button><button class="icon-btn" data-action="unkeep" data-i="${i}" title="Retirer">${ico('trash')}</button></div></div>`).join('')}</div></div>
    <div class="cost"><span>Dernier appel ≈ 0,002 €</span><span>Novembre : ${S.cost.toFixed(2).replace('.', ',')} € / 8,99 €</span></div>
  </div>`;
}
function ideaCard(it, i){
  if (it.loading) return `<div class="idea loading"></div>`;
  return `<div class="idea"><span class="tag">${it.tag}</span>${it.txt}<div class="acts">
    <button class="icon-btn" data-action="keep" data-i="${i}" title="Garder">${ico('pin')}</button>
    <button class="icon-btn" data-action="variant" data-i="${i}" title="Décliner en variante">${ico('refresh')}</button>
    <button class="icon-btn" data-action="drop" data-i="${i}" title="Rejeter">${ico('trash')}</button></div></div>`;
}
function vChapitre(){
  const c = chap(S.ch), idx = CH.indexOf(c), i = c.ile ? isle(c.ile) : null;
  const done = S.tasks[c.id] || new Set();
  return `${crumbs([{l:'Archipel', a:'go', d:'data-view="carte"'}, i ? {l:i.nm, a:'openIsle', d:`data-isle="${i.id}"`} : {l:'En mer'}, {l:'Ch. ' + (idx + 1)}])}
  <div class="page"><div class="content">
    <div class="hero">
      <div class="cover" style="${c.img ? `background-image:url(${imgUrl(c.img)})` : 'background:linear-gradient(135deg,#26332d,#1d2723)'}" data-action="fakeImg"><span class="chg">${ico('image')} Changer l’image</span></div>
      <div class="fields">
        <span class="label">Chapitre ${idx + 1}</span>
        <h1 class="h-title" contenteditable="true" data-save spellcheck="false">${c.titre}</h1>
        <div class="row">
          <span class="field">🗓 <b contenteditable="true" data-save>${c.date}</b></span>
          <select class="field" data-action="sit" aria-label="Escale">${Object.entries(SIT).map(([k, v]) => `<option value="${k}" ${c.sit === k ? 'selected' : ''}>${v.l}</option>`).join('')}</select>
          <select class="field" aria-label="Île">${['<option value="">— île —</option>'].concat(ISLES.map(x => `<option ${c.ile === x.id ? 'selected' : ''}>${x.nm} — ${x.sub}</option>`)).join('')}</select>
          <select class="field" data-action="statut" aria-label="Statut">${Object.entries(STATUTS).map(([k, v]) => `<option value="${k}" ${c.statut === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
        </div>
        <div class="synopsis" contenteditable="true" data-save>${c.syn}</div>
      </div>
    </div>

    <div class="block"><div class="block-h"><h2>Texte du chapitre</h2><button class="btn sec" data-action="openText">${ico('text')} Ouvrir l’éditeur</button></div>
      <div class="text-preview" data-action="openText"><button class="icon-btn open">${ico('text')}</button>${c.id === 'c2' ? 'La pente ne finissait pas. Les isolateurs se succédaient comme des vertèbres, blancs et fêlés, et le câble de plomb les reliait avec une patience de chose morte…' : '<span class="muted">Cliquez pour commencer à écrire…</span>'}</div></div>

    <div class="block"><div class="block-h"><h2>Scènes</h2><span class="muted">Glisser pour réordonner · une nouvelle scène hérite des éléments du chapitre</span></div>
      <div class="scenes">${c.scenes.map((s, k) => `<div class="sc-card" data-action="openSc" data-sc="${s.id}"><span class="ord">Scène ${k + 1}</span>
        <div class="img ${s.img ? '' : 'empty'}" ${s.img ? `style="background-image:url(${imgUrl(s.img)})"` : ''}></div>
        <div class="s-body"><h4>${s.titre}</h4><div class="persos" style="display:flex">${s.el.filter(e => EL[e].t === 'perso').map(p => `<img src="${imgUrl(EL[p].img)}" title="${EL[p].nm}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;object-position:top;margin-right:-5px;border:2px solid var(--panel)">`).join('')}</div></div></div>`).join('')}
        <button class="sc-new" data-action="newSc">${ico('plus')}<span>Nouvelle scène</span><span style="font-size:10px">hérite de ${c.el.length} éléments</span></button></div></div>

    <div class="block"><div class="block-h"><h2>Éléments liés</h2><span class="muted">Bible = lecture seule · Atelier = vos créations</span></div>${elementsBlock(c.el, 'ch')}</div>

    <div class="block"><div class="block-h"><h2>Check-list « Nouveau chapitre vidéo »</h2><span class="muted">${done.size}/${TASKS_DEF.length}</span></div>
      <div class="progress" style="margin-bottom:10px"><div style="width:${done.size / TASKS_DEF.length * 100}%"></div></div>
      <div class="task-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:2px 16px">${TASKS_DEF.map((t, k) => `<div class="task ${done.has(k) ? 'done' : ''}" data-action="task" data-k="${k}"><span class="box">${done.has(k) ? ico('check') : ''}</span>${t}</div>`).join('')}</div>
      <div class="row" style="margin-top:16px"><button class="btn" data-action="export">${ico('export')} Exporter vers la vidéo</button><span class="muted">Génère le brief + le prompt pour @ag-video-orchestrator</span></div></div>
  </div>
  <aside class="side">${copilotPanel('chapitre ' + (idx + 1))}</aside></div>`;
}

/* ---------- Vue : Scène ---------- */
function vScene(){
  const c = CH.find(x => x.scenes.some(s => s.id === S.sc)), s = scene(S.sc), idx = CH.indexOf(c), k = c.scenes.indexOf(s), i = c.ile ? isle(c.ile) : null;
  const persos = s.el.filter(e => EL[e].t === 'perso');
  return `${crumbs([{l:'Archipel', a:'go', d:'data-view="carte"'}, i ? {l:i.nm, a:'openIsle', d:`data-isle="${i.id}"`} : {l:'En mer'}, {l:'Ch. ' + (idx + 1), a:'openCh', d:`data-ch="${c.id}"`}, {l:'Scène ' + (k + 1)}])}
  <div class="page"><div class="content">
    <div class="scene-meta">
      <div class="row" style="justify-content:space-between"><div><span class="label">Chapitre ${idx + 1} · Scène ${k + 1}</span>
        <h1 class="h-title" contenteditable="true" data-save>${s.titre}</h1></div>
        <div class="row"><button class="btn sec" data-action="prevSc" ${k === 0 ? 'disabled' : ''}>‹ Précédente</button><button class="btn sec" data-action="nextSc" ${k === c.scenes.length - 1 ? 'disabled' : ''}>Suivante ›</button><button class="btn-ghost" data-action="focus" title="Mode écriture concentrée (F)">${ico('focus')} Concentré</button></div></div>
      <div class="block" style="margin-top:14px">${elementsBlock(s.el, 'sc', s.inh ? c.el : null)}</div>
    </div>
    <div class="block editor-wrap">
      <div class="toolbar"><button class="icon-btn" title="Gras">${ico('bold')}</button><button class="icon-btn" title="Italique">${ico('italic')}</button><button class="icon-btn" title="Citation">${ico('quote')}</button><button class="icon-btn" title="Liste">${ico('list')}</button><span class="sep"></span><button class="icon-btn" title="Réplique" data-action="addLine">${ico('users')}</button><span class="sep"></span><button class="icon-btn" title="Quitter le mode concentré" data-action="focus">${ico('focus')}</button></div>
      <div class="editor" id="editor" contenteditable="true" data-save>${s.id === 's2-1' ? TEXT_C2 : '<p class="muted">Écrivez la scène ici…</p>'}</div>
    </div>
  </div>
  <aside class="side">
    <div class="copilot" style="display:grid;gap:12px">
      <h3>${ico('users')} Atelier de dialogues</h3>
      <div class="muted" style="font-size:11px">Voix des personnages tirées de leurs fiches Bible</div>
      <div class="chips">${persos.map(p => `<span class="chip bible" style="cursor:pointer">${chipAv(EL[p])}${EL[p].nm}</span>`).join('')}</div>
      <input class="input" value="Ils se présentent enfin, chacun à sa manière" aria-label="Intention de la scène">
      <button class="btn" data-action="genLines" style="justify-content:center">${ico('spark')} Proposer des répliques</button>
      <div id="lines" style="display:grid;gap:8px">${S.lines.map(lineRow).join('')}</div>
      ${S.lines.some(l => l.kept) ? `<button class="btn sec" data-action="insertLines" style="justify-content:center">${ico('text')} Insérer les répliques gardées</button>` : ''}
      <div class="cost"><span>≈ 0,003 € / génération</span><span>Novembre : ${S.cost.toFixed(2).replace('.', ',')} € / 8,99 €</span></div>
    </div>
    <div style="border-top:1px solid var(--line);padding-top:14px">${copilotPanel('scène ' + (k + 1))}</div>
  </aside></div>`;
}
function lineRow(l, i){
  if (l.loading) return `<div class="idea loading" style="height:54px"></div>`;
  return `<div class="line ${l.kept ? 'kept' : ''}"><span class="who">${l.who}</span><span style="display:flex">
    <button class="icon-btn" data-action="keepLine" data-i="${i}" title="Garder">${ico('pin')}</button><button class="icon-btn" data-action="regenLine" data-i="${i}" title="Régénérer">${ico('refresh')}</button><button class="icon-btn" data-action="dropLine" data-i="${i}" title="Supprimer">${ico('trash')}</button></span><span class="say">${l.say}</span></div>`;
}

/* ---------- Vue : Tableau blanc ---------- */
function vTableau(){
  const done = S.tasks.c2 || new Set();
  return `<div class="board-wrap">
    <div class="board" id="board">
      <div class="board-tools">${[['cursor', 'Sélection'], ['pen', 'Crayon'], ['text', 'Texte'], ['note', 'Note'], ['arrow', 'Flèche'], ['image', 'Image'], ['island', 'Fiche lieu'], ['users', 'Fiche personnage']].map(([n, t], k) => `<button class="icon-btn ${k === 0 ? 'on' : ''}" title="${t}" data-action="tool">${ico(n)}</button>`).join('')}
        <span style="width:1px;background:var(--line);margin:4px 6px"></span><div class="seg" style="border:none;padding:0"><button class="on">Global</button><button>Ch. 2</button></div></div>
      <svg class="arrows"><path d="M330 210 C 420 220, 470 280, 520 300"/><path d="M700 380 C 760 420, 780 470, 800 500"/><path d="M300 420 C 300 470, 360 500, 430 520"/></svg>
      <div class="note" style="left:120px;top:110px;--rot:-2deg"><span class="pin"></span>Pourquoi ces six-là ? Leurs métiers sont-ils une clé ?</div>
      <div class="note amber" style="left:520px;top:250px;--rot:1.5deg"><span class="pin"></span>La lueur = un ordinateur ? Lien avec celui du bateau…</div>
      <div class="note blue" style="left:150px;top:320px;--rot:2deg"><span class="pin"></span>Thème : la mélancolie du « monde d’avant », jamais de retour possible.</div>
      <div class="fiche" style="left:800px;top:90px"><div class="img" style="background-image:url(${A}REF_DECOR_PenteIsolateurs.png)"></div><div class="f-body"><span class="label">Fiche lieu · Bible</span><h4>Versant aux isolateurs</h4><span class="muted" style="font-size:11px">Île 01 · zone 3</span></div></div>
      <div class="fiche" style="left:430px;top:500px"><div class="img" style="background-image:url(${A}REF_PERSO_Etienne.png)"></div><div class="f-body"><span class="label">Fiche personnage · Bible</span><h4>Étienne</h4><span class="muted" style="font-size:11px">Le premier à lire les signes</span></div></div>
      <div class="fiche" style="left:800px;top:500px;border-color:var(--ambre)"><div class="img" style="background:repeating-linear-gradient(45deg,#24302b,#24302b 10px,#212b27 10px,#212b27 20px)"></div><div class="f-body"><span class="label" style="color:var(--ambre)">Fiche lieu · Atelier</span><h4>Le Relais des Lanternes</h4><span class="muted" style="font-size:11px">Île 02 (exemple)</span></div></div>
      <div class="board-note">Maquette — en V1, ce tableau sera l’éditeur Excalidraw (dessin libre, formes, flèches, images) · les notes et fiches se déplacent</div>
    </div>
    <aside class="tasks">
      <h3>Tâches</h3>
      <div class="seg"><button class="${S.tasksTab === 'chap' ? 'on' : ''}" data-action="tasksTab" data-t="chap">Chapitre 2</button><button class="${S.tasksTab === 'glob' ? 'on' : ''}" data-action="tasksTab" data-t="glob">Globales</button></div>
      ${S.tasksTab === 'chap' ? `<div class="muted" style="font-size:11px">Check-list type « Nouveau chapitre vidéo » · ${done.size}/${TASKS_DEF.length}</div><div class="progress"><div style="width:${done.size / TASKS_DEF.length * 100}%"></div></div>
        <div>${TASKS_DEF.map((t, k) => `<div class="task ${done.has(k) ? 'done' : ''}" data-action="task" data-k="${k}"><span class="box">${done.has(k) ? ico('check') : ''}</span>${t}</div>`).join('')}</div>`
      : `<div>${S.gtasks.map((t, k) => `<div class="task ${t.d ? 'done' : ''}" data-action="gtask" data-k="${k}"><span class="box">${t.d ? ico('check') : ''}</span>${t.t}</div>`).join('')}</div>
        <input class="input" placeholder="+ Nouvelle tâche (Entrée)" data-action="newTask">`}
    </aside></div>`;
}
function initBoard(){
  document.querySelectorAll('.note,.fiche').forEach(n => {
    n.addEventListener('pointerdown', e => { const sx = e.clientX, sy = e.clientY, ox = n.offsetLeft, oy = n.offsetTop; n.setPointerCapture(e.pointerId); n.style.zIndex = 4;
      const mv = ev => { n.style.left = ox + ev.clientX - sx + 'px'; n.style.top = oy + ev.clientY - sy + 'px'; };
      const up = () => { n.removeEventListener('pointermove', mv); n.removeEventListener('pointerup', up); saved(); };
      n.addEventListener('pointermove', mv); n.addEventListener('pointerup', up); });
  });
}

/* ---------- Panneau Bible ---------- */
const BIBLE_TXT = {
  ile01:{t:'Île 01 — Grève des Galets Noirs', img:'REF_DECOR_PlageGaletsNoirs.png', p:['<b>Atmosphère :</b> rétropunk côtier froid et silencieux ; brume grise immobile avalant l’horizon, absence totale de vent, de marée et d’oiseaux.', 'Sous les galets de basalte noir, aucune terre fertile — uniquement du mâchefer, du fil de fer et des vestiges d’un réseau informatique rétro.', 'Zones : <a>Grève de galets noirs</a> · <a>Rivage au poteau de brume</a> · <a>Versant aux isolateurs</a>']},
  regles:{t:'Règles de l’univers', p:['<b>Lore Lock :</b> un personnage qui meurt lors d’une épreuve se transforme en disquette ; insérée dans l’ordinateur du bateau, elle le ramène à la vie.', '<b>Interdit :</b> aucun retour possible au monde réel.']},
  arcs:{t:'Chronologie — Épisode 01', p:['Six adultes de 42 à 53 ans se réveillent sur l’Île 01 et décident de remonter la file d’isolateurs.', '<b>Rappel Épisode 02 :</b> faire se présenter à l’écran Hélène, Thomas et Catherine.']}
};
function renderBible(){
  const b = $('#bible');
  if (S.bibleRead){
    const e = EL[S.bibleRead], doc = BIBLE_TXT[S.bibleRead];
    const t = doc ? doc.t : e.nm, img = doc ? doc.img : e.img, paras = doc ? doc.p : [`<b>${e.ds}</b>`, 'Extrait de la fiche Bible (aperçu de maquette). Les liens relatifs de la Bible deviennent cliquables, comme dans un wiki.'];
    b.innerHTML = `<div class="bible-in"><div class="b-read"><span class="back" data-action="bibleBack">‹ Retour</span><span class="lock">${ico('book')} Lecture seule</span><h2>${t}</h2>${img ? `<img src="${imgUrl(img)}" alt="">` : ''}${paras.map(p => `<p>${p}</p>`).join('')}</div></div>`;
  } else {
    const sec = t => `<div class="b-sec"><span class="label">${TYPE_LBL[t]}</span>${Object.entries(EL).filter(([, e]) => e.t === t && e.src === 'bible').map(([id, e]) => `<div class="b-item" draggable="true" data-drag-el="${id}" data-action="bibleRead" data-id="${id}">${e.img ? `<img src="${imgUrl(e.img)}" alt="">` : `<span class="av">${ico(TYPE_ICO[t])}</span>`}<div><div class="nm">${e.nm}</div><div class="ds">${e.ds}</div></div><span class="grip">${ico('grip')}</span></div>`).join('')}</div>`;
    b.innerHTML = `<div class="bible-in"><div class="bible-head"><div class="t"><h3>${ico('book')} La Bible</h3><span class="lock">Lecture seule</span></div><input class="input" placeholder="Rechercher dans la Bible…" data-action="bibleSearch"></div>
      <div class="bible-body"><div class="b-sec"><span class="label">Escales & lore</span>
        <div class="b-item" data-action="bibleRead" data-id="ile01"><img src="${A}REF_DECOR_PlageGaletsNoirs.png" alt=""><div><div class="nm">Île 01 — Grève des Galets Noirs</div><div class="ds">3 zones</div></div></div>
        <div class="b-item" data-action="bibleRead" data-id="regles"><span class="av">${ico('book')}</span><div><div class="nm">Règles de l’univers</div><div class="ds">Lore Lock</div></div></div>
        <div class="b-item" data-action="bibleRead" data-id="arcs"><span class="av">${ico('timeline')}</span><div><div class="nm">Chronologie & épisodes</div><div class="ds">Épisode 01</div></div></div></div>
        ${sec('perso')}${sec('lieu')}${sec('objet')}</div></div>`;
  }
  hydrateIcons(b);
}
function toggleBible(force){ const on = document.body.classList.toggle('bible-open', force); $('#bibleBtn').classList.toggle('on', on); if (on) renderBible(); history.replaceState(null, '', '#' + S.view + (on ? '?bible' : '')); }

/* ---------- Palette de commandes ---------- */
function openPalette(){
  const items = [
    ...CH.map((c, i) => ({g:'Chapitres', l:`Ch. ${i + 1} — ${c.titre}`, k:'chapitre', run:() => go('chapitre', {ch:c.id})})),
    ...CH.flatMap(c => c.scenes.map(s => ({g:'Scènes', l:s.titre, k:'scène', run:() => go('scene', {sc:s.id})}))),
    ...ISLES.map(i => ({g:'Escales', l:`${i.nm} — ${i.sub}`, k:'île', run:() => go('carte', {isle:i.id})})),
    ...Object.entries(EL).map(([id, e]) => ({g:'Éléments', l:e.nm, k:e.src, run:() => { toggleBible(true); S.bibleRead = id; renderBible(); }})),
    {g:'Actions', l:'Nouveau chapitre', k:'créer', run:() => addChapter(CH.length)},
    {g:'Actions', l:'Placer une île sur la carte', k:'créer', run:() => { go('carte'); S.adding = true; render(); }},
    {g:'Actions', l:'Ouvrir le tableau blanc', k:'aller', run:() => go('tableau')},
    {g:'Actions', l:'Basculer le panneau Bible', k:'B', run:() => toggleBible()}
  ];
  const ov = $('#overlay'); ov.hidden = false;
  ov.innerHTML = `<div class="modal" role="dialog" aria-label="Palette de commandes"><div class="pal-in">${ico('search')}<input id="palIn" placeholder="Chercher un chapitre, une île, un personnage… ou une action" autocomplete="off"><kbd>Échap</kbd></div><div class="pal-list" id="palList"></div></div>`;
  hydrateIcons(ov);
  let sel = 0, cur = items;
  const draw = () => { let g = ''; $('#palList').innerHTML = cur.slice(0, 40).map((it, i) => (it.g !== g ? `<div class="pal-group">${g = it.g}</div>` : '') + `<div class="pal-item ${i === sel ? 'on' : ''}" data-i="${i}">${it.l}<span class="k">${it.k}</span></div>`).join('') || '<div class="pal-item muted">Aucun résultat — Entrée pour créer une note</div>'; };
  const inp = $('#palIn'); inp.focus(); draw();
  inp.oninput = () => { const q = inp.value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''); cur = items.filter(it => it.l.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').includes(q)); sel = 0; draw(); };
  inp.onkeydown = e => { if (e.key === 'ArrowDown'){ sel = Math.min(sel + 1, cur.length - 1); draw(); e.preventDefault(); } if (e.key === 'ArrowUp'){ sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); } if (e.key === 'Enter' && cur[sel]){ closeOverlay(); cur[sel].run(); } };
  $('#palList').onclick = e => { const it = e.target.closest('[data-i]'); if (it){ closeOverlay(); cur[+it.dataset.i].run(); } };
}
function closeOverlay(){ const ov = $('#overlay'); ov.hidden = true; ov.innerHTML = ''; }

/* ---------- Export vers la vidéo (F23) ---------- */
function openExport(){
  const c = chap(S.ch), idx = CH.indexOf(c) + 1, n = String(idx).padStart(2, '0'), done = (S.tasks[c.id] || new Set()).size;
  const ov = $('#overlay'); ov.hidden = false;
  const prompt = `@ag-video-orchestrator Lance un nouveau projet à partir du brief\n« Atelier_Chasse_Brume_site_Donnees/exports/brief_chapitre_${n}.md ».\nAvant l'Étape 0, challenge-moi : cohérence avec la Bible et les chapitres précédents,\nrythme, faisabilité Flow (paliers, plans face caméra), éléments hors Bible\nà faire valider (${c.el.filter(e => EL[e].src === 'atelier').length}), et risques budgétaires.`;
  ov.innerHTML = `<div class="modal wide" role="dialog" aria-label="Exporter vers la vidéo"><div class="modal-h"><h3>${ico('export')} Exporter « ${c.titre} » vers la vidéo</h3><button class="icon-btn" data-action="close">${ico('x')}</button></div>
  <div class="modal-b">
    <div><div class="group-l">Pré-contrôle</div>
      <div class="${done === TASKS_DEF.length ? 'check-ok' : 'check-warn'}">${done === TASKS_DEF.length ? '✓' : '⚠'} Check-list : ${done}/${TASKS_DEF.length} tâches</div>
      <div class="check-ok">✓ ${c.scenes.length} scènes · ${c.el.filter(e => EL[e].t === 'perso').length} personnages · escale définie</div>
      <div class="check-warn">⚠ ${c.el.filter(e => EL[e].src === 'atelier').length} élément(s) hors Bible à faire valider</div></div>
    <div><div class="group-l">Fichiers écrits sur le Drive</div><pre class="code">Atelier_Chasse_Brume_site_Donnees/exports/brief_chapitre_${n}.md\nAtelier_Chasse_Brume_site_Donnees/exports/chapitre_${n}.json</pre></div>
    <div><div class="group-l">Prompt à coller dans Antigravity</div><pre class="code" id="prompt">${escHTML(prompt)}</pre></div>
    <div class="row" style="justify-content:flex-end"><button class="btn sec" data-action="close">Annuler</button><button class="btn" data-action="copyPrompt">${ico('copy')} Écrire le brief & copier le prompt</button></div>
  </div></div>`;
  hydrateIcons(ov);
}
function openTextModal(){
  const c = chap(S.ch); const ov = $('#overlay'); ov.hidden = false;
  ov.innerHTML = `<div class="modal wide"><div class="modal-h"><h3>${ico('text')} ${c.titre}</h3><div class="row"><button class="btn-ghost" data-action="close">Fermer</button></div></div>
    <div class="modal-b" style="padding:0"><div class="toolbar" style="border-radius:0;border-left:none;border-right:none">${['bold', 'italic', 'quote', 'list'].map(n => `<button class="icon-btn">${ico(n)}</button>`).join('')}</div>
    <div class="editor" contenteditable="true" data-save style="border:none;border-radius:0;min-height:50vh">${c.id === 'c2' ? TEXT_C2 : '<p></p>'}</div></div></div>`;
  hydrateIcons(ov); ov.querySelector('.editor').focus();
}

/* ---------- Actions ---------- */
function addChapter(at){
  const c = {id:'c' + Date.now(), titre:'Nouveau chapitre', date:'—', sit:'ile', ile:'ile02', statut:'idee', img:null, syn:'Une phrase pour résumer le chapitre…', el:['marc', 'claire', 'helene', 'thomas', 'catherine', 'etienne'], scenes:[]};
  CH.splice(at, 0, c); saved(); toast('Chapitre créé — il hérite des personnages et de l’escale'); go('chapitre', {ch:c.id});
}
function generate(kind){
  const pool = IDEAS[S.mode]; const tag = {suite:'Pistes', etsi:'Et si…', retour:'Retournement'}[S.mode];
  S.ideas = [{loading:true}, {loading:true}, {loading:true}]; render();
  setTimeout(() => { S.ideas = [0, 1, 2].map(k => ({tag, txt:pool[(S.cntIdea + k) % pool.length]})); S.cntIdea += 3; S.cost += .002; render(); }, 800);
}
const ACT = {
  go:el => go(el.dataset.view, el.dataset.view === 'carte' ? {} : {}),
  openCh:el => go('chapitre', {ch:el.dataset.ch}),
  openSc:el => go('scene', {sc:el.dataset.sc}),
  openIsle:el => go('carte', {isle:el.dataset.isle}),
  closeIsle:() => { S.isle = null; render(); },
  addIsle:() => { S.adding = true; S.isle = null; render(); },
  tRoute:el => { S.route = el.checked; render(); },
  tFog:el => { S.fog = el.checked; render(); },
  zin:() => { S.tf.k = Math.min(3, S.tf.k * 1.2); render(); },
  zout:() => { S.tf.k = Math.max(.35, S.tf.k / 1.2); render(); },
  newChHere:el => { const c = {id:'c' + Date.now(), titre:'Nouveau chapitre', date:'—', sit:'ile', ile:el.dataset.isle, statut:'idee', img:null, syn:'Une phrase pour résumer le chapitre…', el:['marc', 'claire', 'helene', 'thomas', 'catherine', 'etienne'], scenes:[]}; CH.push(c); saved(); go('chapitre', {ch:c.id}); },
  newCh:el => addChapter(+el.dataset.at),
  newSc:() => { const c = chap(S.ch); const s = {id:'s' + Date.now(), titre:'Nouvelle scène', img:null, el:[...c.el], inh:true}; c.scenes.push(s); saved(); toast(`Scène créée avec les ${c.el.length} éléments du chapitre`); go('scene', {sc:s.id}); },
  prevSc:() => { const c = CH.find(x => x.scenes.some(s => s.id === S.sc)); const k = c.scenes.findIndex(s => s.id === S.sc); go('scene', {sc:c.scenes[k - 1].id}); },
  nextSc:() => { const c = CH.find(x => x.scenes.some(s => s.id === S.sc)); const k = c.scenes.findIndex(s => s.id === S.sc); go('scene', {sc:c.scenes[k + 1].id}); },
  rmEl:el => { const list = el.dataset.ctx === 'ch' ? chap(S.ch).el : scene(S.sc).el; list.splice(list.indexOf(el.dataset.el), 1); saved(); toast(`« ${EL[el.dataset.el].nm} » retiré · Ctrl+Z pour annuler`); render(); },
  addEl:el => { const list = el.dataset.ctx === 'ch' ? chap(S.ch).el : scene(S.sc).el; const cand = Object.keys(EL).find(id => EL[id].t === el.dataset.type && !list.includes(id)); if (cand){ list.push(cand); saved(); toast(`« ${EL[cand].nm} » relié (${EL[cand].src === 'bible' ? 'Bible' : 'Atelier'})`); render(); } else toast('Tous les éléments sont déjà reliés — créez-en un nouveau'); },
  mode:el => { S.mode = el.dataset.mode; render(); },
  gen:() => generate(),
  keep:el => { const it = S.ideas.splice(+el.dataset.i, 1)[0]; S.kept.unshift(it); saved(); toast('Idée gardée'); render(); },
  drop:el => { S.ideas.splice(+el.dataset.i, 1); render(); },
  variant:el => { const i = +el.dataset.i, base = S.ideas[i]; S.ideas[i] = {loading:true}; render(); setTimeout(() => { S.ideas[i] = {tag:base.tag + ' · variante', txt:base.txt.replace(/\.$/, '') + ' — mais personne n’ose le dire à voix haute.'}; S.cost += .001; render(); }, 600); },
  unkeep:el => { S.kept.splice(+el.dataset.i, 1); render(); },
  keptToText:() => toast('Idée insérée en note dans le texte du chapitre'),
  genLines:() => { S.lines = LINES.slice(0, 5).map(() => ({loading:true})); render(); setTimeout(() => { S.lines = LINES.slice(0, 5).map(([who, say]) => ({who, say})); S.cost += .003; render(); }, 900); },
  keepLine:el => { const l = S.lines[+el.dataset.i]; l.kept = !l.kept; render(); },
  regenLine:el => { const i = +el.dataset.i, who = S.lines[i].who; const alt = LINES.filter(([w, s]) => w === who && s !== S.lines[i].say)[0] || LINES[(i + 5) % LINES.length]; S.lines[i] = {loading:true}; render(); setTimeout(() => { S.lines[i] = {who:alt[0], say:alt[1]}; render(); }, 500); },
  dropLine:el => { S.lines.splice(+el.dataset.i, 1); render(); },
  insertLines:() => { const ed = $('#editor'); S.lines.filter(l => l.kept).forEach(l => ed.insertAdjacentHTML('beforeend', `<span class="dl"><b>${l.who}</b>${l.say}</span>`)); S.lines = S.lines.filter(l => !l.kept); saved(); toast('Répliques insérées dans la scène'); const html = ed.innerHTML; render(); $('#editor').innerHTML = html; },
  addLine:() => { $('#editor').insertAdjacentHTML('beforeend', '<span class="dl"><b>PERSONNAGE</b>…</span>'); },
  task:el => { const set = S.tasks[S.view === 'tableau' ? 'c2' : S.ch] ||= new Set(); const k = +el.dataset.k; set.has(k) ? set.delete(k) : set.add(k); saved(); render(); },
  gtask:el => { const t = S.gtasks[+el.dataset.k]; t.d = !t.d; saved(); render(); },
  tasksTab:el => { S.tasksTab = el.dataset.t; render(); },
  tool:el => { el.parentNode.querySelectorAll('.icon-btn').forEach(b => b.classList.remove('on')); el.classList.add('on'); },
  focus:() => document.body.classList.toggle('focus'),
  openText:() => openTextModal(),
  export:() => openExport(),
  copyPrompt:() => { navigator.clipboard?.writeText($('#prompt').textContent).catch(() => {}); closeOverlay(); toast('Brief écrit sur le Drive · prompt copié — collez-le dans Antigravity'); },
  close:() => closeOverlay(),
  palette:() => openPalette(),
  bible:() => toggleBible(),
  bibleOpen:el => { toggleBible(true); S.bibleRead = el.dataset.ref; renderBible(); },
  bibleRead:el => { S.bibleRead = el.dataset.id; renderBible(); },
  bibleBack:() => { S.bibleRead = null; renderBible(); },
  fakeImg:() => toast('Sélecteur d’image (Drive ou import) — disponible en P2'),
  aiIsle:() => { S.ch = 'c5'; go('chapitre'); generate(); },
  sit:el => { chap(S.ch).sit = el.value; saved(); render(); },
  statut:el => { chap(S.ch).statut = el.value; saved(); toast('Statut : ' + STATUTS[el.value]); render(); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]'); if (!el) return;
  if (el.tagName === 'INPUT' && el.type !== 'checkbox') return;
  if (el.tagName === 'SELECT') return;
  const fn = ACT[el.dataset.action]; if (fn){ if (el.tagName !== 'INPUT') e.preventDefault(); e.stopPropagation(); fn(el); }
});
document.addEventListener('change', e => { const el = e.target.closest('select[data-action]'); if (el && ACT[el.dataset.action]) ACT[el.dataset.action](el); });
document.addEventListener('input', e => { if (e.target.closest('[data-save]')) saved(); });
document.addEventListener('keydown', e => {
  if (e.target.matches?.('input[data-action="newTask"]') && e.key === 'Enter' && e.target.value.trim()){ S.gtasks.push({t:e.target.value.trim(), d:false}); saved(); render(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); openPalette(); return; }
  if (e.key === 'Escape'){ if (!$('#overlay').hidden) closeOverlay(); else if (document.body.classList.contains('focus')) document.body.classList.remove('focus'); else if (S.adding){ S.adding = false; render(); } else if (S.isle){ S.isle = null; render(); } return; }
  const typing = e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if (!typing && e.key.toLowerCase() === 'b') toggleBible();
  if (!typing && e.key.toLowerCase() === 'f' && S.view === 'scene') document.body.classList.toggle('focus');
});
$('#overlay').addEventListener('click', e => { if (e.target.id === 'overlay') closeOverlay(); });

/* Glisser-déposer : éléments Bible -> chapitre/scène ; réordonner les chapitres */
document.addEventListener('dragstart', e => {
  const b = e.target.closest?.('[data-drag-el]'); if (b){ e.dataTransfer.setData('text/el', b.dataset.dragEl); return; }
  const c = e.target.closest?.('[data-drag-ch]'); if (c){ e.dataTransfer.setData('text/ch', c.dataset.dragCh); c.classList.add('dragging'); }
});
document.addEventListener('dragend', e => e.target.classList?.remove('dragging'));
document.addEventListener('dragover', e => { const z = e.target.closest('[data-drop],[data-drag-ch]'); if (z){ e.preventDefault(); z.classList.add('over'); } });
document.addEventListener('dragleave', e => { const z = e.target.closest('[data-drop]'); if (z) z.classList.remove('over'); });
document.addEventListener('drop', e => {
  const z = e.target.closest('[data-drop]'), id = e.dataTransfer.getData('text/el');
  if (z && id){ e.preventDefault(); const list = z.dataset.drop === 'ch' ? chap(S.ch).el : scene(S.sc).el; if (!list.includes(id)){ list.push(id); saved(); toast(`« ${EL[id].nm} » relié depuis la Bible`); } else toast('Déjà relié'); render(); return; }
  const tgt = e.target.closest('[data-drag-ch]'), src = e.dataTransfer.getData('text/ch');
  if (tgt && src && src !== tgt.dataset.dragCh){ e.preventDefault(); const from = CH.findIndex(c => c.id === src), to = CH.findIndex(c => c.id === tgt.dataset.dragCh); CH.splice(to, 0, CH.splice(from, 1)[0]); saved(); toast('Chapitres réordonnés — le trajet sur la carte suit'); render(); }
});

/* ---------- Démarrage ---------- */
hydrateIcons();
const [h, q] = (location.hash.slice(1) || 'carte').split('?');
if ((q || '').includes('bible')) toggleBible(true);
if ((q || '').includes('isle')) S.isle = 'ile01';
if ((q || '').includes('measure')) setTimeout(() => { document.title = 'W=' + innerWidth + ' SW=' + document.documentElement.scrollWidth + ' MAIN=' + $('#main').scrollWidth + '/' + $('#main').clientWidth; }, 1000);
if ((q || '').includes('focus')) document.body.classList.add('focus');
if ((q || '').includes('gen')) setTimeout(() => { if (h === 'scene') ACT.genLines(); else generate(); }, 50);
go(['carte', 'timeline', 'chapitre', 'scene', 'tableau'].includes(h) ? h : 'carte');
})();
