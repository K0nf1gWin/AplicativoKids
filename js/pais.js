'use strict';
let gateCb=null,pTab='resumo';

/* ===== portão dos pais ===== */
function gate(cb){
 gateCb=cb;
 if(S.parent.pin){M.dataset.g='pin';modal(`<h2 class="mh">Área dos pais</h2><p>Digite a senha (PIN):</p><form id="gf"><input id="ga" type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="PIN"><div class="row"><button class="leaf" type="submit">Entrar</button><button type="button" data-act="close">Cancelar</button></div></form>`)}
 else{const a=12+R(8),b=3+R(7);M.dataset.g=String(a*b);modal(`<h2 class="mh">Área dos pais</h2><p>Para entrar, responda:</p><form id="gf"><p class="big2" style="font-size:40px">${a} × ${b} = ?</p><input id="ga" type="number" inputmode="numeric" aria-label="resposta"><div class="row"><button class="leaf" type="submit">Entrar</button><button type="button" data-act="close">Cancelar</button></div><p class="mute small">Dica: crie um PIN em Configurações para mais segurança.</p></form>`)}
}
function gateSubmit(){const v=$('#ga').value.trim(),g=M.dataset.g,ok=g==='pin'?v===S.parent.pin:+v===+g;
 if(ok){closeM();const c=gateCb;gateCb=null;if(c)c()}else{$('#ga').value='';$('#ga').placeholder='Tente de novo';sfx.bad()}}

/* ===== limite de tempo ===== */
const usedMin=p=>Math.floor((p.days[today()]||0)/60);
function limitOf(id){const l=+S.parent.limits[id]||0,ex=S.parent.extra[id];return l?l+(ex&&ex.d===today()?ex.m:0):0}
function overLimit(){if(!P)return false;const l=limitOf(P.id);return !!l&&usedMin(P)>=l}
function checkLimit(){
 if(!P||onRest)return;const l=limitOf(P.id);if(!l)return;const u=usedMin(P);
 if(u>=l){if(!B&&!BB){logEv(P.id,'Tempo de tela do dia acabou');go(renderRest)}}
 else if(u>=l-3&&warned!==P.id+today()){warned=P.id+today();toast('⏰ Faltam poucos minutos de jogo hoje');if(P.id==='davi')say('Mais um pouquinho e vamos descansar, tá bom?')}
}
function renderRest(){
 onRest=true;B=null;BB=null;Music.stop();
 const d=P.id==='davi';
 app.innerHTML=`<div class="rest"><div class="moon">🌙</div><h1>Hora de descansar!</h1><p>${d?'O tempo de tela acabou. Vamos brincar de outra coisa?':'Você jogou bastante hoje, Alice! Que tal ler um livro, desenhar ou brincar lá fora?'}</p>
 <div class="restic">🧸 🎨 ⚽ 📚 🧩</div><div class="row c"><button data-act="logout">🔁 Trocar jogador</button><button data-act="extra">👨‍👩‍👧 Pais: +15 minutos</button></div></div>`;
 say(d?'Acabou o tempo de tela. Vamos brincar de outra coisa!':'Hora de descansar os olhos, Alice! Amanhã tem mais aventura.');
}

/* ===== prêmios de verdade (crianças) ===== */
function renderPrizes(pid){
 const kid=S[pid],a=pid==='alice',ic=a?'💎':'⭐',bal=a?kid.gems:kid.stars;
 const list=S.parent.rewards.filter(r=>r.who===pid),reqs=S.parent.req.filter(r=>r.who===pid).slice(0,8);
 app.innerHTML=(a?topA():topD())+`<div class="prizehead"><span>🎁</span><div><h2>Prêmios de verdade</h2><p>${a?'Junte 💎 jogando (missões, chefões, medalhas e níveis) e troque por prêmios aqui em casa. Papai ou mamãe aprovam.':'Junte estrelinhas e troque por prêmios de verdade!'}</p><p class="pill sun" style="font-size:22px">${ic} ${bal}</p></div></div>
 <div class="grid prizes">${list.length?list.map(r=>{const okb=bal>=r.cost;return `<div class="item prize"><span class="ie">${esc(r.ic)}</span><b>${esc(r.nm)}</b><div class="goalbar"><i style="width:${Math.min(100,bal/r.cost*100)}%"></i></div><span>${ic} ${r.cost}</span>${okb?`<button class="leaf" data-act="reqp" data-v="${esc(r.id)}">Pedir 🙋</button>`:`<span class="mute small">Faltam ${r.cost-bal} ${ic}</span>`}</div>`}).join(''):'<p class="card">Os pais ainda não cadastraram prêmios. Peça para eles abrirem a Área dos pais.</p>'}</div>
 ${reqs.length?`<h2 class="sec">Meus pedidos</h2><div class="card">${reqs.map(q=>`<p>${esc(q.ic)} <b>${esc(q.nm)}</b> · ${q.st==='pend'?'🕒 Esperando papai/mamãe':q.st==='ok'?'✅ Aprovado! Aproveite!':'↩️ Não foi agora (devolvido)'}</p>`).join('')}</div>`:''}`+(a?navA('prizes'):'');
 if(!a)say('Prêmios! Junte estrelinhas para ganhar.');
}

/* ===== área dos pais ===== */
function minsBars(p,lim){const days=[6,5,4,3,2,1,0].map(daysAgo),mx=Math.max(lim||0,...days.map(d=>(p.days[d]||0)/60),10);
 return `<div class="wk">${days.map(d=>{const m=Math.round((p.days[d]||0)/60);return `<div><i style="height:${m/mx*100}%;background:${lim&&m>=lim?'#ff5d73':'#47b5ff'}"></i><small>${m}</small><em>${['D','S','T','Q','Q','S','S'][new Date(d+'T12:00').getDay()]}</em></div>`}).join('')}</div>`}
const fmtT=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h}h ${m}min`:`${m} min`};
const fmtD=t=>{const d=new Date(t);return d.getDate().toString().padStart(2,'0')+'/'+(d.getMonth()+1).toString().padStart(2,'0')+' '+d.getHours().toString().padStart(2,'0')+':'+d.getMinutes().toString().padStart(2,'0')};
const sel=(path,val,opts)=>`<select data-set="${path}">${opts.map(([v,t])=>`<option value="${v}" ${String(val)===String(v)?'selected':''}>${t}</option>`).join('')}</select>`;
const tog=(path,val,t)=>`<button class="tg ${val?'on':''}" data-act="tog" data-v="${path}">${val?'✅':'⬜'} ${t}</button>`;
const LIMS=[[0,'Sem limite'],[10,'10 min'],[15,'15 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'1 hora'],[90,'1h30'],[120,'2 horas']];
function renderParents(){
 const a=S.alice,d=S.davi,Sp=S.parent,st=Sp.set,pend=Sp.req.filter(r=>r.st==='pend');
 const acc=s=>s&&(s.c+s.w)?Math.round(s.c/(s.c+s.w)*100):null;
 const tabs=[['resumo','📊 Resumo'],['premios',`🎁 Prêmios${pend.length?' ('+pend.length+')':''}`],['alice','👧 Alice'],['davi','👦 Davi'],['config','⚙️ Ajustes']];
 let h='';
 if(pTab==='resumo'){
  const kid=(p,nm)=>{const lim=limitOf(p.id),u=usedMin(p);return `<div class="card"><h3>${nm}</h3><p>Hoje: <b>${u} min</b>${lim?` de ${lim} min`:' (sem limite)'} · Total: ${fmtT(p.played)} · 🔥 ${p.streak.days} dia(s) seguidos</p>${lim?`<div class="goalbar"><i style="width:${Math.min(100,u/lim*100)}%;background:${u>=lim?'#ff5d73':''}"></i></div>`:''}<p class="small mute">Últimos 7 dias (minutos)</p>${minsBars(p,lim)}</div>`};
  h=`<div class="pgrid">${kid(a,'👧 Alice')}${kid(d,'👦 Davi'+(d.moods[today()]?` · hoje: ${d.moods[today()]}`:''))}</div>
  ${pend.length?`<div class="card warnc"><b>🎁 ${pend.length} pedido(s) de prêmio esperando você</b> <button data-act="ptab" data-v="premios">Ver</button></div>`:''}
  <div class="card"><h3>📝 O que eles fizeram</h3>${Sp.log.slice(0,25).map(l=>`<p class="small">${fmtD(l.t)} · ${l.p==='alice'?'👧':l.p==='davi'?'👦':'👨‍👩‍👧'} ${esc(l.x)}</p>`).join('')||'<p class="mute">Nada ainda.</p>'}</div>`;
 }
 else if(pTab==='premios'){
  h=`<div class="card"><h3>Pedidos esperando</h3>${pend.length?pend.map(q=>`<div class="reqrow"><span>${q.who==='alice'?'👧':'👦'} ${esc(q.ic)} <b>${esc(q.nm)}</b> · ${q.cost} ${q.who==='alice'?'💎':'⭐'} · ${fmtD(q.t)}</span><span><button class="leaf" data-act="appr" data-v="${q.id}">✔ Aprovar</button> <button data-act="deny" data-v="${q.id}">✖ Recusar e devolver</button></span></div>`).join(''):'<p class="mute">Nenhum pedido agora.</p>'}</div>
  <div class="card"><h3>Catálogo de prêmios</h3><p class="small mute">A Alice troca 💎 (ganha uns 4 a 6 por dia jogando bem). O Davi troca ⭐ (1 por acerto, mais ou menos 5 por brincadeira).</p>
  ${['alice','davi'].map(w=>`<h4>${w==='alice'?'👧 Alice (💎)':'👦 Davi (⭐)'}</h4>${Sp.rewards.filter(r=>r.who===w).map(r=>`<div class="reqrow"><span>${esc(r.ic)} ${esc(r.nm)} · <b>${r.cost}</b></span><button data-act="delrw" data-v="${esc(r.id)}">Remover</button></div>`).join('')}`).join('')}
  <form id="rwf" class="rwf"><input id="rwic" maxlength="4" placeholder="🍦" aria-label="Emoji do prêmio"><input id="rwnm" maxlength="40" placeholder="Nome do prêmio" aria-label="Nome do prêmio"><input id="rwc" type="number" min="1" placeholder="Custo" aria-label="Custo"><select id="rww" aria-label="Para quem"><option value="alice">Alice (💎)</option><option value="davi">Davi (⭐)</option></select><button class="leaf" type="submit">Adicionar</button></form></div>
  <div class="card"><h3>Histórico</h3>${Sp.req.filter(r=>r.st!=='pend').slice(0,15).map(q=>`<p class="small">${fmtD(q.t)} · ${q.who==='alice'?'👧':'👦'} ${esc(q.nm)} · ${q.st==='ok'?'✅ aprovado':'↩️ recusado'}</p>`).join('')||'<p class="mute">Sem histórico.</p>'}</div>`;
 }
 else if(pTab==='alice'){
  const weak=REG.map(r=>({r,v:acc(a.stats[r.id]),n:a.stats[r.id]?a.stats[r.id].c+a.stats[r.id].w:0})).filter(x=>x.n>=5).sort((x,y)=>x.v-y.v)[0];
  const b=a.bank,inv=b.inv.maca.v+b.inv.navio.v;
  h=`<div class="card"><h3>Alice · Nível ${a.lvl} (${titleOf(a.lvl)})</h3><div class="row"><span class="pill sun">🪙 ${a.coins}</span><span class="pill gem">💎 ${a.gems}</span><span class="pill">🏆 ${a.wins} vitórias</span><span class="pill">✅ ${Object.values(a.stats).reduce((s,x)=>s+x.c,0)} acertos</span></div>
  <h4>Aventura</h4><p>${a.hero.made?`${RACES[a.hero.race].ic} ${RACES[a.hero.race].nm} ${CLS[a.hero.cls].nm} · `:''}🗺️ ${Object.keys(a.world.won).length} terras conquistadas · 🧭 distância máxima ${a.world.maxD} · 🐉 ${a.bosses} masmorras · 🎒 ${a.gear.length} itens · 🏆 ${Object.values(a.tiers).reduce((x,y)=>x+y,0)} níveis de conquista</p>
  <h4>Taxa de acerto</h4><div class="bars">${REG.map(r=>{const v=acc(a.stats[r.id]);return `<div class="br"><span>${r.sub}</span><span class="t"><i style="width:${v||0}%;background:${v==null?'#ccc':v>=80?'#41b85f':v>=60?'#ffcf33':'#ff5d73'}"></i></span><b>${v==null?'—':v+'%'}</b></div>`}).join('')}</div>
  <p>${weak?`💡 Sugestão: praticar mais <b>${weak.r.sub}</b> (${weak.v}% de acerto).`:'💡 Ainda há poucas respostas para sugerir uma matéria.'}</p></div>
  <div class="card"><h3>🏦 Educação financeira</h3><p>Cofrinho: <b>${b.cof}</b> · Investido: <b>${inv}</b> · Dívida: <b>${b.loan.owed}</b> · Emprestado: <b>${b.lent.reduce((s,l)=>s+l.amt,0)}</b> · Lucro com investimentos: <b>${b.invProfit}</b> · Dívidas pagas: <b>${b.repaid}</b></p><p class="small mute">Converse com ela sobre o que aconteceu no banco: por que o navio caiu, se valeu a pena emprestar, por que guardar no cofrinho.</p></div>
  <div class="card"><h3>Dar um bônus (bom comportamento, lição de casa…)</h3><div class="row"><button class="sun" data-act="bonus" data-v="alice:coins">+20 🪙</button><button class="sun" data-act="bonus" data-v="alice:gems">+1 💎</button><button class="sun" data-act="bonus" data-v="alice:gems5">+5 💎</button></div></div>`;
 }
 else if(pTab==='davi'){
  const days=[6,5,4,3,2,1,0].map(daysAgo);
  h=`<div class="card"><h3>Davi · ⭐ ${d.stars} (total ${d.starsTotal})</h3><div class="row"><span class="pill">📒 ${d.stickers.length} figurinhas</span><span class="pill">⏱️ ${fmtT(d.played)}</span></div>
  <h4>Como ele disse que estava</h4><div class="row">${days.map(x=>`<span class="pill">${x.slice(8)}/${x.slice(5,7)}: ${esc(d.moods[x]||'—')}</span>`).join('')}</div>
  <h4>Acertos por brincadeira</h4><div class="bars">${DACTS.filter(x=>!x.free).map(x=>{const s=d.act[x.id]||{rounds:0,ok:0,miss:0},v=s.ok+s.miss?Math.round(s.ok/(s.ok+s.miss)*100):null;return `<div class="br"><span>${x.ic} ${x.nm}</span><span class="t"><i style="width:${v||0}%;background:#ff8c1a"></i></span><b>${v==null?'—':v+'%'}</b></div><p class="small mute" style="margin:-4px 0 4px">${s.rounds} rodada(s) · ${Math.min(4,2+Math.floor(s.rounds/3))} opções na tela</p>`}).join('')}</div></div>
  ${langCard()}
  ${bipVoiceCard()}
  ${miraCard()}
  <div class="card"><h3>📅 Agenda visual do dia</h3><p class="small">A agenda mostra "primeiro → depois → prêmio". Isso deixa o dia previsível, o que ajuda muito crianças com TEA.</p>
  <div class="row">${[0,1,2].map(i=>`<label>${['Primeiro','Depois','Por último'][i]}<br>${sel('set.plan.'+i,st.plan[i],DACTS.filter(x=>!x.free).map(x=>[x.id,x.ic+' '+x.nm]))}</label>`).join('')}</div></div>
  <div class="card"><h3>🧩 Ajustes sensoriais e de atenção</h3><div class="row">${tog('set.calm',st.calm,'Modo calmo (menos animação e sons suaves)')}${tog('set.slow',st.slow,'Voz mais devagar')}${tog('set.musicD',st.musicD,'Música de fundo')}</div>
  <div class="row"><label>Perguntas por brincadeira<br>${sel('set.rounds',st.rounds,[[3,'3 (sessão curta)'],[4,'4'],[5,'5']])}</label><label>Mostrar a resposta piscando<br>${sel('set.hintAfter',st.hintAfter,[[1,'Depois de 1 erro'],[2,'Depois de 2 erros']])}</label></div></div>
  <div class="card"><h3>Dar estrelinhas</h3><div class="row"><button class="sun" data-act="bonus" data-v="davi:stars">+5 ⭐</button></div></div>`;
 }
 else{
  h=`<div class="card"><h3>⏰ Tempo de tela por dia</h3><div class="row"><label>👧 Alice<br>${sel('limits.alice',Sp.limits.alice,LIMS)}</label><label>👦 Davi<br>${sel('limits.davi',Sp.limits.davi,LIMS)}</label></div>
  <p class="small mute">A Sociedade Brasileira de Pediatria recomenda no máximo 1 hora por dia de tela para crianças de 2 a 5 anos, e até 2 horas para 6 a 10 anos. 3 minutos antes de acabar o jogo avisa, e o Davi também ouve o aviso por voz.</p>
  <div class="row"><button data-act="more" data-v="alice">+15 min hoje para Alice</button><button data-act="more" data-v="davi">+15 min hoje para Davi</button></div></div>
  <div class="card"><h3>🔊 Som</h3><div class="row">${tog('set.musicA',st.musicA,'Música da Alice')}${tog('set.autoRead',st.autoRead,'Ler as perguntas da Alice em voz alta')}${tog('set.g3d',st.g3d!==false,'Gráficos 3D (desligue em celular fraco)')}<label>Volume<br>${sel('set.vol',st.vol,[[.3,'Baixo'],[.6,'Médio'],[.8,'Normal'],[1,'Alto']])}</label></div></div>
  ${cineCard()}
  <div class="card"><h3>🔒 Senha dos pais (PIN)</h3><p class="small">${Sp.pin?'Há um PIN configurado.':'Sem PIN: o jogo pede uma conta de multiplicação, que a Alice pode acabar aprendendo a resolver 😉.'}</p><form id="pinf" class="row"><input id="pinv" type="password" inputmode="numeric" maxlength="8" placeholder="Novo PIN (4+ números)" autocomplete="new-password" aria-label="Novo PIN"><button class="leaf" type="submit">Salvar PIN</button>${Sp.pin?'<button type="button" data-act="nopin">Remover PIN</button>':''}</form></div>
  <div class="card"><h3>📱 Para trocar o YouTube por este jogo</h3><ul class="small"><li><b>Instale como app:</b> abra o jogo no Chrome do celular → menu ⋮ → <b>Adicionar à tela inicial</b>. Ele ganha um ícone igual a um app.</li><li><b>Android:</b> use o <b>Google Family Link</b> para bloquear ou limitar o YouTube e o YouTube Kids e deixar este jogo liberado.</li><li><b>iPhone/iPad:</b> Ajustes → <b>Tempo de Uso</b> → Limites de Apps.</li><li>Combine com eles: o tempo de vídeo é trocado por 💎 e ⭐ ganhos aqui.</li></ul></div>
  <div class="card"><h3>Zerar progresso</h3><div class="row"><button class="coral" data-act="reset" data-v="alice">Zerar Alice</button><button class="coral" data-act="reset" data-v="davi">Zerar Davi</button></div></div>`;
 }
 app.innerHTML=`<div class="top"><h2 style="flex:1;font-size:28px">👨‍👩‍👧‍👦 Área dos pais</h2><button data-act="logout">← Sair</button></div><div class="tabs ptabs">${tabs.map(([k,t])=>`<button class="${pTab===k?'on':''}" data-act="ptab" data-v="${k}">${t}</button>`).join('')}</div>${h}<p class="cloud" id="cloud">${cloudTxt()}</p>`;
}
function setPath(o,path,v){const ks=path.split('.');let x=o;for(let i=0;i<ks.length-1;i++)x=x[ks[i]];const k=ks[ks.length-1];x[Array.isArray(x)?+k:k]=v}
function getPath(o,path){return path.split('.').reduce((x,k)=>x&&x[k],o)}

Object.assign(ACT,{
 parents:()=>gate(()=>{P=null;setBody();go(renderParents)}),
 close:()=>closeM(),
 ptab:v=>{pTab=v;renderParents()},
 tog:v=>{const p=v;setPath(S.parent,p,!getPath(S.parent,p));save(S.parent);renderParents()},
 reqp:v=>{const r=S.parent.rewards.find(x=>x.id===v);if(!r)return;const a=P.id==='alice',bal=a?P.gems:P.stars;if(bal<r.cost)return;
  if(a)P.gems-=r.cost;else P.stars-=r.cost;
  S.parent.req.unshift({id:'q'+Date.now(),who:P.id,nm:r.nm,ic:r.ic,cost:r.cost,t:Date.now(),st:'pend'});if(S.parent.req.length>60)S.parent.req.length=60;
  logEv(P.id,'Pediu o prêmio: '+r.nm);save();save(S.parent);sfx.win();confetti(40);
  say('Pedido enviado! Agora mostre para o papai ou a mamãe.');toast('🙋 Pedido enviado! Mostre para o papai ou a mamãe.');rerender()},
 appr:v=>{const q=S.parent.req.find(x=>x.id===v);if(!q)return;q.st='ok';logEv(q.who,'Prêmio aprovado: '+q.nm);save(S.parent);renderParents()},
 deny:v=>{const q=S.parent.req.find(x=>x.id===v);if(!q||q.st!=='pend')return;q.st='no';const k=S[q.who];if(q.who==='alice')k.gems+=q.cost;else k.stars+=q.cost;save(k);logEv(q.who,'Prêmio recusado e devolvido: '+q.nm);save(S.parent);renderParents()},
 delrw:v=>{S.parent.rewards=S.parent.rewards.filter(r=>r.id!==v);save(S.parent);renderParents()},
 bonus:v=>{const [who,k]=v.split(':'),kid=S[who];if(k==='coins')kid.coins+=20;else if(k==='gems')kid.gems+=1;else if(k==='gems5')kid.gems+=5;else{kid.stars+=5;kid.starsTotal+=5}
  save(kid);logEv('parent',`Bônus para ${who==='alice'?'Alice':'Davi'}: ${{coins:'+20 🪙',gems:'+1 💎',gems5:'+5 💎',stars:'+5 ⭐'}[k]}`);toast('Bônus dado! 🎉');renderParents()},
 more:v=>{const ex=S.parent.extra[v];S.parent.extra[v]={d:today(),m:(ex&&ex.d===today()?ex.m:0)+15};save(S.parent);logEv('parent',`+15 min para ${v==='alice'?'Alice':'Davi'}`);toast('+15 minutos liberados hoje');renderParents()},
 extra:()=>{const who=P.id;gate(()=>{const ex=S.parent.extra[who];S.parent.extra[who]={d:today(),m:(ex&&ex.d===today()?ex.m:0)+15};save(S.parent);logEv('parent',`+15 min para ${who==='alice'?'Alice':'Davi'}`);onRest=false;P=S[who];setBody();musicFor();go(who==='alice'?renderMap:renderBaby)})},
 nopin:()=>{S.parent.pin='';save(S.parent);toast('PIN removido');renderParents()},
 reset:(v,el)=>{if(el.dataset.sure){S[v]=DEF[v]();save(S[v]);logEv('parent','Zerou o progresso de '+(v==='alice'?'Alice':'Davi'));renderParents();toast('Progresso zerado.')}else{el.dataset.sure=1;el.textContent='Tem certeza? Toque de novo'}}
});
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||!el.dataset.set)return;const v=el.value,n=Number(v);setPath(S.parent,el.dataset.set,v!==''&&!isNaN(n)?n:v);save(S.parent);if(P)musicFor()});
document.addEventListener('submit',e=>{
 const id=e.target.id;if(!['gf','rwf','pinf'].includes(id))return;e.preventDefault();
 if(id==='gf')return gateSubmit();
 if(id==='rwf'){const nm=$('#rwnm').value.trim(),c=+$('#rwc').value,ic=$('#rwic').value.trim()||'🎁',w=$('#rww').value;if(!nm||!(c>0))return toast('Preencha o nome e o custo');S.parent.rewards.push({id:'r'+Date.now(),who:w,nm,ic,cost:Math.round(c)});save(S.parent);renderParents();toast('Prêmio adicionado!')}
 if(id==='pinf'){const v=$('#pinv').value.trim();if(!/^\d{4,8}$/.test(v))return toast('O PIN precisa ter de 4 a 8 números');S.parent.pin=v;save(S.parent);toast('PIN salvo! 🔒');renderParents()}
});
