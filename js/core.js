'use strict';
/* ===== utilidades ===== */
const $=s=>document.querySelector(s);
const app=$('#app'),M=$('#modal'),FX=$('#fx');
const R=n=>Math.floor(Math.random()*n);
const pick=a=>a[R(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return dstr(d)};
const ACT={};
let P=null,cur=null,onRest=false;
function rerender(){if(cur)cur()}
function go(fn){if(P&&!onRest&&typeof overLimit==='function'&&overLimit())fn=renderRest;cur=fn;fn();try{window.scrollTo(0,0)}catch(e){}}

/* ===== perfis e salvamento ===== */
const LK='reino-saber:';
const DEF={
 alice:()=>({id:'alice',name:'Alice',lvl:1,xp:0,coins:30,gems:0,inv:{potion:1,hint:2},owned:[],
  look:{skin:0,hair:'long',hairC:0,outfit:'dress_purple',hat:'',acc:'',hand:'',pet:'',bg:'bg_sky'},
  prog:{},stats:{},wins:0,perfects:0,bosses:0,ach:[],streak:{last:'',days:0},played:0,days:{},chests:1,
  mis:{date:'',list:[],bonus:false},
  bank:{cof:0,inv:{maca:{v:0,cost:0,hist:[]},navio:{v:0,cost:0,hist:[]}},loan:{owed:0,left:0},lent:[],ask:null,goal:'',tx:[],rounds:0,repaid:0,lentOk:0,invProfit:0,seen:{}},
  hero:{made:false,race:'humana',cls:'maga',skin:'light',hair:'hair_long',hairC:'gold',eq:{head:'',chest:'',back:'',legs:'',feet:'',weapon:'',off:''}},
  gear:[],tiers:{},adv:{q:[],mats:{},taken:{},done:0,trades:0,profit:0,forge:0,fxb:[]},world:{x:0,y:0,px:null,py:null,won:{'0,0':3},seen:{},visited:{'0,0':1},cities:['0,0'],maxD:0},cine:{d:'',m:0},
  pets:{eggs:[],list:[],act:'',love:''},fx:{aura:'',trail:'',own:[],used:0},casa:{own:[],put:{},last:'',wheel:''},prisma:{done:[],keys:3,frag:0},
  news:[],updatedAt:0}),
 davi:()=>({id:'davi',name:'Davi',stars:0,starsTotal:0,act:{},stickers:[],streak:{last:'',days:0},played:0,days:{},
  look:{skin:0,hair:'short',hairC:1,outfit:'tee_orange',hat:'',acc:'',hand:'',pet:'',bg:'bg_sky'},
  plan:{date:'',done:[]},moods:{},cine:{d:'',m:0},words:{},heard:[],talk:{n:0},use:{},cards:[],dpet:{kind:'',nm:'',xp:0,fed:70,clean:70,fun:70,rest:70,last:0,day:'',n:0},paint:0,puz:0,mem:0,mira:{lvl:1,best:1,rounds:0,hits:0,miss:0,nogo:0,rt:[],hist:[]},updatedAt:0}),
 parent:()=>({id:'parent',pin:'',limits:{alice:60,davi:20},extra:{},req:[],log:[],
  rewards:[
   {id:'r1',who:'alice',nm:'Escolher o filme da noite',ic:'🎬',cost:5},
   {id:'r2',who:'alice',nm:'Sorvete',ic:'🍦',cost:8},
   {id:'r3',who:'alice',nm:'Passeio no parque',ic:'🛝',cost:12},
   {id:'r4',who:'alice',nm:'Brinquedo pequeno',ic:'🧸',cost:30},
   {id:'r5',who:'davi',nm:'Adesivo de verdade',ic:'⭐',cost:15},
   {id:'r6',who:'davi',nm:'Brincar de massinha',ic:'🎨',cost:25},
   {id:'r7',who:'davi',nm:'Passeio no parque',ic:'🛝',cost:50},
   {id:'r8',who:'davi',nm:'Carrinho novo',ic:'🚗',cost:100},
   {id:'r9',who:'alice',nm:'1 episódio na Disney+',ic:'🏰',cost:6},
   {id:'r10',who:'davi',nm:'1 episódio na Disney+',ic:'🏰',cost:20}],dsn:1,
  videos:[],
  set:{cine:true,cineFree:false,cineMax:30,voice:true,calm:true,rounds:5,hintAfter:1,slow:true,musicA:true,musicD:false,vol:.8,autoRead:false,g3d:true,plan:['cores','bichos','contar']},
  updatedAt:0})
};
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function merge(d,s){for(const k in s){if(isObj(d[k])&&isObj(s[k]))merge(d[k],s[k]);else d[k]=s[k]}return d}
function migrate(id,o){
 if(id==='alice'&&o.equip){const e=o.equip,m={teal:'dress_teal',red:'dress_red',pink:'dress_pink',gold:'gown'};
  o.look=o.look||{};if(e.hat)o.look.hat=e.hat;if(e.weapon)o.look.hand=e.weapon;if(e.pet)o.look.pet=e.pet;if(e.dress)o.look.outfit=m[e.dress]||'dress_purple';
  o.owned=(o.owned||[]).map(x=>m[x]||x);delete o.equip;delete o.autoRead;delete o.kind}
 if(id==='parent'&&o.rewards&&!o.dsn){o.rewards.push({id:'r9',who:'alice',nm:'1 episódio na Disney+',ic:'🏰',cost:6},{id:'r10',who:'davi',nm:'1 episódio na Disney+',ic:'🏰',cost:20});o.dsn=1}
 if(id==='davi'){if(o.starsTotal==null)o.starsTotal=o.stars||0;delete o.kind}
 return o;
}
function load(id){try{const j=localStorage.getItem(LK+id);if(j)return merge(DEF[id](),migrate(id,JSON.parse(j)))}catch(e){}return DEF[id]()}
const S={alice:load('alice'),davi:load('davi'),parent:load('parent')};
let dbRef=null,wq=Promise.resolve();const timers={};
const cloudTxt=()=>dbRef?'☁️ Progresso salvo na nuvem':'💾 Progresso salvo neste aparelho';
function save(p){p=p||P;if(!p)return;p.updatedAt=Date.now();try{localStorage.setItem(LK+p.id,JSON.stringify(p))}catch(e){}remote(p)}
function remote(p){if(!dbRef)return;clearTimeout(timers[p.id]);timers[p.id]=setTimeout(()=>{const json=JSON.stringify(p),u=p.updatedAt;wq=wq.then(()=>dbRef.doc('saves/'+p.id).set({json,updatedAt:u})).catch(()=>{})},1500)}
(async()=>{try{
 if(!window.claude||!window.claude.use)return;
 const db=await window.claude.use('db');if(!db)return;dbRef=db;
 for(const id of ['alice','davi','parent']){try{
  const snap=await db.doc('saves/'+id).get();const d=snap.exists?snap.data():null;
  if(d&&d.json&&(d.updatedAt||0)>(S[id].updatedAt||0)){
   const r=merge(DEF[id](),migrate(id,JSON.parse(d.json)));S[id]=r;try{localStorage.setItem(LK+id,d.json)}catch(e){}
   if(P&&P.id===id){if(!B&&!BB){P=r;rerender()}}else if(!P||id==='parent')rerender();
  }else if(S[id].updatedAt&&(!d||(d.updatedAt||0)<S[id].updatedAt))remote(S[id]);
 }catch(e){}}
 const c=$('#cloud');if(c)c.textContent=cloudTxt();
}catch(e){}})();
function logEv(pid,x){const L=S.parent.log;L.unshift({t:Date.now(),p:pid,x});if(L.length>150)L.length=150;save(S.parent)}
function touchStreak(p){const t=today();if(p.streak.last===t)return false;p.streak.days=p.streak.last===daysAgo(1)?p.streak.days+1:1;p.streak.last=t;return true}

/* ===== som ===== */
let AC=null,MG=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.connect(AC.destination)}catch(e){return null}}
 try{if(AC.state==='suspended')AC.resume();MG.gain.value=S.parent.set.vol==null?.8:+S.parent.set.vol}catch(e){}return AC}
function tone(f,d=.15,type='sine',when=0,v=.15){const a=ac();if(!a)return;try{const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}catch(e){}}
const calm=()=>!!(P&&P.id==='davi'&&S.parent.set.calm);
const sfx={
 ok(){calm()?(tone(523,.35,'sine',0,.08),tone(659,.45,'sine',.18,.08)):(tone(660,.12,'triangle'),tone(880,.12,'triangle',.08),tone(1175,.25,'triangle',.16))},
 bad(){if(!calm())tone(220,.25,'sawtooth',0,.06)},
 win(){const c=calm();[523,659,784,1047,1319].forEach((f,i)=>tone(f,c?.5:.3,c?'sine':'triangle',i*(c?.22:.1),c?.07:.14))},
 coin(){tone(988,.08,'square',0,.05);tone(1319,.18,'square',.08,.05)},
 pop(){tone(400+R(500),.1,'sine',0,calm()?.06:.12)},
 hit(){tone(150,.15,'square',0,.09);tone(90,.2,'sawtooth',.05,.07)},
 lvl(){[392,523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.25,'square',i*.08,.06))},
 chest(){[300,360,420,480,560,700].forEach((f,i)=>tone(f,.12,'triangle',i*.1,.1))},
 boss(){[110,104,98,92].forEach((f,i)=>tone(f,.45,'sawtooth',i*.3,.09))}
};
const Music={t:null,i:0,kind:'',
 songs:{happy:{s:.19,m:[523,0,659,0,784,659,523,0,587,0,698,0,880,698,587,0,659,0,784,0,988,784,659,0,698,659,587,523,494,523,587,0],b:[131,131,175,175,196,196,131,131]},
        calm:{s:.5,m:[392,0,440,0,523,0,440,0,392,0,330,0,294,0,330,0],b:[131,0,110,0]}},
 start(k){if(this.t&&this.kind===k)return;this.stop();this.kind=k;const s=this.songs[k];this.i=0;
  this.t=setInterval(()=>{if(document.hidden)return;const n=s.m[this.i%s.m.length];if(n)tone(n,s.s*1.6,k==='calm'?'sine':'triangle',0,k==='calm'?.022:.028);
   if(this.i%4===0){const b=s.b[(this.i/4)%s.b.length];if(b)tone(b,s.s*3.5,'sine',0,.035)}this.i++},s.s*1000)},
 stop(){clearInterval(this.t);this.t=null;this.kind=''}};
function musicFor(){if(!P||onRest){Music.stop();return}const on=P.id==='alice'?S.parent.set.musicA:S.parent.set.musicD;if(on)Music.start(calm()?'calm':'happy');else Music.stop()}

/* ===== voz ===== */
let voices=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
if('speechSynthesis' in window){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
function voiceFor(l){const L=l.toLowerCase(),n=v=>v.lang.replace('_','-').toLowerCase();return voices.find(v=>n(v)===L)||voices.find(v=>n(v).startsWith(L.slice(0,2)))}
function say(parts,rate){
 if(!('speechSynthesis' in window))return;
 if(typeof parts==='string')parts=[[parts,'pt-BR']];
 const slow=P&&P.id==='davi'&&S.parent.set.slow;
 try{speechSynthesis.cancel();
  for(const [t,l] of parts){
   const txt=String(t).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,' ').replace(/_+/g,' ').trim();if(!txt)continue;
   const u=new SpeechSynthesisUtterance(txt);u.lang=l;const v=voiceFor(l);if(v)u.voice=v;
   u.rate=rate||(l.startsWith('pt')?(slow?.82:.95):(slow?.72:.8));u.pitch=1.1;speechSynthesis.speak(u);
  }}catch(e){}
}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};

/* ===== efeitos e janelas ===== */
let tt;function toast(m){const el=$('#toast');el.textContent=m;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,3600)}
function confetti(n=60){if(calm())n=Math.min(n,14);const cs=['#ff5d73','#ffcf33','#47b5ff','#41b85f','#8b5cf6'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='cf';d.style.left=R(100)+'vw';d.style.background=pick(cs);d.style.animationDelay=(Math.random()*.6)+'s';if(calm())d.style.animationDuration='4s';FX.appendChild(d);setTimeout(()=>d.remove(),4800)}}
function burst(x,y,ch='⭐'){const d=document.createElement('div');d.className='burst';d.textContent=ch;d.style.left=(x-30)+'px';d.style.top=(y-30)+'px';FX.appendChild(d);setTimeout(()=>d.remove(),1600)}
function modal(html,cls=''){M.innerHTML=`<div class="mbox ${cls}" role="dialog" aria-modal="true">${html}</div>`;M.hidden=false;const b=M.querySelector('input,button');if(b)b.focus()}
function closeM(){M.hidden=true;M.innerHTML=''}
function setBody(){document.body.className=P?(P.id+(calm()?' calm':'')):''}

/* ===== tempo de tela ===== */
let lastAct=Date.now(),warned='';
document.addEventListener('pointerdown',()=>lastAct=Date.now(),true);
document.addEventListener('keydown',()=>lastAct=Date.now(),true);
function pruneDays(p){const ks=Object.keys(p.days).sort();while(ks.length>35)delete p.days[ks.shift()]}
setInterval(()=>{
 if(!P||onRest||document.hidden||Date.now()-lastAct>120000)return;
 const t=today();P.days[t]=(P.days[t]||0)+15;P.played+=15;pruneDays(P);
 if(P.played%60===0)save();
 checkLimit();
},15000);
