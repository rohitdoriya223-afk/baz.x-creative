const fs=require('fs'),path=require('path');
fs.rmSync('public',{recursive:true,force:true});
fs.mkdirSync('public/assets',{recursive:true});
fs.copyFileSync('index.html','public/index.html');
for(const f of fs.readdirSync('assets-b64')){
  if(!f.endsWith('.b64'))continue;
  const data=Buffer.from(fs.readFileSync(path.join('assets-b64',f),'utf8').replace(/\s/g,''),'base64');
  fs.writeFileSync(path.join('public/assets',f.slice(0,-4)),data);
}
console.log('built',fs.readdirSync('public/assets').length,'assets');
