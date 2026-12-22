'use strict';
/* v5.0 · Pets que evoluem, auras, rastros e transformação (Alice) */
const PETS=[
 {id:'borbo',nm:'Borboletinha',st:['🐛','🦋','🦋'],w:15,b:'Dá mana de saída'},
 {id:'coelho',nm:'Coelho Estelar',st:['🐰','🐇','🐇'],w:30,b:'Traz mais moedas'},
 {id:'gato',nm:'Gato Mágico',st:['🐱','😺','🦁'],w:25,b:'Traz mais moedas'},
 {id:'lobo',nm:'Lobinho da Lua',st:['🐶','🐕','🐺'],w:20,b:'Protege no começo da batalha'},
 {id:'fenix',nm:'Fênix',st:['🐤','🐦','🦅'],w:12,b:'Protege no começo da batalha'},
 {id:'dragao',nm:'Dragãozinho',st:['🦎','🐲','🐉'],w:8,b:'Dá mana de saída'},
 {id:'unicornio',nm:'Unicórnio',st:['🐴','🦄','🦄'],w:5,b:'Dá mana de saída'}
];
const PSTAGE=[0,40,120],PSN=['Filhote','Jovem','Lendário'],PACC=['','🎀','👑'];
const petSp=id=>PETS.find(p=>p.id===id)||PETS[0];
const petStage=p=>p.xp>=PSTAGE[2]?2:p.xp>=PSTAGE[1]?1:0;
const petIc=p=>petSp(p.sp).st[petStage(p)];
const petAct=()=>P&&P.pets?P.pets.list.find(x=>x.id===P.pets.act):null;
function petHtml(p,cls=''){const s=petStage(p);return `<span class="pet st${s} ${cls}"><i class="pacc">${PACC[s]}</i>${petIc(p)}</span>`}
function petBadge(){const a=petAct();return a?`<span class="pill petpill" title="${esc(a.nm)}">${petHtml(a,'sm')}</span>`:''}
function giveEgg(rare){
 const pool=rare?PETS.filter(p=>p.w<=12):PETS,tot=pool.reduce((s,p)=>s+p.w,0);let r=Math.random()*tot,sp=pool[0];
 for(const p of pool){r-=p.w;if(r<=0){sp=p;break}}
 const e={id:'e'+Date.now()+R(999),sp:sp.id,w:0};P.pets.eggs.push(e);return sp;
}
const FORMS={borboleta:'Borboleta Arco-íris',unicornio:'Unicórnia Estelar',humana:'Luz Real',elfa:'Espírito da Floresta',fada:'Fada Cósmica',orc:'Fúria Titã',draconiana:'Dragão Ancestral',lupina:'Lobo Lunar',felina:'Pantera Sombria'};

/* ===== ganchos no jogo ===== */
(function hooks(){
 CLS_PW();
 const nav=window.navA;window.navA=function(on){return nav(on).replace('</nav>',[['pets','🐾','Pets'],['casa','🏡','Casa']].map(([a,i,t])=>`<button data-act="${a}" class="${on===a?'on':''}"><span>${i}</span>${t}${a==='pets'&&P.pets.eggs.some(e=>e.w>=3)?'<em class="dotb"></em>':''}</button>`).join('')+'</nav>')};
 const top=window.topA;window.topA=function(){return top().replace('<span class="pill sun">',petBadge()+'<span class="pill sun">')};
 const sb=window.startBattle;window.startBattle=function(zk,train){
  sb(zk,train);if(!B)return;if(P.hero.race==='unicornio'){B.shield=1;B.mana=Math.min(6,B.mana+1)}
  const a=petAct();if(!a)return;const s=petStage(a),sp=petSp(a.sp),m=[];
  if(['lobo','fenix'].includes(sp.id)&&s>=1){B.shield=1;m.push('🛡️ escudo')}
  if(['dragao','unicornio','borbo'].includes(sp.id)&&s>=1){B.mana=Math.min(6,B.mana+s);m.push(`✨ +${s} mana`)}
  if(s===2&&!B.shield){B.shield=1;m.push('🛡️ escudo')}
  if(m.length)setTimeout(()=>{if(B)floatTxt(`${petIc(a)} ${a.nm}: ${m.join(' · ')}`,'heal')},700);
 };
 const an=window.answer;window.answer=function(i){const c=B&&B.correct;an(i);if(B&&P.hero.race==='borboleta'&&B.correct>c&&B.correct%3===0){B.mana=Math.min(6,B.mana+1);floatTxt('🦋 +1 ✨','heal')}};
 const rb=window.renderBattle;window.renderBattle=function(){rb();fxApply($('#hb'));if(B&&B.xf&&$('#hb'))$('#hb').classList.add('xf')};
 const up=window.usePower;window.usePower=function(id){const was=B&&B.mana;up(id);if(id==='xform'&&B&&B.mana<was){B.xf=1;P.fx.used=1;save();const e=$('#hb');if(e)e.classList.add('xf');floatTxt('🌟 '+FORMS[P.hero.race]+'!','combo pop');sfx.boss()}};
 const wb=window.winBattle;window.winBattle=function(){const boss=B&&B.boss;wb();const h=petOnWin(boss);const row=M.querySelector('.mbox .row');if(h&&row)row.insertAdjacentHTML('beforebegin',h)};
 const rh=window.renderHero;window.renderHero=function(){rh();if(!P.hero.made)return;const st=app.querySelector('.stage');if(st){fxApply(st);const a=petAct();if(a)st.insertAdjacentHTML('beforeend',`<div class="petside">${petHtml(a,'lg')}<small>${esc(a.nm)}</small></div>`)}
  const doll=app.querySelector('.doll');if(doll)doll.insertAdjacentHTML('afterend',fxCard())};
 for(const k of ['walk','step']){const o=ACT[k];ACT[k]=(v,el)=>{o(v,el);trailFx()}}
})();
function CLS_PW(){for(const k in CLS)CLS[k].pw.push({id:'xform',nm:'Transformação',ic:'🌟',cost:6,lv:5,dmg:3,heal:1,shield:1})}
MET.push(['pets','Pets chocados','🐾',p=>p.pets.list.length,[1,2,3,4,6,8]],['petxp','Pets Lendários','👑',p=>p.pets.list.filter(x=>petStage(x)===2).length,[1,2,3,4,6]]);
SPEC.push(['xform','Transformada','Usou a Transformação numa batalha','🌟',p=>!!(p.fx&&p.fx.used)]);

/* ===== recompensas da vitória ===== */
function petOnWin(boss){
 const pp=P.pets;let h='';pp.eggs.forEach(e=>e.w++);
 const a=petAct();
 if(a){const old=petStage(a);a.xp+=boss?25:10;const ns=petStage(a),b=2+ns*3+(['coelho','gato'].includes(a.sp)?2:0);P.coins+=b;
  h+=`<p class="petmsg">${petHtml(a,'sm')} ${esc(a.nm)} ajudou: +${b} 🪙 · +${boss?25:10} XP</p>`;
  if(ns>old){h+=`<p class="lvlup">🎉 ${esc(a.nm)} evoluiu para ${PSN[ns]}!</p>`;setTimeout(()=>sfx.lvl(),900)}}
 if(boss||Math.random()<.2){const sp=giveEgg(boss&&Math.random()<.5);h+=`<p class="petmsg">🥚 Você achou um ovo de ${sp.nm}! Ele choca depois de 3 vitórias.</p>`}
 if(pp.eggs.some(e=>e.w>=3))h+='<p class="petmsg">🥚✨ Tem ovo pronto para chocar! Vá em Pets.</p>';
 save();return h;
}

/* ===== aura e rastro ===== */
const AURAS=[['','Nenhuma','🚫',0],['fire','Aura de fogo','🔥',4],['ice','Aura de gelo','❄️',4],['star','Aura de estrelas','⭐',6],['shadow','Aura sombria','🌑',6],['rainbow','Aura arco-íris','🌈',10]];
const TRAILS=[['','Nenhum','🚫',0],['✨','Brilhos','✨',3],['🔥','Fogo','🔥',3],['❄️','Neve','❄️',3],['🌸','Flores','🌸',3],['💖','Corações','💖',4],['🌈','Arco-íris','🌈',6]];
function fxApply(el){if(!el||!P||!P.fx)return;el.classList.remove(...AURAS.map(a=>'au-'+(a[0]||'none')));if(P.fx.aura)el.classList.add('au-'+P.fx.aura)}
function trailFx(){if(!P||!P.fx||!P.fx.trail)return;const t=P.fx.trail;for(let i=0;i<3;i++)setTimeout(()=>burst(innerWidth/2+(i-1)*34,innerHeight*.42+R(30),t),i*140)}
function fxCard(){
 const f=P.fx,it=(kind,list,cur)=>list.map(([id,nm,ic,c])=>{const own=!c||f.own.includes(kind+id);
  return `<button class="fxb ${cur===id?'on':''}" data-act="fx" data-v="${kind}|${id}" ${!own&&P.gems<c?'disabled':''}><span>${ic}</span><small>${nm}</small>${own?'':`<b>💎 ${c}</b>`}</button>`}).join('');
 return `<div class="card fxcard"><h3>🌈 Estilo da heroína</h3><p class="small mute">Auras brilham em volta dela. Rastros aparecem quando ela anda pelo mundo.</p><h4>Aura</h4><div class="fxrow">${it('a',AURAS,f.aura)}</div><h4>Rastro ao andar</h4><div class="fxrow">${it('t',TRAILS,f.trail)}</div>
 <h4>🌟 Transformação</h4><p class="small">${P.lvl>=5?`Na batalha, com 6 de mana ✨, ela vira <b>${FORMS[P.hero.race]}</b>: tira 3 de vida do monstro, cura 1 ❤️ e ganha escudo!`:'Libera no nível 5.'}</p></div>`;
}

/* ===== tela dos pets ===== */
let petTab='meus';
function renderPets(){
 const pp=P.pets,a=petAct(),ready=pp.eggs.filter(e=>e.w>=3).length;
 const st=a?petStage(a):0,nx=a&&st<2?PSTAGE[st+1]:0;
 const active=a?`<div class="card petmain"><div class="petbig">${petHtml(a,'xl')}</div><div style="flex:1"><h3>${esc(a.nm)} <span class="pill sun">${PSN[st]}</span></h3><p class="small">${petSp(a.sp).b}${st===2?' · Bônus máximo!':''}</p>
  <div class="xp"><i style="width:${nx?Math.min(100,a.xp/nx*100):100}%"></i></div><p class="small mute">${nx?`${a.xp}/${nx} XP para evoluir`:'Nível máximo! 👑'}</p>
  <div class="row"><button class="sun" data-act="petfeed" ${P.coins<5?'disabled':''}>🍖 Alimentar 🪙5</button><button class="leaf" data-act="petlove" ${pp.love===today()?'disabled':''}>🤗 Carinho ${pp.love===today()?'✓':'(grátis)'}</button></div></div></div>`
  :`<div class="card"><p>Você ainda não tem um pet! Ganhe ovos 🥚 nas batalhas ou compre um abaixo.</p></div>`;
 const own=pp.list.map(p=>`<button class="pcell ${pp.act===p.id?'on':''}" data-act="petsel" data-v="${p.id}">${petHtml(p,'md')}<small>${esc(p.nm)}</small><em>${PSN[petStage(p)]}</em></button>`).join('')||'<p class="mute">Nenhum pet ainda.</p>';
 const eggs=pp.eggs.map(e=>`<div class="pcell egg ${e.w>=3?'ready':''}"><span class="pet md egg${e.w>=3?' wob':''}">🥚</span><div class="t"><i style="width:${Math.min(100,e.w/3*100)}%"></i></div><small>${e.w>=3?'Pronto!':`Esquentando ${e.w}/3 vitórias`}</small>${e.w>=3?`<button class="leaf" data-act="pethatch" data-v="${e.id}">Chocar!</button>`:''}</div>`).join('')||'<p class="mute">Sem ovos. Vença batalhas para achar!</p>';
 app.innerHTML=topA()+`<h2 class="sec">🐾 Meus Pets</h2><p class="lead">Pets crescem com as vitórias e ajudam nas batalhas!</p>${active}
 <div class="card"><h3>🐾 Minha coleção (${pp.list.length}/${PETS.length*2})</h3><div class="pgrid">${own}</div></div>
 <div class="card"><h3>🥚 Ovos ${ready?`<span class="badge">${ready}</span>`:''}</h3><div class="pgrid">${eggs}</div>
  <div class="row"><button class="sun" data-act="petbuy" data-v="c" ${P.coins<80?'disabled':''}>🥚 Comprar ovo 🪙 80</button><button data-act="petbuy" data-v="g" ${P.gems<4?'disabled':''}>🥚✨ Ovo raro 💎 4</button></div></div>`+navA('pets');
}
Object.assign(ACT,{
 pets:()=>go(renderPets),
 petsel:v=>{P.pets.act=v;save();sfx.pop();renderPets()},
 petfeed:()=>{const a=petAct();if(!a||P.coins<5)return;P.coins-=5;const o=petStage(a);a.xp+=15;sfx.coin();if(petStage(a)>o){confetti(60);sfx.lvl();say(`${a.nm} evoluiu!`)}save();checkAch();renderPets()},
 petlove:()=>{const a=petAct();if(!a||P.pets.love===today())return;P.pets.love=today();const o=petStage(a);a.xp+=6;sfx.pop();burst(innerWidth/2,innerHeight/3,'💖');if(petStage(a)>o){confetti(60);sfx.lvl()}save();checkAch();renderPets()},
 petbuy:v=>{const g=v==='g';if(g?P.gems<4:P.coins<80)return;if(g)P.gems-=4;else P.coins-=80;const sp=giveEgg(g);sfx.chest();toast(`🥚 Você ganhou um ovo de ${sp.nm}!`);save();renderPets()},
 pethatch:v=>{const i=P.pets.eggs.findIndex(e=>e.id===v&&e.w>=3);if(i<0)return;const e=P.pets.eggs.splice(i,1)[0],sp=petSp(e.sp);
  const p={id:'p'+Date.now()+R(999),sp:sp.id,nm:sp.nm,xp:0};P.pets.list.push(p);if(!petAct())P.pets.act=p.id;
  save();checkAch();sfx.win();confetti(90);say(`Nasceu um ${sp.nm}!`);
  modal(`<h2 class="mh">Nasceu!</h2><div class="petbig">${petHtml(p,'xl')}</div><p class="big2">${esc(sp.nm)}</p><p class="small">${sp.b}. Cuide dele e ele vai evoluir!</p><div class="row"><button class="leaf bigb" data-act="close2">Oba! 🎉</button></div>`)},
 fx:v=>{const [k,id]=v.split('|'),list=k==='a'?AURAS:TRAILS,it=list.find(x=>x[0]===id);if(!it)return;const key=k+id;
  if(it[3]&&!P.fx.own.includes(key)){if(P.gems<it[3])return;P.gems-=it[3];P.fx.own.push(key);sfx.coin()}
  if(k==='a')P.fx.aura=id;else P.fx.trail=id;sfx.pop();save();renderHero()}
});
