'use strict';
let installEv=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;if(!P&&cur===renderLogin)renderLogin()});

function renderLogin(){
 P=null;B=null;BB=null;onRest=false;setBody();Music.stop();
 const a=S.alice,d=S.davi,pend=S.parent.req.filter(r=>r.st==='pend').length;
 app.innerHTML=`<div class="hero-title"><div class="sparkles" aria-hidden="true"><i>✨</i><i>⭐</i><i>✨</i><i>💫</i><i>⭐</i></div><h1 class="logo">Reino do Saber</h1><p>Quem vai jogar hoje?</p></div>
 <div class="players">
  <div class="pcard alice">${a.hero.made?`<div class="av sprav">${use3D()&&W3D.loaded?`<img class="loginspr h3" src="${W3D.snap(a.hero,a.hero.eq,256,{full:1})}" alt="">`:spr(heroParts(a.hero),{anim:'down',cls:'loginspr'})}</div>`:avaBox(a.look,false,'av')}<h2>Alice</h2>
   <div class="row c"><span class="pill sun">Nível ${a.lvl}</span><span class="pill">🪙 ${a.coins}</span><span class="pill gem">💎 ${a.gems}</span><span class="pill">🏆 ${Object.values(a.tiers).reduce((x,y)=>x+y,0)}</span></div>
   <p class="mute">${a.hero.made?RACES[a.hero.race].nm+' '+CLS[a.hero.cls].nm+' · ':''}${titleOf(a.lvl)} · mundo infinito</p>
   <button class="go" data-act="login" data-v="alice">Logar Alice ▶</button></div>
  <div class="pcard davi">${avaBox(d.look,true,'av')}<h2>Davi</h2>
   <div class="row c"><span class="pill sun">⭐ ${d.stars}</span><span class="pill">📒 ${d.stickers.length}</span></div>
   <p class="mute">Fazendinha calma, com voz e rotina</p>
   <button class="go" data-act="login" data-v="davi">Logar Davi ▶</button></div>
 </div>
 <div class="foot"><button data-act="parents">👨‍👩‍👧‍👦 Área dos pais${pend?` <span class="badge">${pend}</span>`:''}</button>${installEv?' <button class="sun" data-act="install">📲 Instalar como app</button>':''}<p class="cloud" id="cloud">${cloudTxt()}</p><p class="cloud"><a href="assets/rpg/CREDITS.txt" target="_blank" rel="noopener" style="color:inherit">Créditos das artes (LPC, CC-BY-SA)</a></p></div>`;
}
function login(id){
 P=S[id];onRest=false;setBody();const nd=touchStreak(P);
 if(id==='alice'){
  ensureMissions();
  if(nd){P.coins+=20;setTimeout(()=>toast(`Bônus do dia: +20 🪙 · 🔥 ${P.streak.days} dia(s) seguido(s)`),500)}
  checkAch();save();logEv('alice','Entrou no jogo');musicFor();go(P.hero.made&&typeof renderPrismaIntro==='function'?renderPrismaIntro:renderMap);if(!onRest&&!P.hero.made)say('Olá, Alice! Vamos aventurar!');
 }else{
  save();logEv('davi','Entrou no jogo');musicFor();
  if(!P.moods[today()])go(renderMood);else{go(renderBaby);if(!onRest)say('Oi, Davi!')}
 }
 window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>({pid:P?P.id:null}));
}
Object.assign(ACT,{
 login:v=>login(v),
 logout:()=>{hush();clearTimeout(breathT);if(P)save();P=null;go(renderLogin)},
 music:()=>{const k=P.id==='alice'?'musicA':'musicD';S.parent.set[k]=!S.parent.set[k];save(S.parent);musicFor();rerender()},
 install:()=>{if(!installEv)return;installEv.prompt();installEv=null;renderLogin()}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=ACT[b.dataset.act];if(f){e.preventDefault();ac();f(b.dataset.v,b)}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!M.hidden&&M.querySelector('#gf'))closeM();
 if(B&&!B.lock&&M.hidden&&cur===renderBattle&&/^[1-4]$/.test(e.key))answer(+e.key-1);
 const dk={ArrowUp:'0,-1',ArrowDown:'0,1',ArrowLeft:'-1,0',ArrowRight:'1,0'}[e.key];if(dk&&cur===renderMap&&M.hidden&&P&&P.id==='alice'){e.preventDefault();ACT.step(dk)}
});
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.Capacitor&&!/claude|anthropic/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
(function boot(){
 const start=d=>{if(d&&d.pid&&S[d.pid])login(d.pid);else go(renderLogin)};
 const hot=window.claude&&window.claude.hot;
 if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data||{});
})();
/* carrega o 3D em segundo plano para as fotos da heroína ficarem prontas */
if(W3D.ok&&S.parent.set.g3d!==false)setTimeout(()=>W3D.ready().then(ok=>{if(ok&&cur===renderLogin)renderLogin()}),300);
