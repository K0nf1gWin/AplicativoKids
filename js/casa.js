'use strict';
/* v5.0 · Casa da Alice (móveis) e roda da sorte diária */
const FURN=[
 ['sofa','Sofá','🛋️',50],['cadeira','Poltrona','🪑',20],['estante','Estante','📚',35],['quadro','Quadro','🖼️',25],['planta','Planta','🪴',15],
 ['ursinho','Ursinho','🧸',20],['piano','Piano','🎹',80],['espelho','Espelho mágico','🪞',60],['cama','Cama','🛏️',40],['telescopio','Telescópio','🔭',90],
 ['caldeirao','Caldeirão','🧪',55],['aquario','Aquário','🐟',70],['lustre','Lustre','🌟',100],['fonte','Fonte','⛲',120],['trono','Trono','👑',150],['carrossel','Carrossel','🎠',200],
 ['flores','Jardim de flores','🌷',30],['arvore','Árvore','🌳',45],['balanco','Balanço','🎡',110],['barraca','Barraca','⛺',65]
];
const ROOMS=[['sala','🛋️ Sala','linear-gradient(#ffe8c9,#e8b98a)'],['quarto','🛏️ Quarto','linear-gradient(#e7d9ff,#b9a3f0)'],['jardim','🌳 Jardim','linear-gradient(#bdf0ff,#7fd47f)']];
const furnOf=id=>FURN.find(f=>f[0]===id);
const WHEEL=[['🪙 10 moedas',()=>P.coins+=10,3],['🪙 30 moedas',()=>P.coins+=30,3],['🪙 80 moedas',()=>P.coins+=80,1],['💎 1 diamante',()=>P.gems+=1,3],['💎 3 diamantes',()=>P.gems+=3,1],['🧪 Poção',()=>P.inv.potion++,2],['🦉 Dica',()=>P.inv.hint++,2],['🎁 Baú!',()=>P.chests++,1],['🥚 Ovo de pet!',()=>{giveEgg(false)},1]];
let room='sala',spinning=false;
MET.push(['casa','Móveis da casa','🏡',p=>p.casa.own.length,[1,4,8,12,16,20]]);
SPEC.push(['decor','Decoradora','Encheu uma divisão com 6 móveis','🎨',p=>ROOMS.some(([r])=>[0,1,2,3,4,5].every(i=>p.casa.put[r+':'+i]))]);
function casaVisit(){
 const c=P.casa;if(c.last===today())return '';
 const n=Object.keys(c.put).length;c.last=today();if(!n){save();return ''}
 const g=3+n*2;P.coins+=g;save();return `<p class="petmsg">🏡 Sua casa rendeu hoje: +${g} 🪙 (${n} móveis)</p>`;
}
function renderCasa(){
 const c=P.casa,visit=casaVisit(),spun=c.wheel===today();
 const slots=[0,1,2,3,4,5].map(i=>{const id=c.put[room+':'+i],f=id&&furnOf(id);return `<button class="slot ${f?'full':''}" data-act="cslot" data-v="${i}">${f?`<span class="fur">${f[2]}</span>`:'<span class="plus">＋</span>'}</button>`}).join('');
 const shop=FURN.map(f=>{const own=c.own.includes(f[0]);return `<div class="item"><span class="ie">${f[2]}</span><b>${f[1]}</b>${own?'<span class="pill">✔ Seu</span>':`<button class="sun" data-act="cbuy" data-v="${f[0]}" ${P.coins<f[3]?'disabled':''}>🪙 ${f[3]}</button>`}</div>`}).join('');
 app.innerHTML=topA()+`<h2 class="sec">🏡 Minha Casa</h2><p class="lead">Decore e ganhe moedas todo dia pelos móveis colocados!</p>${visit?`<div class="card">${visit}</div>`:''}
 <div class="card wheelc"><h3>🎡 Roda da sorte</h3><div class="wheelbox"><div class="wheel" id="wh">${spun?'✅':'🎡'}</div><div><p>${spun?'Você já girou hoje. Volte amanhã!':'1 giro grátis por dia. Quem sabe o que vem?'}</p><button class="sun bigb" data-act="spin" ${spun?'disabled':''}>🎡 Girar!</button></div></div></div>
 <div class="tabs big">${ROOMS.map(([r,n])=>`<button class="${room===r?'on':''}" data-act="croom" data-v="${r}">${n}</button>`).join('')}</div>
 <div class="room" style="background:${ROOMS.find(r=>r[0]===room)[2]}">${slots}</div>
 <div class="card"><h3>🛒 Loja de móveis</h3><div class="grid gear">${shop}</div></div>`+navA('casa');
}
function spinWheel(){
 if(spinning||P.casa.wheel===today())return;spinning=true;P.casa.wheel=today();
 const tot=WHEEL.reduce((s,w)=>s+w[2],0);let r=Math.random()*tot,win=WHEEL[0];for(const w of WHEEL){r-=w[2];if(r<=0){win=w;break}}
 const el=$('#wh'),ic=['🪙','💎','🧪','🦉','🎁','🥚'];let i=0;const t=setInterval(()=>{if(el)el.textContent=ic[i++%ic.length];sfx.pop()},110);
 setTimeout(()=>{clearInterval(t);spinning=false;win[1]();save();checkAch();sfx.win();confetti(70);say('Você ganhou: '+win[0].replace(/[^\p{L}\p{N} ]/gu,''));
  modal(`<h2 class="mh">🎡 Você ganhou!</h2><p class="big2">${win[0]}</p><div class="row"><button class="leaf bigb" data-act="close2">Oba! 🎉</button></div>`)},1800);
}
Object.assign(ACT,{
 casa:()=>go(renderCasa),croom:v=>{room=v;renderCasa()},spin:()=>spinWheel(),
 cbuy:v=>{const f=furnOf(v);if(!f||P.casa.own.includes(v)||P.coins<f[3])return;P.coins-=f[3];P.casa.own.push(v);sfx.coin();toast(`${f[2]} ${f[1]} comprado! Toque num espaço para colocar.`);save();checkAch();renderCasa()},
 cslot:v=>{const k=room+':'+v,c=P.casa,placed=new Set(Object.values(c.put));
  const opts=c.own.filter(id=>!placed.has(id)||c.put[k]===id).map(id=>{const f=furnOf(id);return `<button class="fxb ${c.put[k]===id?'on':''}" data-act="cput" data-v="${v}|${id}"><span>${f[2]}</span><small>${f[1]}</small></button>`}).join('');
  modal(`<h2 class="mh">Colocar móvel</h2><div class="fxrow">${opts||'<p class="mute">Compre móveis na loja primeiro!</p>'}</div><div class="row">${c.put[k]?`<button data-act="cput" data-v="${v}|">🗑️ Tirar</button>`:''}<button data-act="close2">Fechar</button></div>`)},
 cput:v=>{const [i,id]=v.split('|'),k=room+':'+i;if(id)P.casa.put[k]=id;else delete P.casa.put[k];sfx.pop();save();checkAch();closeM();renderCasa()}
});
