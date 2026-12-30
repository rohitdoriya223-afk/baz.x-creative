const fs=require('fs'),path=require('path');
fs.rmSync('public',{recursive:true,force:true});
fs.mkdirSync('public/assets',{recursive:true});
fs.copyFileSync('index.html','public/index.html');
const groups={};
for(const f of fs.readdirSync('assets-b64')){
  const m=f.match(/^(.*\.b64)(?:\.part(\d+))?$/); if(!m)continue;
  (groups[m[1]]=groups[m[1]]||[]).push([parseInt(m[2]||'0'),f]);
}
for(const [base,list] of Object.entries(groups)){
  list.sort((a,b)=>a[0]-b[0]);
  const txt=list.map(([,f])=>fs.readFileSync(path.join('assets-b64',f),'utf8')).join('').replace(/\s/g,'');
  fs.writeFileSync(path.join('public/assets',base.slice(0,-4)),Buffer.from(txt,'base64'));
}
console.log('built',fs.readdirSync('public/assets').length,'assets');
