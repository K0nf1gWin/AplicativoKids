'use strict';
/* ===== boneco personalizável ===== */
const SKIN=['#f6cfa8','#e9b78f','#c98e62','#8d5a3b','#5c3a24'];
const HAIRC=['#6b3e1f','#2b1a10','#e8b04a','#c2502b','#111111','#ff6fb5','#7c5cff'];
const HAIRS=[['long','Longo'],['pony','Rabo de cavalo'],['curly','Cacheado'],['braids','Tranças'],['buns','Coquinhos'],['short','Curtinho']];
const BGS={
 bg_sky:['Céu','linear-gradient(#8fd3ff,#d6f0ff)'],
 bg_rainbow:['Arco-íris','linear-gradient(135deg,#ff9a9e,#fecf71,#a8e6cf,#8fd3ff,#c3a6ff)'],
 bg_forest:['Floresta','linear-gradient(#bdf0c6,#4cc06a)'],
 bg_space:['Espaço','radial-gradient(circle at 30% 30%,#4b3a9a,#0b1033)'],
 bg_castle:['Castelo','linear-gradient(#ffd6e8,#c9b6ff)'],
 bg_beach:['Praia','linear-gradient(#8fd3ff 0 62%,#ffe29a 62%)'],
 bg_candy:['Doces','repeating-linear-gradient(45deg,#ffd1e8 0 18px,#fff 18px 36px)']
};
const bgOf=id=>(BGS[id]||BGS.bg_sky)[1];
const OUT={
 dress_purple:{t:'dress',c:'#8b5cf6'},dress_teal:{t:'dress',c:'#14b8a6'},dress_pink:{t:'dress',c:'#ec4899'},dress_red:{t:'dress',c:'#ef4444'},
 tee_blue:{t:'tee',c:'#1d7bf2',p:'#1d2340'},tee_orange:{t:'tee',c:'#ff8c1a',p:'#3b5bdb'},fire:{t:'tee',c:'#e63946',p:'#f5b301'},
 overalls:{t:'over',c:'#3b82f6',c2:'#ffcf33'},gown:{t:'gown',c:'#ff8fc7',c2:'#ffcf33'},hero:{t:'hero',c:'#e63946',c2:'#1d7bf2'},
 astro:{t:'astro',c2:'#ff8c1a'},fairy:{t:'fairy',c:'#86efac',c2:'#c4b5fd'},lab:{t:'lab',c2:'#14b8a6'},ninja:{t:'ninja',c:'#262b4a',c2:'#e63946'},dino:{t:'dino',c:'#2bb24c'}
};
function bodyParts(o,sk){
 let behind='',legs='',body='',armC=sk,legC=sk,shoe='#ff5d73',showLegs=true;
 const c=o.c,c2=o.c2;
 if(o.t==='dress'){body=`<path d="M37 70 L63 70 L76 108 L24 108 Z" fill="${c}"/><path d="M37 70 L63 70 L61 80 L39 80Z" fill="#fff" opacity=".25"/>`}
 else if(o.t==='tee'){body=`<path d="M35 92 H65 L66 106 H52 L50 98 L48 106 H34Z" fill="${o.p}"/><rect x="35" y="69" width="30" height="25" rx="6" fill="${c}"/>`;armC=sk;shoe='#1d2340'}
 else if(o.t==='over'){body=`<rect x="35" y="69" width="30" height="22" rx="6" fill="${c2}"/><path d="M35 88 H65 L66 110 H52 L50 100 L48 110 H34Z" fill="${c}"/><rect x="38" y="76" width="24" height="16" rx="3" fill="${c}"/><path d="M39 70 L41 77 M61 70 L59 77" stroke="${c}" stroke-width="3"/><circle cx="41" cy="78" r="1.6" fill="#ffcf33"/><circle cx="59" cy="78" r="1.6" fill="#ffcf33"/>`;shoe='#7c4a1e'}
 else if(o.t==='gown'){showLegs=false;body=`<path d="M38 70 L62 70 L66 84 L86 121 L14 121 L34 84Z" fill="${c}"/><path d="M34 84 L66 84 L74 100 L26 100Z" fill="#fff" opacity=".2"/><rect x="35" y="81" width="30" height="4" rx="2" fill="${c2}"/><circle cx="50" cy="75" r="2.5" fill="${c2}"/>`}
 else if(o.t==='hero'){behind=`<path d="M36 72 L64 72 L82 116 L18 116Z" fill="${c2}"/>`;body=`<rect x="35" y="69" width="30" height="38" rx="8" fill="${c}"/><path d="M50 76 l3 6 6 .8 -4.5 4 1.2 6 -5.7-3 -5.7 3 1.2-6 -4.5-4 6-.8z" fill="#ffcf33"/><rect x="35" y="96" width="30" height="4" fill="#ffcf33"/>`;armC=c;legC=c;shoe=c2}
 else if(o.t==='astro'){body=`<rect x="31" y="67" width="38" height="42" rx="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/><rect x="42" y="77" width="16" height="11" rx="2" fill="${c2}"/><circle cx="46" cy="82" r="1.6" fill="#fff"/><circle cx="53" cy="82" r="1.6" fill="#1d7bf2"/>`;armC='#e2e8f0';legC='#e2e8f0';shoe='#94a3b8'}
 else if(o.t==='fairy'){behind=`<ellipse cx="28" cy="80" rx="15" ry="22" fill="${c2}" opacity=".75" transform="rotate(-28 28 80)"/><ellipse cx="72" cy="80" rx="15" ry="22" fill="${c2}" opacity=".75" transform="rotate(28 72 80)"/>`;body=`<path d="M37 70 L63 70 L74 106 L66 102 L58 108 L50 102 L42 108 L34 102 L26 106 Z" fill="${c}"/>`}
 else if(o.t==='lab'){body=`<rect x="36" y="69" width="28" height="26" rx="5" fill="${c2}"/><path d="M36 93 H64 L65 106 H52 L50 99 L48 106 H35Z" fill="#334155"/><path d="M34 69 L47 69 L45 104 L29 104Z M66 69 L53 69 L55 104 L71 104Z" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>`;armC='#fff';shoe='#334155'}
 else if(o.t==='ninja'){body=`<rect x="35" y="69" width="30" height="38" rx="8" fill="${c}"/><rect x="35" y="88" width="30" height="5" fill="${c2}"/><path d="M63 90 l8 6" stroke="${c2}" stroke-width="3"/>`;armC=c;legC=c;shoe=c}
 else if(o.t==='dino'){behind=`<path d="M62 98 Q92 104 98 86 Q88 98 64 90Z" fill="${c}"/><path d="M34 72 l-5 4 5 3 -5 4 5 3 -5 4 5 3" fill="none" stroke="#ffcf33" stroke-width="3" stroke-linejoin="round"/>`;body=`<rect x="33" y="68" width="34" height="41" rx="14" fill="${c}"/><ellipse cx="50" cy="92" rx="10" ry="12" fill="#c7f9cc"/>`;armC=c;legC=c;shoe=c}
 if(showLegs)legs=`<rect x="40" y="103" width="8" height="15" rx="3" fill="${legC}"/><rect x="53" y="103" width="8" height="15" rx="3" fill="${legC}"/><ellipse cx="43" cy="119" rx="7" ry="4" fill="${shoe}"/><ellipse cx="58" cy="119" rx="7" ry="4" fill="${shoe}"/>`;
 const arms=`<rect x="24" y="71" width="8" height="25" rx="4" fill="${armC}" transform="rotate(14 28 71)"/><rect x="69" y="71" width="8" height="25" rx="4" fill="${armC}" transform="rotate(-24 73 71)"/><circle cx="23" cy="95" r="4.2" fill="${sk}"/><circle cx="83" cy="93" r="4.2" fill="${sk}"/>`;
 return behind+legs+body+arms;
}
function hairBack(h,hc){return({
 long:`<path d="M26 42 Q20 86 30 92 L70 92 Q80 86 74 42 Z" fill="${hc}"/>`,
 pony:`<path d="M68 30 Q96 36 86 80 Q80 62 70 48Z" fill="${hc}"/><circle cx="70" cy="30" r="4" fill="#ff5d73"/>`,
 curly:`<g fill="${hc}"><circle cx="27" cy="42" r="11"/><circle cx="73" cy="42" r="11"/><circle cx="29" cy="60" r="10"/><circle cx="71" cy="60" r="10"/><circle cx="36" cy="25" r="12"/><circle cx="64" cy="25" r="12"/><circle cx="50" cy="20" r="12"/></g>`,
 braids:`<g stroke="${hc}" stroke-width="9" fill="none" stroke-linecap="round"><path d="M29 44 Q22 62 28 84"/><path d="M71 44 Q78 62 72 84"/></g><circle cx="28" cy="86" r="3.5" fill="#ff5d73"/><circle cx="72" cy="86" r="3.5" fill="#ff5d73"/>`,
 buns:`<circle cx="31" cy="24" r="10" fill="${hc}"/><circle cx="69" cy="24" r="10" fill="${hc}"/>`,
 short:''})[h]||''}
function hairFront(h,hc){
 if(h==='short')return `<path d="M27 42 Q30 20 52 20 Q72 22 73 42 Q66 30 50 32 Q36 30 27 42Z" fill="${hc}"/><path d="M50 21 Q54 11 60 15" stroke="${hc}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 if(h==='curly')return `<g fill="${hc}"><circle cx="35" cy="30" r="8"/><circle cx="50" cy="26" r="9"/><circle cx="65" cy="30" r="8"/></g>`;
 return `<path d="M27 44 Q28 21 50 21 Q72 21 73 44 Q63 33 50 35 Q37 31 27 44Z" fill="${hc}"/>`}
function hatSVG(id,hc){return({
 crown:'<path d="M31 24 L35 8 L43 18 L50 3 L57 18 L65 8 L69 24 Z" fill="#ffcf33" stroke="#b8860b" stroke-width="2"/><circle cx="50" cy="13" r="3" fill="#ff5d73"/><circle cx="38" cy="18" r="2" fill="#1d7bf2"/><circle cx="62" cy="18" r="2" fill="#1d7bf2"/>',
 wizard:'<path d="M27 28 L52 -10 L73 28 Z" fill="#3b4cca"/><ellipse cx="50" cy="28" rx="29" ry="5" fill="#2a3799"/><circle cx="52" cy="6" r="3" fill="#ffcf33"/><circle cx="44" cy="17" r="2" fill="#ffcf33"/>',
 bow:'<path d="M62 22 L50 13 L50 31 Z M62 22 L74 13 L74 31 Z" fill="#ff5d73"/><circle cx="62" cy="22" r="4" fill="#e11d48"/>',
 flower:'<circle cx="32" cy="28" r="5" fill="#ff8fab"/><circle cx="41" cy="22" r="5" fill="#ffcf33"/><circle cx="50" cy="20" r="5" fill="#ff8fab"/><circle cx="59" cy="22" r="5" fill="#a5e8ff"/><circle cx="68" cy="28" r="5" fill="#ff8fab"/>',
 helmet:'<path d="M27 38 Q27 12 50 12 Q73 12 73 38 L67 38 Q67 20 50 20 Q33 20 33 38 Z" fill="#c0c7d1" stroke="#6b7280" stroke-width="2"/><path d="M50 12 L50 2" stroke="#ff5d73" stroke-width="5" stroke-linecap="round"/>',
 cap:'<path d="M27 34 Q28 15 50 15 Q72 15 73 34Z" fill="#1d7bf2"/><path d="M70 32 Q88 31 90 37 L70 37Z" fill="#1559b5"/><circle cx="50" cy="16" r="2.5" fill="#fff"/>',
 tiara:'<path d="M34 26 L40 18 L45 24 L50 13 L55 24 L60 18 L66 26Z" fill="#e5e7eb" stroke="#a78bfa" stroke-width="1.5"/><circle cx="50" cy="19" r="2.5" fill="#ec4899"/>',
 catears:`<path d="M29 31 L31 11 L44 24Z M71 31 L69 11 L56 24Z" fill="${hc}"/><path d="M32 26 L33 16 L40 23Z M68 26 L67 16 L60 23Z" fill="#ffb3c7"/>`,
 pirate:'<path d="M22 31 Q50 2 78 31 Q50 22 22 31Z" fill="#1d2340"/><circle cx="50" cy="19" r="3.4" fill="#fff"/><path d="M46 23 l8 0" stroke="#fff" stroke-width="1.5"/>',
 firehat:'<path d="M26 34 Q28 12 50 12 Q72 12 74 34Z" fill="#e63946"/><rect x="21" y="31" width="58" height="5" rx="2.5" fill="#b91c1c"/><rect x="45" y="15" width="10" height="12" rx="2" fill="#ffcf33"/>',
 astrohelm:'<circle cx="50" cy="46" r="31" fill="#bfe6ff" opacity=".35" stroke="#e2e8f0" stroke-width="3"/><path d="M33 30 Q38 22 46 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'
})[id]||''}
function accSVG(id){return({
 glasses:'<g stroke="#1d2340" stroke-width="2" fill="#fff" fill-opacity=".25"><circle cx="42" cy="48" r="6.5"/><circle cx="58" cy="48" r="6.5"/><path d="M48.5 48 H51.5"/></g>',
 sunglasses:'<g fill="#1d2340"><rect x="34" y="43" width="14" height="9" rx="4"/><rect x="52" y="43" width="14" height="9" rx="4"/><rect x="47" y="45" width="6" height="2"/></g>',
 necklace:'<path d="M40 69 Q50 77 60 69" stroke="#ffcf33" stroke-width="2" fill="none"/><circle cx="50" cy="75" r="3" fill="#ff5d73"/>',
 heart:'<path d="M66 36 c2-4 8-3 7 2 c-1 4 -7 7 -7 7 s-6-3-7-7 c-1-5 5-6 7-2z" fill="#ff5d73"/>'
})[id]||''}
function handSVG(id){return({
 wand:'<line x1="82" y1="92" x2="94" y2="62" stroke="#7c4a1e" stroke-width="3.5" stroke-linecap="round"/><path d="M95 52 l2.6 5.2 5.7.8 -4.1 4 1 5.7 -5.2-2.7 -5.1 2.7 1-5.7 -4.1-4 5.7-.8z" fill="#ffcf33"/>',
 sword:'<path d="M84 90 L98 50 L101 51 L88 91Z" fill="#dfe6ee" stroke="#8a96a8" stroke-width="1.5"/><rect x="77" y="86" width="16" height="4" rx="2" fill="#b8860b" transform="rotate(20 85 88)"/>',
 book:'<rect x="76" y="78" width="22" height="18" rx="3" fill="#1d7bf2"/><rect x="79" y="81" width="16" height="12" fill="#fff" opacity=".85"/><path d="M87 81 V93" stroke="#1d7bf2" stroke-width="2"/>',
 balloon:'<path d="M84 92 Q88 70 92 44" stroke="#888" stroke-width="1" fill="none"/><ellipse cx="92" cy="32" rx="11" ry="13" fill="#ff5d73"/><path d="M89 45 l3 3 3-3z" fill="#ff5d73"/><ellipse cx="88" cy="27" rx="3" ry="4" fill="#fff" opacity=".5"/>',
 shield:'<path d="M77 78 h20 v8 q0 13 -10 17 q-10 -4 -10 -17z" fill="#1d7bf2" stroke="#ffcf33" stroke-width="2.5"/><path d="M87 84 l2 4 4 .5 -3 3 .7 4 -3.7-2 -3.7 2 .7-4 -3-3 4-.5z" fill="#ffcf33"/>',
 lupa:'<circle cx="93" cy="80" r="8" fill="#bfe6ff" stroke="#7c4a1e" stroke-width="3"/><line x1="88" y1="86" x2="83" y2="95" stroke="#7c4a1e" stroke-width="4" stroke-linecap="round"/>',
 truck:'<rect x="78" y="86" width="22" height="10" rx="2" fill="#e63946"/><rect x="92" y="81" width="8" height="7" rx="1" fill="#e63946"/><circle cx="83" cy="97" r="3" fill="#1d2340"/><circle cx="95" cy="97" r="3" fill="#1d2340"/>'
})[id]||''}
function avatar(L,baby){
 L=L||{};const sk=SKIN[L.skin|0]||SKIN[0],hc=HAIRC[L.hairC|0]||HAIRC[0],o=OUT[L.outfit]||OUT.dress_purple;
 const face=(L.acc==='mask'?'<path d="M30 43 Q50 36 70 43 L68 53 Q59 48 50 52 Q41 48 32 53Z" fill="#e63946"/>':'')+
  `<circle cx="42" cy="48" r="3.4" fill="#1d2340"/><circle cx="58" cy="48" r="3.4" fill="#1d2340"/><circle cx="43.2" cy="46.6" r="1.2" fill="#fff"/><circle cx="59.2" cy="46.6" r="1.2" fill="#fff"/>
  <circle cx="36" cy="55" r="3.6" fill="#ff9aa2" opacity=".75"/><circle cx="64" cy="55" r="3.6" fill="#ff9aa2" opacity=".75"/><path d="M44 57 Q50 63 56 57" stroke="#1d2340" stroke-width="2.6" fill="#fff" stroke-linecap="round"/>`;
 const head=`${hairBack(L.hair,hc)}<circle cx="23" cy="47" r="4" fill="${sk}"/><circle cx="77" cy="47" r="4" fill="${sk}"/><circle cx="50" cy="46" r="23" fill="${sk}"/>${face}${hairFront(L.hair,hc)}${L.acc&&L.acc!=='mask'&&L.acc!=='necklace'?accSVG(L.acc):''}${hatSVG(L.hat,hc)}`;
 const body=bodyParts(o,sk)+(L.acc==='necklace'?accSVG('necklace'):'')+handSVG(L.hand);
 return baby
  ?`<svg class="hero" viewBox="-8 -14 118 140" aria-hidden="true"><g transform="translate(10 18) scale(.8)">${body}</g><g transform="translate(50 46) scale(1.16) translate(-50 -46)">${head}</g></svg>`
  :`<svg class="hero" viewBox="-8 -14 118 140" aria-hidden="true">${body}${head}</svg>`;
}
const petE=id=>{const i=itemOf(id);return i?`<span class="petE">${i.ic}</span>`:''};
function avaBox(L,baby,cls=''){return `<div class="ava ${cls}" style="background:${bgOf(L.bg)}">${avatar(L,baby)}${petE(L.pet)}</div>`}

/* ===== catálogo de itens =====
 who: a = Alice, d = Davi | src: base, shop (moedas), chest (baú), stars (estrelas do Davi)
 rar: 1 comum, 2 rara, 3 épica, 4 lendária | dst: estrelas que o Davi precisa juntar */
const ITEMS=[
 {id:'dress_purple',slot:'outfit',nm:'Vestido roxo',who:'a',src:'base'},
 {id:'tee_orange',slot:'outfit',nm:'Camiseta laranja',who:'d',src:'base'},
 {id:'dress_teal',slot:'outfit',nm:'Vestido turquesa',who:'a',src:'shop',p:30},
 {id:'dress_pink',slot:'outfit',nm:'Vestido rosa',who:'a',src:'shop',p:30},
 {id:'dress_red',slot:'outfit',nm:'Vestido vermelho',who:'a',src:'shop',p:30},
 {id:'tee_blue',slot:'outfit',nm:'Camiseta e short',who:'ad',src:'shop',p:40,dst:0},
 {id:'fire',slot:'outfit',nm:'Bombeiro',who:'d',src:'stars',dst:10},
 {id:'overalls',slot:'outfit',nm:'Macacão jeans',who:'ad',src:'shop',p:70,dst:100},
 {id:'lab',slot:'outfit',nm:'Jaleco de cientista',who:'a',src:'shop',p:90},
 {id:'gown',slot:'outfit',nm:'Vestido de princesa',who:'a',src:'shop',p:220},
 {id:'dino',slot:'outfit',nm:'Pijama de dinossauro',who:'ad',src:'chest',rar:2,dst:25},
 {id:'ninja',slot:'outfit',nm:'Roupa ninja',who:'a',src:'chest',rar:2},
 {id:'fairy',slot:'outfit',nm:'Vestido de fada',who:'a',src:'chest',rar:2},
 {id:'astro',slot:'outfit',nm:'Astronauta',who:'ad',src:'chest',rar:3,dst:45},
 {id:'hero',slot:'outfit',nm:'Super-herói',who:'ad',src:'chest',rar:3,dst:70},
 {id:'bow',slot:'hat',nm:'Laço',who:'a',src:'shop',p:40},
 {id:'cap',slot:'hat',nm:'Boné',who:'ad',src:'shop',p:35,dst:5},
 {id:'flower',slot:'hat',nm:'Coroa de flores',who:'a',src:'shop',p:60},
 {id:'firehat',slot:'hat',nm:'Capacete de bombeiro',who:'d',src:'stars',dst:15},
 {id:'wizard',slot:'hat',nm:'Chapéu de maga',who:'a',src:'shop',p:90},
 {id:'helmet',slot:'hat',nm:'Elmo de cavaleira',who:'a',src:'shop',p:110},
 {id:'crown',slot:'hat',nm:'Coroa real',who:'ad',src:'shop',p:200,dst:35},
 {id:'catears',slot:'hat',nm:'Orelhas de gatinho',who:'a',src:'chest',rar:1},
 {id:'tiara',slot:'hat',nm:'Tiara de cristal',who:'a',src:'chest',rar:2},
 {id:'pirate',slot:'hat',nm:'Chapéu de pirata',who:'ad',src:'chest',rar:2,dst:80},
 {id:'astrohelm',slot:'hat',nm:'Capacete espacial',who:'ad',src:'chest',rar:3,dst:55},
 {id:'glasses',slot:'acc',nm:'Óculos',who:'a',src:'shop',p:30},
 {id:'necklace',slot:'acc',nm:'Colar de rubi',who:'a',src:'shop',p:50},
 {id:'sunglasses',slot:'acc',nm:'Óculos de sol',who:'a',src:'chest',rar:1},
 {id:'heart',slot:'acc',nm:'Presilha de coração',who:'a',src:'chest',rar:1},
 {id:'mask',slot:'acc',nm:'Máscara de heroína',who:'a',src:'chest',rar:2},
 {id:'balloon',slot:'hand',nm:'Balão',who:'ad',src:'shop',p:25,dst:20},
 {id:'truck',slot:'hand',nm:'Caminhãozinho',who:'d',src:'stars',dst:30},
 {id:'wand',slot:'hand',nm:'Varinha mágica',who:'a',src:'shop',p:60},
 {id:'book',slot:'hand',nm:'Livro de feitiços',who:'ad',src:'shop',p:90,dst:90},
 {id:'sword',slot:'hand',nm:'Espada brilhante',who:'a',src:'shop',p:120},
 {id:'lupa',slot:'hand',nm:'Lupa de cientista',who:'a',src:'chest',rar:1},
 {id:'shield',slot:'hand',nm:'Escudo real',who:'a',src:'chest',rar:2},
 {id:'dog',slot:'pet',nm:'Cachorrinho',ic:'🐶',who:'ad',src:'shop',p:50,dst:3},
 {id:'cat',slot:'pet',nm:'Gatinho',ic:'🐱',who:'ad',src:'shop',p:50,dst:8},
 {id:'owl',slot:'pet',nm:'Coruja sábia',ic:'🦉',who:'a',src:'shop',p:100},
 {id:'bunny',slot:'pet',nm:'Coelhinho',ic:'🐰',who:'a',src:'chest',rar:1},
 {id:'fox',slot:'pet',nm:'Raposinha',ic:'🦊',who:'a',src:'chest',rar:1},
 {id:'trex',slot:'pet',nm:'Dinossauro',ic:'🦖',who:'ad',src:'chest',rar:2,dst:40},
 {id:'turtle',slot:'pet',nm:'Tartaruga',ic:'🐢',who:'d',src:'stars',dst:60},
 {id:'dragon',slot:'pet',nm:'Dragãozinho',ic:'🐲',who:'a',src:'chest',rar:3},
 {id:'unicorn',slot:'pet',nm:'Unicórnio',ic:'🦄',who:'a',src:'chest',rar:4},
 {id:'bg_sky',slot:'bg',nm:'Céu',who:'ad',src:'base'},
 {id:'bg_rainbow',slot:'bg',nm:'Arco-íris',who:'ad',src:'shop',p:40,dst:12},
 {id:'bg_forest',slot:'bg',nm:'Floresta',who:'a',src:'shop',p:40},
 {id:'bg_space',slot:'bg',nm:'Espaço',who:'ad',src:'shop',p:80,dst:50},
 {id:'bg_beach',slot:'bg',nm:'Praia',who:'a',src:'chest',rar:1},
 {id:'bg_castle',slot:'bg',nm:'Castelo',who:'a',src:'chest',rar:2},
 {id:'bg_candy',slot:'bg',nm:'Doces',who:'a',src:'chest',rar:3}
];
const itemOf=id=>ITEMS.find(i=>i.id===id);
const RARN=['','Comum','Rara','Épica','Lendária'],RARC=['','#64748b','#1d7bf2','#8b5cf6','#e08e0b'];

/* ===== monstros, baú, formas ===== */
function monSVG(kind,c,boss){
 const eyes=`<circle cx="38" cy="50" r="8" fill="#fff"/><circle cx="62" cy="50" r="8" fill="#fff"/><circle cx="40" cy="52" r="4" fill="#1d2340"/><circle cx="60" cy="52" r="4" fill="#1d2340"/><path d="M40 67 Q50 74 60 67" stroke="#1d2340" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const body={
  slime:`<path d="M12 90 Q10 42 50 22 Q90 42 88 90 Q70 84 50 92 Q30 84 12 90Z" fill="${c}"/><ellipse cx="34" cy="38" rx="8" ry="5" fill="#fff" opacity=".35"/>`,
  ghost:`<path d="M20 92 L20 46 Q20 15 50 15 Q80 15 80 46 L80 92 L70 84 L60 92 L50 84 L40 92 L30 84 Z" fill="${c}"/><ellipse cx="36" cy="30" rx="7" ry="4" fill="#fff" opacity=".35"/>`,
  mushroom:`<rect x="26" y="48" width="48" height="44" rx="14" fill="#fde8c8"/><path d="M6 54 Q8 12 50 10 Q92 12 94 54 Z" fill="${c}"/><circle cx="28" cy="32" r="6" fill="#fff"/><circle cx="60" cy="24" r="7" fill="#fff"/><circle cx="78" cy="40" r="4" fill="#fff"/>`,
  robot:`<line x1="50" y1="26" x2="50" y2="10" stroke="#555" stroke-width="3"/><circle cx="50" cy="9" r="5" fill="#ff5d73"/><rect x="18" y="26" width="64" height="64" rx="12" fill="${c}"/><rect x="10" y="48" width="8" height="20" rx="3" fill="#888"/><rect x="82" y="48" width="8" height="20" rx="3" fill="#888"/>`,
  dragon:`<path d="M14 44 L-4 30 L4 62 Z" fill="${c}" opacity=".75"/><path d="M86 44 L104 30 L96 62 Z" fill="${c}" opacity=".75"/><path d="M16 94 Q10 30 50 22 Q90 30 84 94 Z" fill="${c}"/><path d="M33 27 L27 6 L42 22Z M67 27 L73 6 L58 22Z" fill="#ffcf33"/><ellipse cx="50" cy="84" rx="20" ry="9" fill="#fff" opacity=".3"/>`
 };
 const e=kind==='mushroom'?`<g transform="translate(0,13)">${eyes}</g>`:kind==='dragon'?eyes+'<path d="M44 68 l3 5 3-5 M52 68 l3 5 3-5" fill="#fff"/>':eyes;
 const crown=boss?'<path d="M36 14 L40 2 L46 10 L50 0 L54 10 L60 2 L64 14Z" fill="#ffcf33" stroke="#b8860b" stroke-width="1.5"/>':'';
 return `<svg class="mon" viewBox="-6 -4 112 100" aria-hidden="true">${body[kind]}${e}${crown}</svg>`;
}
const chestSVG=()=>`<svg viewBox="0 0 100 80" aria-hidden="true"><rect x="10" y="34" width="80" height="42" rx="6" fill="#a0522d"/><path d="M10 38 Q10 8 50 8 Q90 8 90 38Z" fill="#c2692f"/><rect x="10" y="32" width="80" height="8" fill="#ffcf33"/><rect x="44" y="8" width="12" height="68" fill="#ffcf33"/><rect x="42" y="36" width="16" height="16" rx="3" fill="#ffe680" stroke="#b8860b" stroke-width="2"/><circle cx="50" cy="44" r="2.5" fill="#7c4a1e"/></svg>`;
function shapeSVG(n,c){const d={'círculo':'<circle cx="50" cy="50" r="42"/>','quadrado':'<rect x="10" y="10" width="80" height="80" rx="6"/>','triângulo':'<path d="M50 8 L94 90 L6 90Z"/>','estrela':'<path d="M50 5 l13 28 30 3 -23 20 7 30 -27 -16 -27 16 7 -30 -23 -20 30 -3z"/>','coração':'<path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 28 C52 18 64 10 78 20 C96 34 90 60 50 88Z"/>','retângulo':'<rect x="4" y="24" width="92" height="52" rx="6"/>'}[n];return `<svg viewBox="0 0 100 100" fill="${c}" aria-hidden="true">${d}</svg>`}
