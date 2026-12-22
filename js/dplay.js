'use strict';
/* v5.0 · Pintar e Quebra-cabeça do Davi (sem erro, sem tempo) */
const PCOL=['#e63946','#ff8c1a','#ffd60a','#2bb24c','#1d7bf2','#8e44ad','#ff6fb5','#8a5a2b','#222222','#ffffff'];
const PTEMPL=['🦋','🐳','🌈','🐘','🚗','🌳','🏠','🐠'];
let pCol=PCOL[0],pT=0,pDraw=false,pStrokes=0;
function renderPaint(){
 pStrokes=0;
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Vamos pintar!</h2><div class="paintw"><canvas id="pc" width="640" height="640" style="touch-action:none"></canvas></div>
 <div class="swrow">${PCOL.map(c=>`<button class="swb ${c===pCol?'on':''}" style="background:${c}" data-act="pcol" data-v="${c}" aria-label="cor"></button>`).join('')}</div>
 <div class="row c"><button data-act="pnew">🔄 Outro desenho</button><button data-act="pclear">🧽 Limpar</button><button class="leaf" data-act="pdone">✅ Pronto!</button></div></div>`;
 paintBase();const c=$('#pc');
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 let last=null;
 c.onpointerdown=e=>{pDraw=true;c.setPointerCapture(e.pointerId);last=pos(e);dot(c,last)};
 c.onpointermove=e=>{if(!pDraw)return;const p=pos(e),x=c.getContext('2d');x.strokeStyle=pCol;x.lineWidth=34;x.lineCap='round';x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(p[0],p[1]);x.stroke();last=p};
 c.onpointerup=c.onpointercancel=()=>{if(pDraw){pStrokes++;if(pStrokes===1)sfx.pop()}pDraw=false};
 say('Vamos pintar! Escolha uma cor e passe o dedo.');
}
function dot(c,p){const x=c.getContext('2d');x.fillStyle=pCol;x.beginPath();x.arc(p[0],p[1],17,0,7);x.fill()}
function paintBase(){const c=$('#pc');if(!c)return;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,640,640);x.globalAlpha=.16;x.font='480px serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(PTEMPL[pT%PTEMPL.length],320,350);x.globalAlpha=1}
/* ===== quebra-cabeça ===== */
const PZE=['🦁','🐘','🚀','🐠','🦄','🚒','🐼','🍓','🌈','🐸'],PZL=[[2,2],[2,3],[3,3]];
let PZ=null;
function pzBuild(){
 const [cols,rows]=PZL[P.puz%PZL.length],S=110,emo=PZE[R(PZE.length)];
 const big=document.createElement('canvas');big.width=cols*S;big.height=rows*S;const x=big.getContext('2d');
 const g=x.createLinearGradient(0,0,big.width,big.height);g.addColorStop(0,'#cfeaff');g.addColorStop(1,'#ffe3f1');x.fillStyle=g;x.fillRect(0,0,big.width,big.height);
 x.font=`${Math.min(cols,rows)*S*.85}px serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(emo,big.width/2,big.height/2+8);
 const tiles=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const t=document.createElement('canvas');t.width=t.height=S;t.getContext('2d').drawImage(big,c*S,r*S,S,S,0,0,S,S);tiles.push(t.toDataURL())}
 PZ={cols,rows,tiles,placed:Array(cols*rows).fill(false),sel:null,order:shuffle(tiles.map((_,i)=>i))};
}
function renderPuzzle(){
 if(!PZ||PZ.placed.every(Boolean))pzBuild();
 const z=PZ;
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Monte a figura!</h2><p class="center small">Toque numa peça e depois no lugar certo.</p>
 <div class="pzgrid" style="--c:${z.cols}">${z.tiles.map((t,i)=>`<button class="pzslot ${z.placed[i]?'on':''}" data-act="pzslot" data-v="${i}" aria-label="lugar ${i+1}"><img src="${t}" alt="" style="opacity:${z.placed[i]?1:.18}"></button>`).join('')}</div>
 <div class="pztray">${z.order.filter(i=>!z.placed[i]).map(i=>`<button class="pzp ${z.sel===i?'sel':''}" data-act="pzpick" data-v="${i}"><img src="${z.tiles[i]}" alt=""></button>`).join('')}</div></div>`;
 say('Monte a figura!');
}
function pzWin(){
 const s=STK[P.stickers.length%STK.length];P.stickers.push(s);P.puz++;addStar(2);const cm=cineEarn(2);logEv('davi','Montou um quebra-cabeça');save();sfx.win();confetti(60);say('Você montou! Parabéns, Davi! Ganhou uma figurinha!');
 modal(`<h2 class="mh">Você montou! 🧩</h2><p class="stk">${s}</p><p class="big2">Figurinha nova! +2 ⭐</p>${cm?`<p>🎬 +${cm} min de cinema</p>`:''}<div class="row"><button class="leaf bigb" data-act="pznext">Outro ▶</button><button class="homeb" data-act="bhome" aria-label="Início">🏠</button></div>`);
}
Object.assign(ACT,{
 pcol:v=>{pCol=v;document.querySelectorAll('.swrow .swb').forEach(b=>b.classList.toggle('on',b.dataset.v===v));sfx.pop()},
 pnew:()=>{pT++;pStrokes=0;paintBase();sfx.pop()},pclear:()=>{paintBase();pStrokes=0;sfx.pop()},
 pdone:()=>{P.paint++;P.stickers.push(STK[P.stickers.length%STK.length]);const cm=cineEarn(2);addStar(2);logEv('davi','Pintou um desenho');save();sfx.win();confetti(60);say('Que desenho lindo, Davi!');
  modal(`<h2 class="mh">Que lindo! 🎨</h2><p class="big2">+2 ⭐ e figurinha nova!</p>${cm?`<p>🎬 +${cm} min de cinema</p>`:''}<div class="row"><button class="leaf bigb" data-act="pnext2">Pintar outro ▶</button><button class="homeb" data-act="bhome" aria-label="Início">🏠</button></div>`)},
 pnext2:()=>{closeM();pT++;renderPaint()},
 pzpick:v=>{PZ.sel=+v;sfx.pop();renderPuzzle()},
 pzslot:v=>{const i=+v;if(PZ.sel==null||PZ.placed[i])return;
  if(PZ.sel===i){PZ.placed[i]=true;PZ.sel=null;sfx.ok();if(PZ.placed.every(Boolean)){renderPuzzle();setTimeout(pzWin,500)}else renderPuzzle()}
  else{const b=app.querySelectorAll('.pzslot')[i];if(b){b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig')}sfx.pop()}},
 pznext:()=>{closeM();PZ=null;renderPuzzle()}
});

/* ===== jogo da memória (pares) ===== */
const MEMO=['🐶','🐱','🐮','🐸','🦁','🐘','🐵','🐰','🦋','🐢'];
let MM=null;
function memNew(){const n=[2,3,4,4,5][Math.min(4,P.mem||0)],em=shuffle(MEMO).slice(0,n);MM={cards:shuffle([...em,...em].map((e,i)=>({e,id:i}))),open:[],done:new Set(),lock:false}}
function renderMemo(){
 if(!MM||MM.cards.length===MM.done.size)memNew();
 const z=MM,c=z.cards.length>8?4:z.cards.length>6?4:3;
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Ache os pares!</h2><div class="memg" style="--c:${c}">${z.cards.map((k,i)=>{const on=z.done.has(i)||z.open.includes(i);return `<button class="memc ${on?'on':''} ${z.done.has(i)?'ok':''}" data-act="memflip" data-v="${i}" aria-label="carta">${on?k.e:'❓'}</button>`}).join('')}</div></div>`;
 if(!z.open.length&&!z.done.size)say('Ache os pares! Vire duas cartas iguais.');
}
Object.assign(ACT,{
 memflip:v=>{const i=+v,z=MM;if(z.lock||z.done.has(i)||z.open.includes(i))return;z.open.push(i);sfx.pop();
  if(z.open.length<2){renderMemo();return}
  const [a,b]=z.open;renderMemo();
  if(z.cards[a].e===z.cards[b].e){z.done.add(a);z.done.add(b);z.open=[];sfx.ok();say(z.cards[a].e==='🐶'?'Cachorro! Muito bem!':'Um par! Muito bem!');
   if(z.done.size===z.cards.length){P.mem=(P.mem||0)+1;const s=STK[P.stickers.length%STK.length];P.stickers.push(s);addStar(2);logEv('davi','Jogo da memória');save();sfx.win();confetti(60);
    setTimeout(()=>modal(`<h2 class="mh">Você achou todos! 🧠</h2><p class="stk">${s}</p><p class="big2">Figurinha nova! +2 ⭐</p><div class="row"><button class="leaf bigb" data-act="memnext">Outro ▶</button><button class="homeb" data-act="bhome" aria-label="Início">🏠</button></div>`),600)}
   else setTimeout(renderMemo,400)}
  else{z.lock=true;setTimeout(()=>{if(MM!==z)return;z.open=[];z.lock=false;if(cur===renderMemo)renderMemo()},1400)}},
 memnext:()=>{closeM();MM=null;renderMemo()}
});
DACTS.push({id:'memoria',nm:'Memória',ic:'🃏',bg:'#7a6bd6',free:1});
