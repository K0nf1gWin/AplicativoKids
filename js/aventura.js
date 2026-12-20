/* ===== Aventura: mapa 3D, missões do quadro, materiais, mercado, câmbio e forja ===== */
const MAT={mat:['💎','Cristal'],por:['🪵','Madeira'],ing:['🐚','Concha'],esp:['🌵','Cacto'],cie:['🍄','Cogumelo'],fis:['🔋','Bateria'],log:['🧩','Peça mágica'],geo:['🌾','Trigo'],fin:['🪙','Pepita']};
const matT=(b,n)=>`${MAT[b][0]} ${n!=null?n+' ':''}${MAT[b][1]}`;
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const A0=()=>{const a=P.adv||(P.adv={});a.q=a.q||[];a.mats=a.mats||{};a.taken=a.taken||{};a.done=a.done||0;a.trades=a.trades||0;a.profit=a.profit||0;a.forge=a.forge||0;a.fxb=a.fxb||[];return a};
const cityName=z=>z.type==='capital'?'Capital do Reino':`Vila ${['das Flores','do Sol','da Lua','dos Ventos','do Rio','das Estrelas','do Cristal','do Arco-íris'][z.h%8]}`;
const hx=(x,y)=>use3D()?W3D.hexDist(x,y,W0().x,W0().y):Math.abs(x-W0().x)+Math.abs(y-W0().y);
function forgeB(){return P&&P.adv?(P.adv.forge||0)*2:0}

/* ---------- preços do mercado (mudam por vila e por dia) ---------- */
function mprice(z,b,d=dayN()){if(b===z.b)return 6+(hsh(z.x,z.y,d)%3);const f=.75+(hsh(z.x*31+BKEYS.indexOf(b),z.y,d)%90)/100;return Math.round(12*f)}
const msell=(z,b)=>Math.max(1,Math.round(mprice(z,b)*.8));
/* câmbio: quantas moedas vale 1 diamante hoje */
function fxRate(d=dayN()){return Math.round(26+7*Math.sin(d/2.3)+4*Math.sin(d/5.1)+(hsh(d,1,5)%5)-2)}
const fxBuy=()=>fxRate()+3,fxSell=()=>fxRate()-3;
function fxChart(){const d=dayN(),v=[];for(let i=13;i>=0;i--)v.push(fxRate(d-i));const mn=Math.min(...v)-2,mx=Math.max(...v)+2,W=280,H=70;
 const pts=v.map((y,i)=>`${(i/13*W).toFixed(1)},${(H-(y-mn)/(mx-mn)*H).toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 ${W} ${H+14}" class="fxc" role="img" aria-label="Valor do diamante nos últimos 14 dias"><polyline points="${pts}" fill="none" stroke="#5c4bc4" stroke-width="3" stroke-linejoin="round"/>${v.map((y,i)=>i===13?`<circle cx="${W}" cy="${(H-(y-mn)/(mx-mn)*H).toFixed(1)}" r="5" fill="#f59f00"/>`:'').join('')}<text x="0" y="${H+12}" font-size="10" fill="#777">há 14 dias</text><text x="${W}" y="${H+12}" font-size="10" fill="#777" text-anchor="end">hoje: ${v[13]} 🪙</text></svg>`}

/* ---------- missões do quadro ---------- */
const RUINS=[['Ruína Antiga','🏛️'],['Torre Esquecida','🗼'],['Fonte Mágica','⛲'],['Árvore Sábia','🌳'],['Pedra das Estrelas','🌠'],['Ninho do Grifo','🪺'],['Gruta Brilhante','💠']];
function qOffers(z){
 const d=dayN(),out=[];const w=W0();
 for(let i=0;i<3;i++){
  const h=hsh(z.x+i*17,z.y-i*13,d),t=['hunt','exp','dlv','boss','col'][h%5],id=`${z.k}|${d}|${i}`,lvl=Math.max(1,z.dist);
  const rw={c:25+lvl*3+(h%10),xp:30+lvl*5,g:h%4===0?1:0};
  if(t==='hunt'){const b=BKEYS[(h>>>5)%9],g=3+(h>>>9)%3;out.push({id,t,b,g,n:0,rw,nm:`Derrote ${g} monstros em ${BIO[b].nm}`,ic:'⚔️'})}
  else if(t==='exp'){const nb=W3D.NB?W3D.NB[(h>>>5)%6]:[[1,0],[0,1],[-1,0],[0,-1]][(h>>>5)%4],r=3+(h>>>9)%4,[rn,ri]=RUINS[(h>>>12)%RUINS.length];
   const x=z.x+nb[0]*r+((h>>>15)%3)-1,y=z.y+nb[1]*r;out.push({id,t,x,y,rw,nm:`Explore: ${rn}`,ic:ri,mk:ri})}
  else if(t==='dlv'){const b=BKEYS[(h>>>5)%9],g=2+(h>>>9)%3,cs=w.cities.filter(k=>k!==z.k),to=cs.length?cs[(h>>>11)%cs.length]:null;if(!to){out.push({id,t:'col',b,g:g+2,n:0,rw,nm:`Junte ${matT(b,g+2)}`,ic:MAT[b][0]});continue}
   const [tx,ty]=to.split(',').map(Number);rw.c+=g*8;out.push({id,t,b,g,to,x:tx,y:ty,rw,nm:`Entregue ${matT(b,g)} na ${cityName(zone(tx,ty))}`,ic:'📦',mk:'📦'})}
  else if(t==='boss'){let best=null;for(let r=2;r<=9&&!best;r++)for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){const zz=zone(z.x+a,z.y+c);if(zz.type==='dungeon'&&!won(zz.k)&&(!best||Math.abs(a)+Math.abs(c)<Math.abs(best.x-z.x)+Math.abs(best.y-z.y)))best=zz}
   if(!best){out.push({id,t:'hunt',b:z.b,g:4,n:0,rw,nm:`Derrote 4 monstros em ${BIO[z.b].nm}`,ic:'⚔️'});continue}
   rw.c+=40;rw.g=2;rw.chest=1;out.push({id,t,x:best.x,y:best.y,k:best.k,rw,nm:`Vença o chefão da masmorra (${best.k})`,ic:'🐉',mk:'⚔️'})}
  else{const b=BKEYS[(h>>>5)%9],g=4+(h>>>9)%3;out.push({id,t,b,g,n:0,rw,nm:`Junte ${matT(b,g)}`,ic:MAT[b][0]})}
 }
 return out;
}
const qProg=q=>q.t==='hunt'?`${q.n}/${q.g}`:q.t==='col'||q.t==='dlv'?`${Math.min(q.g,A0().mats[q.b]||0)}/${q.g}`:(q.x!=null?`📍 ${hx(q.x,q.y)} passos`:'');
const qPct=q=>q.t==='hunt'?q.n/q.g:q.t==='col'||q.t==='dlv'?Math.min(1,(A0().mats[q.b]||0)/q.g):0;
function qReward(q){const a=A0();a.q=a.q.filter(x=>x!==q);a.done++;
 if(q.t==='col'){a.mats[q.b]=Math.max(0,(a.mats[q.b]||0)-q.g)}
 P.coins+=q.rw.c;P.gems+=q.rw.g||0;if(q.rw.chest)P.chests++;const up=addXP(q.rw.xp);
 logEv('alice','Missão do quadro: '+q.nm);sfx.win();confetti(60);
 toast(`📜 Missão completa: ${q.nm}! +${q.rw.c} 🪙 +${q.rw.xp} XP${q.rw.g?` +${q.rw.g} 💎`:''}${q.rw.chest?' +🎁':''}${up?` · Nível ${P.lvl}!`:''}`);
 say('Missão completa! Muito bem, Alice!');return true}
function questMarks(){return A0().q.filter(q=>q.x!=null).map(q=>[q.x,q.y,q.mk||'❗'])}
function questCard(){const a=A0();if(!a.q.length)return `<div class="card qtrk"><h3>📜 Missões do quadro</h3><p class="small mute">Entre numa vila 🏘️ ou na Capital 🏰 e pegue missões no quadro de avisos!</p></div>`;
 return `<div class="card qtrk"><h3>📜 Missões do quadro <span class="mute small">(${a.q.length}/3)</span></h3>${a.q.map(q=>`<div class="mrow"><span>${q.ic} ${esc(q.nm)}</span><span class="t"><i style="width:${qPct(q)*100}%"></i></span><b>${qProg(q)}</b></div>`).join('')}</div>`}
/* chamado quando a heroína chega num hexágono: devolve true se alguma missão terminou */
function advArrive(z){const a=A0();let ch=false;
 for(const q of [...a.q]){
  if(q.t==='exp'&&q.x===z.x&&q.y===z.y){ch=qReward(q)}
  if(q.t==='dlv'&&q.to===z.k){if((a.mats[q.b]||0)>=q.g){a.mats[q.b]-=q.g;ch=qReward(q)}else toast(`📦 Faltam materiais: precisa de ${matT(q.b,q.g)}`)}
 }
 if(ch)save();return ch}
/* chamado ao vencer: dá materiais e conta as missões; devolve html para o quadro de vitória */
function advWin(z,b){const a=A0(),n=b.boss?3:1+(Math.random()<.45?1:0)+(b.errors===0?1:0);a.mats[z.b]=(a.mats[z.b]||0)+n;
 const lines=[`<p class="matdrop">${MAT[z.b][0]} +${n} ${MAT[z.b][1]} <span class="small mute">(venda no mercado de outra vila!)</span></p>`];
 for(const q of [...a.q]){if(q.t==='hunt'&&q.b===z.b){q.n++;if(q.n>=q.g){qReward(q);lines.push(`<p class="lvlup">📜 ${esc(q.nm)} ✅</p>`)}}
  if(q.t==='boss'&&q.k===z.k){qReward(q);lines.push(`<p class="lvlup">📜 ${esc(q.nm)} ✅</p>`)}
  if(q.t==='col'&&(a.mats[q.b]||0)>=q.g){qReward(q);lines.push(`<p class="lvlup">📜 ${esc(q.nm)} ✅</p>`)}}
 return lines.join('')}

/* ---------- vila: quadro, mercado, câmbio e forja ---------- */
function cityAdv(z){const a=A0(),offers=qOffers(z).filter(q=>!a.taken[q.id]);
 const mk=BKEYS.map(b=>({b,p:mprice(z,b),s:msell(z,b),h:a.mats[b]||0}));
 const cheap=mk.reduce((x,y)=>y.p<x.p?y:x),dear=mk.filter(m=>m.h>0).sort((x,y)=>y.s-x.s)[0];
 const fc=forgeCost();
 return `<div class="card"><h3>📜 Quadro de missões <span class="mute small">(novas todo dia · máximo 3 ativas)</span></h3><div class="qboard">${offers.map(q=>`<div class="qoff"><span class="qi">${q.ic}</span><b>${esc(q.nm)}</b><span class="small">🎁 ${q.rw.c} 🪙 · ${q.rw.xp} XP${q.rw.g?` · ${q.rw.g} 💎`:''}${q.rw.chest?' · 🎁 baú':''}</span><button class="leaf" data-act="qtake" data-v="${q.id}" ${a.q.length>=3?'disabled':''}>Aceitar</button></div>`).join('')||'<p class="mute">Você já pegou todas as missões daqui hoje. Volte amanhã!</p>'}</div>
  ${a.q.length?`<div class="small">Ativas: ${a.q.map(q=>`${q.ic} ${esc(q.nm)} <button class="mini" data-act="qdrop" data-v="${q.id}">✖</button>`).join(' · ')}</div>`:''}</div>
 <div class="card"><h3>⚖️ Mercado de materiais <span class="mute small">(preços mudam por vila e por dia)</span></h3>
  <p class="small tipm">💡 <b>Compre barato, venda caro!</b> Aqui ${matT(cheap.b)} está baratinho (${cheap.p} 🪙).${dear?` Cada ${MAT[dear.b][1]} sua vale ${dear.s} 🪙 aqui.`:''} O que é da região é sempre mais barato.</p>
  <div class="mkt">${mk.map(m=>`<div class="mi ${m.b===z.b?'loc':''}"><span class="me">${MAT[m.b][0]}</span><b>${MAT[m.b][1]}</b><span class="small">Você tem ${m.h}</span><div class="row"><button class="sun" data-act="mbuy" data-v="${m.b}" ${P.coins<m.p?'disabled':''}>Comprar ${m.p}</button><button class="leaf" data-act="msell" data-v="${m.b}" ${m.h<1?'disabled':''}>Vender ${m.s}</button></div></div>`).join('')}</div>
  <p class="small mute">Lucro com trocas até agora: <b>${a.profit} 🪙</b> · ${a.trades} trocas</p></div>
 <div class="card"><h3>💱 Casa de câmbio</h3><div class="fxw"><div>${fxChart()}</div><div><p>Hoje 1 💎 vale <b>${fxRate()} 🪙</b></p>
  <div class="row"><button class="sun" data-act="fxbuy" ${P.coins<fxBuy()?'disabled':''}>Comprar 1 💎 por ${fxBuy()} 🪙</button><button class="leaf" data-act="fxsell" ${P.gems<1?'disabled':''}>Vender 1 💎 por ${fxSell()} 🪙</button></div>
  <p class="small mute">A casa de câmbio cobra uma diferença (3 🪙) para comprar e vender: é assim que ela ganha dinheiro. Compre quando o preço estiver baixo! 📉📈</p></div></div></div>
 <div class="card"><h3>⚒️ Forja da ferreira <span class="mute small">(nível ${a.forge}/20 · +${forgeB()} de poder)</span></h3>
  ${a.forge>=20?'<p>Sua forja está no máximo! ✨</p>':`<p>Melhorar para o nível ${a.forge+1}: ${fc.m.map(([b,n])=>`${matT(b,n)} <span class="small mute">(tem ${a.mats[b]||0})</span>`).join(' + ')} + ${fc.c} 🪙</p><button class="sun" data-act="forge" ${forgeOk()?'':'disabled'}>⚒️ Forjar (+2 de poder)</button>`}</div>`}
function forgeCost(){const L=A0().forge,h=hsh(L,7,9),b1=BKEYS[h%9],b2=BKEYS[(h>>>4)%9]===b1?BKEYS[(h%9+4)%9]:BKEYS[(h>>>4)%9];return{c:30*(L+1),m:[[b1,2+L],[b2,1+Math.ceil(L/2)]]}}
function forgeOk(){const a=A0(),f=forgeCost();return P.coins>=f.c&&f.m.every(([b,n])=>(a.mats[b]||0)>=n)}
const curCity=()=>{const w=W0();return zone(w.x,w.y)};
Object.assign(ACT,{
 qtake:v=>{const a=A0();if(a.q.length>=3)return;const z=curCity(),q=qOffers(z).find(x=>x.id===v);if(!q)return;a.taken[v]=1;a.q.push(q);sfx.coin();save();toast(`📜 Missão aceita: ${q.nm}`);say('Missão aceita! '+q.nm);renderCity(z)},
 qdrop:v=>{const a=A0();a.q=a.q.filter(q=>q.id!==v);save();renderCity(curCity())},
 mbuy:b=>{const z=curCity(),p=mprice(z,b),a=A0();if(P.coins<p)return;P.coins-=p;a.mats[b]=(a.mats[b]||0)+1;a.trades++;a.cost=a.cost||{};a.cost[b]=(a.cost[b]||0)+p;sfx.coin();save();renderCity(z)},
 msell:b=>{const z=curCity(),s=msell(z,b),a=A0();if(!(a.mats[b]>0))return;a.mats[b]--;P.coins+=s;a.trades++;const avg=a.cost&&a.cost[b]?Math.min(a.cost[b],Math.round(a.cost[b]/((a.mats[b]||0)+1))):0;if(a.cost&&a.cost[b])a.cost[b]=Math.max(0,a.cost[b]-avg);const lucro=s-avg;a.profit+=lucro;if(lucro>3)toast(`📈 Lucro de ${lucro} 🪙! Comprou barato e vendeu caro!`);sfx.coin();mission('save',0);save();renderCity(z)},
 fxbuy:()=>{const c=fxBuy();if(P.coins<c)return;P.coins-=c;P.gems++;A0().fxb.push(fxRate());sfx.coin();save();toast(`💱 Comprou 1 💎 por ${c} 🪙`);renderCity(curCity())},
 fxsell:()=>{if(P.gems<1)return;const s=fxSell(),a=A0();P.gems--;P.coins+=s;const pb=a.fxb.shift();if(pb!=null){const l=s-(pb+3);toast(l>0?`📈 Vendeu com lucro de ${l} 🪙!`:l<0?`📉 Vendeu com prejuízo de ${-l} 🪙. Espere o preço subir!`:'Vendeu pelo mesmo preço.')}sfx.coin();save();renderCity(curCity())},
 forge:()=>{if(!forgeOk())return;const a=A0(),f=forgeCost();P.coins-=f.c;for(const [b,n] of f.m)a.mats[b]-=n;a.forge++;sfx.lvl();confetti(50);save();toast(`⚒️ Forja nível ${a.forge}! Poder +2`);say('Sua forja ficou mais forte!');renderCity(curCity())},
 zoom:v=>{if(MV)MV.setZoom(MV.zoom*(+v>0?1.2:.83))},
 rot:v=>{if(MV)MV.rotate(+v*.6)},
 matbag:()=>{const a=A0();modal(`<h2 class="mh">🎒 Materiais</h2><div class="mkt">${BKEYS.map(b=>`<div class="mi"><span class="me">${MAT[b][0]}</span><b>${MAT[b][1]}</b><span>${a.mats[b]||0}</span><span class="small mute">${BIO[b].nm}</span></div>`).join('')}</div><p class="small">Ganhe materiais vencendo monstros. Venda no mercado das vilas, use na forja ou entregue em missões.</p><div class="row"><button data-act="close2">Fechar</button></div>`)}
});

/* ---------- MAPA 3D ---------- */
function hereBtn(z){return z.type==='capital'||z.type==='city'?'🏰 Entrar':'⚔️ Treinar'}
function mapHud(){const w=W0(),z=zone(w.x,w.y),el=$('#w3loc');if(el)el.innerHTML=`📍 <b>${BIO[z.b].ic} ${BIO[z.b].nm}</b> · Nível ${z.f}`;const h=$('#w3here');if(h)h.textContent=hereBtn(z);
 const c=$('#w3chest');if(c)c.hidden=!(P.chests>0);const q=$('#w3q');if(q)q.innerHTML=questCard().replace(/^<div class="card qtrk">|<\/div>$/g,'');const t=$('.coins');if(t)t.textContent=P.coins}
function renderMap3D(){
 if(need3D(renderMap))return;
 ensureMissions&&ensureMissions();
 const w=W0(),z=zone(w.x,w.y),dg=nearest('dungeon');reveal(w.x,w.y);
 app.innerHTML=topA()+`<div class="w3wrap"><div id="w3" class="w3"></div>
 <div class="w3hud tl" id="w3loc"></div>
 <div class="w3hud tr"><button data-act="zoom" data-v="-1" aria-label="aproximar">➕</button><button data-act="zoom" data-v="1" aria-label="afastar">➖</button><button data-act="rot" data-v="1" aria-label="girar">🔄</button></div>
 <div class="w3hud bl"><button class="sun" id="w3here" data-act="here">${hereBtn(z)}</button><button data-act="tp" data-v="0,0">🌀 Capital</button>${w.cities.length>1?`<button data-act="portals">🌀 Portais</button>`:''}<button data-act="matbag">🎒</button><button id="w3chest" class="chestb" data-act="chest" ${P.chests>0?'':'hidden'}>🎁 ${P.chests}</button></div>
 <div class="w3tip">👆 Toque num hexágono para andar · arraste para girar</div></div>
 <div class="mapgrid">
  <div class="card mis"><h3>🎯 Missões de hoje</h3>${P.mis.list.map(m=>`<div class="mrow ${m.done?'done':''}"><span>${m.done?'✅':'⬜'} ${esc(m.nm)}</span><span class="t"><i style="width:${m.n/m.g*100}%"></i></span><b>${m.n}/${m.g}</b></div>`).join('')}</div>
  <div class="card qtrk" id="w3q"></div>
  <div class="card side2"><p class="small">🗺️ ${Object.keys(w.won).length} terras conquistadas · 🧭 mais longe: ${w.maxD} · ⚒️ forja ${A0().forge}</p>${dg?`<p class="small">🐉 Masmorra mais perto: ${dirTxt(dg)}</p>`:''}<p class="cloud" id="cloud">${cloudTxt()}</p></div>
 </div>`+navA('map');
 mapHud();
 MV=W3D.world($('#w3'),{pos:[w.x,w.y],hero:P.hero,zone,seen:k=>!!W0().seen[k],won:k=>!!won(k),monster:monOf,radius:innerWidth<640?4:5,marks:questMarks(),onTap:tapHex});
}
function tapHex(x,y){const w=W0();if(x===w.x&&y===w.y)return;pathT=[x,y];stepToward()}
function stepToward(){if(!pathT||moving||cur!==renderMap)return;const w=W0(),[tx,ty]=pathT;if(w.x===tx&&w.y===ty){pathT=null;return}
 let best=null,bd=1e9;for(const [a,b] of W3D.NB){const d=W3D.hexDist(w.x+a,w.y+b,tx,ty);if(d<bd){bd=d;best=[w.x+a,w.y+b]}}walk3D(best[0],best[1])}
function walk3D(x,y){if(moving||!MV)return;const w=W0();if(W3D.hexDist(x,y,w.x,w.y)!==1)return;moving=true;sfx.pop();
 MV.walkTo(x,y,()=>{moving=false;arrive(x,y)})}
