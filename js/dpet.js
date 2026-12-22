'use strict';
/* v5.0 · Bichinho do Davi: cuidar com carinho. Nada de castigo: ele nunca fica triste de verdade,
   só "pede" coisas com figuras. As ações dão estrelinhas (no máximo 6 por dia). */
const DPETS=[['coelhinho','Coelhinho'],['gatinho','Gatinho'],['lobinho','Lobinho'],['unicornio','Unicórnio'],['dragaozinho','Dragãozinho'],['fenix','Fênix'],['borboleta','Borboletinha']];
const dpArt=(k,s)=>DPETS.some(x=>x[0]===k)?`<img class="dpimg" src="${petArt(k,s)}" alt="">`:`<span style="font-size:110px;line-height:1">${k}</span>`;
const DPSTAGE=[0,12,35],DPACC=['','🎀','👑'];
const DNEED=[['fed','🍎','Fome','Hum, estou com fominha!'],['clean','🛁','Banho','Quero um banhinho!'],['fun','⚽','Brincar','Vamos brincar?'],['rest','🌙','Sono','Estou com soninho.']];
const dpStage=d=>d.xp>=DPSTAGE[2]?2:d.xp>=DPSTAGE[1]?1:0;
function dpTick(){const d=P.dpet,now=Date.now();if(d.last){const h=Math.min(48,(now-d.last)/36e5);for(const [k] of DNEED)d[k]=Math.max(25,Math.round(d[k]-h*4))}d.last=now}
function dpStar(){const d=P.dpet;if(d.day!==today()){d.day=today();d.n=0}if(d.n<6){d.n++;addStar(1);return true}return false}
function renderDPet(){
 const d=P.dpet;
 if(!d.kind){
  app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Escolha seu bichinho!</h2><div class="bopts" style="--k:4">${DPETS.map((x,i)=>`<button class="bopt" data-act="dppick" data-v="${i}" aria-label="${x[1]}"><img class="dpimg" src="${petArt(x[0],0)}" alt=""></button>`).join('')}</div></div>`;
  say('Escolha o seu bichinho!');return;
 }
 dpTick();const s=dpStage(d),need=DNEED.slice().sort((a,b)=>d[a[0]]-d[b[0]])[0],ask=d[need[0]]<55;
 app.innerHTML=topD()+`<div class="baby dpet"><div class="dpstage" id="dps">
  ${ask?`<div class="dpbub">${need[1]}</div>`:'<div class="dpbub ok">💛</div>'}
  <div class="dpan st${s}" id="dpan">${dpArt(d.kind,s)}</div></div>
  <div class="dpbars">${DNEED.map(([k,ic])=>`<span title="${ic}"><b>${ic}</b><i style="--v:${d[k]}%"></i></span>`).join('')}</div>
  <div class="dpbtns"><button class="btile" style="background:#e8845a" data-act="dpfeed"><span>🍎</span>Comer</button><button class="btile" style="background:#4aa3d8" data-act="dpbath"><span>🛁</span>Banho</button><button class="btile" style="background:#45b06e" data-act="dpplay"><span>⚽</span>Brincar</button><button class="btile" style="background:#6b5fc7" data-act="dpsleep"><span>🌙</span>Dormir</button></div>
  <p class="center small">${s<2?`Cuide dele para ele crescer! ${d.xp}/${DPSTAGE[s+1]}`:'Ele cresceu! 👑'}</p></div>`;
}
function dpFx(ch,n=6){const st=$('#dps');if(!st)return;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='dpfx';e.textContent=ch;e.style.left=(20+R(60))+'%';e.style.animationDelay=(i*.12)+'s';st.appendChild(e);setTimeout(()=>e.remove(),1800)}}
function dpDo(k,add,ch,txt,hop){
 const d=P.dpet,o=dpStage(d);d[k]=Math.min(100,d[k]+add);d.xp++;dpFx(ch);const an=$('#dpan');if(an&&hop){an.classList.remove('hop');void an.offsetWidth;an.classList.add('hop')}
 sfx.pop();const got=dpStar();say(txt);save();
 if(dpStage(d)>o){confetti(50);sfx.win();say('Ele cresceu! Que lindo!')}
 setTimeout(()=>{if(cur===renderDPet)renderDPet()},dpStage(d)>o?2200:1500);return got;
}
Object.assign(ACT,{
 dppick:v=>{const x=DPETS[+v];P.dpet.kind=x[0];P.dpet.nm=x[1];P.dpet.last=Date.now();sfx.win();confetti(40);say(`Oi! Eu sou o ${x[1]}!`);save();renderDPet()},
 dpfeed:()=>{modal(`<h2 class="mh">O que ele vai comer?</h2><div class="bopts" style="--k:3">${FOOD.slice(0,6).map((f,i)=>`<button class="bopt" data-act="dpeat" data-v="${i}" aria-label="${f[1]}">${f[0]}</button>`).join('')}</div>`)},
 dpeat:v=>{closeM();const f=FOOD[+v];dpDo('fed',35,f[0],`Nham nham! ${f[2]==='a'?'A':'O'} ${f[1]}!`,1)},
 dpbath:()=>{dpDo('clean',40,'🫧','Splash! Que cheirosinho!',0)},
 dpplay:()=>{dpDo('fun',35,'⚽','Eba! Vamos brincar!',1)},
 dpsleep:()=>{const st=$('#dps');if(st)st.classList.add('night');tone(262,2.5,'sine',0,.04);tone(330,2.5,'sine',.6,.04);dpDo('rest',45,'💤','Boa noite... zzz',0)}
});
DACTS.push({id:'bichinho',nm:'Bichinho',ic:'🐶',bg:'#e8845a',free:1},{id:'pintar',nm:'Pintar',ic:'🖍️',bg:'#d65a9c',free:1},{id:'quebra',nm:'Quebra-cabeça',ic:'🧩',bg:'#3a9d8f',free:1});
/* mais bichinhos para o boneco */
ITEMS.push(
 {id:'panda',slot:'pet',nm:'Panda',ic:'🐼',who:'d',src:'stars',dst:20},{id:'penguin',slot:'pet',nm:'Pinguim',ic:'🐧',who:'d',src:'stars',dst:25},
 {id:'butterfly',slot:'pet',nm:'Borboleta',ic:'🦋',who:'d',src:'stars',dst:35},{id:'dolphin',slot:'pet',nm:'Golfinho',ic:'🐬',who:'d',src:'stars',dst:50},
 {id:'octopus',slot:'pet',nm:'Polvo',ic:'🐙',who:'d',src:'stars',dst:65},{id:'dinolong',slot:'pet',nm:'Dinossauro pescoçudo',ic:'🦕',who:'d',src:'stars',dst:80},
 {id:'lion',slot:'pet',nm:'Leãozinho',ic:'🦁',who:'d',src:'stars',dst:100},{id:'peacock',slot:'pet',nm:'Pavão',ic:'🦚',who:'d',src:'stars',dst:120});
