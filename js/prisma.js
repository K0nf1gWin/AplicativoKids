'use strict';
/* v5.0 · Guerreiros do Prisma: A Lenda da Borboleta Mágica (a história da Alice dentro do jogo) */
const PTEAM=[
 {id:'alice',nm:'Alice',ic:'🦋',role:'Líder · Espada Borboleta de Luz',pw:'Espada Borboleta de Luz',c:'#a855f7'},
 {id:'sofia',art:'sofia',nm:'Sofia',ic:'👼',role:'Anjo de coroa amarela · Lanças de Diamante',pw:'Lanças de Diamante',c:'#facc15'},
 {id:'pietro',art:'pietro',nm:'Pietro',ic:'🦖',role:'Rabo de dinossauro · Chamas Azuis',pw:'Chamas Azuis',c:'#3b82f6'},
 {id:'laura',art:'laura',nm:'Laura',ic:'🦄',role:'Unicórnio Radiante · Raios de Arco-íris',pw:'Raio de Arco-íris',c:'#ec4899'},
 {id:'neto',art:'neto',nm:'Neto',ic:'🦈',role:'Tubarão Voador · Correntes de água',pw:'Correntes de água',c:'#06b6d4'}
];
const pimg=m=>m.id==='alice'?`<img class="pimg" src="${artHero(P.hero)}" alt="">`:m.art?`<img class="pimg" src="${PACK}${m.art}.png" alt="">`:m.ic;
const pmem=id=>PTEAM.find(m=>m.id===id);
const PRECAP=[
 ['🟣 Saga 1 · Planeta Roxo','Alice, Sofia, Pietro, Laura e Neto salvaram Sofia da Fortaleza de Sombras, protegeram o Castelo de Cristal e derrotaram Zarkon com o Corte Prismático das Estrelas. Depois curaram o Cristal Ancião com a Flor de Luz Estelar e foram coroados Protetores Oficiais do Prisma!'],
 ['🌊 Saga 2 · Oceanos Profundos','A Rainha dos Oceanos pediu ajuda. Em Atlântida a equipe destruiu a Pérola Negra e venceu a Hidra de Três Cabeças. Nas Ruínas de Cristal pegaram a 1ª Chave do Tempo. Na Gruta de Cristal, a 2ª. No Salão das Águas-Vivas, a 3ª, e uma fenda dourada se abriu entre os corais!']
];
const PEPS={19:{t:'A Fenda Dourada',sc:'🌊✨🪸',steps:[
 {k:'story',txt:'As três Chaves do Tempo brilham no cinto prismático de Alice. Entre os corais, a fenda dourada se abre devagar, como uma porta feita de sol. "Vamos juntos?", pergunta Alice. Sofia, Pietro, Laura e Neto sorriem e dizem que sim!'},
 {k:'choice',q:'Do outro lado da fenda há três caminhos. Qual a equipe vai seguir?',o:[
  ['🦈 Correnteza Prateada (Neto guia)','Neto vira o Tubarão Gigante Voador e a equipe voa pela correnteza. Rápido e divertido!','neto_dragao_marinho'],
  ['💎 Trilha dos Corais (Sofia ilumina)','A coroa amarela de Sofia acende cada coral, um por um. O caminho é devagar, mas bem seguro.'],
  ['🫧 Túnel de Bolhas (asas de Alice)','As asas de Alice ficam prateadas e cheias de bolhas, e abrem caminho pela água.']]},
 {k:'puzzle',q:'No fim do caminho há uma porta de coral com um padrão. Qual símbolo falta?',seq:'🐚 ⭐ 🐚 ⭐ 🐚 ❓',o:['⭐','🐚','🔱','🐙'],a:'⭐',exp:'O padrão se repete: concha, estrela, concha, estrela... Agora é a vez da estrela!',hint:'Quase! Olhe de novo: o padrão se repete. Tente outra vez!'},
 {k:'combo',q:'Uma Sombra de Coral bloqueia a saída e se esconde no escuro! Escolha 2 poderes da equipe para juntar.'},
 {k:'story',txt:'A Sombra de Coral se desfaz em bolhas douradas. Atrás dela flutua um grande relógio de ouro, que sussurra: "Quem abre o tempo deve cuidar dele." As três chaves vibram no cinto de Alice… A aventura continua no Episódio 20!'}
],rw:{coins:60,gems:3,chests:1,gear:'wings_monarch'}},
20:{t:'A Sala dos Relógios',sc:'🕰️⏳✨',steps:[
 {k:'story',txt:'O relógio de ouro leva a equipe para uma sala cheia de relógios de coral que giram devagar. Tic-tac, tic-tac… Cada Chave do Tempo no cinto de Alice brilha quando um ponteiro passa perto. "O tempo está nos chamando", sussurra Laura.'},
 {k:'puzzle',q:'O grande relógio marca 3 horas. A Chave do Tempo gira o ponteiro 2 horas para a frente. Que horas ficam?',seq:'🕒 ➕ 2 ⏳ = ❓',o:['4','5','6','7'],a:'5',exp:'3 horas mais 2 horas dá 5 horas!',hint:'Quase! Conte nos dedos: 3… 4… 5. Tente outra vez!'},
 {k:'choice',q:'A porta do tempo está escura. Quem vai à frente da equipe?',o:[['🦖 Pietro com as Chamas Azuis','As Chamas Azuis de Pietro desenham um caminho de luz no chão. Que calorzinho bom!','pietro_dragao'],['🦄 Laura voando com o arco-íris','Laura abre um arco-íris no ar, e todos escorregam por ele, rindo muito!'],['🦋 Alice com as asas de Poeira de Estrelas','As asas de Alice soltam Poeira de Estrelas e iluminam a sala inteira.']]},
 {k:'puzzle',q:'Os relógios da parede contam uma sequência. Qual vem depois?',seq:'🕐 🕑 🕒 ❓',o:['🕓','🕛','🕐','🕗'],a:'🕓',exp:'1 hora, 2 horas, 3 horas… a próxima é 4 horas!',hint:'Quase! As horas vão subindo de 1 em 1. Tente outra vez!'},
 {k:'combo',q:'A Sombra do Ponteiro gira tão rápido que ninguém consegue acertar! Escolha 2 poderes da equipe.',need:'sofia',okT:'💎 O escudo de diamante de Sofia reflete a luz e faz o ponteiro parar. Então %w acerta em cheio!',hintT:'Quem tem um escudo que brilha e faz a luz refletir? Tente outra dupla!'},
 {k:'story',txt:'Os ponteiros da Sombra se quebram e viram confete dourado. Uma nova fenda se abre no fundo da sala, mostrando uma luz de outro planeta. Alice aperta as Chaves do Tempo e sorri: "Mais uma aventura!" A história continua no Episódio 21!'}
],rw:{coins:80,gems:4,chests:1,gear:'glowsword'}}};
let PR=null;
MET.push(['prisma','Episódios do Prisma','🦋',p=>p.prisma.done.length,[1,2,3,5,8,12]]);
SPEC.push(['prisma','Protetora do Prisma','Completou um episódio de Guerreiros do Prisma','🌈',p=>p.prisma.done.length>0]);
const nextEp=()=>Object.keys(PEPS).map(Number).find(e=>!P.prisma.done.includes(e))||Math.max(...Object.keys(PEPS).map(Number));

function keysH(){return `<div class="pkeys" title="Chaves do Tempo">${[1,2,3].map(i=>`<span class="${i<=P.prisma.keys?'on':''}">🗝️</span>`).join('')}<small>${P.prisma.keys} Chaves do Tempo no cinto</small></div>`}
function teamH(){return `<div class="pteam">${PTEAM.map(m=>`<div class="pmem" style="--c:${m.c}"><span class="pav">${pimg(m)}</span><b>${m.nm}</b><small>${m.role}</small></div>`).join('')}</div>`}
function renderPrismaIntro(){
 const ep=nextEp(),first=!P.prisma.done.includes(ep);
 app.innerHTML=`<div class="prisma"><div class="pbg" aria-hidden="true"><i>✨</i><i>🦋</i><i>⭐</i><i>🦋</i><i>✨</i></div>
 <h1 class="plogo">Guerreiros do Prisma</h1><p class="psub">A Lenda da Borboleta Mágica</p>${teamH()}${keysH()}
 <div class="card pcta"><p class="big2">${first?`Episódio ${ep} · ${PEPS[ep].t}`:'Você completou todos os episódios por enquanto!'}</p><p class="small">${first?'A fenda dourada está aberta. A equipe espera por você, Alice!':'Reveja a história ou volte ao mapa. Novos episódios virão!'}</p>
  <div class="row c"><button class="leaf bigb" data-act="pstart" data-v="${ep}">${first?'▶ Continuar a história':'▶ Rever o Ep. '+ep}</button><button data-act="plore">📖 A história até aqui</button><button class="sun" data-act="pmap">🗺️ Ir para o mapa</button></div></div></div>`;
 say('Guerreiros do Prisma! A lenda da borboleta mágica. Alice, a equipe espera por você!');
}
function renderPrismaStory(){
 const e=PEPS[PR.ep],s=e.steps[PR.i];let body='';
 const head=`<div class="pbar"><button data-act="pintro">← Voltar</button><b>Ep. ${PR.ep} · ${e.t}</b><span>${PR.i+1}/${e.steps.length}</span></div><div class="pscene">${e.sc}</div>`;
 if(s.k==='story'){body=`<p class="ptxt">${s.txt}</p><div class="row c"><button class="leaf bigb" data-act="pnx">${PR.i===e.steps.length-1?'🏆 Concluir episódio':'Continuar ▶'}</button></div>`;say(s.txt)}
 else if(s.k==='choice'){body=`<p class="ptxt">${s.q}</p><div class="col">${s.o.map((o,i)=>`<button class="pch" data-act="pchoice" data-v="${i}">${o[0]}</button>`).join('')}</div><div id="pres"></div>`;say(s.q)}
 else if(s.k==='puzzle'){body=`<p class="ptxt">${s.q}</p><p class="pseq">${s.seq}</p><div class="row c">${s.o.map(o=>`<button class="pans" data-act="ppuz" data-v="${o}">${o}</button>`).join('')}</div><div id="pres"></div>`;say(s.q)}
 else{PR.pick=[];body=`<p class="ptxt">${s.q}</p><div class="pteam sel">${PTEAM.map(m=>`<button class="pmem pick" data-act="ppick" data-v="${m.id}" style="--c:${m.c}"><span class="pav">${pimg(m)}</span><b>${m.nm}</b><small>${m.pw}</small></button>`).join('')}</div><div id="pres"><p class="small center">Toque em 2 personagens.</p></div>`;say(s.q)}
 app.innerHTML=`<div class="prisma pst">${head}<div class="card pcard2">${body}</div>${keysH()}</div>`;
}
function prDone(){
 const e=PEPS[PR.ep],first=!P.prisma.done.includes(PR.ep);let h='';
 if(first){P.prisma.done.push(PR.ep);P.prisma.frag++;const r=e.rw;P.coins+=r.coins;P.gems+=r.gems;P.chests+=r.chests;
  let gi='';if(r.gear&&!P.gear.includes(r.gear)){P.gear.push(r.gear);const g=gearOf(r.gear);gi=`<p class="lvlup">🎁 Novo item: ${g?g.nm:r.gear}!</p>`}
  h=`<p class="big2">+${r.coins} 🪙 · +${r.gems} 💎 · +${r.chests} 🎁 · ⏳ Fragmento do Tempo</p>${gi}`;logEv('alice',`Completou o Ep. ${PR.ep} do Prisma`);checkAch();save()}
 sfx.win();confetti(120);say('Episódio completo! Parabéns, Guerreira do Prisma!');
 modal(`<h2 class="mh">🦋 Episódio ${PR.ep} completo!</h2><p>${e.t}</p>${h||'<p class="small">Você já ganhou os prêmios deste episódio.</p>'}<p class="small">${PEPS[PR.ep+1]?`Próximo: Episódio ${PR.ep+1}!`:`Próximo: Episódio ${PR.ep+1}, em breve!`}</p><div class="row"><button class="leaf bigb" data-act="pmap">🗺️ Ir para o mapa</button><button data-act="pintro2">🦋 Menu do Prisma</button></div>`);
}
const PCOMBO={laura:'o Raio de Arco-íris de Laura',sofia:'as Lanças de Diamante de Sofia',pietro:'as Chamas Azuis de Pietro',neto:'as Correntes de água de Neto',alice:'a Espada Borboleta de Luz de Alice'};
Object.assign(ACT,{
 pstart:v=>{PR={ep:+v,i:0,pick:[]};renderPrismaStory()},
 pintro:()=>{hush();go(renderPrismaIntro)},pintro2:()=>{closeM();go(renderPrismaIntro)},
 pmap:()=>{closeM();hush();go(renderMap)},
 plore:()=>modal(`<h2 class="mh">📖 A história até aqui</h2>${PRECAP.map(([t,x])=>`<h4>${t}</h4><p class="small">${x}</p>`).join('')}<img class="pimg big" src="${PACK}zarkon.png" alt="Zarkon"><p class="small">Zarkon queria apagar a luz do universo, mas o Prisma brilhou mais forte. Agora a equipe segue com 3 Chaves do Tempo!</p><div class="row"><button class="leaf" data-act="close2">Entendi! ✔</button></div>`),
 pnx:()=>{const e=PEPS[PR.ep];sfx.pop();if(PR.i>=e.steps.length-1)return prDone();PR.i++;renderPrismaStory()},
 pchoice:v=>{const s=PEPS[PR.ep].steps[PR.i],o=s.o[+v];sfx.ok();$('#pres').innerHTML=`<div class="pok">${o[2]?`<img class="pimg big" src="${PACK}${o[2]}.png" alt="">`:''}<p>${o[1]}</p><button class="leaf bigb" data-act="pnx">Continuar ▶</button></div>`;say(o[1])},
 ppuz:v=>{const s=PEPS[PR.ep].steps[PR.i];if(v===s.a){sfx.ok();$('#pres').innerHTML=`<div class="pok"><p>✅ Isso! ${s.exp}</p><button class="leaf bigb" data-act="pnx">Continuar ▶</button></div>`;say('Isso! '+s.exp)}
  else{const h=s.hint||'Quase! Olhe de novo e tente outra vez!';sfx.pop();$('#pres').innerHTML=`<div class="phint"><p>${h}</p></div>`;say(h)}},
 ppick:(v,el)=>{if(PR.pick.includes(v)){PR.pick=PR.pick.filter(x=>x!==v);el.classList.remove('on')}else{if(PR.pick.length>=2)return;PR.pick.push(v);el.classList.add('on');sfx.pop()}
  if(PR.pick.length<2)return;const [a,b]=PR.pick;let t;
  const st=PEPS[PR.ep].steps[PR.i],nd=st.need||'laura';
  if(PR.pick.includes(nd)){const o=PR.pick.find(x=>x!==nd),w=PCOMBO[o]||'a magia da equipe';t=(st.okT||`✨ O Raio de Arco-íris de Laura revela o ponto fraco da Sombra, e %w acerta em cheio!`).replace('%w',w)+` ${pmem(a).nm} e ${pmem(b).nm} formam uma dupla incrível!`;
   sfx.win();$('#pres').innerHTML=`<div class="pok"><p>${t}</p><button class="leaf bigb" data-act="pnx">Continuar ▶</button></div>`;say(t)}
  else{t=`${pmem(a).nm} e ${pmem(b).nm} tentam, mas ainda não deu certo… ${st.hintT||'Quem pode revelar o que está escondido? Tente outra dupla!'}`;
   sfx.pop();$('#pres').innerHTML=`<div class="phint"><p>${t}</p></div>`;say(t);PR.pick=[];setTimeout(()=>app.querySelectorAll('.pick.on').forEach(b=>b.classList.remove('on')),900)}}
});
/* ===== aliados na batalha e cartão no mapa ===== */
(function(){
 const an=window.answer;window.answer=function(i){const c=B&&B.correct;an(i);
  if(B&&B.correct>c&&B.correct%4===0&&B.hp>0){const m=pmem(pick(['sofia','pietro','laura','neto']));setTimeout(()=>{if(B&&B.hp>0){floatTxt(`${m.ic} ${m.nm}: ${m.pw}!`,'combo pop');hitMon(1,'-1 💫')}},500)}};
 const rm=window.renderMap;window.renderMap=function(){rm();const t=app.querySelector('.top');if(!t||!P.hero.made)return;const ep=nextEp(),first=!P.prisma.done.includes(ep);
  t.insertAdjacentHTML('afterend',`<button class="prbanner" data-act="pintro"><span>🦋</span><div><b>Guerreiros do Prisma</b><small>${first?`Episódio ${ep}: ${PEPS[ep].t}`:'Rever a história'}</small></div>${first?'<em class="dotb"></em>':''}</button>`)};
})();
