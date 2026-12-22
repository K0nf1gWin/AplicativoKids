'use strict';
/* =========================================================
   W3D: gráficos 3D do modo da Alice (three.js)
   Modelos: KayKit (Kay Lousberg, CC0). Um único WebGLRenderer é
   reaproveitado entre o mundo, as batalhas e a vitrine da heroína.
   Se o aparelho não tiver WebGL, W3D.ok = false e o jogo usa os
   bonecos 2D antigos.
   ========================================================= */
const W3D=(()=>{
 const hasGL=(()=>{try{const c=document.createElement('canvas');return !!(window.THREE&&window.T3X&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}})();
 if(!hasGL)return{ok:false,ready:()=>Promise.resolve(false)};
 const T=THREE,{GLTFLoader,SkeletonUtils,MeshoptDecoder}=T3X;
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
 const FILES={hero:'hero.glb',mage:'mage.glb',knight:'knight.glb',minion:'sk_minion.glb',warrior:'sk_warrior.glb',smage:'sk_mage.glb',srogue:'sk_rogue.glb',world:'world.glb'};
 const G={},WM={};let loading=null,HEX=null;
 const clips={};
 /* ---------- materiais: Lambert é mais leve no celular ---------- */
 const lam=new Map();
 function toLambert(m){if(lam.has(m))return lam.get(m);const n=new T.MeshLambertMaterial({map:m.map||null,color:m.color?m.color.clone():0xffffff,transparent:m.transparent,opacity:m.opacity,side:m.side,alphaTest:m.alphaTest});n.name=m.name;lam.set(m,n);return n}
 function lambertize(root){root.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(toLambert):toLambert(o.material);o.castShadow=true;o.receiveShadow=true;o.frustumCulled=!o.isSkinnedMesh}})}
 function ready(){
  if(loading)return loading;
  const glb=f=>fetch('assets/3d/'+f).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Uint32Array(b,0,1)[0]===0x46546C67?b:Promise.reject())
   .catch(()=>fetch('assets/3d/'+f.replace('.glb','.b64.txt')).then(r=>r.text()).then(t=>{const s=atob(t.trim()),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}));
  loading=Promise.all(Object.entries(FILES).map(([k,f])=>glb(f).then(b=>loader.parseAsync(b,'')).then(g=>{G[k]=g}))).then(()=>{
   for(const k in G)lambertize(G[k].scene);
   for(const a of G.hero.animations)clips[a.name]=a;
   for(const c of [...G.world.scene.children])WM[c.name]=c;
   const bb=new T.Box3().setFromObject(WM.hex_grass),sz=bb.getSize(new T.Vector3());
   HEX={w:sz.x,d:sz.z,h:bb.max.y,pointy:sz.z>sz.x};HEX.s=HEX.pointy?sz.z/2:sz.x/2;
   return true}).catch(e=>{console.warn('3D falhou',e);api.ok=false;return false});
  return loading;
 }
 /* ---------- troca de cor no shader (cabelo, pele, roupa, metal) ---------- */
 const RC_GLSL=`uniform vec4 rcA[4];uniform vec4 rcB[4];uniform vec3 rcC[4];uniform int rcN;
 vec3 rc_rgb2hsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);float e=1.0e-10;return vec3(abs(q.z+(q.w-q.y)/(6.*d+e)),d/(q.x+e),q.x);}
 vec3 rc_hsv2rgb(vec3 c){vec4 K=vec4(1.,2./3.,1./3.,3.);vec3 p=abs(fract(c.xxx+K.xyz)*6.-K.www);return c.z*mix(K.xxx,clamp(p-K.xxx,0.,1.),c.y);}`;
 const RC_APPLY=`#include <map_fragment>
 { vec3 sc=pow(max(diffuseColor.rgb,vec3(0.)),vec3(1./2.2)); vec3 hsv=rc_rgb2hsv(sc);
   for(int i=0;i<4;i++){ if(i>=rcN) break; float dh=abs(hsv.x-rcA[i].x); dh=min(dh,1.-dh);
     if((rcA[i].y>=.5||dh<rcA[i].y)&&hsv.y>=rcA[i].z&&hsv.y<=rcA[i].w&&hsv.z>=rcB[i].x&&hsv.z<=rcB[i].y){
       vec3 t=rc_rgb2hsv(rcC[i]); float v=clamp(hsv.z*t.z/max(rcB[i].z,.05),0.,1.);
       sc=rc_hsv2rgb(vec3(t.x,t.y*(rcB[i].w>0.?1.:min(1.,hsv.y/.5)),v)); break; } }
   diffuseColor.rgb=pow(sc,vec3(2.2)); }`;
 // regras: [hue origem 0-1, faixa, sat mín, sat máx, val mín, val máx, val de referência]
 const RULE={
  rogueCloth:[.42,.06,.4,1,0,1,.5],mageCloth:[.68,.07,.25,1,0,.6,.32],metal:[.55,.1,0,.2,.2,1,.82],knightCape:[.0,.03,.4,1,.5,1,.95],
  hair:[.04,.035,.45,.8,.3,.82,.62],skin:[.065,.035,.18,.52,.84,1,.96],bone:[.1,.5,0,.25,.5,1,.85],grass:[.22,.13,.2,1,.15,1,.62]};
 const rcCache=new Map();
 function rcMat(base,rules){ // rules: [[RULEname,hexColor,flat?],...]
  const key=base.uuid+JSON.stringify(rules);if(rcCache.has(key))return rcCache.get(key);
  const m=base.clone();const A=[],B=[],C=[];
  for(const [rn,col,flat] of rules.slice(0,4)){const r=RULE[rn];A.push(new T.Vector4(r[0],r[1],r[2],r[3]));B.push(new T.Vector4(r[4],r[5],r[6],flat?1:0));const c=new T.Color(col);C.push(new T.Vector3(...c.toArray().map(x=>Math.pow(x,1/2.2))))}
  while(A.length<4){A.push(new T.Vector4());B.push(new T.Vector4());C.push(new T.Vector3())}
  m.onBeforeCompile=s=>{s.uniforms.rcA={value:A};s.uniforms.rcB={value:B};s.uniforms.rcC={value:C};s.uniforms.rcN={value:rules.length};
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+RC_GLSL).replace('#include <map_fragment>',RC_APPLY)};
  m.customProgramCacheKey=()=>'rc';rcCache.set(key,m);return m;
 }
 // as cores chegam em sRGB (#hex); THREE.Color converte para linear, então desfazemos acima com pow
 function setRC(obj,rules){obj.traverse(o=>{if(o.isMesh)o.material=rcMat(o.material,rules)})}
 /* ---------- cores ---------- */
 const COL={red:'#e04848',blue:'#3f7fe0',purple:'#9b59d0',black:'#3a3a48',white:'#f4f2ee',forest:'#2f9a55',pink:'#f28cc0',teal:'#22a6a6',yellow:'#f2c84b',navy:'#2b3f7a',maroon:'#9a2a44',lavender:'#b9a2f0',brown:'#8a5a3a',leather:'#9a6a3a',orange:'#f08a30',sky:'#7cc4ff',
  iron:'#9aa2aa',copper:'#c8754a',bronze:'#c8904a',steel:'#c8d2dc',silver:'#eef2f7',gold:'#f2c440'};
 const SKIN={light:'#f9d5ba',amber:'#fdd082',olive:'#d38b59',taupe:'#c08a6b',bronze:'#b76e45',brown:'#8a4f2e',black:'#5a3524',lavender:'#c9b3f5',pale_green:'#b6e3a8',blue:'#7fb7f0',green:'#6fbf5a',bright_green:'#8fe36a',dark_green:'#3f7d3a',fur_brown:'#9a6b44',fur_black:'#4a4242',fur_copper:'#c56c32',fur_gold:'#e3b347',fur_grey:'#a5a5a5',fur_tan:'#d2b48c',fur_white:'#f2efe8'};
 const HAIR={gold:'#f2c14e',blonde:'#f3d27a',platinum:'#efe6d2',strawberry:'#e8a07a',redhead:'#c8502e',carrot:'#e8762e',chestnut:'#7c4a2d',light_brown:'#9c6b43',dark_brown:'#5a3a26',black:'#2a2326',raven:'#1c2133',pink:'#f59ac8',rose:'#e0617f',purple:'#9b59d0',violet:'#7a4fe0',blue:'#3f8fe0',navy:'#2b3f7a',green:'#3fa35a',white:'#f4f4f4'};
 const ROBE={robe:'purple',robe_blue:'blue',robe_red:'red',robe_white:'white',robe_black:'black',robe_brown:'brown',dress:'pink',dress_sash:'white',blouse:'white',tunic:'forest',corset:'red'};
 /* ---------- montagem da heroína ---------- */
 function spec(h,eq){
  eq=eq||h.eq||{};const s={body:'rogue',arms:'rogue',legs:'mage',cloth:COL.white,legC:COL.pink,cape:null,head:null,weapon:null,off:null,wings:null};
  const sp=id=>id?id.split(':'):[null,null];
  const [cs,cc]=sp(eq.chest),[ls,lc]=sp(eq.legs),[bs,bc]=sp(eq.back),[hs,hc]=sp(eq.head),[ws]=sp(eq.weapon),[os]=sp(eq.off);
  if(cs){if(/^robe/.test(cs)){s.body='mage';s.arms='mage';s.cloth=COL[ROBE[cs]]}
   else if(/^dress/.test(cs)){s.body='mage';s.arms='rogue';s.cloth=COL[ROBE[cs]];s.sash=cs==='dress_sash'}
   else if(/^(chain|plate|legion)$/.test(cs)){s.body='knight';s.arms='knight';s.cloth=COL[cc]||COL.steel;s.metal=1}
   else{s.body='rogue';s.arms='rogue';s.cloth=COL[cc]||COL[ROBE[cs]]||COL.white}}
  if(ls){if(/^skirt/.test(ls)){s.legs='mage';s.legC=COL[lc]||COL.pink}else if(ls==='legs_plate'){s.legs='knight';s.legC=COL[lc]||COL.steel}else{s.legs='rogue';s.legC=COL[lc]||COL.brown}}
  else s.legC=s.body==='mage'?s.cloth:COL.pink;
  if(bs){if(bs==='cape')s.cape=['rogue',COL[bc]||COL.red];else if(bs==='cape_trim')s.cape=['knight',COL[bc]||COL.red];else s.wings=bs}
  if(hs){if(hs==='hat_wizard')s.head=['hat',COL.purple];else if(hs==='hat_celestial')s.head=['hat',COL.navy];else if(hs==='tiara')s.head=['tiara'];else if(hs==='crown')s.head=['crown'];else s.head=['helm',COL[hc]||COL.steel]}
  if(ws){if(ws==='wand')s.weapon=['mage','1H_Wand'];else if(/^staff/.test(ws))s.weapon=['mage','2H_Staff',{staff_crystal:'#7cd7ff',staff_crystal_p:'#c88cff',staff_gnarled:'#7fcf5a',staff_diamond:'#ffffff'}[ws]];
   else if(/sword|saber/.test(ws))s.weapon=['knight','1H_Sword',ws==='sword_gold'?COL.gold:ws==='glowsword'?'#9ef0ff':null];else if(/bow/.test(ws))s.weapon=['hero',ws==='bow_great'?'2H_Crossbow':'1H_Crossbow']}
  if(os)s.off=['knight',os==='shield_crusader'?'Badge_Shield':'Round_Shield'];
  s.skin=SKIN[h.skin]||SKIN.light;s.hair=HAIR[h.hairC]||HAIR.chestnut;s.style=h.hair||'hair_long';s.race=h.race||'humana';
  return s;
 }
 const SRC=()=>({hero:G.hero.scene,rogue:G.hero.scene,mage:G.mage.scene,knight:G.knight.scene});
 function boneMapOf(root){const m={};root.traverse(o=>{if(o.isBone)m[o.name]=o});return m}
 function graft(srcRoot,name,dst,bones,parent){
  const src=srcRoot.getObjectByName(name);if(!src)return null;
  const out=src.clone(true);
  out.traverse(o=>{if(o.isSkinnedMesh){const bs=o.skeleton.bones.map(b=>bones[b.name]);o.bind(new T.Skeleton(bs,o.skeleton.boneInverses),o.bindMatrix)}});
  if(src.parent&&src.parent.isBone){bones[src.parent.name].add(out)}else parent.add(out);
  out.visible=true;return out;
 }
 const prim=(geo,col,emi)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:col,emissive:emi||0x000000}));m.castShadow=true;return m};
 function accessories(s,bones,heroCol){
  const head=bones.head,chest=bones.chest,hips=bones.hips;const add=(b,o)=>{b.add(o);return o};
  const hc=new T.Color(s.hair),sk=new T.Color(s.skin);
  // penteados extras (o cabelo base é o da personagem)
  const hairM=c=>prim(c,hc);
  const st=s.style;
  if(/pigtails|bunches/.test(st))for(const x of [-1,1]){const b=hairM(new T.SphereGeometry(.17,10,8));b.position.set(x*.42,.55,-.05);add(head,b);if(st==='hair_pigtails'){const t=hairM(new T.CylinderGeometry(.09,.04,.5,8));t.position.set(x*.5,.3,-.08);t.rotation.z=x*.25;add(head,t)}}
  if(/bun|princess/.test(st)&&!/bunches/.test(st)){const b=hairM(new T.SphereGeometry(.2,10,8));b.position.set(0,.95,-.2);add(head,b)}
  if(/ponytail/.test(st)){const t=hairM(new T.CylinderGeometry(.11,.05,.6,8));t.position.set(0,.55,-.42);t.rotation.x=.5;add(head,t)}
  if(/braid/.test(st))for(let i=0;i<5;i++){const b=hairM(new T.SphereGeometry(.1-i*.008,8,6));b.position.set(0,.45-i*.16,-.4-i*.02);add(head,b)}
  if(/xwavy|long|wavy|curls/.test(st)){const b=hairM(new T.CapsuleGeometry(.4,.45,6,12));b.scale.set(1,1,.45);b.position.set(0,.12,-.4);add(head,b)}
  if(/curly|afro/.test(st)){const b=hairM(new T.SphereGeometry(.55,12,10));b.scale.set(1,.85,.9);b.position.set(0,.62,-.12);add(head,b)}
  // raças
  const r=s.race;
  if(r==='elfa')for(const x of [-1,1]){const e=prim(new T.ConeGeometry(.07,.35,6),sk);e.scale.set(1.3,1.4,1.3);e.position.set(x*.62,.5,-.02);e.rotation.z=-x*1.2;add(head,e)}
  if(r==='felina'||r==='lupina')for(const x of [-1,1]){const e=prim(new T.ConeGeometry(.16,.36,4),r==='lupina'?sk:hc);e.position.set(x*.32,1.12,-.02);e.rotation.z=-x*.25;add(head,e)}
  if(r==='felina'||r==='lupina'||r==='draconiana'){const n=6,g=new T.Group();for(let i=0;i<n;i++){const b=prim(new T.SphereGeometry((r==='lupina'?.13:.08)*(1-i*.08),8,6),r==='draconiana'?sk:r==='felina'?hc:sk);b.position.set(0,-.05+Math.sin(i*.6)*.12*(r==='felina'?1:.3)+i*(r==='felina'?.06:-.02),-.25-i*.13);g.add(b)}g.name='tail';add(hips,g)}
  if(r==='draconiana'||r==='orc'){for(const x of [-1,1]){const e=prim(new T.ConeGeometry(.06,r==='orc'?.12:.3,6),r==='orc'?'#fff8e0':'#f2e6c8');if(r==='orc'){e.position.set(x*.15,.18,.33);e.rotation.x=0}else{e.position.set(x*.25,1.05,-.1);e.rotation.x=-.4;e.rotation.z=-x*.3}add(head,e)}}
  if(r==='borboleta'){
   const tex=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,a);g.addColorStop(1,b);
    x.fillStyle=g;x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#1b1020';x.lineWidth=9;x.stroke();
    x.lineWidth=4;for(let i=0;i<7;i++){const an=i/7*6.283;x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(an)*56,64+Math.sin(an)*56);x.stroke()}
    x.fillStyle='#fff';for(let i=0;i<9;i++){const an=i/9*6.283+.3;x.beginPath();x.arc(64+Math.cos(an)*47,64+Math.sin(an)*47,4,0,7);x.fill()}
    return new T.CanvasTexture(c)};
   const top=tex('#ffd23a','#ff7a00'),low=tex('#'+hc.getHexString(),'#ff7ac0'),g=new T.Group();g.name='wings';
   for(const x of [-1,1])for(const up of [1,0]){const w=new T.Mesh(new T.CircleGeometry(.5,20),new T.MeshLambertMaterial({map:up?top:low,emissiveMap:up?top:low,emissive:0xffffff,emissiveIntensity:.6,transparent:true,side:T.DoubleSide}));
    w.scale.set(up?.85:.6,up?1.2:.8,1);w.position.set(x*(up?.5:.42),up?.5:-.12,-.36);w.rotation.y=x*.5;w.rotation.z=-x*(up?.35:-.3);w.userData.side=x;g.add(w)}
   add(chest,g);
   for(const x of [-1,1]){const a=new T.Group();a.position.set(x*.15,.98,.06);a.rotation.z=-x*.5;
    const st=prim(new T.CylinderGeometry(.025,.025,.3,6),'#3b2a50');st.position.y=.15;a.add(st);const tp=prim(new T.SphereGeometry(.075,8,6),'#ff7ac0',0x661144);tp.position.y=.32;a.add(tp);add(head,a)}
  }
  if(r==='unicornio'){
   const horn=prim(new T.ConeGeometry(.075,.46,10),'#fff3b0',0x553300);horn.position.set(0,1.2,.22);horn.rotation.x=.45;add(head,horn);
   for(let i=0;i<3;i++){const ring=prim(new T.TorusGeometry(.06-i*.012,.012,5,10),'#ffb3e6');ring.position.set(0,1.1+i*.1,.2+i*.045);ring.rotation.x=Math.PI/2+.45;add(head,ring)}
   for(const x of [-1,1]){const e=prim(new T.ConeGeometry(.1,.26,5),hc);e.position.set(x*.34,1.08,-.04);e.rotation.z=-x*.35;add(head,e)}
   const g=new T.Group(),RB=['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'];
   RB.forEach((c,i)=>{const b=prim(new T.SphereGeometry(.1-i*.008,8,6),c);b.position.set(0,-.02+i*.05,-.25-i*.12);g.add(b)});g.name='tail';add(hips,g);
  }
  if(r==='fada'||s.wings||r==='draconiana'){const kind=s.wings||(r==='fada'?'pixie':'dragon');const col={pixie:'#8fe8ff',wings_monarch:'#ff9a3a',wings_feather:'#ffffff',wings_lunar:'#c8b4ff',wings_lizard:'#5aa05a',dragon:new T.Color(s.skin).multiplyScalar(.8)}[kind]||'#8fe8ff';
   const g=new T.Group();g.name='wings';for(const x of [-1,1]){const w=new T.Mesh(new T.CircleGeometry(.5,14),new T.MeshLambertMaterial({color:col,transparent:true,opacity:kind==='pixie'||kind==='wings_lunar'?.65:.95,side:T.DoubleSide,emissive:kind==='pixie'?0x225566:0}));w.scale.set(.75,1.15,1);w.position.set(x*.45,.25,-.35);w.rotation.y=x*.5;w.userData.side=x;g.add(w)}add(chest,g)}
  if(s.head&&(s.head[0]==='tiara'||s.head[0]==='crown')){const big=s.head[0]==='crown';const g=new T.Group();const gold=new T.MeshLambertMaterial({color:big?'#f2c440':'#e8eef7',emissive:big?0x332200:0x222233});
   const ring=new T.Mesh(new T.TorusGeometry(big?.36:.33,.05,6,18),gold);ring.rotation.x=Math.PI/2;g.add(ring);
   for(let i=0;i<(big?7:5);i++){const a=big?i/7*Math.PI*2:-.9+i*.45;const sp=new T.Mesh(new T.ConeGeometry(.06,big?.22:.14,5),gold);sp.position.set(Math.sin(a)*(big?.36:.33),.1,Math.cos(a)*(big?.36:.33));g.add(sp)}
   const gem=new T.Mesh(new T.OctahedronGeometry(.08),new T.MeshLambertMaterial({color:big?'#e0405a':'#ff7ac0',emissive:0x330011}));gem.position.set(0,.12,big?.37:.34);g.add(gem);g.position.set(0,big?.95:.88,0);add(head,g)}
 }
 function buildHero(h,eq){
  const s=spec(h,eq),root=SkeletonUtils.clone(G.hero.scene),bones=boneMapOf(root),S=SRC();
  const meshParent=root.getObjectByName('Rogue_Body').parent;
  // esconde tudo que é da Rogue e não vamos usar
  const keep=new Set(['Rogue_Head']);
  root.traverse(o=>{if((o.isMesh||o.isSkinnedMesh||o.type==='Object3D'||o.isGroup)&&o.name&&!o.isBone&&o!==root&&o!==meshParent&&!keep.has(o.name)&&o.parent&&(o.parent===meshParent||o.parent.isBone))o.visible=false});
  const head=root.getObjectByName('Rogue_Head');head.visible=true;setRC(head,[['hair',s.hair],['skin',s.skin]]);
  const part=(src,name,rules)=>{let o;if(src==='rogue'){o=root.getObjectByName(name);if(o)o.visible=true}else o=graft(S[src],name,root,bones,meshParent);if(o&&rules)setRC(o,rules);return o};
  const P=s.body==='rogue'?'Rogue':s.body==='mage'?'Mage':'Knight';
  const clothRule=src=>src==='rogue'?'rogueCloth':src==='mage'?'mageCloth':'metal';
  part(s.body,P+'_Body',[[clothRule(s.body),s.cloth],['skin',s.skin]]);
  const A=s.arms==='rogue'?'Rogue':s.arms==='mage'?'Mage':'Knight';
  for(const side of ['Left','Right'])part(s.arms,`${A}_Arm${side}`,[[clothRule(s.arms),s.cloth],['skin',s.skin]]);
  const L=s.legs==='rogue'?'Rogue':s.legs==='mage'?'Mage':'Knight';
  for(const side of ['Left','Right'])part(s.legs,`${L}_Leg${side}`,[[clothRule(s.legs),s.legC]]);
  if(s.cape)part(s.cape[0],s.cape[0]==='rogue'?'Rogue_Cape':'Knight_Cape',[[s.cape[0]==='rogue'?'rogueCloth':'knightCape',s.cape[1]]]);
  if(s.head&&s.head[0]==='hat')part('mage','Mage_Hat',[['mageCloth',s.head[1]]]);
  if(s.head&&s.head[0]==='helm')part('knight','Knight_Helmet',[['metal',s.head[1]]]);
  if(s.weapon){const w=part(s.weapon[0]==='hero'?'rogue':s.weapon[0],s.weapon[1]);if(w&&s.weapon[2])w.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.emissive=new T.Color(s.weapon[2]).multiplyScalar(.35)}})}
  if(s.off)part('knight',s.off[1]);
  accessories(s,bones);
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});
  return actor(root,'hero');
 }
 /* ---------- ator animado ---------- */
 function actor(root,kind){
  const mixer=new T.AnimationMixer(root);let curA=null;const wings=root.getObjectByName('wings'),tail=root.getObjectByName('tail');
  const a={root,mixer,kind,
   play(name,o={}){const c=clips[name];if(!c)return;const act=mixer.clipAction(c);if(curA===act&&!o.restart)return act;act.reset();act.setLoop(o.once?T.LoopOnce:T.LoopRepeat);act.clampWhenFinished=!!o.hold;act.timeScale=o.speed||1;
    if(curA&&curA!==act)act.crossFadeFrom(curA,o.fade??.2,false);act.play();curA=act;
    if(o.once&&o.then){const f=e=>{if(e.action===act){mixer.removeEventListener('finished',f);o.then()}};mixer.addEventListener('finished',f)}return act},
   update(dt,t){mixer.update(dt);if(wings)for(const w of wings.children)w.rotation.y=w.userData.side*(.5+Math.sin(t*9)*.35);if(tail)tail.rotation.y=Math.sin(t*3)*.3}};
  a.play('Idle');return a;
 }
 /* ---------- inimigos: geleca (fofa) e esqueletos ---------- */
 const SK_KIND=['minion','srogue','smage','warrior'];
 function buildSlime(col,scale=1){
  const g=new T.Group();const body=new T.Mesh(new T.SphereGeometry(.55,20,16),new T.MeshLambertMaterial({color:col,transparent:true,opacity:.92,emissive:new T.Color(col).multiplyScalar(.15)}));body.scale.set(1,.8,1);body.position.y=.45;body.castShadow=true;g.add(body);
  const shine=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));shine.position.set(-.2,.75,.32);g.add(shine);
  for(const x of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(.09,10,8),new T.MeshBasicMaterial({color:0x1d2340}));e.position.set(x*.17,.55,.47);g.add(e);const w=new T.Mesh(new T.SphereGeometry(.035,6,6),new T.MeshBasicMaterial({color:0xffffff}));w.position.set(x*.17+.03,.58,.55);g.add(w)}
  const m=new T.Mesh(new T.TorusGeometry(.07,.02,6,10,Math.PI),new T.MeshBasicMaterial({color:0x1d2340}));m.position.set(0,.42,.5);m.rotation.z=Math.PI;g.add(m);
  g.scale.setScalar(scale);let mode='idle',mt=0;
  const a={root:g,kind:'slime',play(n,o={}){mode=n;mt=0;if(o.then)setTimeout(o.then,600)},
   update(dt,t){mt+=dt;const sq=mode==='Death_A'?Math.max(.05,1-mt*2):1;
    if(mode==='Death_A'){body.scale.set(1+mt,.8*sq,1+mt);g.children.forEach(c=>{if(c.material)c.material.opacity=Math.max(0,.92-mt*1.5)});return}
    const j=mode==='1H_Melee_Attack_Slice_Diagonal'&&mt<.6?Math.sin(mt/.6*Math.PI):0,h=mode==='Hit_A'&&mt<.4?Math.sin(mt/.4*Math.PI):0;
    const b=Math.sin(t*4)*.06;body.scale.set(1+b+h*.25,.8-b-h*.25,1+b+h*.25);g.position.y=j*.7;body.position.z=j*.6}};
  for(const c of g.children)if(c.material)c.material=c.material.clone();
  return a;
 }
 function buildEnemy(m){
  if(m.e3.slime)return buildSlime(m.e3.col,m.e3.scale);
  const src=G[m.e3.kind].scene,root=SkeletonUtils.clone(src);
  root.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material:o.material.clone();if(m.e3.tint&&!/Eyes/.test(o.name))o.material.color=new T.Color(m.e3.tint);if(/Eyes/.test(o.name)){o.material.emissive=new T.Color(m.e3.eye||'#55ccff')}o.castShadow=true;o.frustumCulled=false}});
  const bones=boneMapOf(root);
  if(m.boss){const g=new T.Group();const gold=new T.MeshLambertMaterial({color:'#f2c440',emissive:0x332200});const ring=new T.Mesh(new T.TorusGeometry(.36,.05,6,18),gold);ring.rotation.x=Math.PI/2;g.add(ring);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,sp=new T.Mesh(new T.ConeGeometry(.06,.22,5),gold);sp.position.set(Math.sin(a)*.36,.1,Math.cos(a)*.36);g.add(sp)}g.position.set(0,1.05,0);bones.head.add(g)}
  root.scale.setScalar(m.e3.scale||1);
  const a=actor(root,'skel');return a;
 }
 /* ---------- renderizador único ---------- */
 const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
 R.domElement.className='c3d';R.domElement.style.touchAction='none';
 let last=performance.now(),el0=0;const clock={getDelta(){const n=performance.now(),d=(n-last)/1000;last=n;el0+=d;return d},get elapsedTime(){return el0}};let view=null,host=null,raf=0;
 function size(){if(!host)return;const w=host.clientWidth||1,h=host.clientHeight||1;R.setSize(w,h,false);if(view&&view.cam){view.cam.aspect=w/h;view.cam.updateProjectionMatrix()}}
 const ro=new ResizeObserver(size);
 function mount(el,v){if(view&&view.dispose)view.dispose();host=el;view=v;el.appendChild(R.domElement);ro.disconnect();ro.observe(el);size();if(!raf)raf=requestAnimationFrame(loop)}
 function loop(){raf=0;if(!host||!host.isConnected||!view){view&&view.dispose&&view.dispose();view=null;host=null;return}
  const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;view.update&&view.update(dt,t);R.render(view.scene,view.cam);raf=requestAnimationFrame(loop)}
 function lights(scene,o={}){
  const hr=new Date().getHours(),night=hr<6||hr>=19,dusk=hr>=17&&hr<19;
  const sky=new T.Color(o.sky||(night?'#1c2550':dusk?'#ffb27a':'#9fd8ff'));scene.background=sky;if(o.fog!==false)scene.fog=new T.Fog(sky,o.f1||16,o.f2||34);
  scene.add(new T.HemisphereLight(night?'#8aa0ff':'#ffffff',night?'#30304a':'#9a8a6a',night?1.2:2.1));
  const d=new T.DirectionalLight(night?'#a8b8ff':dusk?'#ffd2a0':'#fff6e8',night?1.1:2.2);d.position.set(6,12,5);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const sc=d.shadow.camera;sc.left=sc.bottom=-14;sc.right=sc.top=14;sc.near=1;sc.far=40;d.shadow.bias=-.0008;scene.add(d,d.target);
  return{d,night}
 }
 /* ---------- hexágonos ---------- */
 function hexPos(q,r){const s=HEX.s;return HEX.pointy?[s*Math.sqrt(3)*(q+r/2),s*1.5*r]:[s*1.5*q,s*Math.sqrt(3)*(r+q/2)]}
 const NB=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
 const hexDist=(a,b,c,d)=>(Math.abs(a-c)+Math.abs(a+b-c-d)+Math.abs(b-d))/2;
 const BT={mat:'#a99cf0',por:'#62c85a',ing:'#7cc8f5',esp:'#f0cc78',cie:'#5fdcb0',fis:'#ff9ac8',log:'#9a90d8',geo:'#b5d85a',fin:'#f5cd4a'};
 const BCOL={mat:'blue',por:'green',ing:'blue',esp:'yellow',cie:'green',fis:'red',log:'red',geo:'yellow',fin:'yellow'};
 const tileMat=new Map();
 function tinted(obj,col){setRC(obj,[['grass',typeof col==='string'?col:'#'+new T.Color(col).getHexString()]]);return obj}
 // o nó guarda o deslocamento da compressão (quantização): embrulhamos num grupo para não perdê-lo
 const W=n=>{const o=WM[n],g=new T.Group();if(!o)return g;g.add(o.clone(true));g.name=n;return g};
 const hrand=(h,i)=>((Math.imul(h^(i*0x9e3779b9),0x85ebca6b)>>>0)%1000)/1000;
 function decoFor(z,g){
  const h=z.h,b=z.b,c=BCOL[b],put=(n,ang,rad,sc,rot)=>{const o=W(n);const a=ang*Math.PI*2;o.position.set(Math.cos(a)*rad*HEX.s,HEX.h,Math.sin(a)*rad*HEX.s);o.scale.setScalar(sc);o.rotation.y=rot*Math.PI*2;g.add(o);return o};
  const R2=i=>hrand(h,i);
  if(z.type==='capital'){put('building_castle_blue',0,0,.62,0);put('flag_blue',.1,.75,1.6,0);put('flag_blue',.6,.75,1.6,0);return}
  if(z.type==='city'){const B=['market','tavern','church','windmill','home_A','blacksmith','well','tower_A'][h%8];put(`building_${B}_${c}`,0,0,.7,R2(1));put(`flag_${c}`,R2(2),.78,1.5,0);return}
  if(z.type==='dungeon'){put(`building_mine_${c}`,0,.3,.7,R2(3));put('rock_single_A',R2(4),.75,.8,R2(5));return}
  const n=1+(h%3),side=[];
  const pool={por:['trees_A_large','trees_A_medium','trees_B_large','trees_B_medium','tree_single_A'],mat:['mountain_A','mountain_B','mountain_C','rock_single_B','hill_single_A'],ing:['waterlily_A','waterplant_A','rock_single_C','waterlily_B'],
   esp:['rock_single_D','rock_single_B','resource_stone','tent'],cie:['tree_single_B','trees_B_small','waterplant_B','hill_single_B'],fis:['rock_single_E','rock_single_A','target','weaponrack'],log:['rock_single_C','building_destroyed','rock_single_D','resource_stone'],
   geo:['building_grain','trees_A_small','fence_wood_straight','wheelbarrow'],fin:['sack','crate_A_small','barrel','crate_long_A']}[b]||['trees_A_small'];
  for(let i=0;i<n;i++){const nm=pool[(h>>>(i*3))%pool.length];const big=/mountain|building_destroyed|building_grain|tent/.test(nm);put(nm,R2(10+i),big?.55:.68,big?.42:(.5+R2(20+i)*.3),R2(30+i))}
 }
 /* ---------- rótulos ---------- */
 const labelCache=new Map();
 function label(txt,bg='#1d2340',fg='#fff'){const k=txt+bg;if(!labelCache.has(k)){const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.font='bold 54px Nunito,system-ui,sans-serif';const w=Math.min(240,x.measureText(txt).width+44);x.fillStyle=bg;x.globalAlpha=.85;x.beginPath();x.roundRect((256-w)/2,10,w,76,38);x.fill();x.globalAlpha=1;x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,128,50);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;labelCache.set(k,t)}
  const s=new T.Sprite(new T.SpriteMaterial({map:labelCache.get(k),depthTest:false,transparent:true}));s.scale.set(1.1,.41,1);s.renderOrder=5;return s}
 /* ---------- MUNDO ---------- */
 function world(el,o){
  // o: {pos:[x,y], zone(x,y), seen(k), won(k), monster(z), radius, onTap(x,y), marks:[[x,y,txt]]}
  const scene=new T.Scene(),L=lights(scene),cam=new T.PerspectiveCamera(42,1,.1,80);
  const tiles=new Map(),hexGroup=new T.Group();scene.add(hexGroup);
  const hero=buildHero(o.hero,o.hero.eq);scene.add(hero.root);
  let [hx,hy]=o.pos,yaw=0,zoom=1;const [px,pz]=hexPos(hx,hy);hero.root.position.set(px,HEX.h,pz);
  let lantern=null;if(L.night){lantern=new T.PointLight('#ffd27a',8,7,1.6);lantern.position.set(0,1.8,0);hero.root.add(lantern)}
  const camT=new T.Vector3(px,0,pz);const RAD=o.radius||4;const enemies=[];
  const clouds=[];for(let i=0;i<0;i++){const c=W(i%2?'cloud_big':'cloud_small');c.position.set(px+(Math.random()-.5)*24,5+Math.random()*2,pz+(Math.random()-.5)*20);c.userData.v=.3+Math.random()*.4;scene.add(c);clouds.push(c)}
  function makeTile(x,y){
   const z=o.zone(x,y),seen=o.seen(z.k),g=new T.Group();const [wx,wz]=hexPos(x,y);g.position.set(wx,0,wz);g.userData={x,y};
   const water=z.b==='ing'&&z.type==='camp'&&(z.h%4===0)&&o.won(z.k);
   const base=tinted(W(water?'hex_water':'hex_grass'),seen?BT[z.b]:new T.Color(BT[z.b]).multiplyScalar(.45).getStyle());base.userData.tile=1;g.add(base);
   if(seen){decoFor(z,g);
    const isEnemy=(z.type==='camp'||z.type==='dungeon'||z.type==='chest')&&!o.won(z.k)&&!(x===hx&&y===hy);
    if(z.type==='chest'){const c=W(o.won(z.k)?'crate_open':'crate_A_small');c.position.y=HEX.h;c.scale.setScalar(1.1);g.add(c);if(!o.won(z.k)){const sp=label('🎁','#f59f00');sp.position.set(0,HEX.h+1.1,0);g.add(sp)}}
    if(isEnemy&&z.type!=='chest'){const m=o.monster(z);const e=buildEnemy(m);e.root.position.set(0,HEX.h,z.type==='dungeon'?-.1:0);e.root.scale.multiplyScalar(z.type==='dungeon'?.85:e.kind==='slime'?.45:.62);e.root.rotation.y=Math.PI*(hrand(z.h,9)*.5+.75);e.play(z.type==='dungeon'?'Idle':'Idle');g.add(e.root);enemies.push(e);g.userData.enemy=e;
     const lb=label('Nv '+z.f,z.type==='dungeon'?'#8b1e3f':'#1d2340');lb.position.set(0,HEX.h+(z.type==='dungeon'?2:1.45),0);g.add(lb)}
    if(o.won(z.k)&&(z.type==='camp'||z.type==='dungeon')){const f=W('flag_'+(z.type==='dungeon'?'red':'blue'));f.position.set(.2,HEX.h,.2);f.scale.setScalar(.7);g.add(f)}
   }else{const c=W(hrand(z.h,4)<.5?'cloud_big':'cloud_small');c.position.set(0,HEX.h+.7,0);c.scale.setScalar(.3);c.userData.bob=hrand(z.h,3)*6;g.add(c);g.userData.cloud=c}
   for(const [mx,my,txt] of (o.marks||[]))if(mx===x&&my===y){const beam=new T.Mesh(new T.CylinderGeometry(.18,.18,6,10,1,true),new T.MeshBasicMaterial({color:'#ffd84a',transparent:true,opacity:.35,depthWrite:false}));beam.position.y=3;g.add(beam);const lb=label(txt||'❗','#f59f00');lb.position.set(0,HEX.h+2.4,0);lb.scale.multiplyScalar(1.2);g.add(lb)}
   hexGroup.add(g);tiles.set(x+','+y,g);
  }
  function sync(){
   const need=new Set();for(let q=-RAD;q<=RAD;q++)for(let r=Math.max(-RAD,-q-RAD);r<=Math.min(RAD,-q+RAD);r++){const k=(hx+q)+','+(hy+r);need.add(k);if(!tiles.has(k))makeTile(hx+q,hy+r)}
   for(const [k,g] of tiles)if(!need.has(k)){hexGroup.remove(g);if(g.userData.enemy){const i=enemies.indexOf(g.userData.enemy);if(i>=0)enemies.splice(i,1)}tiles.delete(k)}
  }
  function refresh(x,y){const k=x+','+y,g=tiles.get(k);if(g){hexGroup.remove(g);if(g.userData.enemy){const i=enemies.indexOf(g.userData.enemy);if(i>=0)enemies.splice(i,1)}tiles.delete(k)}}
  sync();
  let walk=null;
  const v={scene,cam,
   update(dt,t){hero.update(dt,t);for(const e of enemies)e.update(dt,t);
    if(walk){walk.t+=dt/walk.d;const k=Math.min(1,walk.t);hero.root.position.lerpVectors(walk.a,walk.b,k);if(k>=1){const w=walk;walk=null;hero.play('Idle');w.done&&w.done()}}
    const hp=hero.root.position;camT.lerp(new T.Vector3(hp.x,0,hp.z),Math.min(1,dt*5));
    const dist=10.5*zoom;cam.position.set(camT.x+Math.sin(yaw)*dist*.62,dist*.86,camT.z+Math.cos(yaw)*dist*.62);cam.lookAt(camT.x,.6,camT.z);
    L.d.position.set(camT.x+6,12,camT.z+5);L.d.target.position.set(camT.x,0,camT.z);
    for(const c of clouds){c.position.x+=c.userData.v*dt;if(c.position.x>camT.x+14)c.position.x=camT.x-14}
    for(const g of tiles.values())if(g.userData.cloud)g.userData.cloud.position.y=HEX.h+.7+Math.sin(t+g.userData.cloud.userData.bob)*.08},
   walkTo(x,y,done){const [ax,az]=hexPos(hx,hy),[bx,bz]=hexPos(x,y);hx=x;hy=y;const a=new T.Vector3(ax,HEX.h,az),b=new T.Vector3(bx,HEX.h,bz);
    hero.root.rotation.y=Math.atan2(bx-ax,bz-az);hero.play('Walking_A',{speed:1.25});walk={a,b,t:0,d:.55,done:()=>{sync();done&&done()}}},
   reveal(){for(const [k,g] of [...tiles]){const [x,y]=k.split(',').map(Number);const z=o.zone(x,y);if(o.seen(z.k)&&g.userData.cloud)refresh(x,y)}sync()},
   refresh(x,y){refresh(x,y);sync()},cheer(){hero.play('Cheer',{once:true,then:()=>hero.play('Idle')})},
   setZoom(f){zoom=Math.max(.6,Math.min(1.6,f))},get zoom(){return zoom},rotate(d){yaw+=d},
   hero,dispose(){el.removeEventListener('pointerdown',pd);el.removeEventListener('pointerup',pu);el.removeEventListener('pointermove',pm);el.removeEventListener('wheel',wh)}};
  // toque: escolhe hexágono; arrastar: gira a câmera; roda: zoom
  const ray=new T.Raycaster(),ptr=new T.Vector2();let down=null;
  const pd=e=>{down={x:e.clientX,y:e.clientY,yaw,moved:0}};
  const pm=e=>{if(!down)return;const dx=e.clientX-down.x;down.moved=Math.max(down.moved,Math.abs(dx)+Math.abs(e.clientY-down.y));if(down.moved>12)yaw=down.yaw-dx*.006};
  const pu=e=>{const d=down;down=null;if(!d||d.moved>12)return;const r=R.domElement.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,cam);
   const hits=ray.intersectObjects(hexGroup.children,true);for(const h of hits){let g=h.object;while(g&&!g.userData.hasOwnProperty('x'))g=g.parent;if(g){o.onTap&&o.onTap(g.userData.x,g.userData.y);break}}};
  const wh=e=>{e.preventDefault();v.setZoom(zoom*(e.deltaY>0?1.1:.9))};
  el.addEventListener('pointerdown',pd);el.addEventListener('pointerup',pu);el.addEventListener('pointermove',pm);el.addEventListener('wheel',wh,{passive:false});
  mount(el,v);return v;
 }
 /* ---------- BATALHA ---------- */
 function battle(el,o){
  // o: {hero, m (monstro), biome, boss}
  const scene=new T.Scene(),L=lights(scene,{fog:false}),cam=new T.PerspectiveCamera(38,1,.1,60);
  const ground=tinted(W('hex_grass'),BT[o.biome]||'#fff');ground.scale.set(3.2,1,3.2);scene.add(ground);
  const ring=new T.Group();for(let i=0;i<8;i++){const z={h:(i*7919)>>>0,b:o.biome,type:'camp'};const g=new T.Group();decoFor(z,g);const a=i/8*Math.PI*2+.3;g.position.set(Math.cos(a)*6.2,-.05,Math.sin(a)*4.2-1.5);ring.add(g)}scene.add(ring);
  const hero=buildHero(o.hero,o.hero.eq);hero.root.position.set(-1.55,HEX.h*3.2*.0+HEX.h,0);hero.root.rotation.y=Math.PI/2;scene.add(hero.root);
  const mon=buildEnemy(o.m);mon.root.position.set(1.6,HEX.h,0);mon.root.rotation.y=-Math.PI/2;if(mon.kind==='slime')mon.root.scale.multiplyScalar(1.3);scene.add(mon.root);
  const fx=[];
  function bolt(from,to,col,size=.18,dur=.45,then){const m=new T.Mesh(new T.SphereGeometry(size,12,10),new T.MeshBasicMaterial({color:col}));const l=new T.PointLight(col,6,4);m.add(l);m.position.copy(from);scene.add(m);fx.push({m,from:from.clone(),to:to.clone(),t:0,dur,then})}
  function burst(pos,col,n=14){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(.06,6,5),new T.MeshBasicMaterial({color:col,transparent:true}));m.position.copy(pos);const v=new T.Vector3((Math.random()-.5)*4,Math.random()*3+1,(Math.random()-.5)*4);scene.add(m);fx.push({m,v,t:0,dur:.7,p:1})}}
  function flash(a,col){a.root.traverse(x=>{if(x.isMesh&&x.material&&x.material.emissive){const e=x.material.emissive.clone();x.material.emissive.set(col);setTimeout(()=>x.material.emissive.copy(e),160)}})}
  const H=()=>hero.root.position.clone().add(new T.Vector3(.4,1.1,0)),M=()=>mon.root.position.clone().add(new T.Vector3(0,.9,0));
  const ATK={slash:'1H_Melee_Attack_Slice_Diagonal',shoot:'1H_Ranged_Shoot',cast:'Spellcast_Shoot'};
  const v={scene,cam,
   update(dt,t){hero.update(dt,t);mon.update(dt,t);cam.position.set(Math.sin(t*.15)*.6,3.1,7.4);cam.lookAt(0,1,0);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;const k=f.t/f.dur;if(f.p){f.v.y-=9*dt;f.m.position.addScaledVector(f.v,dt);f.m.material.opacity=1-k}else{f.m.position.lerpVectors(f.from,f.to,Math.min(1,k));f.m.position.y+=Math.sin(Math.min(1,k)*Math.PI)*.5}
     if(k>=1){scene.remove(f.m);fx.splice(i,1);f.then&&f.then()}}},
   heroAttack(type,col,then){const t=type||'cast';hero.play(ATK[t],{once:true,restart:true,then:()=>hero.play('Idle')});
    const c=col||(t==='cast'?'#ff9a3a':t==='shoot'?'#fff2a0':'#9ef0ff');
    if(t==='slash'){const p=hero.root.position.clone();setTimeout(()=>{hero.root.position.x=0.1;setTimeout(()=>{hero.root.position.copy(p)},380)},120);setTimeout(()=>{then&&then()},420)}
    else setTimeout(()=>bolt(H(),M(),c,t==='shoot'?.09:.2,.4,then),t==='shoot'?350:420)},
   monHit(dead){burst(M(),'#ffe27a');flash(mon,'#ff3030');if(dead){mon.play('Death_A',{once:true,hold:true})}else mon.play('Hit_A',{once:true,restart:true,then:()=>mon.play('Idle')})},
   monAttack(then){mon.play('1H_Melee_Attack_Slice_Diagonal',{once:true,restart:true,then:()=>mon.play('Idle')});setTimeout(()=>{bolt(M(),H(),'#b06cff',.16,.35,()=>{burst(H(),'#b06cff',8);then&&then()})},250)},
   heroHit(blocked){if(blocked){hero.play('Block',{once:true,restart:true,then:()=>hero.play('Idle')})}else{flash(hero,'#ff3030');hero.play('Hit_A',{once:true,restart:true,then:()=>hero.play('Idle')})}},
   power(col,then){hero.play('Spellcast_Raise',{once:true,restart:true,then:()=>hero.play('Idle')});burst(H(),col,24);setTimeout(()=>{bolt(H(),M(),col,.32,.45,()=>{burst(M(),col,30);then&&then()})},380)},
   heal(col){hero.play('Spellcast_Raise',{once:true,restart:true,then:()=>hero.play('Idle')});burst(hero.root.position.clone().add(new T.Vector3(0,1.4,0)),col||'#6dff9a',26)},
   win(){hero.play('Cheer');mon.play('Death_A',{once:true,hold:true})},lose(){hero.play('Death_A',{once:true,hold:true})}};
  mount(el,v);return v;
 }
 /* ---------- vitrine (heroína girando) ---------- */
 function stage(el,h,eq,o={}){
  const scene=new T.Scene(),L=lights(scene,{sky:o.sky||'#e9f3ff',fog:false}),cam=new T.PerspectiveCamera(30,1,.1,40);
  const ped=tinted(W('hex_grass'),'#8fd86f');ped.scale.set(.9,1,.9);ped.position.y=-HEX.h;scene.add(ped);
  let hero=buildHero(h,eq);scene.add(hero.root);let rot=.5,drag=null;
  const v={scene,cam,update(dt,t){hero.update(dt,t);if(!drag)rot+=dt*.35;hero.root.rotation.y=rot;{const k=Math.max(1,1.1/cam.aspect);cam.position.set(0,1.5,7*k);cam.lookAt(0,1,0)}},
   set(h2,eq2){scene.remove(hero.root);hero=buildHero(h2,eq2);scene.add(hero.root);hero.play(o.anim||'Idle')},
   play(n){hero.play(n,{once:true,restart:true,then:()=>hero.play('Idle')})},
   dispose(){el.removeEventListener('pointerdown',pd);window.removeEventListener('pointerup',pu);el.removeEventListener('pointermove',pm)}};
  const pd=e=>{drag={x:e.clientX,r:rot}},pm=e=>{if(drag)rot=drag.r+(e.clientX-drag.x)*.012},pu=()=>{drag=null};
  el.addEventListener('pointerdown',pd);window.addEventListener('pointerup',pu);el.addEventListener('pointermove',pm);
  if(o.anim)hero.play(o.anim);mount(el,v);return v;
 }
 /* ---------- fotos (miniaturas) ---------- */
 const snapR=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});snapR.outputColorSpace=T.SRGBColorSpace;
 const snapCache=new Map();
 function snap(h,eq,size=128,o={}){
  const key=JSON.stringify([h.race,h.skin,h.hair,h.hairC,eq,size,o.full]);if(snapCache.has(key))return snapCache.get(key);
  const scene=new T.Scene();scene.add(new T.HemisphereLight('#ffffff','#9a8a6a',2.2));const d=new T.DirectionalLight('#fff',2);d.position.set(3,5,6);scene.add(d);
  const hero=buildHero(h,eq);hero.root.rotation.y=.35;scene.add(hero.root);hero.mixer.update(.01);
  const cam=new T.PerspectiveCamera(o.full?28:22,1,.1,30);if(o.full){cam.position.set(0,1.2,5.6);cam.lookAt(0,1,0)}else{cam.position.set(0,2.1,3.2);cam.lookAt(0,1.55,0)}
  snapR.setSize(size,size,false);snapR.setClearColor(0x000000,0);snapR.render(scene,cam);const url=snapR.domElement.toDataURL('image/png');
  snapCache.set(key,url);if(snapCache.size>300)snapCache.delete(snapCache.keys().next().value);return url;
 }
 function snapEnemy(m,size=192){const key='E'+JSON.stringify(m.e3)+m.boss+size;if(snapCache.has(key))return snapCache.get(key);
  const scene=new T.Scene();scene.add(new T.HemisphereLight('#ffffff','#9a8a6a',2.2));const d=new T.DirectionalLight('#fff',2);d.position.set(3,5,6);scene.add(d);
  const e=buildEnemy(m);e.root.rotation.y=-.4;scene.add(e.root);e.play('Idle');e.update(.01,0);const bb=new T.Box3().setFromObject(e.root),c=bb.getCenter(new T.Vector3()),hgt=Math.max(.8,bb.max.y-bb.min.y);
  const cam=new T.PerspectiveCamera(28,1,.1,40);cam.position.set(0,c.y+hgt*.15,hgt*2.6+1);cam.lookAt(0,c.y,0);snapR.setSize(size,size,false);snapR.setClearColor(0,0);snapR.render(scene,cam);const url=snapR.domElement.toDataURL('image/png');snapCache.set(key,url);return url}
 const api={ok:true,ready,world,battle,stage,snap,snapEnemy,hexDist,NB,get loaded(){return !!HEX},spec};
 return api;
})();
