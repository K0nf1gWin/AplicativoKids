'use strict';
/* =========================================================
   DAVI · FALAR (comunicação com figuras + voz que aprende)
   e ROBÔ BIP (amigo para conversar e regular emoções)
   Princípios usados: frases curtas, 1 palavra a mais que a
   criança (expansão), esperar a vez, figuras sempre junto da
   fala (CAA), elogio específico, nada de punição por erro.
   ========================================================= */
let falaCat='main',strip=[],lastHeard=null,bipEmo='happy',bipTxt='',bipOpts=null,bipGame=null;
const FALA=[
 // principais (palavras-núcleo)
 ['quero','quero','🙋','main','Eu quero!',[]],['mais','mais','➕','main','Mais! Quero mais.',['de novo','denovo','outra vez']],['acabou','acabou','✋','main','Acabou! Terminou.',['terminou','chega','pronto']],
 ['ajuda','ajuda','🆘','main','Ajuda! Me ajuda, por favor.',['ajudar','socorro']],['nao','não','🙅','main','Não! Eu não quero.',['nao']],['sim','sim','👍','main','Sim! Eu quero.',['é','isso']],
 ['agua','água','💧','main','Água! Eu quero água.',['aga','agua','dágua']],['comer','comer','🍽️','main','Comer! Estou com fome.',['fome','papa','papá','comida']],['leite','leite','🍼','main','Leite! Quero leite.',['mamá','mamar','mamadeira','tetê']],
 ['colo','colo','🤗','main','Colo! Quero colo.',['abraço','abraco','braço']],['banheiro','banheiro','🚽','main','Banheiro! Preciso ir ao banheiro.',['xixi','cocô','coco','fralda','pinico']],['doi','dói','🤕','main','Dói! Está doendo.',['dodói','dodoi','machucou','ai']],
 ['dormir','dormir','😴','main','Dormir. Estou com sono.',['sono','naná','nana','cama']],['brincar','brincar','🧸','main','Brincar! Vamos brincar.',['brinca']],
 // pessoas
 ['mamae','mamãe','👩','people','Mamãe! Eu quero a mamãe.',['mamae','mãe','mae','mamã','mama']],['papai','papai','👨','people','Papai! Eu quero o papai.',['papa','pai','papá']],['alice','Alice','👧','people','Alice! Minha irmã.',['lice','lili','mana','irmã']],
 ['davi','Davi','🧒','people','Davi! Sou eu, o Davi!',['eu','davizinho']],['vovo','vovó','👵','people','Vovó! Eu amo a vovó.',['vó','vo','vovo']],['vovô','vovô','👴','people','Vovô! Eu amo o vovô.',['vô']],['bip','Bip','🤖','people','Bip! O robô amigo.',['robô','robo']],
 // brincar e coisas
 ['bola','bola','⚽','play','Bola! Vamos jogar bola.',['boa','bóla']],['carro','carro','🚗','play','Carro! Vrum vrum!',['caio','cao','carrinho','vrum']],['musica','música','🎵','play','Música! Vamos cantar.',['musica','canta','cantar','música']],
 ['sair','passear','🌳','play','Passear! Quero ir lá fora.',['sair','rua','parque','fora']],['livro','livro','📖','play','Livro! Vamos ler.',['historia','história','ler']],['desenho','desenho','📺','play','Desenho! Quero ver desenho.',['tv','televisão','video']],
 ['cachorro','cachorro','🐶','play','Au au! O cachorro.',['au au','auau','cachorrinho','dog']],['gato','gato','🐱','play','Miau! O gato.',['miau','gatinho']],['bolha','bolhas','🫧','play','Bolhas! Vamos estourar bolhas.',['bolha','bolinha']],
 // sentimentos
 ['feliz','feliz','😀','feel','Eu estou feliz!',['alegre','legal','oba']],['triste','triste','😢','feel','Eu estou triste.',['choro','chorando']],['bravo','bravo','😠','feel','Eu estou bravo.',['raiva','zangado']],
 ['medo','medo','😨','feel','Eu estou com medo.',['assustado']],['cansado','cansado','😮‍💨','feel','Eu estou cansado.',[]],['calma','calma','😌','feel','Calma. Vamos respirar.',['respirar']]
].map(([id,w,ic,cat,exp,syn])=>({id,w,ic,cat,exp,syn}));
const FCATS=[['main','⭐','Principais'],['people','👨‍👩‍👧','Pessoas'],['play','🧸','Brincar'],['feel','😀','Sentir'],['mine','✏️','Meus']];
const allCards=()=>[...FALA,...(S.davi.cards||[]).map(c=>Object.assign({cat:'mine',syn:[]},c))];
const cardOf=id=>allCards().find(c=>c.id===id);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* comandos de voz para navegar */
const VCMD=[['bolhas',['bolha','bolhas','bolinha']],['sons',['som','sons','piano','tambor']],['calma',['calma','respirar']],['cores',['cor','cores']],['bichos',['bicho','bichos','animal','animais','fazenda']],['contar',['contar','numero','numeros','conta']],['formas',['forma','formas']],['comidas',['comidas','frutas','fruta']],['robo',['robo','bip','robozinho']],['falar',['falar','figuras']],['album',['figurinha','figurinhas','album']],['boneco',['boneco','roupa']],['baby',['casa','inicio','voltar']]];
function understand(alts){
 const W=S.davi.words||{};
 for(const raw of alts){const t=norm(raw);if(!t)continue;
  if(W[t])return{card:cardOf(W[t]),heard:raw,learned:1};
  for(const c of allCards()){const forms=[c.w,c.id,...c.syn].map(norm);if(forms.includes(t)||forms.some(f=>f.includes(' ')&&t.includes(f)))return{card:c,heard:raw}}
  for(const tok of t.split(' ').reverse()){if(W[tok])return{card:cardOf(W[tok]),heard:raw,learned:1};
   for(const c of allCards()){const forms=[c.w,c.id,...c.syn].map(norm);if(forms.includes(tok))return{card:c,heard:raw}}}
 }
 for(const raw of alts){const t=norm(raw);for(const tok of t.split(' ')){if(tok.length<3)continue;
  for(const c of allCards()){const forms=[c.w,c.id,...c.syn].map(norm).filter(f=>!f.includes(' '));if(forms.some(f=>f.length>=3&&lev(f,tok)<=(f.length>=6?2:1)))return{card:c,heard:raw,fuzzy:1}}}}
 return{card:null,heard:alts[0]||''};
}
function cmdOf(alts){for(const raw of alts){const t=norm(raw);for(const [a,ws] of VCMD)if(t.split(' ').some(tok=>ws.includes(tok)))return a}return null}
/* ===== ouvido (reconhecimento de voz do navegador) ===== */
const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;
const Ear={on:false,rec:null};
const canHear=()=>!!SRc&&S.parent.set.voice!==false;
function listen(onAlts,onFail){
 if(!canHear()){onFail&&onFail('nosr');return false}
 try{hush();if(Ear.rec)try{Ear.rec.abort()}catch(e){}
  const r=new SRc();r.lang='pt-BR';r.interimResults=false;r.maxAlternatives=5;r.continuous=false;let got=false;
  r.onresult=e=>{got=true;const alts=[...e.results[0]].map(a=>a.transcript);onAlts(alts)};
  r.onerror=e=>{Ear.on=false;earUI();if(!got)onFail&&onFail(e.error||'err')};
  r.onend=()=>{Ear.on=false;earUI();if(!got&&onFail)onFail('nada')};
  r.start();Ear.rec=r;Ear.on=true;earUI();setTimeout(()=>{try{r.stop()}catch(e){}},7000);return true;
 }catch(e){onFail&&onFail('err');return false}
}
function earUI(){document.querySelectorAll('.micb').forEach(b=>b.classList.toggle('on',Ear.on))}
/* fala com voz de robô e callback no fim */
function speak(text,o={}){
 if(!('speechSynthesis' in window)){o.end&&setTimeout(o.end,600);return}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,' '));u.lang='pt-BR';const v=voiceFor('pt-BR');if(v)u.voice=v;
  u.rate=o.rate||(S.parent.set.slow?.8:.92);u.pitch=o.pitch||1.1;u.onend=()=>{o.end&&o.end()};u.onerror=()=>{o.end&&o.end()};speechSynthesis.speak(u)}catch(e){o.end&&o.end()}
}
function useCard(c,src){
 const d=S.davi;d.use=d.use||{};d.use[c.id]=(d.use[c.id]||0)+1;d.talk.n=(d.talk.n||0)+1;
 if(src==='voice')d.heard.unshift({t:Date.now(),x:lastHeard||'',c:c.id});d.heard=d.heard.slice(0,60);
 if(['agua','comer','leite','banheiro','doi','colo','mamae','papai','ajuda','medo','triste'].includes(c.id))logEv('davi',`Comunicou: ${c.ic} ${c.w}${src==='voice'?' (falando! 🎤)':''}`);
 save(d);
}
function learn(heard,c){const k=norm(heard);if(!k||!c)return;S.davi.words=S.davi.words||{};S.davi.words[k]=c.id;save(S.davi);logEv('davi',`O app aprendeu: quando o Davi fala "${heard}" ele quer dizer ${c.w}`);toast(`🧠 Aprendi! "${heard}" = ${c.ic} ${c.w}`)}

/* ===== FALAR: prancha de comunicação ===== */
function micBtn(act,label='Fala!'){return canHear()?`<button class="micb" data-act="${act}" aria-label="Falar no microfone"><span>🎤</span>${label}</button>`:''}
function renderFala(){
 const cards=allCards().filter(c=>c.cat===falaCat);
 app.innerHTML=topD()+`<div class="baby fala">
 <div class="strip" aria-label="Minha frase">${strip.length?strip.map(id=>{const c=cardOf(id);return c?`<span class="sc">${c.ic}<small>${esc(c.w)}</small></span>`:''}).join(''):'<span class="mute">Toque nas figuras para falar</span>'}
  ${strip.length?`<button class="playb2" data-act="fstrip" aria-label="Falar a frase">▶</button><button class="clr" data-act="fclear" aria-label="Apagar">✖</button>`:''}</div>
 <div class="frow">${micBtn('fmic')}<div class="ftabs">${FCATS.map(([k,i,t])=>`<button class="${falaCat===k?'on':''}" data-act="fcat" data-v="${k}"><span>${i}</span>${t}</button>`).join('')}</div></div>
 ${lastHeard!=null?`<div class="heardb">👂 Eu ouvi: <b>"${esc(lastHeard)}"</b>. Me mostra na figura? 👇</div>`:''}
 <div class="fgrid">${cards.map(c=>`<button class="fcard f-${c.cat}" data-act="fcard" data-v="${esc(c.id)}"><span>${c.ic}</span>${esc(c.w)}</button>`).join('')||'<p class="center">Peça para o papai ou a mamãe criar figuras aqui, na Área dos pais.</p>'}</div>
 ${!canHear()?'<p class="center small mute">🎤 O microfone não funciona neste navegador. Use o Chrome (Android ou computador) para o Davi falar com o app.</p>':''}</div>`;
}
function tapCard(id,el){
 const c=cardOf(id);if(!c)return;
 if(lastHeard){learn(lastHeard,c);lastHeard=null}
 strip.push(id);if(strip.length>3)strip=strip.slice(-3);
 if(el){el.classList.remove('fpop');void el.offsetWidth;el.classList.add('fpop')}
 sfx.pop();useCard(c,'tap');
 speak(c.w,{rate:.8,end:()=>setTimeout(()=>speak(c.exp),250)});
 setTimeout(renderFala,60);
}
function fmic(){
 const ok=listen(alts=>{
  const cmd=cmdOf(alts),u=understand(alts);
  if(cmd&&cmd!=='falar'){speak('Vamos!');return cmd==='robo'?dgo('robo'):cmd==='baby'?go(renderBaby):dgo(cmd)}
  if(u.card){lastHeard=null;S.davi.talk.voice=(S.davi.talk.voice||0)+1;lastHeard=u.heard;useCard(u.card,'voice');lastHeard=null;strip.push(u.card.id);if(strip.length>3)strip=strip.slice(-3);addStar(1);sfx.ok();
   renderFala();const el=document.querySelector(`.fcard[data-v="${u.card.id}"]`);if(el)el.classList.add('fpop');
   speak(`Isso! ${u.card.w}! ${u.card.exp}`);burst(innerWidth/2,innerHeight/3,u.card.ic);return}
  lastHeard=u.heard;S.davi.heard.unshift({t:Date.now(),x:u.heard,c:''});S.davi.heard=S.davi.heard.slice(0,60);save(S.davi);
  renderFala();speak('Hum! Me mostra na figura?');
 },err=>{if(err==='not-allowed'||err==='service-not-allowed')toast('🎤 O microfone foi bloqueado. Peça ajuda ao papai ou à mamãe.');else if(err==='nada'||err==='no-speech')speak('Não ouvi. Fala de novo?');});
}

Object.assign(ACT,{
 fcat:v=>{falaCat=v;renderFala()},fcard:(v,el)=>tapCard(v,el),fclear:()=>{strip=[];renderFala()},
 fstrip:()=>{const cs=strip.map(cardOf).filter(Boolean);if(!cs.length)return;const ws=cs.map(c=>c.w);speak(ws.join(' '),{rate:.78,end:()=>{if(cs.length===1)speak(cs[0].exp)}})},
 fmic:()=>fmic(),bip:v=>bip(v),bipopt:v=>{const o=bipOpts&&bipOpts[+v];if(o&&o[1]==='Figuras')return go(renderFala);bipOpt(v)},bipmic:()=>bipmic(),
 dmic:()=>{listen(alts=>{const cmd=cmdOf(alts),u=understand(alts);if(cmd)return cmd==='robo'?dgo('robo'):cmd==='falar'?go(renderFala):cmd==='baby'?go(renderBaby):dgo(cmd);if(u.card){useCard(u.card,'voice');strip=[u.card.id];go(renderFala);speak(`${u.card.w}! ${u.card.exp}`);return}lastHeard=u.heard;go(renderFala);speak('Me mostra na figura?')},()=>speak('Não ouvi. Fala de novo?'))},
 /* pais: linguagem */
 wdel:v=>{delete S.davi.words[v];save(S.davi);renderParents()},
 cdel:v=>{S.davi.cards=(S.davi.cards||[]).filter(c=>c.id!==v);save(S.davi);renderParents()}
});
/* aba de linguagem na área dos pais */
function langCard(){
 const d=S.davi,use=Object.entries(d.use||{}).sort((a,b)=>b[1]-a[1]).slice(0,12),W=Object.entries(d.words||{});
 const un=(d.heard||[]).filter(h=>!h.c&&h.x).slice(0,10);
 return `<div class="card"><h3>🗣️ Linguagem e comunicação</h3>
 <p class="small">No modo <b>Falar</b>, o Davi toca em figuras e o app fala a palavra e depois uma frase um pouquinho maior (assim ele ouve como a frase continua). Se o navegador permitir, ele também pode <b>falar no microfone</b>. Quando o app não entende, ele pede "me mostra na figura" e <b>aprende</b> o jeitinho dele de falar.</p>
 <div class="row">${tog('set.voice',S.parent.set.voice!==false,'Usar microfone (reconhecimento de voz)')}</div>
 <p class="small mute">${SRc?'✅ Este navegador entende voz (precisa de internet).':'⚠️ Este navegador não tem reconhecimento de voz. Use o Google Chrome no Android ou no computador.'}</p>
 <h4>Palavras que ele mais usou</h4><div class="row">${use.map(([id,n])=>{const c=cardOf(id);return c?`<span class="pill">${c.ic} ${esc(c.w)} · ${n}</span>`:''}).join('')||'<span class="mute">Ainda nada.</span>'}</div>
 <p class="small">🎤 Vezes que ele falou e o app entendeu: <b>${d.talk.voice||0}</b> · 🤖 Conversas com o Bip: <b>${d.talk.bip||0}</b></p>
 <h4>O jeitinho do Davi (o app aprendeu)</h4>${W.map(([k,id])=>{const c=cardOf(id);return `<div class="reqrow"><span>"${esc(k)}" → ${c?c.ic+' '+esc(c.w):id}</span><button data-act="wdel" data-v="${esc(k)}">Esquecer</button></div>`}).join('')||'<p class="mute small">Nada ainda.</p>'}
 <h4>Coisas que ele falou e o app não entendeu</h4>${un.map((h,i)=>`<div class="reqrow"><span>"${esc(h.x)}" · ${fmtD(h.t)}</span><span><select data-teach="${esc(h.x)}" aria-label="Quer dizer"><option value="">Quer dizer…</option>${allCards().map(c=>`<option value="${esc(c.id)}">${c.ic} ${esc(c.w)}</option>`).join('')}</select></span></div>`).join('')||'<p class="mute small">Nada pendente.</p>'}
 <h4>Ensinar uma palavra do jeito dele</h4><form id="teachf" class="rwf"><input id="tw" maxlength="30" placeholder='Como ele fala (ex.: "aga")' aria-label="Como ele fala"><select id="tc" aria-label="Quer dizer">${allCards().map(c=>`<option value="${esc(c.id)}">${c.ic} ${esc(c.w)}</option>`).join('')}</select><button class="leaf" type="submit">Ensinar</button></form>
 <h4>Criar figuras próprias (nomes, brinquedos favoritos…)</h4>${(d.cards||[]).map(c=>`<div class="reqrow"><span>${esc(c.ic)} ${esc(c.w)} — "${esc(c.exp)}"</span><button data-act="cdel" data-v="${esc(c.id)}">Remover</button></div>`).join('')}
 <form id="cardf" class="rwf"><input id="cfi" maxlength="4" placeholder="🦖" aria-label="Emoji"><input id="cfw" maxlength="20" placeholder="Palavra (ex.: dinossauro)" aria-label="Palavra"><input id="cfe" maxlength="60" placeholder="Frase (ex.: Dinossauro! Roar!)" aria-label="Frase"><button class="leaf" type="submit">Criar figura</button></form>
 <details class="small"><summary><b>Dicas para usar com o Davi (TEA nível 1)</b></summary><ul>
 <li>Fique junto e <b>fale a palavra junto</b> quando ele tocar na figura. A figura não substitui a fala: ela ajuda a fala a aparecer.</li>
 <li><b>Espere</b> uns 5 a 10 segundos depois de perguntar. Dar tempo é uma das coisas que mais ajudam.</li>
 <li>Repita o que ele disse com <b>uma palavra a mais</b>: ele diz "água", você diz "quer água".</li>
 <li>Use o robô para nomear emoções nas horas calmas. Nas crises, prefira o colo e o Cantinho da calma.</li>
 <li>Mostre ao fonoaudiólogo ou terapeuta dele as palavras que o app aprendeu: isso ajuda a acompanhar a evolução.</li></ul></details></div>`;
}
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||el.dataset.teach==null||!el.value)return;const c=cardOf(el.value);learn(el.dataset.teach,c);const h=S.davi.heard.find(x=>x.x===el.dataset.teach&&!x.c);if(h)h.c=c.id;save(S.davi);renderParents()});
document.addEventListener('submit',e=>{
 const id=e.target.id;if(id!=='teachf'&&id!=='cardf')return;e.preventDefault();
 if(id==='teachf'){const w=$('#tw').value.trim(),c=cardOf($('#tc').value);if(!w||!c)return toast('Escreva como ele fala');learn(w,c);renderParents()}
 else{const w=$('#cfw').value.trim(),ic=$('#cfi').value.trim()||'⭐',ex=$('#cfe').value.trim()||(w+'!');if(!w)return toast('Escreva a palavra');S.davi.cards=S.davi.cards||[];S.davi.cards.push({id:'c'+Date.now(),w,ic,exp:ex});save(S.davi);logEv('parent','Criou a figura '+ic+' '+w);renderParents();toast('Figura criada!')}
});
