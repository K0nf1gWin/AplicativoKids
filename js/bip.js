'use strict';
/* =========================================================
   ROBÔ BIP 2: um amigo que conversa de verdade
   - voz natural (melhor voz do aparelho, tom amigável, pausas entre frases)
   - conversa contínua: ele fala, espera a vez do Davi e responde
   - respostas variadas (não repete a mesma frase seguida)
   - memória: lembra do que o Davi gosta e de como ele estava
   - repete o que o Davi disse e acrescenta uma palavra (modelagem de linguagem)
   - rosto vivo: boca que mexe, olhos que olham em volta, cabeça que inclina para ouvir
   ========================================================= */
const BIP={conv:false,turns:0,fails:0,unk:[],last:{},timer:0,lookT:0};
const ANI2=[['🐶','cachorro','au au'],['🐱','gato','miau'],['🐮','vaca','muuu'],['🐷','porco','oinc oinc'],['🦆','pato','quá quá'],['🐑','ovelha','méééé'],['🐸','sapo','croac'],['🦁','leão','roarrr'],['🐔','galinha','có có có'],['🐴','cavalo','iiirrí']];
const IMIT=[['👏','Bate palma!'],['🙌','Mão pra cima!'],['👋','Dá tchau!'],['🦶','Bate o pé!'],['😮','Faz boca de O!'],['🤫','Faz silêncio!'],['😝','Mostra a língua!'],['🙆','Mão na cabeça!'],['🤸','Pula!'],['🙈','Esconde o rosto!']];
const CHO=[[['🚗','carro'],['⚽','bola']],[['🍎','maçã'],['🍌','banana']],[['🐶','cachorro'],['🐱','gato']],[['🎵','música'],['🫧','bolhas']],[['🔴','vermelho'],['🔵','azul']],[['🧃','suco'],['💧','água']],[['🚒','bombeiro'],['🚜','trator']],[['🦖','dinossauro'],['🦈','tubarão']],[['🌙','lua'],['☀️','sol']]];

/* ---------- memória ---------- */
function bipMem(){const d=S.davi;if(!d.bipm)d.bipm={seen:'',visits:0,feel:'',feelDay:'',likes:{}};return d.bipm}
function likeTop(){const u=S.davi.use||{},m=bipMem().likes;const all={...u};for(const k in m)all[k]=(all[k]||0)+m[k]*2;
 return Object.entries(all).filter(([k])=>!['quero','mais','acabou','sim','nao','ajuda','doi','banheiro'].includes(k)).sort((a,b)=>b[1]-a[1]).map(x=>cardOf(x[0])).filter(Boolean)}
function like(id){const m=bipMem();m.likes[id]=(m.likes[id]||0)+1}

/* ---------- variação: nunca a mesma frase duas vezes seguidas ---------- */
function vr(key,arr){const l=BIP.last[key];let i=R(arr.length);if(arr.length>1&&i===l)i=(i+1)%arr.length;BIP.last[key]=i;return arr[i]}
const bcap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const BPRAISE=['Isso!','Muito bem!','Uau, Davi!','Que legal!','Isso mesmo!','Você conseguiu!','Adorei!','Demais!'];
const NOHEAR=['Hum... não ouvi. Fala de novo?','Opa, não escutei. Fala mais alto?','Fala pra mim de novo?','Hum? Fala outra vez?'];

/* ---------- voz natural ---------- */
const VPREF=/natural|neural|online|google|francisca|thalita|luciana|camila|vitoria|vitória|antonio|daniel|felipe|premium|enhanced/i;
function bipVoice(){
 const vs=(typeof speechSynthesis!=='undefined'&&speechSynthesis.getVoices&&speechSynthesis.getVoices())||[];
 const pt=vs.filter(v=>/^pt[-_]?br/i.test(v.lang)||/^pt/i.test(v.lang));
 const want=S.parent.set.bipVoice;if(want){const w=pt.find(v=>v.name===want);if(w)return w}
 return pt.filter(v=>/br/i.test(v.lang)).sort((a,b)=>(VPREF.test(b.name)-VPREF.test(a.name))||((!b.localService)-(!a.localService)))[0]||pt[0]||null}
function bipPitch(){return{normal:1.12,aguda:1.3,grave:.95}[S.parent.set.bipTone||'normal']||1.12}
/* fala frase a frase, com entonação de pergunta e pausa natural */
function bipSpeak(text,end){
 const clean=String(text).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,' ').replace(/\s+/g,' ').trim();
 if(!('speechSynthesis' in window)||!clean){setTimeout(()=>end&&end(),Math.min(4000,400+clean.length*45));return}
 const parts=clean.match(/[^.!?…]+[.!?…]*/g)||[clean];const v=bipVoice(),base=bipPitch(),slow=S.parent.set.slow;
 let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(guard);end&&end()};
 const guard=setTimeout(fin,3000+clean.length*110);
 try{speechSynthesis.cancel();
  parts.forEach((p,i)=>{p=p.trim();if(!p)return;const u=new SpeechSynthesisUtterance(p);u.lang='pt-BR';if(v)u.voice=v;
   const q=/\?$/.test(p),ex=/!$/.test(p);
   u.pitch=base+(q?.08:ex?.04:0)+(Math.random()*.04-.02);
   u.rate=(slow?.82:.96)+(ex?.03:0)-(p.length<12?.04:0);
   if(i===parts.length-1){u.onend=fin;u.onerror=fin}
   speechSynthesis.speak(u)})}catch(e){fin()}
}

/* ---------- rosto ---------- */
const BEMO={happy:['#7cf0c5','','M38 70 q22 18 44 0'],sad:['#9cc2ff','M30 44 q10 8 20 4 M70 48 q10 4 20 -4','M40 78 q20 -14 40 0'],
 angry:['#ffb08f','M28 36 l20 8 M92 36 l-20 8','M42 76 q18 -8 36 0'],scared:['#e3c8ff','','M52 74 q8 -8 16 0 q-8 8 -16 0'],calm:['#bdf2ff','','M44 72 q16 10 32 0'],
 love:['#ffc2dc','','M40 70 q20 16 40 0'],wow:['#fff09a','M30 34 q10 -6 20 0 M70 34 q10 -6 20 0','M50 72 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0'],listen:['#c7f9a8','M30 38 q10 -4 20 0 M70 36 q10 -6 20 0','M48 74 q12 5 24 0'],think:['#ffe1a8','M30 40 l20 -2 M70 36 q10 -6 20 0','M46 76 l28 -4']};
function bipSVG(e){
 const [scr,brows,mouth]=BEMO[e]||BEMO.happy;
 const eyes=e==='love'?'<text x="40" y="58" font-size="24" text-anchor="middle">❤️</text><text x="80" y="58" font-size="24" text-anchor="middle">❤️</text>'
  :e==='calm'?'<path d="M30 52 q10 8 20 0 M70 52 q10 8 20 0" stroke="#1d2340" stroke-width="5" fill="none" stroke-linecap="round"/>'
  :e==='happy'?'<g class="eyes"><path class="eye" d="M30 56 q10 -14 20 0 M70 56 q10 -14 20 0" stroke="#1d2340" stroke-width="6" fill="none" stroke-linecap="round"/></g>'
  :`<g class="eyes"><ellipse class="eye" cx="40" cy="52" rx="${e==='wow'||e==='scared'?10:8.5}" ry="${e==='wow'||e==='scared'?11:10}" fill="#1d2340"/><ellipse class="eye" cx="80" cy="52" rx="${e==='wow'||e==='scared'?10:8.5}" ry="${e==='wow'||e==='scared'?11:10}" fill="#1d2340"/><circle class="glint" cx="43" cy="48" r="3.2" fill="#fff"/><circle class="glint" cx="83" cy="48" r="3.2" fill="#fff"/></g>`;
 return `<svg viewBox="-20 -40 160 230" class="bipsvg" aria-hidden="true"><g class="head">
  <line x1="60" y1="-8" x2="60" y2="-28" stroke="#8aa0c8" stroke-width="5"/><circle class="ant" cx="60" cy="-30" r="8" fill="${scr}" stroke="#fff" stroke-width="3"/>
  <rect class="earl" x="-4" y="40" width="14" height="30" rx="7" fill="#8aa0c8"/><rect class="earr" x="110" y="40" width="14" height="30" rx="7" fill="#8aa0c8"/>
  <rect x="2" y="-8" width="116" height="110" rx="34" fill="#e9f0ff" stroke="#c4d2f0" stroke-width="4"/>
  <rect x="14" y="10" width="92" height="78" rx="24" fill="${scr}"/>
  ${brows?`<path d="${brows}" stroke="#1d2340" stroke-width="5" fill="none" stroke-linecap="round"/>`:''}${eyes}
  ${e==='sad'?'<path d="M84 62 q4 8 0 12 q-4 -4 0 -12z" fill="#3f8fe0"/>':''}
  <path class="mouth" d="${mouth}" stroke="#1d2340" stroke-width="5" fill="${e==='wow'||e==='scared'?'#1d2340':'none'}" stroke-linecap="round"/>
  <circle cx="24" cy="70" r="7" fill="#ff9fb8" opacity=".55"/><circle cx="96" cy="70" r="7" fill="#ff9fb8" opacity=".55"/></g>
  <g class="arms"><rect x="-12" y="118" width="22" height="50" rx="11" fill="#c4d2f0" class="arml"/><rect x="110" y="118" width="22" height="50" rx="11" fill="#c4d2f0" class="armr"/></g>
  <rect x="14" y="106" width="92" height="76" rx="26" fill="#e9f0ff" stroke="#c4d2f0" stroke-width="4"/>
  <path class="heart" d="M60 160 l-16 -16 a10 10 0 0 1 16 -12 a10 10 0 0 1 16 12z" fill="#ff5d8f"/>
 </svg>`;
}
/* olhar em volta de vez em quando, como alguém vivo */
function bipLook(){clearTimeout(BIP.lookT);if(cur!==renderRobo)return;const g=document.querySelector('#bip .eyes');
 if(g&&!document.querySelector('#bip.listen')){const x=pick([-5,-3,0,0,3,5]),y=pick([-3,0,0,2]);g.style.transform=`translate(${x}px,${y}px)`}
 BIP.lookT=setTimeout(bipLook,1400+R(2600))}

const BTOP=[['oi','👋','Oi'],['feliz','😀','Feliz'],['triste','😢','Triste'],['bravo','😠','Bravo'],['medo','😨','Medo'],['canta','🎵','Canta'],['bichos','🐮','Bichos'],['imita','👏','Imita'],['escolha','🎲','Escolher'],['historia','📖','Historinha'],['abraco','🤗','Abraço'],['tchau','👋','Tchau']];
function renderRobo(){
 app.innerHTML=topD()+`<div class="baby robo">
 <div class="bipwrap"><div class="bip ${bipEmo}" id="bip">${bipSVG(bipEmo)}</div><div class="bubble" id="bubble">${esc(bipTxt||'Oi! Eu sou o Bip!')}</div></div>
 ${bipOpts?`<div class="bopts2">${bipOpts.map((o,i)=>`<button class="bigopt" data-act="bipopt" data-v="${i}"><span>${o[0]}</span>${esc(o[1])}</button>`).join('')}</div>`:''}
 <div class="frow">${canHear()?`<button class="micb convb ${BIP.conv?'on':''}" data-act="bipconv" aria-label="Conversar com o Bip"><span>${BIP.conv?'👂':'💬'}</span>${BIP.conv?'Conversando… (toque para parar)':'Conversar com o Bip'}</button>`:''}</div>
 <div class="bipbtns">${BTOP.map(([k,i,t])=>`<button data-act="bip" data-v="${k}"><span>${i}</span>${t}</button>`).join('')}</div></div>`;
 bipLook();
}
/* fala; se a conversa estiver ligada e a frase pedir resposta, já escuta o Davi */
function bipSay(emo,txt,opts,then,o={}){
 bipEmo=emo;bipTxt=txt;bipOpts=opts||null;if(cur!==renderRobo)return;renderRobo();
 const b=$('#bip');if(b)b.classList.add('talk');
 bipSpeak(txt,()=>{const b2=$('#bip');if(b2)b2.classList.remove('talk');
  if(then)return then();
  if(BIP.conv&&cur===renderRobo&&o.wait!==false)BIP.timer=setTimeout(bipEar,450)});
}

/* ---------- respostas por assunto (repete + acrescenta + pergunta) ---------- */
const TOPIC={
 bola:[['wow','Bola! Bola grande! Você chuta ou joga a bola?',[['🦶','chuta'],['🤲','joga']]],['happy','Bola! A bola rola, rola, rola! Vamos chutar? Pou!']],
 carro:[['wow','Carro! Vrum, vrum! O carro anda rápido! Carro vermelho ou azul?',[['🔴','vermelho'],['🔵','azul']]],['happy','Carrinho! Bi bi! O carro buzina: bi bi!']],
 agua:[['love','Água! Você está com sede. Vamos pedir água? Papai, mamãe, o Davi quer água!']],
 comer:[['wow','Hum, comer! Está com fome? Banana ou biscoito?',[['🍌','banana'],['🍪','biscoito']]]],
 leite:[['love','Leite! Leite quentinho. Vamos pedir leite pra mamãe?']],
 colo:[['love','Colo! Abraço gostoso! Quer chamar a mamãe ou o papai?',[['👩','Mamãe'],['👨','Papai']]]],
 dormir:[['calm','Você está com sono. Vamos falar baixinho... Boa noite, Davi. Dorme bem.']],
 cansado:[['calm','Você está cansado. Tudo bem descansar. Quer respirar comigo?',[['🌬️','Respirar'],['✋','Acabou']]]],
 banheiro:[['wow','Banheiro! Muito bem, você avisou! Vamos chamar o papai ou a mamãe.',[['👩','Mamãe'],['👨','Papai']]]],
 doi:[['sad','Ai, dói? Coitadinho. Vamos chamar a mamãe ou o papai pra ajudar.',[['👩','Mamãe'],['👨','Papai']]]],
 ajuda:[['love','Ajuda! Você pediu ajuda, muito bem. Vamos chamar alguém?',[['👩','Mamãe'],['👨','Papai']]]],
 mamae:[['love','Mamãe! Você ama a mamãe. E a mamãe ama muito você!']],
 papai:[['love','Papai! O papai é seu amigão. Ele ama você!']],
 alice:[['happy','Alice! Sua irmã! A Alice gosta de brincar com você.']],
 vovo:[['love','Vovó! A vovó dá abraço gostoso!']],
 davi:[['love','Davi! Você é o Davi! Eu gosto muito de você.']],
 bip:[['happy','Sou eu, o Bip! Bip bip! Eu sou seu amigo robô.']],
 musica:'canta',cachorro:'bichos',gato:'bichos',feliz:'feliz',triste:'triste',bravo:'bravo',medo:'medo',calma:'respirar',
 brincar:[['wow','Brincar! Oba! Do que vamos brincar?',[['🐮','Bichos'],['👏','Imita'],['🎵','Música']]]],
 bolha:[['wow','Bolhas! Muitas bolhas! Vamos estourar? Pop, pop!',[['🫧','Bolhas'],['✋','Acabou']]]],
 sair:[['happy','Passear! Lá fora tem árvore, passarinho e sol! Vamos pedir pro papai?']],
 livro:[['happy','Livro! Eu adoro histórias! Quer uma historinha?',[['📖','Historinha'],['✋','Acabou']]]],
 desenho:[['happy','Desenho! Você gosta de desenho. Vamos ver no cinema depois?']],
 mais:[['happy','Mais! Você quer mais. Mais o quê?',[['🎵','Música'],['🐮','Bichos'],['🎲','Escolher']]]],
 acabou:[['calm','Acabou. Tudo bem! Terminou.']],
 sim:[['happy','Sim! Oba!']],nao:[['calm','Não. Tudo bem, você não quer. Você escolhe.']],quero:[['wow','Você quer! Quer o quê? Me fala!']]
};
function bipCard(c){
 like(c.id);let t=TOPIC[c.id];
 if(typeof t==='string')return bip(t);
 if(t){const [e,txt,op]=vr('t_'+c.id,t);return bipSay(e,`${vr('praise',['','','Isso! ','Que legal! '])}${txt}`,op||null)}
 return bipSay('happy',`${bcap(c.w)}! ${c.exp} ${vr('more',['Me conta mais?','E o que mais?','Que legal! Fala outra coisa?','Eu gosto também!'])}`);
}

/* ---------- conversa ---------- */
function greeting(){
 const m=bipMem(),h=new Date().getHours(),td=today(),first=m.seen!==td;
 const sd=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 const fav=likeTop()[0];m.visits++;const prevSeen=m.seen;m.seen=td;save(S.davi);
 if(!first)return vr('hi2',['Oi de novo, Davi! Que bom que você voltou!','Davi! Você voltou! Eu estava te esperando!','Oba! O Davi voltou!']);
 let s=`${sd}, Davi! ${vr('hi',['Que saudade!','Que bom te ver!','Eu estava esperando você!'])}`;
 if(fav&&prevSeen)s+=` ${vr('fav',[`Lembra? Você gosta de ${fav.w}!`,`Eu lembrei: você gosta de ${fav.w}!`])}`;
 return s+' Como você está hoje?';
}
const FEEL=[['😀','feliz'],['😢','triste'],['😠','bravo'],['😴','cansado']];
function bip(k){
 S.davi.talk.bip=(S.davi.talk.bip||0)+1;clearTimeout(BIP.timer);
 const mem=bipMem(),setFeel=f=>{mem.feel=f;mem.feelDay=today();save(S.davi)};
 if(k==='oi')return bipSay('happy',greeting(),FEEL);
 if(k==='feliz'){setFeel('feliz');return bipSay('happy',vr('feliz',['Você está feliz! Eu também fico feliz! Vamos bater palmas?','Que alegria! Feliz, feliz! Quer dançar comigo?','Oba! Davi feliz! Me dá um sorriso bem grande!']),[['👏','Palmas'],['🎵','Música']])}
 if(k==='triste'){setFeel('triste');logEv('davi','Disse ao robô que está triste 😢');return bipSay('sad',vr('triste',['Você está triste. Tudo bem ficar triste. Eu estou aqui com você. O que ajuda?','Ah, triste... Eu fico do seu lado. Quer um abraço?']),[['🤗','Abraço'],['🌬️','Respirar'],['👩','Mamãe']])}
 if(k==='bravo'){setFeel('bravo');logEv('davi','Disse ao robô que está bravo 😠');return bipSay('calm',vr('bravo',['Você está bravo. Tudo bem. Vamos respirar juntos? Cheira a flor, e sopra a vela.','Bravo, né? Eu entendo. Vamos soprar bem forte? Fuuu!']),[['🌬️','Respirar'],['🫧','Bolhas'],['🤗','Abraço']])}
 if(k==='medo'){setFeel('medo');logEv('davi','Disse ao robô que está com medo 😨');return bipSay('calm','Você está com medo. Você está seguro. Eu estou com você. Vamos chamar o papai ou a mamãe?',[['👩','Mamãe'],['👨','Papai'],['🤗','Abraço']])}
 if(k==='cansado'){setFeel('cansado');return bipCard(cardOf('cansado')||{id:'cansado',w:'cansado',exp:''})}
 if(k==='abraco'){bipSay('love',vr('abr',['Abraço de robô! Eu gosto muito de você, Davi.','Hum, que abraço gostoso! Você é meu amigo!','Abraço apertado! Aperta, aperta!']));$('#bip')?.classList.add('hug');addStar(1);return}
 if(k==='respirar'){bipSay('calm','Vamos respirar. Puxa o ar, devagar. E solta.',null,()=>{});$('#bip')?.classList.add('breathe');setTimeout(()=>{if(cur!==renderRobo)return;$('#bip')?.classList.remove('breathe');bipSay('happy',vr('resp',['Muito bem! Você respirou direitinho.','Isso! Seu corpo ficou calminho.']))},9000);return}
 if(k==='canta'){const songs=[['Brilha, brilha, estrelinha','Quero ver você brilhar','Faz de conta que é só minha','Só pra ti irei cantar'],['Atirei o pau no gato, tô, tô','Mas o gato, tô, tô','Não morreu, reu, reu','Dona Chica, cá, admirou-se, se','Do berro, do berro que o gato deu: miau!'],['A dona aranha subiu pela parede','Veio a chuva forte e a derrubou','Já passou a chuva e o sol já vem surgindo','E a dona aranha continua a subir']];
  const L=vr('song',songs);let i=0;BIP.convWas=BIP.conv;bipEmo='happy';bipTxt='🎵 '+L[0];bipOpts=null;renderRobo();$('#bip')?.classList.add('dance');
  const nx=()=>{if(cur!==renderRobo)return;if(i>=L.length){$('#bip')?.classList.remove('dance');return bipSay('happy',vr('song2',['Gostou? Quer mais música?','Que bonito! Canta comigo de novo?']),[['➕','Mais'],['✋','Acabou']])}
   const t=L[i++];const bb=$('#bubble');if(bb)bb.textContent='🎵 '+t;$('#bip')?.classList.add('talk');
   try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=bipVoice();if(v)u.voice=v;u.pitch=bipPitch()+.12;u.rate=.8;u.onend=u.onerror=()=>setTimeout(nx,250);speechSynthesis.speak(u)}catch(e){setTimeout(nx,1500)}};
  nx();return}
 if(k==='bichos'){const a=pick(ANI2);BIP.game={t:'bicho',a};return bipSay('wow',`${vr('bi',['Olha!','Escuta!','Adivinha!'])} O ${a[1]} faz: ${a[2]}! Agora você! Como faz o ${a[1]}?`,[[a[0],a[2]],['➕','Outro bicho']])}
 if(k==='imita'){const a=pick(IMIT);BIP.game={t:'imita',a};return bipSay('happy',`Faz igual ao Bip! ${a[1]}`,[[a[0],'Eu fiz!'],['➕','Outra']],null,{wait:false})}
 if(k==='escolha'){const c=pick(CHO);BIP.game={t:'esc',c};return bipSay('wow',`Davi, você quer ${c[0][1]} ou ${c[1][1]}?`,[c[0],c[1]])}
 if(k==='historia'){const fav=likeTop()[0]||{w:'bola',ic:'⚽'};const H=[`Era uma vez um robô chamado Bip. Um dia, o Bip achou uma ${fav.w} no parque. O Davi chegou e disse: é meu! E os dois brincaram juntos. Fim!`,`Era uma vez um cachorrinho. Ele estava com fome. Ele comeu, comeu, e ficou feliz! Au au! Fim!`,`Era uma vez um carrinho vermelho. Vrum, vrum! Ele subiu a montanha, devagar, devagar... e desceu bem rápido! Fim!`];
  return bipSay('happy',vr('hist',H)+' Gostou?',[['👍','Gostei'],['➕','Mais']])}
 if(k==='tchau'){BIP.conv=false;return bipSay('love',vr('tchau',['Tchau, Davi! Até logo! Volta pra brincar comigo.','Tchau, tchau! Eu vou sentir saudade! Beijo!']),null,()=>setTimeout(()=>{if(cur===renderRobo)go(renderBaby)},600))}
}
function bipOpt(i){
 const o=bipOpts&&bipOpts[+i];if(!o)return;const t=o[1],g=BIP.game;clearTimeout(BIP.timer);
 if(BIP.unkOpts){const c=cardOf(o.id||'');const heard=BIP.unkOpts;BIP.unkOpts=null;if(o.id==='_no')return bipSay('happy','Tudo bem! Fala outra coisa pra mim?');if(c){learn(heard,c);useCard(c,'voice');return bipSay('love',`Ah! ${bcap(heard)} é ${c.w}! Agora eu sei! ${c.exp}`)}}
 if(FEEL.some(f=>f[1]===t)&&bipOpts===null)return;
 if(['feliz','triste','bravo','cansado'].includes(t)&&bipOpts.length===4)return bip(t);
 if(g&&g.t==='esc'){const c=g.c[+i]||g.c[0];BIP.game=null;like(c[1]);addStar(1);sfx.ok();burst(innerWidth/2,innerHeight/3,c[0]);return bipSay('happy',`${bcap(c[1])}! ${vr('esc',[`Você escolheu ${c[1]}. Muito bem!`,`Eu também gosto de ${c[1]}!`,`${c[1]} é legal!`])}`,[['🎲','De novo'],['✋','Acabou']])}
 if(t==='Eu fiz!'||(g&&g.a&&t===g.a[2])){BIP.game=null;addStar(1);sfx.ok();confetti(10);return bipSay('love',`${vr('praise',BPRAISE)} Você fez direitinho!`,[['➕','Mais'],['✋','Acabou']])}
 if(t==='Outro bicho')return bip('bichos');if(t==='Outra')return bip('imita');if(t==='De novo')return bip('escolha');if(t==='Historinha')return bip('historia');
 if(t==='Mais')return bip(pick(['canta','bichos','imita','escolha','historia']));if(t==='Gostei')return bipSay('love','Eu também gostei! Você é um ótimo amigo.');
 if(t==='Bichos')return bip('bichos');if(t==='Imita')return bip('imita');if(t==='Música')return bip('canta');if(t==='Escolher')return bip('escolha');
 if(t==='Palmas'){sfx.ok();return bipSay('happy','Palminhas! Plá, plá, plá! Muito bem!')}
 if(t==='Acabou'){BIP.game=null;return bipSay('calm',vr('acab',['Acabou! Tudo bem. Foi muito legal.','Terminou! Obrigado por brincar comigo.']),null,null,{wait:false})}
 if(t==='Abraço')return bip('abraco');if(t==='Respirar')return bip('respirar');if(t==='Bolhas')return dgo('bolhas');
 if(/Mamãe|Papai/.test(t)){logEv('davi',`⚠️ Pediu ao robô para chamar ${t==='Papai'?'o papai':'a mamãe'}`);return bipSay('love',`Vou chamar! ${t}, o Davi precisa de você!`,null,null,{wait:false})}
 if(bipOpts&&bipOpts.length===2&&g==null)return bipSay('happy',`${bcap(t)}! ${vr('pick',['Boa escolha!','Que legal!','Eu gosto também!'])}`);
}
/* uma vez de ouvir: o Davi fala, o Bip responde */
function bipEar(){
 if(cur!==renderRobo||!canHear())return;const b=$('#bip');if(b)b.classList.add('listen');
 bipEmo='listen';const ant=document.querySelector('#bip .ant');if(ant)ant.setAttribute('fill',BEMO.listen[0]);
 tone(880,.09,'sine',0,.05);tone(1175,.12,'sine',.08,.05);
 listen(alts=>{$('#bip')?.classList.remove('listen');BIP.fails=0;BIP.turns++;bipHeard(alts)},
  err=>{$('#bip')?.classList.remove('listen');
   if(err==='not-allowed'||err==='service-not-allowed'){BIP.conv=false;return bipSay('sad','O microfone está bloqueado. Peça ajuda ao papai ou à mamãe.',null,null,{wait:false})}
   BIP.fails++;
   if(BIP.conv&&BIP.fails>=2){BIP.conv=false;BIP.fails=0;return bipSay('calm',vr('pause',['Tudo bem. Quando quiser conversar, aperta o botão.','Vou esperar você. Quando quiser, é só apertar.']),null,null,{wait:false})}
   bipSay('think',vr('nh',NOHEAR))});
}
function bipHeard(alts){
 const t=norm(alts[0]||''),u=understand(alts),cmd=cmdOf(alts),g=BIP.game;
 if(BIP.turns>=10&&BIP.conv){BIP.conv=false}
 if(/\b(oi|ola|bom dia|boa tarde|boa noite)\b/.test(t))return bip('oi');
 if(/\b(tchau|tiau|xau)\b/.test(t))return bip('tchau');
 if(/\b(eu te amo|te amo|amo voce|gosto de voce)\b/.test(t))return bipSay('love','Eu também amo você, Davi! Muito, muito!');
 if(/\b(como voce (esta|ta)|tudo bem)\b/.test(t))return bipSay('happy','Eu estou feliz, porque estou com você! E você, como está?',FEEL);
 if(/\b(canta|cantar|musica)\b/.test(t))return bip('canta');if(/\b(historia|historinha)\b/.test(t))return bip('historia');
 if(g&&g.t==='bicho'&&alts.some(a=>lev(norm(a),norm(g.a[2]))<=3||norm(a).includes(norm(g.a[2]).split(' ')[0]))){BIP.game=null;addStar(1);sfx.ok();confetti(8);return bipSay('love',`${vr('praise',BPRAISE)} ${bcap(g.a[2])}! Você fez o som do ${g.a[1]}!`,[['➕','Outro bicho'],['✋','Acabou']])}
 if(g&&g.t==='esc'){const k=g.c.findIndex(c=>alts.some(a=>norm(a).includes(norm(c[1]))||lev(norm(a),norm(c[1]))<=1));if(k>=0)return bipOpt(k)}
 if(bipOpts&&bipOpts.length===4&&FEEL.every((f,i)=>bipOpts[i]&&bipOpts[i][1]===f[1])){const f=FEEL.find(f=>t.includes(norm(f[1])));if(f)return bip(f[1])}
 if(bipOpts&&!BIP.unkOpts){const k=bipOpts.findIndex(o=>{const w=norm(o[1]);return w.length>1&&alts.some(x=>{const n=norm(x);return n===w||n.split(' ').includes(w)||(w.length>3&&lev(n,w)<=1)})});if(k>=0)return bipOpt(k)}
 if(u.card){useCard(u.card,'voice');addStar(1);return bipCard(u.card)}
 if(cmd&&cmd!=='robo'){BIP.conv=false;return cmd==='falar'?go(renderFala):cmd==='baby'?go(renderBaby):dgo(cmd)}
 /* não entendeu: repete o que ouviu com carinho e oferece figuras para ele mostrar (o app aprende) */
 const heard=u.heard||alts[0]||'';lastHeard=heard;S.davi.heard.unshift({t:Date.now(),x:heard,c:''});S.davi.heard=S.davi.heard.slice(0,60);save(S.davi);
 const top=likeTop().slice(0,3);if(top.length<3)for(const id of ['agua','bola','colo','comer'])if(top.length<3&&!top.find(c=>c.id===id))top.push(cardOf(id));
 BIP.unkOpts=heard;const opts=top.filter(Boolean).map(c=>Object.assign([c.ic,c.w],{id:c.id}));opts.push(Object.assign(['🤷','Outra coisa'],{id:'_no'}));
 bipSay('think',`${heard?bcap(heard)+'? ':''}${vr('unk',['Hum... me mostra na figura?','Que palavra legal! É qual destes?','Eu quero entender você. É um destes?'])}`,opts,null,{wait:false});
}
function bipmic(){clearTimeout(BIP.timer);try{speechSynthesis.cancel()}catch(e){}bipEar()}
function bipConv(){
 clearTimeout(BIP.timer);BIP.conv=!BIP.conv;BIP.turns=0;BIP.fails=0;
 if(!BIP.conv){try{speechSynthesis.cancel()}catch(e){}if(Ear.rec)try{Ear.rec.abort()}catch(e){}return bipSay('happy','Tá bom! Quando quiser, eu estou aqui.',null,null,{wait:false})}
 const fav=likeTop()[0];
 bipSay('wow',vr('conv',['Oba! Vamos conversar! Fala comigo!','Eu estou ouvindo você. Fala!',fav?`Vamos conversar! Me fala de ${fav.w}!`:'Vamos conversar! O que você quer?']));
}
Object.assign(ACT,{bipconv:()=>bipConv()});
/* Área dos Pais: escolher a voz do Bip */
function bipVoiceCard(){
 const vs=((typeof speechSynthesis!=='undefined'&&speechSynthesis.getVoices&&speechSynthesis.getVoices())||[]).filter(v=>/^pt/i.test(v.lang));
 const cur=bipVoice(),st=S.parent.set;
 return `<div class="card"><h3>🤖 Voz do robô Bip</h3><div class="row">
 ${vs.length?`<label>Voz<br>${sel('set.bipVoice',st.bipVoice||(cur&&cur.name)||'',vs.map(v=>[v.name,`${v.name} (${v.lang})`]))}</label>`:'<span class="small mute">Este aparelho não mostrou a lista de vozes. O Bip usa a voz padrão em português.</span>'}
 <label>Tom<br>${sel('set.bipTone',st.bipTone||'normal',[['normal','Natural'],['aguda','Mais fininha (criança)'],['grave','Mais grave']])}</label>
 <button data-act="biptest">▶ Ouvir</button></div>
 <p class="small mute">Dica: vozes com "Google", "Natural" ou "Neural" no nome soam mais humanas. No Android dá para baixar vozes melhores em Configurações → Acessibilidade → Saída de texto para voz.</p></div>`}
Object.assign(ACT,{biptest:()=>bipSpeak('Oi, Davi! Eu sou o Bip. Vamos brincar? Eu gosto muito de você!')});
