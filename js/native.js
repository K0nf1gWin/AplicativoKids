/* Ponte para o app Android (Capacitor). O navegador interno do Android não tem voz
   nem reconhecimento de fala, então aqui recriamos speechSynthesis e SpeechRecognition
   usando os recursos nativos do celular. No navegador comum este arquivo não faz nada. */
(function(){
 const C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
 const TTS=C.Plugins&&C.Plugins.TextToSpeech,SR=C.Plugins&&C.Plugins.SpeechRecognition;
 if(TTS){
  const q=[];let busy=false,gen=0,vlist=[];
  try{TTS.getSupportedVoices().then(r=>{vlist=((r&&r.voices)||[]).map((v,i)=>({name:v.name||v.voiceURI||('Voz '+i),lang:String(v.lang||'').replace('_','-'),voiceURI:v.voiceURI,localService:v.localService,default:v.default,_i:i}));try{const f=window.speechSynthesis.onvoiceschanged;f&&f()}catch(e){}}).catch(()=>{})}catch(e){}
  function run(){if(busy||!q.length)return;const u=q.shift(),g=gen;busy=true;
   TTS.speak({text:u.text,lang:(u.voice&&u.voice.lang)||u.lang||'pt-BR',...(u.voice&&u.voice._i!=null?{voice:u.voice._i}:{}),rate:Math.max(.1,Math.min(2,u.rate||1)),pitch:u.pitch||1,volume:1,category:'playback'})
    .then(()=>{busy=false;if(g!==gen)return;u.onend&&u.onend();run()})
    .catch(()=>{busy=false;if(g!==gen)return;u.onerror&&u.onerror();run()})}
  const Utt=function(t){this.text=String(t||'');this.lang='pt-BR';this.rate=1;this.pitch=1;this.voice=null;this.onend=null;this.onerror=null};
  const synth={speak(u){q.push(u);run()},cancel(){gen++;q.length=0;busy=false;TTS.stop().catch(()=>{})},getVoices(){return vlist},onvoiceschanged:null,speaking:false,pending:false};
  try{Object.defineProperty(window,'SpeechSynthesisUtterance',{value:Utt,configurable:true,writable:true});Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true,writable:true})}catch(e){}
 }
 if(SR){
  let perm=null;
  function Rec(){this.lang='pt-BR';this.maxAlternatives=5;this.interimResults=false;this.continuous=false;this.onresult=null;this.onerror=null;this.onend=null;this._stop=false}
  Rec.prototype.start=function(){const me=this;
   const go=()=>SR.start({language:me.lang,maxResults:me.maxAlternatives||5,partialResults:false,popup:false})
    .then(r=>{const m=(r&&r.matches)||[];if(m.length&&me.onresult){const res=m.map(t=>({transcript:t,confidence:1}));me.onresult({results:[res]})}me.onend&&me.onend()})
    .catch(e=>{me.onerror&&me.onerror({error:String(e&&e.message||'err')});me.onend&&me.onend()});
   (perm?Promise.resolve(perm):SR.checkPermissions().then(p=>p.speechRecognition==='granted'?p:SR.requestPermissions()))
    .then(p=>{perm=p.speechRecognition==='granted'?p:null;if(!perm){me.onerror&&me.onerror({error:'not-allowed'});me.onend&&me.onend();return}go()})
    .catch(()=>{me.onerror&&me.onerror({error:'err'});me.onend&&me.onend()})};
  Rec.prototype.stop=function(){SR.stop().catch(()=>{})};Rec.prototype.abort=Rec.prototype.stop;
  for(const k of ['SpeechRecognition','webkitSpeechRecognition'])try{Object.defineProperty(window,k,{value:Rec,configurable:true,writable:true})}catch(e){}
 }
})();
