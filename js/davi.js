'use strict';
/* Modo Davi: pensado para crianças pequenas com TEA e TDAH.
 Previsibilidade (agenda visual "primeiro → depois"), avisos de transição, poucas opções por vez,
 sem sons de erro, dica visual depois do erro, rodadas curtas, modo calmo e cantinho da calma. */
let BB=null,dTab='outfit',breathT=null;
const COLORS=[['vermelho','red','#e63946'],['azul','blue','#1d7bf2'],['amarelo','yellow','#ffd60a'],['verde','green','#2bb24c'],['laranja','orange','#ff8c1a'],['roxo','purple','#8e44ad'],['rosa','pink','#ff6fb5'],['preto','black','#222'],['branco','white','#fff']];
const ANIM=[['🐶','cachorro','o','au au','dog'],['🐱','gato','o','miau','cat'],['🐮','vaca','a','muuu','cow'],['🐷','porco','o','oinc oinc','pig'],['🐔','galinha','a','có có có','chicken'],['🦆','pato','o','quá quá','duck'],['🐑','ovelha','a','méééé','sheep'],['🐴','cavalo','o','iiirrí','horse'],['🦁','leão','o','roarrr','lion'],['🐸','sapo','o','croac croac','frog'],['🐘','elefante','o','fuuuuu','elephant'],['🐵','macaco','o','uh uh ah ah','monkey'],['🐝','abelha','a','zzzzz','bee'],['🐍','cobra','a','ssssss','snake']];
const FOOD=[['🍎','maçã','a'],['🍌','banana','a'],['🍇','uva','a'],['🍓','morango','o'],['🍉','melancia','a'],['🍊','laranja','a'],['🥕','cenoura','a'],['🍞','pão','o'],['🥛','leite','o'],['🧀','queijo','o'],['🥚','ovo','o'],['🍐','pera','a']];
const SHAPES=[['círculo','#ff5d73','o'],['quadrado','#1d7bf2','o'],['triângulo','#2bb24c','o'],['estrela','#ffcf33','a'],['coração','#ff6fb5','o'],['retângulo','#8e44ad','o']];
const EMO=[['😀','feliz','Quando estamos felizes, a gente sorri.'],['😢','triste','Quando estamos tristes, podemos chorar e pedir um abraço.'],['😠','bravo','Quando estamos bravos, podemos respirar bem fundo.'],['😨','com medo','Quando temos medo, podemos chamar a mamãe ou o papai.'],['😮','surpreso','Surpresa! Uau!'],['😴','com sono','Quando temos sono, é hora de descansar.']];
const ROT=[['🪥','escova de dente','a','Hora de escovar os dentes!'],['🛁','banheira','a','Hora do banho!'],['🛏️','cama','a','Hora de dormir.'],['🍽️','prato','o','Hora de comer.'],['👕','camiseta','a','Hora de se vestir.'],['👟','tênis','o','Hora de calçar o tênis.'],['🎒','mochila','a','Hora da escola!'],['🚽','vaso sanitário','o','Hora de fazer xixi.']];
const STK=['🦖','🚀','🚒','🚜','⚽','🌈','🐳','🦄','🚂','🎈','🦕','🏎️','🐙','🦒','🚁','🐢','🎸','🦋','🌟','🍦','🐼','🦀','🛸','🏰','🚓','🐬','🍩','🦜','🚲','🎠'];
const DACTS=[
 {id:'falar',nm:'Falar',ic:'🗣️',bg:'#e0558a',free:1},{id:'robo',nm:'Robô Bip',ic:'🤖',bg:'#3a86c8',free:1},
 {id:'cores',nm:'Cores',ic:'🎨',bg:'#ef6f7f'},{id:'bichos',nm:'Bichos',ic:'🐮',bg:'#e8a33a'},{id:'contar',nm:'Contar',ic:'🍎',bg:'#45b06e'},{id:'formas',nm:'Formas',ic:'⭐',bg:'#4a8fe0'},
 {id:'comidas',nm:'Comidas',ic:'🍌',bg:'#f39a4a'},{id:'emocoes',nm:'Emoções',ic:'😀',bg:'#d97aa6'},{id:'rotina',nm:'Rotina',ic:'🪥',bg:'#2a9d9d'},{id:'english',nm:'English',ic:'🔤',bg:'#9467c9'},
 {id:'mira',nm:'Mira',ic:'🎯',bg:'#d6453a',free:1},{id:'bolhas',nm:'Bolhas',ic:'🫧',bg:'#5aaed6',free:1},{id:'sons',nm:'Sons',ic:'🎵',bg:'#1f9e8f',free:1},{id:'calma',nm:'Calma',ic:'😌',bg:'#7c95b8',free:1},{id:'boneco',nm:'Boneco',ic:'🧒',bg:'#e0864a',free:1},
 {id:'album',nm:'Figurinhas',ic:'📒',bg:'#d65a5f',free:1},{id:'cinema',nm:'Cinema',ic:'🎬',bg:'#6b4fd0',free:1},{id:'premios',nm:'Prêmios',ic:'🎁',bg:'#c9971a',free:1}];
const dact=id=>DACTS.find(a=>a.id===id)||DACTS[0];
const MOODS=[['😀','feliz'],['😢','triste'],['😠','bravo'],['😴','cansado']];

function topD(){return `<div class="top dtop"><div class="me"><div class="mini"><img class="artimg" src="${PACK}davi.png" alt=""></div><div><b class="dn">Davi</b><br><span class="pill sun">⭐ ${P.stars}</span></div></div>
 <div class="nav">${canHear()?'<button class="ib big micb" data-act="dmic" aria-label="Falar">🎤</button>':''}<button class="ib big" data-act="dgo" data-v="robo" aria-label="Robô Bip">🤖</button><button class="ib big" data-act="dgo" data-v="calma" aria-label="Cantinho da calma">😌</button><button class="ib big" data-act="baby" aria-label="Início">🏠</button><button class="ib" data-act="logout" aria-label="Trocar jogador">🔁</button></div></div>`}
function planToday(){if(P.plan.date!==today())P.plan={date:today(),done:[]};return S.parent.set.plan}
function addStar(n=1){const before=P.starsTotal;P.stars+=n;P.starsTotal+=n;
 const un=ITEMS.filter(i=>i.who.includes('d')&&i.dst&&before<i.dst&&P.starsTotal>=i.dst);
 if(un.length)setTimeout(()=>{toast(`🎉 Novo para o boneco: ${un.map(i=>i.nm).join(', ')}!`);say(`Uau! Você ganhou ${un[0].nm} para o seu boneco!`)},2600)}

/* ===== como você está? ===== */
function renderMood(){
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Como você está?</h2><div class="bopts" style="--k:4">${MOODS.map((m,i)=>`<button class="bopt" data-act="mood" data-v="${i}" aria-label="${m[1]}"><img class="moodimg" src="${moodArt(i)}" alt="${m[1]}"></button>`).join('')}</div><p class="center"><button data-act="baby">Pular ▶</button></p></div>`;
 say('Oi, Davi! Como você está? Feliz, triste, bravo ou cansado?');
}
/* ===== início ===== */
function renderBaby(){
 BB=null;const plan=planToday(),done=P.plan.done,curI=plan.findIndex((a,i)=>!done.includes(i));
 const ag=(a,i)=>{const d=dact(a),st=done.includes(i)?'ok':i===curI?'now':'';return `<button class="ag ${st}" data-act="agenda" data-v="${i}" style="--c:${d.bg}"><small>${['Primeiro','Depois','Por último'][i]}</small><span>${d.ic}</span>${d.nm}${st==='ok'?'<em>✓</em>':''}</button>`};
 const tok=P.stars%5;
 app.innerHTML=topD()+`<div class="baby">
 <div class="agenda" aria-label="Agenda de hoje">${plan.map((a,i)=>ag(a,i)+'<span class="arr">➜</span>').join('')}<div class="ag gift ${curI===-1?'now':''}"><small>No final</small><span>🎁</span>Prêmio</div></div>
 <div class="tokens" aria-label="Quadro de fichas">${[0,1,2,3,4].map(i=>`<span class="${i<tok?'on':''}">⭐</span>`).join('')}<small>${5-tok} estrelinhas para a próxima figurinha 📒</small></div>
 <h2 class="bh">Brincadeiras</h2><div class="btiles">${DACTS.map(a=>`<button class="btile" style="background:${a.bg}" data-act="dgo" data-v="${a.id}"><span>${a.ic}</span>${a.nm}</button>`).join('')}</div></div>`;
}
function sayAgenda(){const plan=planToday(),i=plan.findIndex((a,k)=>!P.plan.done.includes(k));say(i>=0?`Agora é hora de: ${dact(plan[i]).nm}!`:'Você terminou a agenda de hoje! Pode escolher o que quiser.')}

/* ===== rodada ===== */
function dgo(a,agIdx){
 const d=dact(a);
 if(a==='robo'){bipEmo='happy';bipTxt='Oi, Davi!';bipOpts=null;BIP.game=null;BIP.conv=false;BIP.unkOpts=null;setTimeout(()=>{if(cur===renderRobo)bip('oi')},400)}
 if(d.free){const FREE={falar:()=>{lastHeard=null;renderFala()},robo:renderRobo,cinema:renderCine,mira:renderMira,bolhas:renderBubbles,sons:renderSounds,calma:renderCalm,boneco:renderBoneco,album:renderAlbum,premios:()=>renderPrizes('davi'),bichinho:()=>renderDPet(),pintar:()=>renderPaint(),quebra:()=>renderPuzzle(),memoria:()=>{MM=null;renderMemo()}};go(FREE[a]);return}
 const plan=planToday();if(agIdx==null){const k=plan.findIndex((x,i)=>x===a&&!P.plan.done.includes(i));if(k>=0)agIdx=k}
 BB={act:a,i:0,n:+S.parent.set.rounds||5,tries:0,ag:agIdx,ok:0};
 go(renderIntro);
}
function renderIntro(){const d=dact(BB.act);
 app.innerHTML=topD()+`<div class="baby intro"><div class="bigic" style="background:${d.bg}">${d.ic}</div><h2 class="bh">Vamos brincar de ${d.nm}!</h2><div class="bprog">${'⚪'.repeat(BB.n)}</div><p class="center small">${BB.n} vezes e acabou ✔</p><p class="center"><button class="leaf playb" data-act="bstart" aria-label="Começar">▶</button></p></div>`;
 say(`Vamos brincar de ${d.nm}! São ${BB.n} vezes e acabou.`);
 clearTimeout(BB.auto);BB.auto=setTimeout(()=>{if(BB&&cur===renderIntro)ACT.bstart()},4200);
}
const K=a=>Math.min(4,2+Math.floor(((P.act[a]||{}).rounds||0)/3));
function nextBaby(){
 const a=BB.act,k=K(a);BB.tries=0;BB.lock=false;BB.ptHint=null;let items,t;
 const art=x=>x==='a'?'a':'o';
 if(a==='cores'){const pool=COLORS.slice(0,k<=2?4:k===3?7:9);items=shuffle(pool).slice(0,k);t=pick(items);
  BB.items=items.map(c=>({id:c[0],html:`<span class="dot" style="background:${c[2]}"></span>`}));BB.t=t[0];
  BB.prompt=[[`Toque no ${t[0]}.`,'pt-BR']];BB.right=[[`${t[0]}! ${pick(BP)}`,'pt-BR']];BB.nameOf=id=>[[`Esse é o ${id}.`,'pt-BR']]}
 else if(a==='bichos'){items=shuffle(ANIM).slice(0,k);t=pick(items);
  BB.items=items.map(x=>({id:x[1],html:x[0]}));BB.t=t[1];
  BB.prompt=[[`Onde está ${art(t[2])} ${t[1]}?`,'pt-BR']];BB.right=[[`${pick(BP)} ${t[2]==='a'?'A':'O'} ${t[1]} faz ${t[3]}!`,'pt-BR']];BB.nameOf=id=>{const x=ANIM.find(y=>y[1]===id);return[[`Esse é ${art(x[2])} ${x[1]}.`,'pt-BR']]}}
 else if(a==='comidas'){items=shuffle(FOOD).slice(0,k);t=pick(items);
  BB.items=items.map(x=>({id:x[1],html:x[0]}));BB.t=t[1];
  BB.prompt=[[`Onde está ${art(t[2])} ${t[1]}?`,'pt-BR']];BB.right=[[`${t[1]}! ${pick(BP)}`,'pt-BR']];BB.nameOf=id=>{const x=FOOD.find(y=>y[1]===id);return[[`Esse é ${art(x[2])} ${x[1]}.`,'pt-BR']]}}
 else if(a==='formas'){const pool=SHAPES.slice(0,k<=2?4:6);items=shuffle(pool).slice(0,k);t=pick(items);
  BB.items=items.map(x=>({id:x[0],html:shapeSVG(x[0],x[1])}));BB.t=t[0];
  BB.prompt=[[`Onde está ${art(t[2])} ${t[0]}?`,'pt-BR']];BB.right=[[`${t[0]}! ${pick(BP)}`,'pt-BR']];BB.nameOf=id=>{const x=SHAPES.find(y=>y[0]===id);return[[`Esse é ${art(x[2])} ${id}.`,'pt-BR']]}}
 else if(a==='emocoes'){const pool=EMO.slice(0,k<=2?4:6);items=shuffle(pool).slice(0,k);t=pick(items);
  BB.items=items.map(x=>({id:x[1],html:x[0]}));BB.t=t[1];
  BB.prompt=[[`Quem está ${t[1]}?`,'pt-BR']];BB.right=[[`${pick(BP)} Está ${t[1]}. ${t[2]}`,'pt-BR']];BB.nameOf=id=>[[`Esse está ${id}.`,'pt-BR']]}
 else if(a==='rotina'){items=shuffle(ROT).slice(0,k);t=pick(items);
  BB.items=items.map(x=>({id:x[1],html:x[0]}));BB.t=t[1];
  BB.prompt=[[`Onde está ${art(t[2])} ${t[1]}?`,'pt-BR']];BB.right=[[`${pick(BP)} ${t[3]}`,'pt-BR']];BB.nameOf=id=>{const x=ROT.find(y=>y[1]===id);return[[`Esse é ${art(x[2])} ${id}.`,'pt-BR']]}}
 else if(a==='english'){const pool=[...COLORS.slice(0,6).map(c=>({id:c[1],pt:c[0],art:'o',html:`<span class="dot" style="background:${c[2]}"></span>`})),...ANIM.slice(0,8).map(x=>({id:x[4],pt:x[1],art:art(x[2]),html:x[0]}))];
  const sub=Math.random()<.5?pool.slice(0,6):pool.slice(6);items=shuffle(sub).slice(0,k);t=pick(items);
  BB.items=items;BB.t=t.id;
  BB.prompt=[[`Where is ${t.id}?`,'en-US']];BB.right=[[t.id,'en-US'],[`${pick(BP)} ${t.id} é ${t.art} ${t.pt}!`,'pt-BR']];
  BB.nameOf=id=>{const x=pool.find(y=>y.id===id);return[[`Esse é ${x.pt},`,'pt-BR'],[id,'en-US']]};BB.ptHint=[[`${t.id} é ${t.art} ${t.pt}.`,'pt-BR']]}
 else{const mx=k<=2?3:k===3?4:5,N=1+R(mx),f=pick(FOOD.slice(0,7));
  const nums=shuffle([N,...shuffle([1,2,3,4,5].slice(0,mx).filter(x=>x!==N)).slice(0,k-1)]);
  BB.items=nums.map(n=>({id:String(n),html:String(n),cls:'num'}));BB.t=String(N);BB.N=N;BB.f=f;BB.cnt=0;
  BB.prompt=[['Quantos tem? Vamos contar juntos!','pt-BR']];BB.right=[[`${N}! ${pick(BP)}`,'pt-BR']];BB.nameOf=id=>[[`Esse é o número ${id}.`,'pt-BR']]}
 renderBQ();say(BB.prompt);
}
const BP=['Muito bem, Davi!','Isso aí!','Parabéns!','Você conseguiu!','Acertou!','Que legal!'];
function renderBQ(){
 cur=renderBQ;const k=BB.items.length;
 app.innerHTML=topD()+`<div class="baby"><div class="bq"><button class="ear" data-act="bsay" aria-label="Ouvir de novo">👂</button><span class="bprog" aria-label="progresso">${'⭐'.repeat(BB.i)}${'⚪'.repeat(BB.n-BB.i)}</span></div>
 ${BB.act==='contar'?`<div class="apples">${Array.from({length:BB.N},(_,i)=>`<button data-act="bcount" data-v="${i}" aria-label="contar">${BB.f[0]}</button>`).join('')}</div>`:''}
 <div class="bopts" style="--k:${k}">${BB.items.map((it,i)=>`<button class="bopt ${it.cls||''}" data-act="bopt" data-v="${i}">${it.html}</button>`).join('')}</div></div>`;
}
function bopt(i,el){
 if(BB.lock)return;const it=BB.items[i];
 const st=P.act[BB.act]||(P.act[BB.act]={rounds:0,ok:0,miss:0});
 if(it.id===BB.t){
  BB.lock=true;st.ok++;BB.ok++;BB.i++;addStar();sfx.ok();el.classList.add('yes');
  const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);
  say(BB.right);save();
  setTimeout(()=>{if(!BB)return;if(BB.i>=BB.n)babyRoundEnd();else nextBaby()},calm()?2800:2300);
 }else{
  st.miss++;BB.tries++;sfx.pop();el.classList.remove('wig');void el.offsetWidth;el.classList.add('wig');
  const show=BB.tries>=(+S.parent.set.hintAfter||1);
  say([...BB.nameOf(it.id),...BB.prompt,...(show&&BB.ptHint?BB.ptHint:[])]);
  if(show){const idx=BB.items.findIndex(x=>x.id===BB.t);const b=app.querySelectorAll('.bopt')[idx];if(b)b.classList.add('hint')}
  save();
 }
}
function babyRoundEnd(){
 const a=BB.act,d=dact(a),st=P.act[a];st.rounds++;
 let s=STK[P.stickers.length%STK.length];P.stickers.push(s);const cm=cineEarn(3);
 const plan=planToday();if(BB.ag!=null&&!P.plan.done.includes(BB.ag))P.plan.done.push(BB.ag);
 const allDone=plan.every((x,i)=>P.plan.done.includes(i));let agBonus=false;
 if(allDone&&!P.plan.bonus){P.plan.bonus=true;addStar(5);agBonus=true}
 logEv('davi',`Brincou de ${d.nm}: ${BB.ok} acertos`);
 save();sfx.win();confetti(60);
 const nxt=plan.findIndex((x,i)=>!P.plan.done.includes(i));
 const nd=nxt>=0?dact(plan[nxt]):null;
 say(`Acabou ${d.nm}! Você ganhou uma figurinha! ${agBonus?'Você terminou a agenda! Ganhou mais 5 estrelinhas!':''} ${nd?'Agora: '+nd.nm+'.':''}`);
 modal(`<h2 class="mh">Acabou! ✔</h2><p class="stk">${s}</p><p class="big2">Figurinha nova!</p>${cm?`<p>🎬 +${cm} min de cinema</p>`:''}${agBonus?'<p class="lvlup">🎁 Agenda completa! +5 ⭐</p>':''}
 <div class="row">${nd?`<button class="leaf nextag" data-act="agenda2" data-v="${nxt}"><small>Agora</small><span>${nd.ic}</span>${nd.nm} ▶</button>`:''}<button class="homeb" data-act="bhome" aria-label="Início">🏠</button></div>`);
 BB=null;
}
/* ===== atividades livres ===== */
function renderBubbles(){
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Estoure as bolhas!</h2><div class="bubbles">${Array.from({length:20},(_,i)=>`<button class="bub" data-act="pop" aria-label="bolha"></button>`).join('')}</div></div>`;
 say('Estoure as bolhas!');
}
function renderSounds(){
 const keys=[['Dó',262,'#e63946'],['Ré',294,'#ff8c1a'],['Mi',330,'#ffd60a'],['Fá',349,'#2bb24c'],['Sol',392,'#14b8a6'],['Lá',440,'#1d7bf2'],['Si',494,'#8e44ad'],['Dó',523,'#ff6fb5']];
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Toque nos bichos!</h2><div class="soundb">${ANIM.map((x,i)=>`<button data-act="banim" data-v="${i}" aria-label="${x[1]}">${x[0]}</button>`).join('')}</div>
 <h2 class="bh">Piano colorido</h2><div class="piano">${keys.map(k=>`<button style="background:${k[2]}" data-act="note" data-v="${k[1]}">${k[0]}</button>`).join('')}</div></div>`;
}
function renderCalm(){
 clearTimeout(breathT);
 app.innerHTML=topD()+`<div class="baby calmbox"><h2 class="bh">Cantinho da calma</h2><div class="breath" id="br"><span id="brt">Toque para começar</span></div><p class="center"><button class="leaf playb" data-act="breathe" aria-label="Respirar">▶</button></p><p class="center small">Puxe o ar quando a bola crescer. Solte quando ela diminuir.</p></div>`;
 say('Cantinho da calma. Vamos respirar juntos?');
}
function breathe(n){
 const br=$('#br'),t=$('#brt');if(!br||cur!==renderCalm)return;
 if(n>=4){br.style.transform='scale(1)';t.textContent='Muito bem! 💙';say('Muito bem, Davi. Você está calminho.');logEv('davi','Usou o cantinho da calma');return}
 br.style.transitionDuration='4s';br.style.transform='scale(1.55)';t.textContent='Puxa o ar…';say('Puxa o ar…',.7);tone(330,3.8,'sine',0,.04);
 breathT=setTimeout(()=>{if(cur!==renderCalm)return;br.style.transitionDuration='5s';br.style.transform='scale(1)';t.textContent='Solta o ar…';say('Solta o ar…',.7);tone(262,4.8,'sine',0,.04);breathT=setTimeout(()=>breathe(n+1),5200)},4200);
}
function renderAlbum(){
 const pg=Math.floor(Math.max(0,P.stickers.length-1)/STK.length),base=pg*STK.length;
 app.innerHTML=topD()+`<div class="baby"><h2 class="bh">Álbum ${pg+1} · ${P.stickers.length-base}/${STK.length}</h2><div class="album">${STK.map((s,i)=>base+i<P.stickers.length?`<button data-act="stk" data-v="${i}">${s}</button>`:`<div class="no">${i+1}</div>`).join('')}</div><p class="center small">Cada brincadeira terminada dá uma figurinha.</p></div>`;
 say(`Você tem ${P.stickers.length} figurinhas!`);
}
const DSLOTS=[['outfit','👕'],['hat','🧢'],['hand','🎈'],['pet','🐶'],['bg','🌈'],['hair','💇'],['hairC','🎨'],['skin','🙂']];
function renderBoneco(){
 const L=P.look;let grid='';
 if(dTab==='hair')grid=[['short','Curtinho'],['curly','Cacheado'],['pony','Rabinho']].map(([id,nm])=>`<button class="ditem ${L.hair===id?'eq':''}" data-act="dlook" data-k="hair" data-v="${id}" aria-label="${nm}"><span class="pv">${avatar(Object.assign({},L,{hair:id,hat:''}),true)}</span></button>`).join('');
 else if(dTab==='hairC'||dTab==='skin'){const arr=dTab==='skin'?SKIN:HAIRC.slice(0,5);grid=arr.map((c,i)=>`<button class="swb ${(L[dTab]|0)===i?'on':''}" style="background:${c}" data-act="dlook" data-k="${dTab}" data-v="${i}" aria-label="cor ${i+1}"></button>`).join('')}
 else grid=ITEMS.filter(i=>i.slot===dTab&&i.who.includes('d')).map(i=>{const open=i.src==='base'||P.starsTotal>=(i.dst||0),on=L[i.slot]===i.id;
  return `<button class="ditem ${on?'eq':''} ${open?'':'locked'}" data-act="dwear" data-v="${i.id}" aria-label="${i.nm}">${itemPrev(i,L)}${open?'':`<span class="lockb">🔒 ⭐${i.dst}</span>`}</button>`}).join('');
 app.innerHTML=topD()+`<div class="doll"><div class="stage">${avaBox(L,true,'big')}</div><div class="dpanel"><div class="tabs dtabs">${DSLOTS.map(([k,i])=>`<button class="${dTab===k?'on':''}" data-act="dtab2" data-v="${k}" aria-label="${k}">${i}</button>`).join('')}</div><div class="grid dgrid ${dTab==='hairC'||dTab==='skin'?'sws':''}">${grid}</div></div></div>`;
}
Object.assign(ACT,{
 baby:()=>{hush();clearTimeout(breathT);go(renderBaby);sayAgenda()},
 dgo:v=>{hush();dgo(v)},
 agenda:v=>{hush();dgo(planToday()[+v],+v)},
 agenda2:v=>{closeM();dgo(planToday()[+v],+v)},
 mood:v=>{const m=MOODS[+v];P.moods[today()]=m[1];logEv('davi','Como se sente: '+m[0]+' '+m[1]);save();
  if(m[1]==='triste'||m[1]==='bravo'){say(`Você está ${m[1]}. Tudo bem. Vamos respirar juntos?`);go(renderCalm)}
  else{say(m[1]==='feliz'?'Que bom! Vamos brincar!':'Tudo bem. Vamos brincar com calma.');go(renderBaby)}},
 bstart:()=>{if(!BB)return;clearTimeout(BB.auto);nextBaby()},
 bsay:()=>{if(BB)say([...BB.prompt,...(BB.tries>=1&&BB.ptHint?BB.ptHint:[])])},
 bopt:(v,el)=>bopt(+v,el),
 bcount:(v,el)=>{if(el.classList.contains('c'))return;el.classList.add('c');BB.cnt++;sfx.pop();say(String(BB.cnt))},
 bhome:()=>{closeM();go(renderBaby);sayAgenda()},
 pop:(v,el)=>{if(el.classList.contains('p'))return;el.classList.add('p');sfx.pop();const left=app.querySelectorAll('.bub:not(.p)').length;if(!left){say('De novo!');setTimeout(()=>{if(cur===renderBubbles)renderBubbles()},900)}},
 banim:(v,el)=>{const x=ANIM[+v];el.classList.remove('bnc');void el.offsetWidth;el.classList.add('bnc');say(`${x[1]}! ${x[3]}!`)},
 note:v=>tone(+v,.6,'triangle',0,.18),
 breathe:()=>{clearTimeout(breathT);breathe(0)},
 stk:v=>{sfx.pop();burst(innerWidth/2,innerHeight/2,STK[+v])},
 dtab2:v=>{dTab=v;renderBoneco();say({outfit:'Roupas',hat:'Chapéus',hand:'Brinquedos',pet:'Bichinhos',bg:'Fundos',hair:'Cabelo',hairC:'Cor do cabelo',skin:'Cor da pele'}[v])},
 dlook:(v,el)=>{const k=el.dataset.k;P.look[k]=k==='hair'?v:+v;save();sfx.pop();renderBoneco()},
 dwear:v=>{const i=itemOf(v);if(i.src!=='base'&&P.starsTotal<(i.dst||0)){say(`Junte ${i.dst-P.starsTotal} estrelinhas para ganhar ${i.nm}.`);return}
  if(P.look[i.slot]===v){if(i.slot!=='outfit'&&i.slot!=='bg')P.look[i.slot]=''}else P.look[i.slot]=v;sfx.pop();save();renderBoneco();say(i.nm+'!')}
});
