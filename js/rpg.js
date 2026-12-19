'use strict';
/* Motor de sprites RPG (camadas LPC + troca de cores + animação) */
const RPG={W:832,H:576,data:null,img:{},sheets:{},spr:{},ready:null};
RPG.ready=fetch('assets/rpg/rpg.json').then(r=>r.json()).then(d=>{RPG.data=d}).catch(e=>console.warn('rpg',e));
const SANIM={
 up:{y:0,n:9,s:64,fps:10,from:1},left:{y:64,n:9,s:64,fps:10,from:1},down:{y:128,n:9,s:64,fps:10,from:1},right:{y:192,n:9,s:64,fps:10,from:1},
 idle:{y:192,n:1,s:64,fps:1},front:{y:128,n:1,s:64,fps:1},
 cast:{y:256,n:7,s:64,fps:12,once:1},shoot:{y:320,n:13,s:64,fps:20,once:1},hurt:{y:384,n:6,s:64,fps:12,once:1,hold:1},slash:{y:448,n:6,s:128,fps:14,once:1}
};
function rpgLoad(f){return RPG.img[f]||(RPG.img[f]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src='assets/rpg/'+f}))}
const hex2=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
function recolor(img,mat,base,to){
 const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);
 const P=RPG.data.pal[mat];if(!P||!to)return c;
 const bn=(base||RPG.data.base[mat]).split('.').pop(),src=P[bn],dst=P[to];if(!src||!dst||bn===to)return c;
 const S=src.map(hex2),D=dst.map(hex2),n=Math.min(S.length,D.length);
 const id=x.getImageData(0,0,c.width,c.height),d=id.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2];
  for(let k=0;k<n;k++){const s=S[k];if(Math.abs(s[0]-r)<4&&Math.abs(s[1]-g)<4&&Math.abs(s[2]-b)<4){d[i]=D[k][0];d[i+1]=D[k][1];d[i+2]=D[k][2];break}}}
 x.putImageData(id,0,0);return c;
}
/* parts: [[itemId, cor]] -> folha completa (canvas) */
function rpgSheet(parts){
 const key=JSON.stringify(parts);
 if(RPG.sheets[key])return RPG.sheets[key];
 return RPG.sheets[key]=RPG.ready.then(async()=>{
  const ls=[];
  for(const [id,col] of parts){const it=RPG.data&&RPG.data.cat[id];if(!it)continue;
   for(const l of it.L){const im=await rpgLoad(l.f);if(im)ls.push({z:l.z,im,mat:it.mat,base:it.base,col})}}
  ls.sort((a,b)=>a.z-b.z);
  const c=document.createElement('canvas');c.width=RPG.W;c.height=RPG.H;const x=c.getContext('2d');
  for(const l of ls)x.drawImage(l.mat&&l.col?recolor(l.im,l.mat,l.base,l.col):l.im,0,0);
  RPG.sheets[key]=c;return c;
 });
}
/* <canvas data-spr> animado */
let sprN=0;
function spr(parts,o={}){
 const id='s'+(++sprN);RPG.spr[id]={parts,anim:o.anim||'idle',base:o.anim||'idle',t0:performance.now(),flip:!!o.flip,sheet:null};
 const r=rpgSheet(parts);if(r instanceof HTMLCanvasElement)RPG.spr[id].sheet=r;else r.then(s=>{if(RPG.spr[id])RPG.spr[id].sheet=s});
 return `<canvas class="spr ${o.cls||''}" data-spr="${id}" width="128" height="128"></canvas>`;
}
function sprPlay(el,anim,then){
 const c=typeof el==='string'?document.querySelector(el):el;if(!c)return;const s=RPG.spr[c.dataset.spr];if(!s)return;
 s.anim=anim;s.t0=performance.now();s.then=then;
}
function sprSet(el,anim){const c=typeof el==='string'?document.querySelector(el):el;if(!c)return;const s=RPG.spr[c.dataset.spr];if(s){s.base=anim;s.anim=anim;s.t0=performance.now()}}
function sprDraw(c,s,now){
 const x=c.getContext('2d');x.clearRect(0,0,128,128);if(!s.sheet)return;
 const A=SANIM[s.anim]||SANIM.idle;let f=Math.floor((now-s.t0)/1000*A.fps);
 if(A.once&&f>=A.n){if(A.hold&&f<A.n+6)f=A.n-1;else{const t=s.then;s.anim=s.base;s.t0=now;s.then=null;if(t)t();f=0;return sprDraw(c,s,now)}}
 const n=A.n-(A.from||0);f=(A.from||0)+(A.n>1?f%(A.once?A.n:n):0);if(A.once)f=Math.min(f,A.n-1);
 x.imageSmoothingEnabled=false;x.save();if(s.flip){x.translate(128,0);x.scale(-1,1)}
 if(A.s===128)x.drawImage(s.sheet,f*128,A.y,128,128,0,0,128,128);
 else x.drawImage(s.sheet,f*64,A.y,64,64,32,32,64,64);
 x.restore();
}
(function loop(now){
 const live=new Set();
 document.querySelectorAll('canvas[data-spr]').forEach(c=>{const s=RPG.spr[c.dataset.spr];if(s){live.add(c.dataset.spr);sprDraw(c,s,now)}});
 if(sprN%50===0)for(const k in RPG.spr)if(!live.has(k)&&RPG.spr[k].sheet)delete RPG.spr[k];
 requestAnimationFrame(loop);
})(performance.now());
/* retrato estático (para listas grandes) */
function sprImg(parts,anim='front',cls=''){
 const id='p'+(++sprN);
 rpgSheet(parts) instanceof HTMLCanvasElement?0:0;
 Promise.resolve(rpgSheet(parts)).then(sh=>{const c=document.getElementById(id);if(!c||!sh)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const A=SANIM[anim];x.drawImage(sh,0,A.y,64,64,0,0,64,64)});
 return `<canvas id="${id}" class="spri ${cls}" width="64" height="64"></canvas>`;
}
