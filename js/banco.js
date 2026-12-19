'use strict';
/* Banco do Reino: educação financeira. Cada vitória em batalha = 1 "dia" no banco. */
const FRIENDS=[{id:'rita',nm:'Raposa Rita',ic:'🦊',rel:.95},{id:'beto',nm:'Urso Beto',ic:'🐻',rel:.55},{id:'lulu',nm:'Coelha Lulu',ic:'🐰',rel:.8}];
const INV={
 maca:{nm:'Pomar de Maçãs',ic:'🍎',risk:'Risco médio',rc:'#ffb703',lo:-.06,hi:.11,desc:'As macieiras crescem quase sempre, mas às vezes cai granizo e você perde um pouco.'},
 navio:{nm:'Navio do Tesouro',ic:'🏴‍☠️',risk:'Risco alto',rc:'#ff5d73',lo:-.28,hi:.36,desc:'Pode achar muito tesouro… ou enfrentar uma tempestade e perder bastante!'}
};
const LESSONS=[
 ['🐷','Poupar','Poupar é guardar uma parte do dinheiro em vez de gastar tudo. Assim você consegue comprar coisas maiores depois.'],
 ['📈','Juros','Juros são um dinheirinho extra. Quando você guarda no cofrinho do banco, ele te paga juros. Quando você pega emprestado, é você quem paga juros.'],
 ['🎢','Investir e risco','Investir é colocar dinheiro para tentar fazer ele crescer. Quanto maior o risco, mais pode ganhar, e mais pode perder também.'],
 ['🥚','Não colocar tudo num lugar só','Se você divide o dinheiro em vários lugares, uma perda não leva tudo. Não coloque todos os ovos na mesma cesta!'],
 ['🦉','Pegar emprestado','Empréstimo é dinheiro que não é seu: você precisa devolver, com juros. Se atrasar, a dívida cresce com multa.'],
 ['🤝','Emprestar','Emprestar ajuda um amigo, mas tem risco: ele pode atrasar ou não conseguir pagar tudo. Empreste só o que pode ficar sem.'],
 ['🎯','Metas','Escolha algo que você quer e guarde um pouco a cada dia. Ter uma meta ajuda a não gastar com bobagens.']
];
function tx(t){const b=P.bank;b.tx.unshift({d:today(),t});if(b.tx.length>30)b.tx.length=30}
function news(t){P.news.unshift(t);if(P.news.length>6)P.news.length=6}
const lentOut=()=>P.bank.lent.filter(l=>!l.done).reduce((s,l)=>s+l.amt,0);
const invested=()=>P.bank.inv.maca.v+P.bank.inv.navio.v;
const worth=()=>P.coins+P.bank.cof+invested()+lentOut()-P.bank.loan.owed;
function bankRound(){
 const b=P.bank,out=[];b.rounds++;
 if(b.cof>0){const j=Math.max(b.cof>=10?1:0,Math.round(b.cof*.03));if(j){b.cof+=j;out.push(`🐷 O cofrinho rendeu +${j} de juros`);tx(`Juros do cofrinho +${j}`)}}
 for(const k in INV){const v=b.inv[k];if(v.v>0){const ch=INV[k].lo+Math.random()*(INV[k].hi-INV[k].lo),old=v.v;v.v=Math.max(0,Math.round(v.v*(1+ch)));v.hist.push(v.v);if(v.hist.length>12)v.hist.shift();const d=v.v-old;out.push(`${INV[k].ic} ${INV[k].nm}: ${d>=0?'subiu +':'caiu '}${d}`)}}
 if(b.loan.owed>0){b.loan.left--;if(b.loan.left<0){const f=Math.max(1,Math.ceil(b.loan.owed*.05));b.loan.owed+=f;out.push(`🦉 Dívida atrasada! +${f} de multa`);tx(`Multa por atraso +${f}`)}else if(b.loan.left<=1)out.push('🦉 Lembrete: a dívida vence logo!')}
 for(const l of b.lent){if(l.done)continue;l.left--;if(l.left>0)continue;const f=FRIENDS.find(x=>x.id===l.who);
  if(Math.random()<=f.rel){P.coins+=l.back;l.done=true;b.lentOk++;out.push(`${f.ic} ${f.nm} devolveu ${l.back} moedas. Obrigada!`);tx(`${f.nm} devolveu +${l.back}`)}
  else{l.late=(l.late||0)+1;if(l.late>=3){const half=Math.floor(l.amt/2);P.coins+=half;l.done=true;out.push(`${f.ic} ${f.nm} só conseguiu devolver ${half}. Emprestar tem risco!`);tx(`${f.nm} devolveu só +${half}`)}else{l.left=2;out.push(`${f.ic} ${f.nm} atrasou o pagamento…`)}}}
 b.lent=b.lent.filter(l=>!l.done);
 if(!b.ask&&Math.random()<.35){const f=pick(FRIENDS);if(!b.lent.some(l=>l.who===f.id)){const amt=pick([10,15,20,30]);b.ask={who:f.id,amt,back:Math.round(amt*1.15),left:3+R(3)}}}
 if(out.length)news(out.join(' · '));
 return out;
}
function spark(h){if(!h.length)return '<p class="mute small">Ainda sem histórico. Vença batalhas para o tempo passar.</p>';const mx=Math.max(...h,1);return `<div class="spark">${h.map((v,i)=>`<i style="height:${Math.max(6,v/mx*100)}%;background:${i&&v<h[i-1]?'#ff5d73':'#41b85f'}" title="${v}"></i>`).join('')}</div>`}
function renderBank(){
 const b=P.bank,g=gearOf(b.goal),ask=b.ask&&FRIENDS.find(f=>f.id===b.ask.who);
 const card=k=>{const v=b.inv[k],I=INV[k],pl=v.v-v.cost;return `<div class="bcard"><div class="bh2"><span class="bic">${I.ic}</span><div><b>${I.nm}</b><br><span class="rtag" style="background:${I.rc}">${I.risk}</span></div></div>
  <p class="small">${I.desc}</p>${spark(v.hist)}
  <p>Vale agora: <b>🪙 ${v.v}</b>${v.cost?` · você colocou ${v.cost} · <b style="color:${pl>=0?'#1f9d55':'#e5484d'}">${pl>=0?'lucro +':'prejuízo '}${pl}</b>`:''}</p>
  <div class="row"><button class="sun" data-act="inv" data-v="${k}:10" ${P.coins<10?'disabled':''}>Investir 10</button><button class="sun" data-act="inv" data-v="${k}:50" ${P.coins<50?'disabled':''}>Investir 50</button><button data-act="sell" data-v="${k}" ${v.v?'':'disabled'}>Vender tudo</button></div></div>`};
 app.innerHTML=topA()+`<div class="bankhead"><span class="owl">🦉</span><div><h2>Banco do Reino</h2><p>Oi, Alice! Eu sou a Coruja Banqueira. Aqui você aprende a <b>guardar, investir, emprestar e pagar</b>. Cada batalha que você vence faz passar <b>1 dia</b> no banco.</p></div></div>
 <div class="tiles">
  <div class="tile"><span>👛 Carteira</span><b>🪙 ${P.coins}</b></div>
  <div class="tile"><span>🐷 Cofrinho</span><b>🪙 ${b.cof}</b></div>
  <div class="tile"><span>📈 Investido</span><b>🪙 ${invested()}</b></div>
  <div class="tile"><span>🤝 Emprestado</span><b>🪙 ${lentOut()}</b></div>
  <div class="tile ${b.loan.owed?'bad':''}"><span>🦉 Dívida</span><b>🪙 ${b.loan.owed}</b></div>
  <div class="tile big"><span>👑 Patrimônio total</span><b>🪙 ${worth()}</b></div>
 </div>
 ${P.news.length?`<div class="news"><b>📰 Últimas notícias</b>${P.news.slice(0,3).map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}
 <div class="bgrid">
  <div class="bcard"><div class="bh2"><span class="bic">🐷</span><div><b>Cofrinho que rende</b><br><span class="rtag" style="background:#41b85f">Sem risco</span></div></div>
   <p class="small">O dinheiro guardado aqui ganha <b>3% de juros por dia</b>. Nunca perde, mas cresce devagar.</p>
   <div class="row"><button class="leaf" data-act="cof" data-v="10" ${P.coins<10?'disabled':''}>Guardar 10</button><button class="leaf" data-act="cof" data-v="half" ${P.coins<2?'disabled':''}>Guardar metade</button><button data-act="cof" data-v="-10" ${b.cof<10?'disabled':''}>Tirar 10</button><button data-act="cof" data-v="-all" ${b.cof?'':'disabled'}>Tirar tudo</button></div></div>
  ${card('maca')}${card('navio')}
  <div class="bcard"><div class="bh2"><span class="bic">🦉</span><div><b>Pegar emprestado</b><br><span class="rtag" style="background:#8b5cf6">Cuidado com dívidas</span></div></div>
   ${b.loan.owed?`<p>Você deve <b>🪙 ${b.loan.owed}</b>. ${b.loan.left>=0?`Vence em <b>${b.loan.left}</b> dia(s).`:'<b style="color:#e5484d">Está atrasada e crescendo com multa!</b>'}</p><div class="row"><button class="coral" data-act="pay" ${P.coins<b.loan.owed?'disabled':''}>Pagar tudo (${b.loan.owed})</button><button data-act="pay10" ${P.coins<10?'disabled':''}>Pagar 10</button></div>`
   :`<p class="small">A coruja empresta moedas, mas você devolve com <b>10% de juros</b> em 5 dias. Se atrasar, a dívida cresce 5% por dia.</p><div class="row"><button data-act="borrow" data-v="20">Pegar 20 (devolve 22)</button><button data-act="borrow" data-v="50">Pegar 50 (devolve 55)</button></div>`}</div>
  <div class="bcard"><div class="bh2"><span class="bic">🤝</span><div><b>Emprestar para amigos</b><br><span class="rtag" style="background:#1d7bf2">Tem risco</span></div></div>
   ${ask?`<div class="askf"><span class="bic">${ask.ic}</span><p><b>${ask.nm}</b> pede <b>${b.ask.amt}</b> moedas emprestadas e promete devolver <b>${b.ask.back}</b> em ${b.ask.left} dias.</p></div><div class="row"><button class="leaf" data-act="lend" ${P.coins<b.ask.amt?'disabled':''}>Emprestar</button><button data-act="nolend">Agora não</button></div>`:'<p class="small">Quando um amigo precisar, o pedido aparece aqui.</p>'}
   ${b.lent.map(l=>{const f=FRIENDS.find(x=>x.id===l.who);return `<p class="small">${f.ic} ${f.nm} te deve ${l.back} · volta em ${l.left} dia(s)${l.late?' · ⚠️ atrasou':''}</p>`}).join('')}</div>
  <div class="bcard"><div class="bh2"><span class="bic">🎯</span><div><b>Minha meta</b></div></div>
   ${g?`<p>Quero comprar: <b>${g.nm}</b> (🪙 ${g.p})</p><div class="goalbar"><i style="width:${Math.min(100,(P.coins+b.cof)/g.p*100)}%"></i></div><p class="small">Carteira + cofrinho: ${P.coins+b.cof} de ${g.p}. ${P.coins+b.cof>=g.p?'Você já pode comprar! 🎉':`Faltam ${g.p-P.coins-b.cof}.`}</p>`:'<p class="small">Escolha uma meta na loja de uma cidade 🏘️ (botão 🎯 Virar meta) e acompanhe aqui.</p>'}
   <button data-act="doll">👗 Ver itens</button></div>
 </div>
 <h2 class="sec">📚 Aprenda com a Coruja</h2><div class="lessons">${LESSONS.map((l,i)=>`<button class="lesson" data-act="lesson" data-v="${i}"><span>${l[0]}</span><b>${l[1]}</b><p>${l[2]}</p></button>`).join('')}</div>
 <h2 class="sec">🧾 Extrato</h2><div class="card">${b.tx.length?b.tx.slice(0,12).map(t=>`<p class="small">${t.d.slice(8)}/${t.d.slice(5,7)} · ${esc(t.t)}</p>`).join(''):'<p class="mute">Nenhuma movimentação ainda.</p>'}</div>`+navA('bank');
 if(!b.seen.intro){b.seen.intro=1;save();say('Oi, Alice! Eu sou a Coruja Banqueira. Aqui você aprende a guardar, investir e emprestar dinheiro.')}
}
Object.assign(ACT,{
 cof:v=>{const b=P.bank;let a;
  if(v==='half'){a=Math.floor(P.coins/2)}else if(v==='-all'){a=-b.cof}else a=+v;
  if(a>0){if(P.coins<a)return;P.coins-=a;b.cof+=a;tx(`Guardou ${a} no cofrinho`);mission('save',a);say('Guardado! O cofrinho vai render juros.')}
  else{a=-a;if(b.cof<a)return;b.cof-=a;P.coins+=a;tx(`Tirou ${a} do cofrinho`)}
  sfx.coin();checkAch();save();renderBank()},
 inv:v=>{const [k,n]=v.split(':'),a=+n,iv=P.bank.inv[k];if(P.coins<a)return;P.coins-=a;iv.v+=a;iv.cost+=a;if(!iv.hist.length)iv.hist.push(iv.v);else iv.hist[iv.hist.length-1]=iv.v;tx(`Investiu ${a} em ${INV[k].nm}`);sfx.coin();save();renderBank();say(`Você investiu ${a} moedas. Agora é esperar e ver se cresce!`)},
 sell:v=>{const iv=P.bank.inv[v],pl=iv.v-iv.cost;P.coins+=iv.v;if(pl>0)P.bank.invProfit+=pl;tx(`Vendeu ${INV[v].nm} por ${iv.v} (${pl>=0?'lucro +':'prejuízo '}${pl})`);logEv('alice',`Vendeu ${INV[v].nm}: ${pl>=0?'lucro':'prejuízo'} ${pl}`);
  const msg=pl>0?`Você ganhou ${pl} moedas de lucro! Parabéns, investidora!`:pl<0?`Você perdeu ${-pl} moedas. Investir tem risco, e tudo bem: faz parte de aprender.`:'Você recebeu exatamente o que colocou.';
  iv.v=0;iv.cost=0;iv.hist=[];sfx.coin();const na=checkAch();save();renderBank();toast(msg+(na.length?' 🏅 '+na.map(a=>a.nm).join(', '):''));say(msg)},
 borrow:v=>{const b=P.bank;if(b.loan.owed)return;const a=+v;P.coins+=a;b.loan={owed:Math.round(a*1.1),left:5};tx(`Pegou ${a} emprestado (deve ${b.loan.owed})`);logEv('alice',`Pegou ${a} emprestado`);sfx.coin();save();renderBank();say(`Você pegou ${a} moedas emprestadas. Lembre de devolver ${b.loan.owed} em 5 dias!`)},
 pay:()=>{const b=P.bank;if(P.coins<b.loan.owed)return;P.coins-=b.loan.owed;tx(`Pagou a dívida -${b.loan.owed}`);b.loan={owed:0,left:0};b.repaid++;logEv('alice','Pagou uma dívida');const na=checkAch();sfx.win();save();renderBank();toast('🤝 Dívida paga! Você é uma boa pagadora.'+(na.length?' 🏅 '+na.map(a=>a.nm).join(', '):''));say('Dívida paga! Muito bem!')},
 pay10:()=>{const b=P.bank;if(P.coins<10||!b.loan.owed)return;const a=Math.min(10,b.loan.owed);P.coins-=a;b.loan.owed-=a;tx(`Pagou ${a} da dívida`);if(!b.loan.owed){b.loan.left=0;b.repaid++;checkAch()}sfx.coin();save();renderBank()},
 lend:()=>{const b=P.bank,q=b.ask;if(!q||P.coins<q.amt)return;P.coins-=q.amt;b.lent.push({who:q.who,amt:q.amt,back:q.back,left:q.left});const f=FRIENDS.find(x=>x.id===q.who);tx(`Emprestou ${q.amt} para ${f.nm}`);logEv('alice',`Emprestou ${q.amt} para ${f.nm}`);b.ask=null;sfx.coin();save();renderBank();say(`Você emprestou para ${f.nm}. Vamos ver se o dinheiro volta direitinho!`)},
 nolend:()=>{P.bank.ask=null;save();renderBank()},
 lesson:v=>{const l=LESSONS[+v];say(`${l[1]}. ${l[2]}`)}
});
