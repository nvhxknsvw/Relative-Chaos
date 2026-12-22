const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
fs.writeFileSync(__dirname+'/questions.txt',[1,2,3,4,5].map(i=>r(`q${i}.txt`)).join(''));
let h=r('shell.html');const p=(k,v)=>h=h.replace('/*'+k+'*/',()=>v.replace(/<\/script/g,'<\\/script'));
const f64=f=>fs.readFileSync(__dirname+'/../node_modules/'+f).toString('base64');
const fonts=`@font-face{font-family:Shrikhand;src:url(data:font/woff2;base64,${f64('@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff2')}) format('woff2')}@font-face{font-family:Rubik;font-weight:300 900;src:url(data:font/woff2;base64,${f64('@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2')}) format('woff2')}\n`;
p('CSS',fonts+r('style.css'));p('QR',r('../node_modules/qrcode-generator/dist/qrcode.js'));p('Q',r('questions.txt'));p('JS',['art.js','net.js','audio.js','logic.js','game.js','phone.js'].map(r).join('\n'));
fs.writeFileSync(__dirname+'/../index.html',h);console.log(h.length)
