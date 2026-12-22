'use strict';
/* v5.1 · Arte 2D (pack desenhado) no lugar dos bonecos 3D nos retratos */
const PACK='assets/pack/';
const HEROART={borboleta:'alice_borboleta',unicornio:'alice_unicornia',humana:'alice_humana',elfa:'alice_elfa',fada:'alice_fada'};
const artHero=h=>PACK+(HEROART[h&&h.race]||'alice_borboleta')+'.png';
const PETART={coelho:'coelhinho',gato:'gatinho',lobo:'lobinho',fenix:'fenix',dragao:'dragaozinho',unicornio:'unicornio',borbo:'borboleta'};
const STG=['filhote','jovem','lendario'];
const petArt=(k,s)=>`${PACK}pet_${k}_0${s+1}_${STG[s]}.png`;
const moodArt=i=>PACK+['davi','davi_triste','davi_bravinho','davi_com_sono'][i]+'.png';
let ART3D=false;
(function(){
 const hp=window.heroPic;window.heroPic=function(h,eq,cls,full){if(/\bgi\b/.test(cls||''))return hp(h,eq,cls,full);return `<img class="${cls||''} artimg" src="${artHero(h)}" alt="">`};
 const hb=window.heroBig;window.heroBig=function(h,eq,cls,id){
  if(!ART3D)return `<div class="heroartw"><img class="heroart" src="${artHero(h)}" alt=""><button class="art3b" data-act="art3d">🎒 Ver equipamentos (3D)</button></div>`;
  return hb(h,eq,cls,id)+'<button class="art3b" data-act="art3d">🖼️ Ver a arte</button>'};
 const ph=window.petHtml;window.petHtml=function(p,cls=''){const f=PETART[p.sp];if(!f)return ph(p,cls);const s=petStage(p);return `<span class="pet art ${cls}"><img src="${petArt(f,s)}" alt="${esc(p.nm)}"></span>`};
 const ms=window.mountStage;window.mountStage=function(){if(!ART3D)return;return ms.apply(null,arguments)};
})();
window.bipSVG=()=>`<img class="bipimg" src="${PACK}bip.png" alt="Bip">`;
Object.assign(ACT,{art3d:()=>{ART3D=!ART3D;renderHero()}});
