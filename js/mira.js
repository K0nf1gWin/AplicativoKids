/* ===== Mira: foco, precisão e coordenação olho-mão para o Davi =====
   Um alvo por vez, sem castigo por errar. A dificuldade se ajusta sozinha:
   alvo grande e parado -> menor -> se mexendo -> "toque só no bicho, não na nuvem"
   (esse último treina controle de impulso, que ajuda no foco). Rodadas curtas de 10. */
const MIRA_T=[['⭐','a estrela'],['🐶','o cachorro'],['🐱','o gato'],['🐸','o sapo'],['🦁','o leão'],['🐵','o macaco'],['🐰','o coelho'],['🐻','o urso'],['🐥','o pintinho'],['🐢','a tartaruga']];
const MIRA_N=10;
let MR=null,miraRaf=0;
function miraLv(l){return{size:Math.max(46,[0,150,124,104,92,82,74][Math.min(l,6)]-Math.max(0,l-6)*4),
 speed:l<4?0:Math.min(170,[0,0,0,0,35,55,65][Math.min(l,6)]+Math.max(0,l-6)*10),
 cloud:l<6?0:Math.min(.45,.3+(l-6)*.03)}}
function miraSt(){if(!P.mira)P.mira={lvl:1,best:1,rounds:0,hits:0,miss:0,nogo:0,rt:[],hist:[]};return P.mira}
function renderMira(){
 cancelAnimationFrame(miraRaf);const st=miraSt(),L=miraLv(st.lvl);
 MR={n:0,hit:0,miss:0,nogo:0,rts:[],t0:0,tg:null,cl:null,lv:st.lvl,L,last:performance.now(),hintT:0};
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">🎯 Mira: pegue o bicho!</h2>
 <div class="mirabar"><span>Nível ${st.lvl}</span><span class="mdots">${Array.from({length:MIRA_N},(_,i)=>`<i id="md${i}"></i>`).join('')}</span></div>
 <div class="arena" id="arena"></div>
 <p class="center small">${L.cloud?'Toque só no bicho. Na nuvem não! 🌧️':L.speed?'Ele se mexe! Olhe bem e toque.':'Olhe e toque no bicho.'}</p></div>`;
 const ar=$('#arena');ar.addEventListener('pointerdown',miraTap);
 say(L.cloud?'Pegue o bicho! Na nuvem não!':'Pegue o bicho!');
 setTimeout(miraNext,700);miraRaf=requestAnimationFrame(miraLoop);
}
function miraPlace(el,sz){const ar=$('#arena');if(!ar)return;const W=ar.clientWidth,H=ar.clientHeight;
 const p={x:R(Math.max(1,W-sz)),y:R(Math.max(1,H-sz)),sz};const a=Math.random()*Math.PI*2;p.vx=Math.cos(a);p.vy=Math.sin(a);
 el.style.width=el.style.height=sz+'px';el.style.fontSize=(sz*.62)+'px';el.style.transform=`translate(${p.x}px,${p.y}px)`;return p}
function miraNext(){
 if(!MR||cur!==renderMira)return;const ar=$('#arena');if(!ar)return;
 ar.querySelectorAll('.mt,.mc').forEach(e=>e.remove());clearTimeout(MR.hintT);
 const t=MIRA_T[(miraSt().hits+MR.n)%MIRA_T.length],L=MR.L;
 const el=document.createElement('div');el.className='mt';el.textContent=t[0];ar.appendChild(el);
 MR.tg={el,t,...miraPlace(el,L.size)};MR.cl=null;
 if(L.cloud&&Math.random()<L.cloud+.25){const c=document.createElement('div');c.className='mc';c.textContent='🌧️';ar.appendChild(c);
  let p,k=0;do{p=miraPlace(c,L.size);k++}while(k<12&&Math.hypot(p.x-MR.tg.x,p.y-MR.tg.y)<L.size*1.3);MR.cl={el:c,...p}}
 MR.t0=performance.now();
 MR.hintT=setTimeout(()=>{if(MR&&MR.tg&&MR.tg.el===el){el.classList.add('hint');say(`Cadê ${t[1]}?`)}},5000);
}
function miraLoop(now){
 if(!MR||cur!==renderMira)return;const dt=Math.min(.05,(now-MR.last)/1000);MR.last=now;const ar=$('#arena');
 if(ar&&MR.L.speed){const W=ar.clientWidth,H=ar.clientHeight;
  for(const o of [MR.tg,MR.cl])if(o){o.x+=o.vx*MR.L.speed*dt;o.y+=o.vy*MR.L.speed*dt;
   if(o.x<0){o.x=0;o.vx=Math.abs(o.vx)}if(o.x>W-o.sz){o.x=W-o.sz;o.vx=-Math.abs(o.vx)}
   if(o.y<0){o.y=0;o.vy=Math.abs(o.vy)}if(o.y>H-o.sz){o.y=H-o.sz;o.vy=-Math.abs(o.vy)}
   o.el.style.transform=`translate(${o.x}px,${o.y}px)`}}
 miraRaf=requestAnimationFrame(miraLoop);
}
function miraFx(x,y,txt){const ar=$('#arena');if(!ar)return;const s=document.createElement('b');s.className='mfx';s.textContent=txt;s.style.left=x+'px';s.style.top=y+'px';ar.appendChild(s);setTimeout(()=>s.remove(),900)}
function miraTap(e){
 if(!MR||!MR.tg)return;e.preventDefault();const ar=$('#arena'),r=ar.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const inO=o=>o&&Math.hypot(x-(o.x+o.sz/2),y-(o.y+o.sz/2))<=o.sz*.62;
 if(inO(MR.tg)){
  const rt=performance.now()-MR.t0;MR.rts.push(rt);MR.hit++;const dot=$('#md'+MR.n);if(dot)dot.classList.add('on');MR.n++;
  sfx.pop();tone(700+MR.n*40,.12,'triangle',.05,.08);miraFx(x,y,calm()?'✨':'⭐');
  const t=MR.tg.t;MR.tg.el.classList.add('got');MR.tg=null;if(MR.cl){MR.cl.el.remove();MR.cl=null}
  if(MR.n>=MIRA_N)return setTimeout(miraEnd,500);
  if(MR.n%3===0)say(pick(['Isso!','Pegou!','Muito bem!',`Pegou ${t[1]}!`]));
  setTimeout(miraNext,calm()?650:420);
 }else if(inO(MR.cl)){MR.nogo++;MR.cl.el.classList.add('shake');tone(200,.2,'sine',0,.05);say('Ops! Na nuvem não. Pegue o bicho!')}
 else{MR.miss++;miraFx(x,y,'·')}
}
function miraEnd(){
 cancelAnimationFrame(miraRaf);clearTimeout(MR.hintT);const st=miraSt(),m=MR;
 const taps=m.hit+m.miss+m.nogo,acc=taps?m.hit/taps:1,avg=m.rts.length?Math.round(m.rts.reduce((a,b)=>a+b,0)/m.rts.length):0;
 st.rounds++;st.hits+=m.hit;st.miss+=m.miss;st.nogo+=m.nogo;st.rt.push(avg);if(st.rt.length>30)st.rt.shift();
 let msg='';const prev=st.lvl;
 if(acc>=.8&&m.nogo<=1)st.lvl++;else if(acc<.5&&st.lvl>1)st.lvl--;
 st.best=Math.max(st.best,st.lvl);
 st.hist.unshift({d:today(),lv:prev,acc:Math.round(acc*100),rt:avg});if(st.hist.length>40)st.hist.pop();
 if(st.lvl>prev)msg=`<p class="lvlup">🎯 Nível ${st.lvl}!</p>`;
 addStar(1);const cm=cineEarn(1);logEv('davi',`Mira nível ${prev}: ${Math.round(acc*100)}% de precisão, ${(avg/1000).toFixed(1)}s por alvo`);save();
 sfx.win();confetti(30);say(st.lvl>prev?'Uau! Você subiu de nível! Ganhou uma estrelinha!':'Muito bem! Ganhou uma estrelinha!');
 modal(`<h2 class="mh">Pegou todos! 🎯</h2><p class="stk">⭐</p>${msg}${cm?`<p>🎬 +${cm} min de cinema</p>`:''}
 <div class="row"><button class="leaf" data-act="mira2" aria-label="De novo">🔁 De novo</button><button class="homeb" data-act="bhome" aria-label="Início">🏠</button></div>`);
 MR=null;
}
/* resumo para os pais */
function miraCard(){
 const st=S.davi.mira;if(!st||!st.rounds)return `<div class="card"><h3>🎯 Foco e precisão (Mira)</h3><p class="small mute">Ainda não jogou. A brincadeira "Mira" fica nas brincadeiras do Davi.</p></div>`;
 const taps=st.hits+st.miss+st.nogo,acc=taps?Math.round(st.hits/taps*100):0,r=st.rt.slice(-5),avg=r.length?(r.reduce((a,b)=>a+b,0)/r.length/1000).toFixed(2):'-';
 const first=st.rt.slice(0,5),fa=first.length?(first.reduce((a,b)=>a+b,0)/first.length/1000).toFixed(2):'-';
 return `<div class="card"><h3>🎯 Foco e precisão (Mira)</h3>
 <div class="row"><span class="pill">Nível ${st.lvl} (melhor ${st.best})</span><span class="pill">${st.rounds} rodadas</span><span class="pill">Precisão ${acc}%</span><span class="pill">Tempo por alvo: ${avg}s (começou com ${fa}s)</span><span class="pill">Toques na nuvem: ${st.nogo}</span></div>
 <table class="mini-t"><tr><th>Dia</th><th>Nível</th><th>Precisão</th><th>Tempo</th></tr>${st.hist.slice(0,8).map(h=>`<tr><td>${h.d}</td><td>${h.lv}</td><td>${h.acc}%</td><td>${(h.rt/1000).toFixed(1)}s</td></tr>`).join('')}</table>
 <p class="small mute">O jogo treina olhar, coordenação olho-mão, tempo de reação e controle de impulso (tocar só no bicho, não na nuvem). Rodadas curtas de 10 alvos, sem castigo. Para essa idade, brincar fora da tela (encaixar, empilhar, jogar bola, massinha) ajuda tanto quanto: use a tela como complemento.</p></div>`}
Object.assign(ACT,{mira2:()=>{closeM();go(renderMira)}});
