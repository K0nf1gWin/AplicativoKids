// Copia os arquivos do jogo para www/, que vira o conteúdo do APK.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});
for(const f of ['index.html','style.css','manifest.json','sw.js','icon-192.png','icon-512.png','js','assets'])
  fs.cpSync(path.join(root,f),path.join(out,f),{recursive:true});
console.log('www pronto');
