'use strict';
/* =========================================================
   ALICE · RPG de aventura: raças, classes, poderes,
   mapa infinito, equipamentos e conquistas sem fim
   ========================================================= */
let B=null,heroTab='equip',eqSlot='chest',mkStep=0,MK=null,moving=false;
const need=l=>80+l*40;
const TITLES=[[1,'Aprendiz'],[3,'Exploradora'],[5,'Aventureira'],[8,'Cavaleira do Saber'],[12,'Maga Genial'],[16,'Rainha do Saber'],[20,'Arquimaga'],[25,'Imperatriz do Saber'],[30,'Lenda Viva'],[40,'Guardiã das Estrelas'],[50,'Mestra do Universo']];
function titleOf(l){let t='Aprendiz';for(const [n,x] of TITLES)if(l>=n)t=x;return l>=60?`${t} ${'★'.repeat(Math.min(5,Math.floor((l-50)/10)))}`:t}

/* ===== raças e classes ===== */
const HUM=['light','amber','olive','taupe','bronze','brown','black'];
const RACES={
 humana:{nm:'Humana',ic:'🧑',head:'h_human',ex:[],skins:HUM,bonus:'Ganha +10% de moedas em tudo'},
 elfa:{nm:'Elfa',ic:'🧝‍♀️',head:'h_human',ex:['ears_elf'],skins:[...HUM,'lavender','pale_green'],bonus:'+1 dica 🦉 grátis em cada batalha'},
 fada:{nm:'Fada',ic:'🧚',head:'h_small',ex:[['wings_pixie']],skins:['light','amber','bronze','brown','lavender','blue','pale_green'],bonus:'Começa as batalhas com 2 de mana ✨'},
 orc:{nm:'Orc',ic:'💪',head:'h_orc',ex:[],skins:['green','bright_green','dark_green','pale_green'],bonus:'+1 coração ❤️ em cada batalha'},
 draconiana:{nm:'Draconiana',ic:'🐉',head:'h_lizard',ex:['tail_lizard','wings_lizard'],skins:['green','blue','lavender','bright_green','dark_green','amber','black'],bonus:'Golpe crítico tira 3 de vida 🔥'},
 lupina:{nm:'Lupina',ic:'🐺',head:'h_wolf',ex:[['tail_wolf']],skins:['fur_brown','fur_black','fur_copper','fur_gold','fur_grey','fur_tan','fur_white'],bonus:'Combo 🔥 já começa com 2 acertos'},
 borboleta:{nm:'Borboleta',ic:'🦋',head:'h_small',ex:[['wings_monarch']],skins:['light','amber','bronze','brown','lavender','blue','pale_green'],bonus:'Antenas e asas de borboleta: a cada 3 acertos ganha 1 de mana ✨'},
 unicornio:{nm:'Unicórnia',ic:'🦄',head:'h_human',ex:['ears_elf'],skins:[...HUM,'lavender','pale_green'],bonus:'Chifre mágico: começa a batalha com escudo 🛡️ e 1 de mana ✨'},
 felina:{nm:'Felina',ic:'🐱',head:'h_human',ex:['ears_cat',['tail_cat']],skins:HUM,bonus:'7 vidas: o 1º erro da batalha não tira coração'}
};
const CLS={
 maga:{nm:'Maga',ic:'🔮',ds:'Magias de fogo, gelo e estrelas',start:{chest:'dress',legs:'skirt_belle:purple',back:'cape:purple',weapon:'wand',feet:'shoes:purple'},
  pw:[{id:'fire',nm:'Bola de Fogo',ic:'🔥',cost:3,lv:1,dmg:2},{id:'ice',nm:'Congelar',ic:'❄️',cost:2,lv:3,shield:1},{id:'meteor',nm:'Meteoros',ic:'☄️',cost:5,lv:8,dmg:3},{id:'nova',nm:'Supernova',ic:'🌟',cost:6,lv:15,dmg:5}]},
 guerreira:{nm:'Guerreira',ic:'⚔️',ds:'Espada, escudo e muita coragem',start:{chest:'corset',legs:'skirt:red',back:'cape:red',feet:'boots_fold:brown',weapon:'sword',off:'shield'},
  pw:[{id:'strike',nm:'Golpe Forte',ic:'💥',cost:3,lv:1,dmg:2},{id:'guard',nm:'Escudo',ic:'🛡️',cost:2,lv:3,shield:1},{id:'whirl',nm:'Redemoinho',ic:'🌪️',cost:5,lv:8,dmg:3},{id:'legend',nm:'Golpe Lendário',ic:'⚡',cost:6,lv:15,dmg:5}]},
 arqueira:{nm:'Arqueira',ic:'🏹',ds:'Flechas certeiras e olho de águia',start:{chest:'blouse',legs:'skirt:forest',feet:'boots_fold:brown',weapon:'bow',back:'cape:teal'},
  pw:[{id:'double',nm:'Flecha Dupla',ic:'🏹',cost:3,lv:1,dmg:2},{id:'eagle',nm:'Olho de Águia',ic:'🦅',cost:2,lv:3,reveal:1},{id:'rain',nm:'Chuva de Flechas',ic:'🌧️',cost:5,lv:8,dmg:3},{id:'phoenix',nm:'Flecha Fênix',ic:'🐦',cost:6,lv:15,dmg:5}]},
 curandeira:{nm:'Curandeira',ic:'🌿',ds:'Cura, luz e proteção',start:{chest:'dress_sash',legs:'skirt_belle:white',head:'tiara',weapon:'staff_crystal',feet:'shoes:pink'},
  pw:[{id:'heal',nm:'Cura',ic:'💚',cost:2,lv:1,heal:1},{id:'light',nm:'Luz Sagrada',ic:'✨',cost:3,lv:1,dmg:2},{id:'bless',nm:'Bênção',ic:'😇',cost:4,lv:8,heal:1,shield:1},{id:'sun',nm:'Sol Divino',ic:'☀️',cost:6,lv:15,dmg:5}]}
};
const HAIRS_R=[['hair_long','Longo'],['hair_wavy','Ondulado'],['hair_princess','Princesa'],['hair_xwavy','Super longo'],['hair_pigtails','Maria-chiquinha'],['hair_bunches','Coquinhos'],['hair_braid','Trança'],['hair_ponytail','Rabo de cavalo'],['hair_bun','Coque'],['hair_bob','Chanel'],['hair_pixie','Curtinho'],['hair_curly','Cacheado'],['hair_curls','Cachos grandes'],['hair_afro','Black power']];
const HAIRCOL=['gold','blonde','platinum','strawberry','redhead','carrot','chestnut','light_brown','dark_brown','black','raven','pink','rose','purple','violet','blue','navy','green','white'];
const SKINCSS={light:'#f9d5ba',amber:'#fdd082',olive:'#d38b59',taupe:'#c08a6b',bronze:'#b76e45',brown:'#8a4f2e',black:'#5a3524',lavender:'#c9b3f5',pale_green:'#b6e3a8',blue:'#7fb7f0',green:'#6fbf5a',bright_green:'#8fe36a',dark_green:'#3f7d3a',fur_brown:'#9a6b44',fur_black:'#3d3636',fur_copper:'#c56c32',fur_gold:'#e3b347',fur_grey:'#9ea4ad',fur_tan:'#d6b48a',fur_white:'#f2f0ea'};
const HAIRCSS={gold:'#f2c14e',blonde:'#f3d27a',platinum:'#efe6d2',strawberry:'#e8a07a',redhead:'#c8502e',carrot:'#e8762e',chestnut:'#7c4a2d',light_brown:'#9c6b43',dark_brown:'#5a3a26',black:'#2a2326',raven:'#1c2133',pink:'#f59ac8',rose:'#e0617f',purple:'#9b59d0',violet:'#7a4fe0',blue:'#3f8fe0',navy:'#2b3f7a',green:'#3fa35a',white:'#f4f4f4'};

/* ===== equipamentos ===== */
const CN={red:'Vermelho',blue:'Azul',purple:'Roxo',black:'Preto',white:'Branco',forest:'Verde',yellow:'Amarelo',pink:'Rosa',teal:'Turquesa',navy:'Marinho',brown:'Marrom',leather:'Couro',maroon:'Vinho',sky:'Céu',lavender:'Lilás',orange:'Laranja'};
const MN={iron:['de Ferro',1],copper:['de Cobre',1],bronze:['de Bronze',2],steel:['de Aço',2],silver:['de Prata',3],gold:['de Ouro',4]};
const GRN=['','Comum','Rara','Épica','Lendária'],GRC=['','#8a94a6','#1d7bf2','#9b59d0','#f59f00'],PWR=[0,2,4,7,12],PRC=[0,40,90,180,350];
const GEAR=[];
function G(slot,sp,col,nm,rar,ic){const id=col?sp+':'+col:sp;GEAR.push({id,slot,sp,col,nm,rar,pw:PWR[rar]+(slot==='weapon'?2:0),p:PRC[rar]+(slot==='weapon'?30:0),ic})}
(()=>{
 const cl=['red','blue','purple','black','white','forest','pink','teal','yellow','navy','maroon','lavender'];
 [['robe','Manto Roxo de Maga',1],['robe_blue','Manto Azul do Mar',1],['robe_red','Manto Vermelho de Fogo',2],['robe_white','Manto Branco da Luz',2],['robe_black','Manto Negro da Noite',3],['robe_brown','Manto de Viajante',1]].forEach(([s,n,r])=>G('chest',s,'',n,r,'🥻'));
 [['dress','Vestido de Princesa',2],['dress_sash','Vestido de Festa',2],['blouse','Blusa de Aventureira',1],['tunic','Túnica de Arqueira',1],['corset','Corpete de Pirata',2]].forEach(([s,n,r])=>G('chest',s,'',n,r,'👗'));
 ['leather','brown','black','red','forest','navy','purple'].forEach((c,i)=>G('chest','leather',c,'Armadura de Couro '+(CN[c]||''),i<2?1:2,'🦺'));
 ['iron','steel','silver','gold'].forEach(m=>G('chest','chain',m,'Cota de Malha '+MN[m][0],MN[m][1],'⛓️'));
 ['iron','steel','bronze','silver','gold'].forEach(m=>G('chest','plate',m,'Armadura de Placas '+MN[m][0],Math.min(4,MN[m][1]+1),'🛡️'));
 ['bronze','steel','gold'].forEach(m=>G('chest','legion',m,'Armadura de Legião '+MN[m][0],Math.min(4,MN[m][1]+1),'🏛️'));
 cl.forEach((c,i)=>G('back','cape',c,'Capa '+CN[c],i<6?1:2,'🧣'));
 ['red','blue','purple','black','white'].forEach(c=>G('back','cape_trim',c,'Capa Real '+CN[c],3,'👑'));
 G('back','wings_monarch','','Asas de Borboleta',3,'🦋');G('back','wings_feather','','Asas de Anjo',4,'🪽');G('back','wings_lunar','','Asas da Lua',4,'🌙');
 ['red','blue','purple','pink','white','black','teal','forest'].forEach((c,i)=>G('legs','skirt',c,'Saia '+CN[c],1,'👗'));
 ['red','blue','purple','pink','yellow','white'].forEach(c=>G('legs','skirt_belle',c,'Saia de Baile '+CN[c],2,'💃'));
 ['black','forest','navy','purple','pink','maroon'].forEach(c=>G('legs','leggings',c,'Legging '+CN[c],1,'🩱'));
 ['brown','black','navy','teal','maroon'].forEach(c=>G('legs','pants',c,'Calça '+CN[c],1,'👖'));
 ['iron','steel','silver','gold'].forEach(m=>G('legs','legs_plate',m,'Perneiras '+MN[m][0],MN[m][1],'🦿'));
 ['brown','black','red','white'].forEach(c=>G('feet','boots',c,'Botas '+CN[c],1,'🥾'));
 ['brown','black','purple','pink'].forEach(c=>G('feet','boots_fold',c,'Botas de Aventura '+CN[c],2,'🥾'));
 ['black','white','red','pink','purple','blue'].forEach(c=>G('feet','shoes',c,'Sapatilha '+CN[c],1,'🩰'));
 ['iron','steel','silver','gold'].forEach(m=>G('feet','feet_plate',m,'Botas de Placas '+MN[m][0],MN[m][1],'🥾'));
 G('head','hat_wizard','','Chapéu de Maga',1,'🧙');G('head','hat_celestial','','Chapéu Celestial',3,'🌙');G('head','tiara','','Tiara',2,'👑');G('head','crown','','Coroa Real',4,'👑');
 ['iron','steel','gold'].forEach(m=>G('head','helm_horned',m,'Elmo com Chifres '+MN[m][0],MN[m][1]+1>4?4:MN[m][1]+1,'⛑️'));
 ['iron','silver'].forEach(m=>G('head','helm_viking',m,'Elmo Viking '+MN[m][0],MN[m][1],'⛑️'));
 ['steel','gold'].forEach(m=>G('head','helm_great',m,'Grande Elmo '+MN[m][0],MN[m][1]+1,'⛑️'));
 G('head','helm_pointed','steel','Elmo Pontudo',2,'⛑️');
 [['wand','Varinha Mágica',1],['staff_crystal','Cajado de Cristal',2],['staff_crystal_p','Cajado Ametista',3],['staff_gnarled','Cajado da Floresta',2],['staff_diamond','Cajado de Diamante',4]].forEach(([s,n,r])=>G('weapon',s,'',n,r,'🪄'));
 [['sword','Espada de Aço',1],['saber','Sabre de Prata',2],['sword_gold','Espada de Ouro',3],['glowsword','Espada de Luz',4]].forEach(([s,n,r])=>G('weapon',s,'',n,r,'🗡️'));
 [['bow','Arco Simples',1],['bow_recurve','Arco Recurvo',2],['bow_great','Grande Arco Élfico',3]].forEach(([s,n,r])=>G('weapon',s,'',n,r,'🏹'));
 G('off','shield','','Escudo Espartano',2,'🛡️');G('off','shield_crusader','','Escudo do Cruzado',3,'🛡️');
})();
const gearOf=id=>GEAR.find(g=>g.id===id);
const SLOTS=[['head','⛑️','Cabeça'],['chest','🦺','Corpo'],['back','🧣','Costas'],['legs','👖','Pernas'],['feet','🥾','Pés'],['weapon','🗡️','Arma'],['off','🛡️','Escudo']];
const wtype=h=>{const w=h.eq.weapon||'';return /sword|saber/.test(w)?'slash':/bow/.test(w)?'shoot':'cast'};
function heroParts(h,eq){
 eq=eq||h.eq;const r=RACES[h.race]||RACES.humana,ps=[['body',h.skin],[r.head,h.skin]];
 for(const e of r.ex)ps.push(Array.isArray(e)?e:[e,h.skin]);
 if(h.hair)ps.push([h.hair,h.hairC]);
 for(const k in eq){const g=gearOf(eq[k]);if(g)ps.push(g.col?[g.sp,g.col]:[g.sp])}
 /* sempre vestida: sem roupa no corpo ganha blusa; vestido vira vestido longo; sem calça/saia ganha saia */
 const ch=eq.chest||'';
 if(!ch)ps.push(['blouse']);
 if(!eq.legs&&!/^robe/.test(ch))ps.push(/^dress/.test(ch)?['skirt_belle','pink']:['skirt','pink']);
 return ps;
}
const power=h=>Object.values(h.eq).reduce((s,id)=>s+((gearOf(id)||{}).pw||0),0)+(typeof P!=='undefined'&&P&&h===P.hero?forgeB():0);
const hero=()=>P.hero;

/* ===== mundo infinito ===== */
function fmix(h){h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);h^=h>>>16;return h>>>0}
function hsh(x,y,s=0){return fmix(fmix(fmix((x|0)+0x9e3779b9)^Math.imul(y|0,0x27d4eb2d))^Math.imul(s|0,0x165667b1))}
const BIO={
 mat:{nm:'Montanhas dos Números',ic:'⛰️',deco:['⛰️','🪨','🏔️'],t:'#b9a6f5',t2:'#8b6fe0'},
 por:{nm:'Floresta das Palavras',ic:'🌲',deco:['🌲','🌳','🍃'],t:'#6fcf7f',t2:'#2f9e4f'},
 ing:{nm:'Mar do Inglês',ic:'🌊',deco:['🌊','🐚','⛵'],t:'#7cc4ff',t2:'#2f8fe0'},
 esp:{nm:'Deserto Español',ic:'🌵',deco:['🌵','🏜️','🦂'],t:'#ffd59e',t2:'#f0a94b'},
 cie:{nm:'Jardim da Ciência',ic:'🍄',deco:['🍄','🌸','🦋'],t:'#9ee6c9',t2:'#2fb894'},
 fis:{nm:'Planalto Elétrico',ic:'⚡',deco:['⚡','🔋','🧲'],t:'#ffb3cf',t2:'#e0558a'},
 log:{nm:'Cavernas da Lógica',ic:'🧩',deco:['🕳️','💎','🦇'],t:'#a9a2d8',t2:'#5c4bc4'},
 geo:{nm:'Planícies do Mundo',ic:'🌾',deco:['🌾','🌻','🐄'],t:'#d7e88a',t2:'#9bbb3a'},
 fin:{nm:'Vale do Ouro',ic:'💰',deco:['💰','🪙','🏦'],t:'#ffe08a',t2:'#e0a80b'}
};
const BKEYS=Object.keys(BIO);
const zcache={};
function zone(x,y){
 const k=x+','+y;if(zcache[k])return zcache[k];
 const cx=Math.floor(x/5),cy=Math.floor(y/5);let best=1e9,b='geo';
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=cx+i,c=cy+j,hh=hsh(a,c,3),px=a*5+hh%5,py=c*5+(hh>>>8)%5,d=(px-x)**2+(py-y)**2;if(d<best){best=d;b=BKEYS[hsh(a,c,7)%9]}}
 const h=hsh(x,y,11),dist=Math.round(Math.hypot(x,y));
 let type=x===0&&y===0?'capital':h%31===1&&dist>2?'city':h%13===2&&dist>1?'dungeon':h%9===3?'chest':'camp';
 if(dist<=1&&!(x===0&&y===0))b=b==='ing'?'geo':b;
 return zcache[k]={x,y,k,b,dist,type,h,f:Math.max(1,1+Math.floor(dist*.7))};
}
const MONS=[
 {nm:'Ratinho Travesso',p:[['body','fur_grey'],['h_mouse','fur_grey'],['tunic']],d:0},
 {nm:'Coelho Bagunceiro',p:[['body','fur_white'],['h_rabbit','fur_white'],['blouse']],d:0},
 {nm:'Porquinho Guloso',p:[['body','light'],['h_pig','light'],['tunic'],['pants','blue']],d:1},
 {nm:'Ovelha Sonolenta',p:[['body','fur_white'],['h_sheep','fur_white'],['robe_brown']],d:2},
 {nm:'Goblin Espertinho',p:[['body','green'],['h_goblin','green'],['leather','brown'],['wand']],d:3},
 {nm:'Esqueleto Dançarino',p:[['body_skeleton'],['h_skeleton'],['sword']],d:5},
 {nm:'Abóbora Assombrada',p:[['body','light'],['h_jack'],['robe_black'],['staff_gnarled']],d:6},
 {nm:'Javali Guerreiro',p:[['body','fur_brown'],['h_boar','fur_brown'],['leather','black'],['saber']],d:8},
 {nm:'Lobisomem',p:[['tail_wolf'],['body','fur_grey'],['h_wolfm','fur_grey'],['pants','black'],['sword']],d:10},
 {nm:'Homem-Lagarto',p:[['tail_lizard','dark_green'],['body','dark_green'],['h_lizardm','dark_green'],['chain','iron'],['saber']],d:12},
 {nm:'Orc Bravo',p:[['body','dark_green'],['h_orcm','dark_green'],['plate','iron'],['helm_viking','iron'],['sword']],d:15},
 {nm:'Troll da Ponte',p:[['body','pale_green'],['h_troll','pale_green'],['leather','brown'],['staff_gnarled']],d:18},
 {nm:'Minotauro',p:[['body','fur_brown'],['h_minotaur','fur_brown'],['legion','bronze'],['shield']],d:22},
 {nm:'Vampiro da Lua',p:[['cape','red'],['body','light'],['h_vampire','light'],['robe_black'],['staff_diamond']],d:26},
 {nm:'Alienígena Estelar',p:[['body','lavender'],['h_alien','lavender'],['plate','silver'],['glowsword']],d:30}
];
const RANKS=['','Jovem','Guerreiro','Capitão','Chefe','Ancião','Lendário','Mítico','Cósmico','Eterno'];
function monOf(z){
 const ok=MONS.filter(m=>m.d<=z.dist),pool=ok.slice(-5),m=pool[z.h%pool.length];
 const tier=Math.floor(z.dist/12),rk=tier<RANKS.length?RANKS[tier]:'Eterno '+'★'.repeat(Math.min(5,tier-RANKS.length+1));
 const wt=/sword|saber|glowsword/.test(JSON.stringify(m.p))?'slash':'cast';
 if(z.type==='dungeon'){const q=z.h%2?'Rei':'Rainha';return{nm:`${q} ${m.nm}${rk?' '+rk:''}`,p:[...m.p,['cape_trim','purple'],['crown']],wt,boss:1}}
 return{nm:m.nm+(rk?' '+rk:''),p:m.p,wt};
}
const ST3={mat:'#b9a8ff',por:'#a8e6a0',ing:'#a6d8ff',esp:'#ffd29a',cie:'#a8f0d8',fis:'#ffb0d4',log:'#c4bcf5',geo:'#eaf0a0',fin:'#ffe07a'},SL3={mat:'Roxa',por:'Verde',ing:'Azul',esp:'Laranja',cie:'Menta',fis:'Rosa',log:'Lilás',geo:'Amarela',fin:'Dourada'},SLC={mat:'#9a7cff',por:'#5fd16a',ing:'#4fb0ff',esp:'#ff9a3a',cie:'#3fe0b0',fis:'#ff6fb0',log:'#a08cff',geo:'#d8e04a',fin:'#ffc93a'};
const SKN=[['minion','Esqueletinho',0],['srogue','Esqueleto Ladino',5],['smage','Esqueleto Mago',9],['warrior','Esqueleto Guerreiro',13]];
const monOf2=monOf;
monOf=function(z){const m=monOf2(z);if(!use3D())return m;
 const tier=Math.floor(z.dist/12),rk=tier<RANKS.length?RANKS[tier]:'Eterno',bn=BIO[z.b].nm.split(' ').slice(-2).join(' ');
 if(z.type==='dungeon'){const k=z.dist>=10&&z.h%2?'smage':'warrior';return{nm:`${z.h%2?'Rei':'Rainha'} Esqueleto ${bn}${rk?' '+rk:''}`,p:m.p,wt:k==='smage'?'cast':'slash',boss:1,e3:{kind:k,tint:ST3[z.b],eye:SLC[z.b],scale:1.25}}}
 if(z.dist<3||(z.h%3===0&&z.dist<9))return{nm:`Geleca ${SL3[z.b]}${rk?' '+rk:''}`,p:m.p,wt:'slash',e3:{slime:1,col:SLC[z.b],scale:1+Math.min(.5,z.dist*.03)}};
 const ok=SKN.filter(s=>s[2]<=z.dist),sk=ok[(z.h>>>4)%ok.length];
 return{nm:`${sk[1]} ${bn}${rk?' '+rk:''}`,p:m.p,wt:sk[0]==='smage'?'cast':'slash',e3:{kind:sk[0],tint:ST3[z.b],eye:SLC[z.b]}}};
const W0=()=>P.world;
/* ===== 3D ===== */
const use3D=()=>W3D.ok&&S.parent.set.g3d!==false;
function heroPic(h,eq,cls,full){return use3D()&&W3D.loaded?`<img class="${cls} h3" src="${W3D.snap(h,eq||h.eq,full?256:128,{full})}" alt="">`:sprImg(heroParts(h,eq),'front',cls)}
function heroBig(h,eq,cls,id){return use3D()&&W3D.loaded?`<div class="stage3d ${cls}" id="${id||'st3'}"></div>`:spr(heroParts(h,eq),{anim:'down',cls:'big'})}
function mountStage(h,eq,id,o){const el=document.getElementById(id||'st3');if(el&&use3D()&&W3D.loaded)return W3D.stage(el,h,eq||h.eq,o)}
function need3D(fn){if(!use3D()||W3D.loaded)return false;app.innerHTML=`<div class="load3d"><div class="spin3d">🗺️</div><p>Preparando o mundo 3D…</p></div>`;W3D.ready().then(ok=>{if(cur===fn)fn()});return true}
let MV=null,pathT=null;
const won=k=>W0().won[k];
const canGo=(x,y)=>{const w=W0();return use3D()?W3D.hexDist(x,y,w.x,w.y)===1:Math.abs(x-w.x)+Math.abs(y-w.y)===1};

/* ===== topo e navegação ===== */
function topA(){
 return `<div class="top"><div class="me">${P.hero.made?heroPic(P.hero,P.hero.eq,'mini'):''}<div style="flex:1">
  <b>Alice</b> · Nv ${P.lvl} <span class="mute">${titleOf(P.lvl)}</span>
  <div class="xp" title="experiência"><i style="width:${Math.min(100,P.xp/need(P.lvl)*100)}%"></i></div></div></div>
  <span class="pill sun">🪙 ${P.coins}</span><span class="pill gem">💎 ${P.gems}</span><span class="pill">🔥 ${P.streak.days}</span>
  <button class="ib" data-act="music" aria-label="Música">${S.parent.set.musicA?'🎵':'🔇'}</button><button class="ib" data-act="logout">🔁</button></div>`;
}
function navA(on){return `<nav class="bnav">${[['map','🗺️','Mundo'],['heroi','🦸‍♀️','Heroína'],['bank','🏦','Banco'],['cine','🎬','Cinema'],['prizes','🎁','Prêmios'],['medals','🏆','Conquistas']].map(([a,i,t])=>`<button data-act="${a}" class="${on===a?'on':''}"><span>${i}</span>${t}${a==='heroi'&&P.chests>0?'<em class="dotb"></em>':''}</button>`).join('')}</nav>`}

/* ===== missões diárias ===== */
const MPOOL=[{k:'win',nm:'Vença 3 batalhas',g:3},{k:'ok',nm:'Acerte 15 perguntas',g:15},{k:'perfect',nm:'Vença uma batalha sem errar',g:1},{k:'combo5',nm:'Faça um combo de 5 acertos',g:1},{k:'save',nm:'Guarde 20 moedas no cofrinho',g:20},{k:'explore',nm:'Descubra 3 terras novas',g:3},{k:'power',nm:'Use 3 poderes',g:3},{k:'win:R',nm:'',g:1}];
function ensureMissions(){
 if(P.mis.date===today()&&P.mis.list.length)return;
 const list=shuffle(MPOOL).slice(0,3).map(m=>{if(m.k==='win:R'){const r=pick(REG);return{k:'win:'+r.id,nm:`Vença 1 batalha de ${r.sub} (${BIO[r.id].nm})`,g:1,n:0}}return{k:m.k,nm:m.nm,g:m.g,n:0}});
 P.mis={date:today(),list,bonus:false};
}
function mission(k,n=1){
 if(!P||P.id!=='alice')return;
 for(const m of P.mis.list){if(m.k===k&&!m.done){m.n=Math.min(m.g,m.n+n);if(m.n>=m.g){m.done=true;P.coins+=30;P.gems++;sfx.coin();setTimeout(()=>toast(`🎯 Missão cumprida: ${m.nm}! +30 🪙 +1 💎`),300);logEv('alice','Missão cumprida: '+m.nm)}}}
 if(!P.mis.bonus&&P.mis.list.length&&P.mis.list.every(m=>m.done)){P.mis.bonus=true;P.chests++;setTimeout(()=>toast('🎁 Todas as missões feitas! Você ganhou um baú!'),2200)}
}

/* ===== criação da heroína ===== */
function renderCreate(){
 if(need3D(renderCreate))return;
 MK=MK||JSON.parse(JSON.stringify(P.hero));if(!MK.cls)MK.cls='maga';
 const st=CLS[MK.cls].start,eq={};for(const k in st)eq[k]=st[k];
 const prev=Object.assign({},MK,{eq:P.hero.made?P.hero.eq:eq});
 const steps=['Raça','Classe','Visual'];
 let body='';
 if(mkStep===0)body=`<div class="mkgrid">${Object.entries(RACES).map(([k,r])=>{const h=Object.assign({},MK,{race:k,skin:r.skins.includes(MK.skin)?MK.skin:r.skins[0]});return `<button class="mkc ${MK.race===k?'on':''}" data-act="mkrace" data-v="${k}">${heroPic(h,prev.eq,'mkp',1)}<b>${r.ic} ${r.nm}</b><span class="small">${r.bonus}</span></button>`}).join('')}</div>`;
 else if(mkStep===1)body=`<div class="mkgrid">${Object.entries(CLS).map(([k,c])=>{const e={};for(const s in c.start)e[s]=c.start[s];return `<button class="mkc ${MK.cls===k?'on':''}" data-act="mkcls" data-v="${k}">${heroPic(MK,e,'mkp',1)}<b>${c.ic} ${c.nm}</b><span class="small">${c.ds}</span><span class="small">${c.pw.slice(0,2).map(p=>p.ic+' '+p.nm).join(' · ')}</span></button>`}).join('')}</div>`;
 else body=`<h3>Cor</h3><div class="sws">${RACES[MK.race].skins.map(c=>`<button class="swb ${MK.skin===c?'on':''}" style="background:${SKINCSS[c]||'#ccc'}" data-act="mkset" data-k="skin" data-v="${c}" aria-label="${c}"></button>`).join('')}</div>
  <h3>Cabelo</h3><div class="mkgrid small3">${HAIRS_R.map(([id,nm])=>`<button class="mkc ${MK.hair===id?'on':''}" data-act="mkset" data-k="hair" data-v="${id}">${heroPic(Object.assign({},MK,{hair:id}),use3D()?prev.eq:{},'mks')}<span class="small">${nm}</span></button>`).join('')}</div>
  <h3>Cor do cabelo</h3><div class="sws">${HAIRCOL.map(c=>`<button class="swb ${MK.hairC===c?'on':''}" style="background:${HAIRCSS[c]}" data-act="mkset" data-k="hairC" data-v="${c}" aria-label="${c}"></button>`).join('')}</div>`;
 app.innerHTML=`<div class="mk"><div class="mkhead"><h1 class="logo sm">Crie sua heroína</h1><div class="steps">${steps.map((s,i)=>`<button class="${mkStep===i?'on':''}" data-act="mkstep" data-v="${i}">${i+1}. ${s}</button>`).join('')}</div></div>
 <div class="mkbody"><div class="mkprev"><div class="stagebg">${heroBig(prev,prev.eq)}</div><p class="big2">${RACES[MK.race].ic} ${RACES[MK.race].nm} ${CLS[MK.cls].ic} ${CLS[MK.cls].nm}</p><p class="small">${RACES[MK.race].bonus}</p>
 <div class="row c">${mkStep>0?`<button data-act="mkstep" data-v="${mkStep-1}">◀ Voltar</button>`:''}${mkStep<2?`<button class="leaf bigb" data-act="mkstep" data-v="${mkStep+1}">Próximo ▶</button>`:`<button class="sun bigb" data-act="mkdone">${P.hero.made?'Salvar ✔':'Começar a aventura! ⚔️'}</button>`}${P.hero.made?'<button data-act="heroi">Cancelar</button>':''}</div></div>
 <div class="mkopts card">${body}</div></div></div>`;
 mountStage(prev,prev.eq,'st3',{anim:'Cheer'});
}

/* ===== mapa infinito ===== */
function nearest(type){const w=W0();let best=null;for(let r=1;r<=14&&!best;r++)for(let x=w.x-r;x<=w.x+r;x++)for(let y=w.y-r;y<=w.y+r;y++){if(Math.max(Math.abs(x-w.x),Math.abs(y-w.y))!==r)continue;const z=zone(x,y);if(z.type===type&&!won(z.k)){if(!best||Math.hypot(x-w.x,y-w.y)<Math.hypot(best.x-w.x,best.y-w.y))best=z}}return best}
function dirTxt(z){const w=W0(),dx=z.x-w.x,dy=z.y-w.y,p=[];if(dy)p.push(`${Math.abs(dy)} ${dy<0?'⬆️ norte':'⬇️ sul'}`);if(dx)p.push(`${Math.abs(dx)} ${dx>0?'➡️ leste':'⬅️ oeste'}`);return p.join(' e ')}
/* roupas novas (v3.2): quem ainda está com a roupa inicial antiga ganha a nova; as antigas continuam na mochila */
const OLDSTART={maga:{chest:'robe',head:'hat_wizard',weapon:'wand',feet:'shoes:black'},guerreira:{chest:'leather:leather',legs:'skirt:maroon',feet:'boots:brown',weapon:'sword',off:'shield'},arqueira:{chest:'tunic',legs:'leggings:forest',feet:'boots_fold:brown',weapon:'bow',back:'cape:forest'},curandeira:{chest:'robe_white',head:'tiara',weapon:'staff_crystal',feet:'shoes:white'}};
function heroV2(){const h=P.hero;if(!h||!h.made||h.v2)return;h.v2=1;const st=CLS[h.cls]&&CLS[h.cls].start;if(!st)return;
 for(const id of Object.values(st))if(gearOf(id)&&!P.gear.includes(id))P.gear.push(id);
 const old=OLDSTART[h.cls]||{};for(const k of SLOTS.map(x=>x[0]))if(!h.eq[k]||h.eq[k]===old[k])h.eq[k]=st[k]||h.eq[k];
 for(const k in h.eq)if(!h.eq[k])delete h.eq[k];save()}
function renderMap(){heroV2();
 if(!P.hero.made){mkStep=0;MK=null;return go(renderCreate)}
 if(use3D())return renderMap3D();
 const w=W0(),R2=innerWidth<640?3:3,RX=innerWidth<640?2:4,here=zone(w.x,w.y),dg=nearest('dungeon');reveal(w.x,w.y);
 let tiles='';
 for(let y=w.y-R2;y<=w.y+R2;y++)for(let x=w.x-RX;x<=w.x+RX;x++){
  const z=zone(x,y),b=BIO[z.b],seen=w.seen[z.k]||Math.abs(x-w.x)+Math.abs(y-w.y)<=1,me=x===w.x&&y===w.y,adj=canGo(x,y),v=won(z.k);
  if(!seen){tiles+=`<div class="wt fog" style="--t:${b.t};--t2:${b.t2}"><span class="deco">${b.deco[z.h%3]}</span><span class="cloud2">☁️</span></div>`;continue}
  const ic=z.type==='capital'?'🏰':z.type==='city'?'🏘️':z.type==='dungeon'?(v?'🏳️':'🐉'):z.type==='chest'?(v?'📭':'🎁'):v?'⭐':'';
  tiles+=`<button class="wt ${adj?'adj':''} ${me?'me':''} ${v?'won':''} t-${z.type}" style="--t:${b.t};--t2:${b.t2}" ${adj?`data-act="walk" data-v="${x},${y}"`:'disabled'} aria-label="${b.nm} ${z.type}">
   <span class="deco">${b.deco[z.h%3]}</span>${ic?`<span class="ti">${ic}</span>`:''}${me?`<span class="herotile" id="ht">${spr(heroParts(P.hero),{anim:'front',cls:'hmap'})}</span>`:''}${!v&&z.type!=='capital'&&z.type!=='city'&&!me?`<span class="wmon">${sprImg(monOf(z).p,'left','tm')}</span><span class="lv">Nv${z.f}</span>`:''}</button>`;
 }
 const cols=RX*2+1;
 app.innerHTML=topA()+`
 <div class="world" style="--cols:${cols}">${tiles}</div>
 <div class="dpad"><button data-act="step" data-v="0,-1" aria-label="norte">⬆️</button><div><button data-act="step" data-v="-1,0" aria-label="oeste">⬅️</button><button data-act="here">${here.type==='capital'||here.type==='city'?'🏰 Entrar':'⚔️ Treinar'}</button><button data-act="step" data-v="1,0" aria-label="leste">➡️</button></div><button data-act="step" data-v="0,1" aria-label="sul">⬇️</button></div>
 <div class="row c"><button data-act="tp" data-v="0,0">🌀 Portal para a Capital</button>${w.cities.length>1?`<button data-act="portals">🌀 Outros portais (${w.cities.length-1})</button>`:''}</div>
 <div class="mapgrid">
  <div class="card mis"><h3>🎯 Missões de hoje</h3>${P.mis.list.map(m=>`<div class="mrow ${m.done?'done':''}"><span>${m.done?'✅':'⬜'} ${esc(m.nm)}</span><span class="t"><i style="width:${m.n/m.g*100}%"></i></span><b>${m.n}/${m.g}</b></div>`).join('')}</div>
  ${questCard()}<div class="card side2"><p><b>📍 ${BIO[here.b].nm}</b> · Nível da terra ${here.f}</p><p class="small">🗺️ ${Object.keys(w.won).length} terras conquistadas · 🧭 mais longe: ${w.maxD}</p>
  ${dg?`<p class="small">🐉 Masmorra mais perto: ${dirTxt(dg)}</p>`:''}
  ${P.chests>0?`<button class="chestbtn" data-act="chest"><span class="chesticon">${chestSVG()}</span><b>Abrir baú! (${P.chests})</b></button>`:''}</div>
 </div>
 <p class="cloud" id="cloud">${cloudTxt()}</p>`+navA('map');
}
function walkTo(x,y){
 if(use3D()){pathT=null;return walk3D(x,y)}
 if(moving)return;const w=W0(),dx=x-w.x,dy=y-w.y;if(Math.abs(dx)+Math.abs(dy)!==1)return;
 moving=true;const ht=$('#ht'),c=ht&&ht.querySelector('canvas');
 if(c)sprSet(c,dx>0?'right':dx<0?'left':dy<0?'up':'down');
 if(ht){ht.style.transition='transform .45s linear';ht.style.transform=`translate(calc(${dx*100}% + ${dx*4}px),calc(${dy*100}% + ${dy*4}px))`}
 sfx.pop();
 setTimeout(()=>{moving=false;arrive(x,y)},470);
}
function reveal(x,y){const w=W0();let nw=0;if(use3D()){for(let q=-2;q<=2;q++)for(let r=Math.max(-2,-q-2);r<=Math.min(2,-q+2);r++){const k=(x+q)+','+(y+r);if(!w.seen[k]){w.seen[k]=1;nw++}}return nw}for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,0],[-2,0],[0,2],[0,-2]]){const k=(x+a)+','+(y+b);if(!w.seen[k]){w.seen[k]=1;nw++}}return nw}
function arrive(x,y){
 const w=W0();w.px=w.x;w.py=w.y;w.x=x;w.y=y;const z=zone(x,y);
 const isNew=!w.seen[z.k]||!w.visited[z.k];w.visited[z.k]=1;reveal(x,y);
 if(isNew)mission('explore');
 if(z.dist>w.maxD)w.maxD=z.dist;
 if(z.type==='city'&&!w.cities.includes(z.k)){w.cities.push(z.k);toast('🌀 Novo portal descoberto!');logEv('alice',`Descobriu uma cidade em ${z.k}`)}
 save();const qd=advArrive(z);
 if((z.type==='camp'||z.type==='dungeon'||z.type==='chest')&&!won(z.k)){pathT=null;return encounter(z)}
 if(z.type==='city'||z.type==='capital'){pathT=null;return go(()=>renderCity(z))}
 if(use3D()&&MV&&cur===renderMap){if(qd){pathT=null;return renderMap()}mapHud();MV.reveal();if(pathT)setTimeout(stepToward,40);return}
 renderMap();
}
function encounter(z){
 const m=monOf(z);
 modal(`<p class="warn">${m.boss?'⚠️ MASMORRA! ⚠️':z.type==='chest'?'🎁 Um tesouro protegido!':'⚔️ Encontro!'}</p><div class="encspr">${use3D()&&W3D.loaded?`<img class="big3" src="${W3D.snapEnemy(m,256)}" alt="">`:spr(m.p,{anim:'idle',flip:true,cls:'big'})}</div><h2>${esc(m.nm)}</h2><p>${BIO[z.b].ic} ${REG.find(r=>r.id===z.b).sub} · Nível ${z.f}</p>
 <div class="row c"><button class="coral bigb" data-act="fight" data-v="${z.k}">Lutar! ⚔️</button><button data-act="runaway">Voltar</button></div>`,m.boss?'boss':'');
 say(m.boss?`Cuidado! ${m.nm}!`:`Um ${m.nm} apareceu!`);if(m.boss)sfx.boss();
}

/* ===== cidades: loja, estalagem, banco ===== */
function shopList(z){const d=today(),pool=GEAR.filter(g=>!P.gear.includes(g.id)),n=6,out=[];let s=hsh(z.x,z.y,+d.replace(/-/g,'')%100000);
 const mx=z.type==='capital'?2:Math.min(4,1+Math.floor(z.dist/8));const ok=pool.filter(g=>g.rar<=mx);
 for(let i=0;i<n&&ok.length;i++){s=hsh(s,i,5);const g=ok.splice(s%ok.length,1)[0];out.push(g)}return out}
function gearCard(g,mode){
 const own=P.gear.includes(g.id),on=Object.values(P.hero.eq).includes(g.id);
 let btn='';
 if(mode==='shop')btn=own?'<span class="mute small">Já é sua</span>':`<button class="sun" data-act="buyg" data-v="${g.id}" ${P.coins<g.p?'disabled':''}>🪙 ${g.p}</button>${P.bank.goal===g.id?'<span class="mute small">🎯 meta</span>':`<button class="tiny" data-act="goal" data-v="${g.id}">🎯 Virar meta</button>`}`;
 else btn=`<button class="${on?'ink':'leaf'}" data-act="equip" data-v="${g.id}">${on?'Tirar':'Usar'}</button>`;
 const tryEq=Object.assign({},P.hero.eq,{[g.slot]:g.id});
 return `<div class="item ${on?'eq':''}" style="--rc:${GRC[g.rar]}">${heroPic(P.hero,tryEq,'gi',1)}<b>${esc(g.nm)}</b><span class="rar" style="background:${GRC[g.rar]}">${GRN[g.rar]} · ⚡${g.pw}</span>${btn}</div>`;
}
function renderCity(z){
 const cap=z.type==='capital',nm=cap?'Capital do Reino':`Vila ${['das Flores','do Sol','da Lua','dos Ventos','do Rio','das Estrelas','do Cristal','do Arco-íris'][z.h%8]}`;
 app.innerHTML=topA()+`<div class="banner city" style="background:linear-gradient(135deg,${BIO[z.b].t2},#5c4bc4)"><div style="font-size:64px">${cap?'🏰':'🏘️'}</div><div style="flex:1"><h2>${nm}</h2><p>Lugar seguro. Compre equipamentos, descanse e guarde dinheiro no banco.</p></div><button data-act="map">🗺️ Mundo</button></div>
 <div class="card"><h3>🛒 Loja de equipamentos <span class="mute small">(muda todo dia)</span></h3><div class="grid gear">${shopList(z).map(g=>gearCard(g,'shop')).join('')||'<p class="mute">Você já tem tudo daqui!</p>'}</div></div>
 <div class="card"><h3>🍵 Estalagem</h3><div class="grid gear">
  <div class="item"><span class="ie">🧪</span><b>Poção de vida</b><span class="mute small">+1 coração · você tem ${P.inv.potion}</span><button class="sun" data-act="buyc" data-v="potion" ${P.coins<30?'disabled':''}>🪙 30</button></div>
  <div class="item"><span class="ie">🦉</span><b>Dica da coruja</b><span class="mute small">Some 2 erradas · você tem ${P.inv.hint}</span><button class="sun" data-act="buyc" data-v="hint" ${P.coins<20?'disabled':''}>🪙 20</button></div>
  <div class="item"><span class="ie">🔮</span><b>Mudar visual</b><span class="mute small">Raça, classe e cabelo</span><button class="leaf" data-act="remake">Grátis</button></div>
  <div class="item"><span class="ie">🏦</span><b>Banco</b><span class="mute small">Cofrinho, investir, emprestar</span><button class="leaf" data-act="bank">Entrar</button></div></div></div>`+cityAdv(z)+navA('map');
}

/* ===== batalha ===== */
function startBattle(zk,train){
 const [x,y]=zk.split(',').map(Number),z=zone(x,y),m=monOf(z),r=RACES[P.hero.race]||{};
 const boss=!!m.boss,hp=Math.min(14,(boss?8:4)+Math.floor(z.dist/6)),hearts=3+(P.hero.race==='orc'?1:0);
 B={zk,z,rid:z.b,f:z.f,boss,train,hp,max:hp,hearts,maxH:hearts,errors:0,correct:0,combo:0,best:0,bonus:0,seen:new Set(),re:[],lock:false,
  mana:P.hero.race==='fada'?2:0,shield:0,freeHint:P.hero.race==='elfa'?1:0,catLife:P.hero.race==='felina'?1:0,m,used:0};
 if(use3D()&&W3D.loaded){B.el3=document.createElement('div');B.el3.className='b3d';B.v3=1}
 cur=renderBattle;closeM();nextQ();
 if(B.v3){B.v3=W3D.battle(B.el3,{hero:P.hero,m,biome:z.b});const a=$('#arena');if(a)a.classList.add('a3')}
}
function nextQ(){
 let it;
 if(B.re.length&&(Math.random()<.45||B.hp<=1))it=B.re.shift();
 else{for(let i=0;i<10;i++){it=gen(B.rid,B.f);if(!B.seen.has(it.q))break}}
 B.seen.add(it.q);B.cur=Object.assign({},it,{opts:shuffle([it.a,...it.w])});B.lock=false;B.hinted=false;
 renderBattle();if(S.parent.set.autoRead)speakQ();
}
function speakQ(){const c=B.cur;say(c.say||[[c.q.replace(/\n/g,'. '),'pt-BR']])}
const hearts=()=>'❤️'.repeat(Math.max(0,B.hearts))+'🤍'.repeat(Math.max(0,B.maxH-B.hearts));
const manaH=()=>`<span class="mana" aria-label="mana ${B.mana}">${[0,1,2,3,4,5].map(i=>`<i class="${i<B.mana?'on':''}"></i>`).join('')}</span>`;
function powersH(){const c=CLS[P.hero.cls];return c.pw.filter(p=>P.lvl>=p.lv).map(p=>`<button class="pwb ${B.mana>=p.cost?'rdy':''}" data-act="pw" data-v="${p.id}" ${B.mana>=p.cost?'':'disabled'} title="${p.nm}"><span>${p.ic}</span><small>${p.nm}<br>✨${p.cost}</small></button>`).join('')}
function renderBattle(){
 const z=B.z,b=BIO[z.b],c=B.cur;
 app.innerHTML=`<div class="battle rpg" style="--t:${b.t};--t2:${b.t2}">
 <div class="bbar"><button data-act="flee">← Fugir</button><span class="hearts" aria-label="${B.hearts} corações">${hearts()}</span>${manaH()}<b>${B.boss?'🐉 ':''}${esc(B.m.nm)}</b></div>
 <div class="arena ${B.v3?'a3':''}" id="arena"><div class="bgdeco">${b.deco.join(' ')}</div>
  <div class="side"><div class="herobox" id="hb">${B.v3?'':spr(heroParts(P.hero),{anim:'idle',cls:'fight'})}</div><div class="nm">Alice · Nv ${P.lvl} ${B.shield?'🛡️':''}</div></div>
  <div class="side"><div class="hp" aria-label="vida do monstro"><i style="width:${B.hp/B.max*100}%"></i><span>${B.hp}/${B.max}</span></div><div class="monbox" id="mb">${B.v3?'':spr(B.m.p,{anim:'idle',flip:true,cls:'fight'+(B.boss?' bossg':'')})}</div><div class="nm">Nível ${B.f}</div></div>
  ${B.combo>=3?`<div class="combo">COMBO x${B.combo} 🔥</div>`:''}
 </div>
 <div class="pwbar">${powersH()}</div>
 <div class="qcard">
  <div class="qtop"><button class="spk" data-act="speak" aria-label="Ouvir a pergunta">🔊</button><p class="q">${esc(c.q)}</p></div>
  <div class="opts">${c.opts.map((o,i)=>`<button data-act="ans" data-v="${i}">${esc(o)}</button>`).join('')}</div>
  <div class="tools"><button data-act="hint" ${P.inv.hint>0||B.freeHint?'':'disabled'}>🦉 Dica (${P.inv.hint+B.freeHint})</button><button data-act="potion" ${P.inv.potion>0&&B.hearts<B.maxH?'':'disabled'}>🧪 Poção (${P.inv.potion})</button><span class="pill" style="margin-left:auto">✅ ${B.correct} · ⚡ Poder ${power(P.hero)}</span></div>
  <div id="fb"></div>
 </div></div>`;
 if(B.v3)$('#arena').prepend(B.el3);
}
const PRAISE=['Isso!','Muito bem, Alice!','Genial!','Arrasou!','Perfeito!','Mandou bem!','Que inteligente!'];
const TAUNT=['Hehe! Errou!','Essa era fácil!','Tente de novo!','Ha ha!'];
function floatTxt(txt,cls='dmg'){const a=$('#arena');if(!a)return;const d=document.createElement('div');d.className=cls;d.textContent=txt;a.appendChild(d);setTimeout(()=>d.remove(),1200)}
function fly(ic,rev){const a=$('#arena');if(!a)return;const d=document.createElement('div');d.className='proj'+(rev?' rev':'');d.textContent=ic;a.appendChild(d);setTimeout(()=>d.remove(),700)}
function heroAtk(ic){if(B&&B.v3&&B.v3.heroAttack)return B.v3.heroAttack(wtype(P.hero));const c=$('#hb canvas');sprPlay(c,wtype(P.hero));const t=wtype(P.hero);setTimeout(()=>fly(ic||(t==='shoot'?'➶':t==='slash'?'💫':'✨')),t==='shoot'?350:150)}
function hitMon(dmg,txt){
 B.hp=Math.max(0,B.hp-dmg);
 const v3=B.v3;setTimeout(()=>{if(v3&&v3.monHit)v3.monHit(B&&B.hp<=0);const mb=$('#mb');if(mb){mb.classList.remove('hit');void mb.offsetWidth;mb.classList.add('hit')}$('#arena')?.classList.add('shake');floatTxt(txt||('-'+dmg));const hp=$('.hp i');if(hp)hp.style.width=(B.hp/B.max*100)+'%';const hs=$('.hp span');if(hs)hs.textContent=B.hp+'/'+B.max;if(B.hp<=0)sprPlay($('#mb canvas'),'hurt')},380);
}
function answer(i){
 if(B.lock)return;B.lock=true;
 const c=B.cur,ok=c.opts[i]===c.a,btns=[...app.querySelectorAll('.opts button')];
 const st=P.stats[B.rid]||(P.stats[B.rid]={c:0,w:0});
 btns.forEach((b,j)=>{b.disabled=true;if(c.opts[j]===c.a)b.classList.add('ok')});
 if(ok){
  st.c++;B.correct++;B.combo++;B.best=Math.max(B.best,B.combo);B.mana=Math.min(6,B.mana+1);
  const cth=P.hero.race==='lupina'?2:3,crit=B.combo>=5&&B.combo%5===0,pw=power(P.hero);
  let dmg=crit?(P.hero.race==='draconiana'?3:2):1;if(!crit&&Math.random()<Math.min(.4,pw/100))dmg++;
  if(B.combo>=cth)B.bonus++;
  sfx.ok();setTimeout(()=>sfx.hit(),200);mission('ok');if(B.combo===5)mission('combo5');
  heroAtk();hitMon(dmg,crit?`CRÍTICO! -${dmg} ⚡`:dmg>1?`-${dmg} 💥`:'-1');
  if(B.combo>=cth)floatTxt(`COMBO x${B.combo} 🔥`,'combo pop');
  say(c.after?[[pick(PRAISE),'pt-BR'],...c.after]:[[crit?'Golpe crítico!':pick(PRAISE),'pt-BR']]);
  setTimeout(()=>{if(B.hp<=0)winBattle();else nextQ()},c.after?1800:1350);
 }else{
  st.w++;B.errors++;B.combo=0;sfx.bad();btns[i].classList.add('no');
  B.re.push({q:c.q,a:c.a,w:c.w,exp:c.exp,say:c.say,after:c.after});
  if(B.v3&&B.v3.monAttack){const bl=!!(B.shield||B.catLife),v3=B.v3;v3.monAttack(()=>v3.heroHit(bl))}else{const mc=$('#mb canvas');sprPlay(mc,B.m.wt);setTimeout(()=>fly(B.m.wt==='slash'?'💢':'🌀',1),200)}
  let msg='';
  if(B.shield){B.shield=0;msg='🛡️ O escudo protegeu você!'}else if(B.catLife){B.catLife=0;msg='🐱 Vida extra de felina!'}else{B.hearts--;setTimeout(()=>{$('#hb')?.classList.add('hurt')},400)}
  floatTxt(msg||pick(TAUNT),'taunt');
  const h=$('.hearts');if(h)h.textContent=hearts();
  $('#fb').innerHTML=`<div class="fb"><b>Quase! A resposta certa é: ${esc(c.a)}</b><p>${esc(c.exp||'')}</p>${msg?`<p>${msg}</p>`:''}<button class="leaf" data-act="cont">Entendi! ▶</button></div>`;
  say([['A resposta certa é','pt-BR'],...(c.after||[[c.a,'pt-BR']]),[c.exp||'','pt-BR']]);
  $('#fb button').focus();
 }
 save();
}
function usePower(id){
 if(!B||B.lock)return;const p=CLS[P.hero.cls].pw.find(x=>x.id===id);if(!p||B.mana<p.cost||P.lvl<p.lv)return;
 B.mana-=p.cost;B.used++;mission('power');sfx.lvl();say(p.nm+'!');
 const c=$('#hb canvas');sprPlay(c,wtype(P.hero));
 if(B.v3&&B.v3.power){const col={maga:'#ff7a3a',guerreira:'#ffd84a',arqueira:'#9effa0',curandeira:'#ff9ad8'}[P.hero.cls]||'#9ef0ff';if(p.heal)B.v3.heal();else if(p.shield)B.v3.heal('#7fd0ff');else if(p.dmg)B.v3.power(col);else B.v3.heal('#ffe27a')}
 const fx=document.createElement('div');fx.className='pwfx';fx.textContent=p.ic;$('#arena')?.appendChild(fx);setTimeout(()=>fx.remove(),1100);
 if(p.heal){B.hearts=Math.min(B.maxH,B.hearts+p.heal);floatTxt('+'+p.heal+' ❤️','heal')}
 if(p.shield){B.shield=1;floatTxt('🛡️ Protegida!','heal')}
 if(p.reveal){const cc=B.cur,btns=[...app.querySelectorAll('.opts button')];let n=0;btns.forEach((b,i)=>{if(n<2&&cc.opts[i]!==cc.a&&!b.classList.contains('gone')){b.classList.add('gone');n++}})}
 if(p.dmg){if(!B.v3)setTimeout(()=>fly(p.ic),200);hitMon(p.dmg,`${p.ic} -${p.dmg}`)}
 B.lock=true;
 setTimeout(()=>{if(B.hp<=0)return winBattle();B.lock=false;const h=$('.hearts');if(h)h.textContent=hearts();const pb=$('.pwbar');if(pb)pb.innerHTML=powersH();const mn=$('.mana');if(mn)mn.outerHTML=manaH();const nm=$('#hb')?.nextElementSibling;if(nm)nm.textContent=`Alice · Nv ${P.lvl} ${B.shield?'🛡️':''}`},1100);
}
function addXP(n){P.xp+=n;let up=0;while(P.xp>=need(P.lvl)){P.xp-=need(P.lvl);P.lvl++;P.coins+=20;P.gems+=2;P.chests++;up++}return up}
function rollGear(dist,boost=0){
 const pool=GEAR.filter(g=>!P.gear.includes(g.id));if(!pool.length)return null;
 const d=Math.min(60,dist+boost),w={1:60,2:25+d*.6,3:8+d*.5,4:2+d*.3};
 let r=Math.random()*pool.reduce((s,g)=>s+w[g.rar],0);for(const g of pool){r-=w[g.rar];if(r<=0)return g}return pool[0];
}
function winBattle(){
 if(B.v3&&B.v3.win)B.v3.win();
 const z=B.z,stars=B.errors===0?3:B.errors===1?2:1,dd=Math.min(z.dist,80);
 let coins=8+dd*2+(B.boss?40+dd*2:0)+B.bonus,xp=20+dd*4+(B.boss?60:0),gems=(B.boss?3:0)+(stars===3?1:0);
 if(P.hero.race==='humana')coins=Math.round(coins*1.1);
 if(B.train){coins=Math.round(coins/2);xp=Math.round(xp/2)}
 const first=!won(z.k);
 if(!B.train||first)W0().won[z.k]=Math.max(won(z.k)||0,stars);
 P.coins+=coins;P.gems+=gems;P.wins++;if(stars===3)P.perfects++;if(B.boss&&first){P.bosses++;P.chests++}
 let loot=null;
 if(first&&(z.type==='chest'||B.boss||Math.random()<.22)){loot=rollGear(z.dist,B.boss?15:z.type==='chest'?8:0);if(loot)P.gear.push(loot.id);else P.coins+=50}
 const advH=advWin(z,B);
 const up=addXP(xp),bank=bankRound(),cm=cineEarn(3);
 mission('win');mission('win:'+B.rid);if(stars===3)mission('perfect');
 const na=checkAch();
 logEv('alice',`Venceu ${esc(B.m.nm)} (${REG.find(r=>r.id===B.rid).sub}, nível ${B.f}) com ${stars}⭐`);
 save();sfx.win();if(up)setTimeout(()=>sfx.lvl(),700);confetti(B.boss?140:70);
 say(`Vitória! ${up?'Você subiu para o nível '+P.lvl+'!':''}${loot?' Você ganhou '+loot.nm+'!':''}`);
 const newPw=up?CLS[P.hero.cls].pw.filter(p=>p.lv>P.lvl-up&&p.lv<=P.lvl):[];
 modal(`<h2 class="mh">${B.boss?'Masmorra conquistada!':'Vitória!'}</h2><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
  <p class="big2">+${coins} 🪙 · +${xp} XP${gems?` · +${gems} 💎`:''}</p>
  ${advH}${cm?`<p>🎬 +${cm} min de cinema</p>`:''}${B.bonus?`<p>🔥 Bônus de combo: +${B.bonus} 🪙 (melhor combo: ${B.best})</p>`:''}
  ${loot?`<div class="loot" style="--rc:${GRC[loot.rar]}"><span class="rar" style="background:${GRC[loot.rar]}">${GRN[loot.rar]}</span>${heroPic(P.hero,Object.assign({},P.hero.eq,{[loot.slot]:loot.id}),'gi',1)}<b>${esc(loot.nm)}</b> ⚡${loot.pw}<button class="leaf" data-act="equipnow" data-v="${loot.id}">Usar agora</button></div>`:''}
  ${up?`<p class="lvlup">🎉 NÍVEL ${P.lvl}! Ganhou um baú 🎁, +2 💎 e +20 🪙</p>`:''}
  ${newPw.map(p=>`<p class="lvlup">${p.ic} Novo poder: <b>${p.nm}</b>!</p>`).join('')}
  ${B.boss&&first?'<p>🎁 O chefão deixou um baú!</p>':''}
  ${na.map(a=>`<p>🏅 ${esc(a)} (+25 🪙 +1 💎)</p>`).join('')}
  ${bank.length?`<div class="news small"><b>🏦 Enquanto isso, no Banco (1 dia passou):</b>${bank.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}
  <div class="row"><button class="leaf bigb" data-act="tomap">Continuar explorando 🗺️</button>${P.chests>0?`<button class="sun" data-act="chest">🎁 Abrir baú</button>`:''}</div>`);
 B=null;
}
function loseBattle(){
 if(B.v3&&B.v3.lose)B.v3.lose();
 const xp=B.correct*5;addXP(xp);logEv('alice',`Perdeu para ${B.m.nm} (${B.correct} acertos)`);
 const w=W0();if(!B.train&&w.px!=null){w.x=w.px;w.y=w.py}save();
 say('Quase lá! Cada erro é uma chance de aprender. Treine e tente de novo!');
 modal(`<h2 class="mh">Quase lá!</h2><p style="font-size:44px;margin:0">💪</p><p>Você acertou <b>${B.correct}</b> pergunta(s) e ganhou <b>+${xp} XP</b>.</p><p>Cada erro é uma chance de aprender. Dica: terras mais perto da Capital são mais fáceis.</p>
 <div class="row"><button class="leaf" data-act="fight" data-v="${B.zk}">Tentar de novo ▶</button><button data-act="tomap">Voltar ao mapa</button></div>`);
 B=null;
}

/* ===== baú ===== */
function openChest(){
 if(P.chests<=0)return closeM();P.chests--;const g=rollGear(W0().maxD,10);
 if(g){P.gear.push(g.id);logEv('alice','Baú: ganhou '+g.nm)}else P.coins+=80;
 save();sfx.win();confetti(g&&g.rar>=3?150:70);checkAch();
 modal(g?`<p class="rar big" style="background:${GRC[g.rar]}">${GRN[g.rar]}</p><div class="reveal">${use3D()&&W3D.loaded?heroPic(P.hero,Object.assign({},P.hero.eq,{[g.slot]:g.id}),'big3',1):spr(heroParts(P.hero,Object.assign({},P.hero.eq,{[g.slot]:g.id})),{anim:'down',cls:'big'})}</div><h2 class="mh">${esc(g.nm)}</h2><p>⚡ Poder +${g.pw}</p><div class="row"><button class="leaf" data-act="equipnow" data-v="${g.id}">Usar agora</button><button data-act="close2">Legal!</button></div>`
  :`<h2 class="mh">+80 🪙</h2><p>Você já tem todos os equipamentos! Ganhou moedas.</p><div class="row"><button data-act="close2">Legal!</button></div>`);
 if(g)say(`Uau! ${GRN[g.rar]}! ${g.nm}!`);
}

/* ===== heroína: equipamentos e poderes ===== */
function renderHero(){
 if(need3D(renderHero))return;
 const h=P.hero,c=CLS[h.cls],r=RACES[h.race],pw=power(h);
 let panel='';
 if(heroTab==='equip'){
  const own=GEAR.filter(g=>g.slot===eqSlot&&P.gear.includes(g.id));
  panel=`<div class="tabs">${SLOTS.map(([k,i,t])=>`<button class="${eqSlot===k?'on':''}" data-act="eqslot" data-v="${k}">${i} ${t}</button>`).join('')}</div>
  <div class="grid gear">${own.map(g=>gearCard(g,'bag')).join('')||`<p class="mute">Nenhum item aqui ainda. Ganhe em batalhas, baús 🎁 e lojas das cidades 🏘️.</p>`}</div>`;
 }else panel=`<div class="pwlist">${c.pw.map(p=>`<div class="pwrow ${P.lvl>=p.lv?'':'off'}"><span class="pwi">${p.ic}</span><div><b>${p.nm}</b> · ✨ ${p.cost} de mana<br><span class="small">${p.dmg?`Tira ${p.dmg} de vida do monstro. `:''}${p.heal?`Recupera ${p.heal} coração. `:''}${p.shield?'Protege do próximo erro. ':''}${p.reveal?'Some com 2 respostas erradas. ':''}</span></div><span class="pill">${P.lvl>=p.lv?'✔ Liberado':'🔒 Nível '+p.lv}</span></div>`).join('')}
   <p class="small">Cada resposta certa enche 1 de mana ✨. Use os poderes na batalha!</p>
   <div class="pwrow"><span class="pwi">${r.ic}</span><div><b>Poder da raça ${r.nm}</b><br><span class="small">${r.bonus}</span></div></div></div>`;
 const n=P.gear.length,all=GEAR.length;
 app.innerHTML=topA()+`<div class="doll"><div class="stage"><div class="stagebg">${heroBig(h,h.eq)}</div>
  <p class="big2">${r.ic} ${r.nm} · ${c.ic} ${c.nm}</p><p>⚡ Poder total: <b>${pw}</b> · 🎒 ${n}/${all}</p>
  <div class="row c">${P.chests>0?`<button class="sun" data-act="chest">🎁 Abrir baú (${P.chests})</button>`:''}<button data-act="remake">🔮 Mudar visual</button></div></div>
 <div class="dpanel"><div class="tabs big"><button class="${heroTab==='equip'?'on':''}" data-act="htab" data-v="equip">🎒 Equipamentos</button><button class="${heroTab==='pw'?'on':''}" data-act="htab" data-v="pw">✨ Poderes</button></div>${panel}</div></div>`+navA('heroi');
 mountStage(h,h.eq);
}

/* ===== conquistas sem fim ===== */
const totalC=p=>Object.values(p.stats).reduce((a,s)=>a+s.c,0);
const TB=[1,5,10,25,50,100,250,500,1000,2500,5000,10000];
const tierV=(T,i)=>i<T.length?T[i]:T[T.length-1]*2**(i-T.length+1);
const MET=[
 ['wins','Vitórias','⚔️',p=>p.wins,TB],['ok','Acertos','🧠',p=>totalC(p),[10,50,100,250,500,1000,2500,5000,10000]],
 ['perf','Batalhas perfeitas','💎',p=>p.perfects,TB],['boss','Masmorras','🐉',p=>p.bosses,TB],
 ['zones','Terras conquistadas','🗺️',p=>Object.keys(p.world.won).length,[1,5,10,25,50,100,200,400,800]],
 ['far','Exploradora (distância)','🧭',p=>p.world.maxD,[2,5,10,15,20,30,40,50,75,100]],
 ['lvl','Nível','⭐',p=>p.lvl,[2,5,8,12,16,20,25,30,40,50,75,100]],
 ['gear','Coleção de equipamentos','🎒',p=>p.gear.length,[1,5,10,20,30,50,75,100,120]],
 ['streak','Dias seguidos','🔥',p=>p.streak.days,[2,3,7,14,30,60,100,200,365]],
 ['cof','Poupança no cofrinho','🐷',p=>p.bank.cof,[20,50,100,250,500,1000,2500]],
 ...REG.map(r=>['s_'+r.id,r.sub,r.ic,p=>(p.stats[r.id]||{c:0}).c,[10,30,75,150,300,600,1200,2500]])
];
const SPEC=[
 ['inv','Investidora','Vendeu um investimento com lucro','📈',p=>p.bank.invProfit>0],
 ['paid','Boa pagadora','Pagou uma dívida','🤝',p=>p.bank.repaid>=1],
 ['friend','Amiga de confiança','Emprestou e recebeu de volta','🦊',p=>p.bank.lentOk>=1],
 ['poly','Poliglota','30 acertos em inglês e 30 em espanhol','🌍',p=>(p.stats.ing?.c||0)>=30&&(p.stats.esp?.c||0)>=30],
 ['allb','Viajante','Venceu nos 9 tipos de terra','🌈',p=>REG.every(r=>(p.stats[r.id]?.c||0)>0)&&p.wins>=9],
 ['leg','Lendária','Conseguiu um item Lendário','🌟',p=>p.gear.some(id=>(gearOf(id)||{}).rar===4)],
 ['full','Armadura completa','Equipou os 7 espaços','🛡️',p=>SLOTS.every(([k])=>p.hero.eq[k])]
];
function checkAch(){
 const n=[];if(!P||P.id!=='alice')return n;
 for(const [id,nm,ic,f,T] of MET){let t=P.tiers[id]||0;const v=f(P);while(v>=tierV(T,t)){t++;P.coins+=25;P.gems++;n.push(`${ic} ${nm} nível ${t}`);logEv('alice',`Conquista: ${nm} nível ${t}`)}P.tiers[id]=t}
 for(const [id,nm,ds,ic,t] of SPEC)if(!P.ach.includes(id)&&t(P)){P.ach.push(id);P.coins+=25;P.gems++;n.push(ic+' '+nm);logEv('alice','Medalha: '+nm)}
 return n;
}
function renderMedals(){
 const tot=MET.reduce((s,m)=>s+(P.tiers[m[0]]||0),0)+P.ach.filter(a=>SPEC.some(s=>s[0]===a)).length;
 app.innerHTML=topA()+`<h2 class="sec">🏆 Conquistas · ${tot} níveis</h2><p class="lead">Elas não acabam nunca! Cada nível novo dá +25 🪙 e +1 💎.</p>
 <div class="grid medals">${MET.map(([id,nm,ic,f,T])=>{const t=P.tiers[id]||0,v=f(P),prev=t?tierV(T,t-1):0,nx=tierV(T,t),pc=Math.max(0,Math.min(100,(v-prev)/(nx-prev)*100));
  return `<div class="medal tier ${t?'':'off'}"><span class="me">${ic}</span><span style="flex:1"><b>${nm}</b> ${t?`<span class="pill sun">Nv ${t}</span>`:''}<br><span class="mute small">${v} / ${nx}</span><span class="t"><i style="width:${pc}%"></i></span></span></div>`}).join('')}
 ${SPEC.map(([id,nm,ds,ic])=>`<div class="medal ${P.ach.includes(id)?'':'off'}"><span class="me">${ic}</span><span><b>${nm}</b><br><span class="mute small">${ds}</span></span></div>`).join('')}</div>`+navA('medals');
}

Object.assign(ACT,{
 map:()=>{closeM();B=null;go(renderMap)},tomap:()=>{closeM();B=null;go(renderMap)},
 medals:()=>go(renderMedals),heroi:()=>go(renderHero),bank:()=>go(renderBank),prizes:()=>go(()=>renderPrizes('alice')),
 mkstep:v=>{mkStep=+v;renderCreate()},
 mkrace:v=>{MK.race=v;const r=RACES[v];if(!r.skins.includes(MK.skin))MK.skin=r.skins[0];sfx.pop();renderCreate()},
 mkcls:v=>{MK.cls=v;sfx.pop();renderCreate()},
 mkset:(v,el)=>{MK[el.dataset.k]=v;sfx.pop();renderCreate()},
 mkdone:()=>{const first=!P.hero.made;const h=P.hero;h.race=MK.race;h.cls=MK.cls;h.skin=MK.skin;h.hair=MK.hair;h.hairC=MK.hairC;
  if(first){const st=CLS[h.cls].start;for(const k in st){const id=st[k].includes(':')||gearOf(st[k])?st[k]:st[k];const g=gearOf(id);if(g){h.eq[k]=id;if(!P.gear.includes(id))P.gear.push(id)}}h.made=true;h.v2=1;reveal(0,0);logEv('alice',`Criou a heroína: ${RACES[h.race].nm} ${CLS[h.cls].nm}`)}
  MK=null;save();sfx.win();confetti(80);
  if(first){say(`Bem-vinda, ${RACES[h.race].nm} ${CLS[h.cls].nm}! O mundo é infinito. Explore e conquiste as terras!`);go(renderMap)}else go(renderHero)},
 remake:()=>{MK=null;mkStep=0;go(renderCreate)},
 walk:v=>{const [x,y]=v.split(',').map(Number);walkTo(x,y)},
 step:v=>{const [dx,dy]=v.split(',').map(Number);const w=W0();walkTo(w.x+dx,w.y+dy)},
 here:()=>{const w=W0(),z=zone(w.x,w.y);if(z.type==='capital'||z.type==='city')go(()=>renderCity(z));else startBattle(z.k,true)},
 tp:v=>{const [x,y]=v.split(',').map(Number),w=W0();w.x=x;w.y=y;save();sfx.lvl();closeM();go(x===0&&y===0?()=>renderCity(zone(0,0)):renderMap)},
 portals:()=>modal(`<h2 class="mh">🌀 Portais</h2><div class="col">${W0().cities.map(k=>{const [x,y]=k.split(',').map(Number),z=zone(x,y);return `<button data-act="tp" data-v="${k}">${z.type==='capital'?'🏰 Capital':'🏘️ Vila'} · ${BIO[z.b].nm} (${k})</button>`}).join('')}</div><div class="row"><button data-act="close2">Fechar</button></div>`),
 fight:v=>{if(overLimit()){closeM();B=null;go(renderRest);return}const [x,y]=v.split(',').map(Number),w=W0();w.x=x;w.y=y;startBattle(v,false)},
 runaway:()=>{const w=W0();if(w.px!=null){w.x=w.px;w.y=w.py}save();closeM();go(renderMap)},
 speak:()=>speakQ(),ans:v=>answer(+v),pw:v=>usePower(v),
 cont:()=>{if(B.hearts<=0)loseBattle();else nextQ()},
 flee:()=>{const w=W0();if(B&&!B.train&&w.px!=null){w.x=w.px;w.y=w.py}B=null;save();go(renderMap)},
 hint:()=>{if(B.lock||B.hinted)return;if(B.freeHint)B.freeHint--;else if(P.inv.hint>0)P.inv.hint--;else return;B.hinted=true;const c=B.cur,btns=[...app.querySelectorAll('.opts button')];let n=0;shuffle(btns.map((b,i)=>i)).forEach(i=>{if(n<2&&c.opts[i]!==c.a){btns[i].classList.add('gone');n++}});const h=app.querySelector('[data-act=hint]');h.disabled=true;h.textContent=`🦉 Dica (${P.inv.hint+B.freeHint})`;sfx.coin();save()},
 potion:(v,el)=>{if(P.inv.potion<=0||B.hearts>=B.maxH)return;P.inv.potion--;B.hearts++;sfx.coin();save();const h=$('.hearts');if(h)h.textContent=hearts();el.disabled=true;el.textContent=`🧪 Poção (${P.inv.potion})`},
 chest:()=>{if(P.chests<=0)return;sfx.chest();modal(`<h2 class="mh">Baú do tesouro!</h2><div class="chestbig shakey">${chestSVG()}</div><p>O que será que tem dentro?</p><div class="row"><button class="sun bigb" data-act="chestopen">Abrir! ✨</button></div>`,'chestm');say('Um baú do tesouro! Toque para abrir!')},
 chestopen:()=>openChest(),
 equipnow:v=>{const g=gearOf(v);if(!g)return;P.hero.eq[g.slot]=v;save();checkAch();closeM();B=null;heroTab='equip';eqSlot=g.slot;go(renderHero)},
 close2:()=>{closeM();rerender()},
 htab:v=>{heroTab=v;renderHero()},eqslot:v=>{eqSlot=v;renderHero()},
 equip:v=>{const g=gearOf(v);if(!g||!P.gear.includes(v))return;const e=P.hero.eq;e[g.slot]=e[g.slot]===v?'':v;sfx.pop();checkAch();save();renderHero()},
 buyg:v=>{const g=gearOf(v);if(!g||P.coins<g.p||P.gear.includes(v))return;P.coins-=g.p;P.gear.push(v);P.hero.eq[g.slot]=v;if(P.bank.goal===v){P.bank.goal='';toast('🎯 Meta alcançada! Parabéns por juntar o dinheiro!')}sfx.coin();tx('Comprou '+g.nm+' -'+g.p);logEv('alice',`Comprou ${g.nm} (${g.p} 🪙)`);const na=checkAch();save();rerender();if(na.length)toast('🏅 '+na.join(', '));say(`Uau! ${g.nm}!`)},
 goal:v=>{P.bank.goal=v;save();toast('🎯 Meta escolhida! Acompanhe no Banco.');rerender()},
 buyc:v=>{const p=v==='potion'?30:20;if(P.coins<p)return;P.coins-=p;P.inv[v]++;sfx.coin();save();rerender()}
});
