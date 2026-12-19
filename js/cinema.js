'use strict';
/* ===== CINEMA: vídeos escolhidos pelos pais, liberados estudando ===== */
let cineT=null,cineV=null;
const inSandbox=()=>!!window.claude||/claude|anthropic/.test(location.hostname);
function ytId(u){u=String(u||'').trim();const m=u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/);return m?m[1]:/^[A-Za-z0-9_-]{11}$/.test(u)?u:null}
function cineDay(p){if(!p.cine||p.cine.d!==today())p.cine={d:today(),m:0,e:0};return p.cine}
function cineEarn(n){const st=S.parent.set;if(!P||!st.cine||st.cineFree)return 0;const c=cineDay(P),room=Math.max(0,(st.cineMax||30)-c.e),g=Math.min(n,room);c.m+=g;c.e+=g;return g}
const cineList=who=>S.parent.videos.filter(v=>v.who===who||v.who==='ambos');
function renderCine(){
 const a=P.id==='alice',st=S.parent.set,c=cineDay(P),vids=cineList(P.id);
 const head=st.cineFree?'🎟️ Cinema livre hoje!':`🎟️ Você tem <b>${Math.floor(c.m)} min</b> de cinema`;
 app.innerHTML=(a?topA():topD())+`<div class="${a?'':'baby'} cine">
 <div class="cinehead"><span class="cic">🎬</span><div><h2>Cinema</h2><p>${head}</p><p class="small">${a?`Cada vitória dá +3 min (até ${st.cineMax} min por dia).`:'Cada brincadeira terminada dá +3 minutos.'}</p></div></div>
 ${!st.cine?'<p class="center">O cinema está desligado. Peça para o papai ou a mamãe.</p>':
  vids.length?`<div class="vgrid">${vids.map(v=>`<button class="vcard" data-act="cplay" data-v="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.yt)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.style.display='none'"><b>${esc(v.t)}</b></button>`).join('')}</div>`
  :'<p class="center">Ainda não tem vídeos. O papai ou a mamãe podem escolher vídeos na Área dos pais.</p>'}
 </div>`+(a?navA('cine'):'');
}
function cplay(id){
 const v=S.parent.videos.find(x=>x.id===id);if(!v)return;const st=S.parent.set,c=cineDay(P);
 if(!st.cineFree&&c.m<1){(P.id==='alice'?say:speak)(P.id==='alice'?'Você precisa ganhar minutos de cinema. Vença batalhas!':'Vamos brincar para ganhar cinema!');return toast(P.id==='alice'?'⚔️ Vença batalhas para ganhar minutos de cinema!':'🧩 Termine uma brincadeira para ganhar cinema!')}
 cineV=v;logEv(P.id,'Cinema: '+v.t);go(renderPlayer);
}
function renderPlayer(){
 const v=cineV,st=S.parent.set,c=cineDay(P),a=P.id==='alice';
 const frame=inSandbox()?`<div class="nofr"><p>📺 Aqui dentro do Claude os vídeos não podem tocar.</p><p>Abra o jogo pelo link do GitHub Pages (ou instalado na tela inicial) para assistir.</p><a href="https://www.youtube.com/watch?v=${esc(v.yt)}" target="_blank" rel="noopener">Abrir no YouTube</a></div>`
  :`<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.yt)}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
 app.innerHTML=`<div class="player"><div class="pbar"><button data-act="cstop">✖ Sair</button><b>${esc(v.t)}</b><span class="pill" id="ctime">${st.cineFree?'Livre':Math.ceil(c.m)+' min'}</span></div>
 ${st.cineFree?'':`<div class="ctbar"><i id="ctb" style="width:${Math.min(100,c.m/(st.cineMax||30)*100)}%"></i></div>`}<div class="frame">${frame}</div></div>`;
 clearInterval(cineT);let warned=false;
 if(!st.cineFree)cineT=setInterval(()=>{if(cur!==renderPlayer){clearInterval(cineT);return}c.m=Math.max(0,c.m-.25);save();
  const t=$('#ctime');if(t)t.textContent=Math.ceil(c.m)+' min';const b=$('#ctb');if(b)b.style.width=Math.min(100,c.m/(st.cineMax||30)*100)+'%';
  if(c.m<=1&&!warned){warned=true;toast('⏳ Falta 1 minutinho de cinema!');(a?say:speak)('Falta um minutinho de cinema!')}
  if(c.m<=0){clearInterval(cineT);cineEnd()}},15000);
}
function cineEnd(){
 const a=P.id==='alice';app.innerHTML=(a?topA():topD())+`<div class="rest"><div class="restic">🎬</div><h1>Acabou o cinema!</h1><p>${a?'Vamos voltar para a aventura e ganhar mais minutos?':'Acabou! Agora vamos brincar.'}</p><button class="leaf bigb" data-act="${a?'map':'baby'}">${a?'Voltar à aventura ⚔️':'Brincar 🧩'}</button></div>`;
 (a?say:speak)(a?'Acabou o cinema! Vamos voltar para a aventura?':'Acabou o cinema! Agora vamos brincar.');cur=renderCine;
}
Object.assign(ACT,{
 cine:()=>go(renderCine),cplay:v=>cplay(v),cstop:()=>{clearInterval(cineT);go(renderCine)},
 vdel:v=>{S.parent.videos=S.parent.videos.filter(x=>x.id!==v);save(S.parent);renderParents()}
});
const CHANS=['Mundo Bita','Palavra Cantada','Galinha Pintadinha','Bob Zoom','O Show da Luna','Peppa Pig Português','Bluey (oficial)','Ms Rachel (fala e linguagem, em inglês)','Manual do Mundo (com os pais)','Smile and Learn Português','Sésamo / Vila Sésamo','Kurzgesagt (Alice, com os pais)'];
function cineCard(){
 const st=S.parent.set,V=S.parent.videos;
 return `<div class="card"><h3>🎬 Cinema dentro do app</h3>
 <p class="small">Você escolhe os vídeos (YouTube). As crianças ganham minutos estudando: Alice +3 min por vitória, Davi +3 min por brincadeira. O vídeo toca dentro do jogo, sem a página do YouTube, sem comentários e sem "próximo vídeo" automático.</p>
 <div class="row">${tog('set.cine',st.cine,'Cinema ligado')}${tog('set.cineFree',st.cineFree,'Cinema livre (sem precisar ganhar minutos)')}<label>Máximo por dia<br>${sel('set.cineMax',st.cineMax,[[10,'10 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,'1 hora']])}</label></div>
 ${V.map(v=>`<div class="reqrow"><span>${v.who==='alice'?'👧':v.who==='davi'?'👦':'👧👦'} ${esc(v.t)} <span class="mute small">(${esc(v.yt)})</span></span><button data-act="vdel" data-v="${esc(v.id)}">Remover</button></div>`).join('')||'<p class="mute small">Nenhum vídeo ainda.</p>'}
 <form id="vidf" class="rwf"><input id="vu" placeholder="Link do YouTube (youtu.be/… ou youtube.com/watch?v=…)" aria-label="Link do vídeo"><input id="vt" maxlength="50" placeholder="Nome (ex.: Mundo Bita – Fazenda)" aria-label="Nome"><select id="vw" aria-label="Para quem"><option value="ambos">Os dois</option><option value="alice">Alice</option><option value="davi">Davi</option></select><button class="leaf" type="submit">Adicionar vídeo</button></form>
 <p class="small"><b>Sugestões de canais</b> (procure no YouTube, abra o vídeo, toque em Compartilhar → Copiar link e cole aqui): ${CHANS.join(' · ')}.</p>
 <p class="small mute">Disney+ e outros serviços pagos não deixam colocar os vídeos dentro de outros apps. Por isso o app traz o prêmio "1 episódio na Disney+" para trocar por 💎 ou ⭐: vocês aprovam e colocam o episódio na TV.</p>
 ${inSandbox()?'<p class="small warnc">⚠️ Dentro do Claude os vídeos não tocam. Use o link do GitHub Pages ou o app instalado.</p>':''}</div>`;
}
document.addEventListener('submit',e=>{if(e.target.id!=='vidf')return;e.preventDefault();
 const id=ytId($('#vu').value),t=$('#vt').value.trim()||'Vídeo',w=$('#vw').value;if(!id)return toast('Link do YouTube inválido');
 S.parent.videos.push({id:'v'+Date.now(),yt:id,t,who:w});save(S.parent);logEv('parent','Adicionou vídeo: '+t);renderParents();toast('Vídeo adicionado! 🎬')});
