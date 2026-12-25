// lists every line that needs a recording:  node src/clips.js > clips.json
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),g=r('game.js'),pick=n=>g.match(new RegExp(n+"=(\\[.*?\\])[,;]","s"))[0];
eval(r('art.js')+r('logic.js')+r('lines.js')+';var '+pick('TN').slice(0,-1)+';var '+pick('BOTN').slice(0,-1)+";console.log(JSON.stringify(allClips(TN,parseQ([1,2,3,4,5,6].map(i=>r(`q${i}.txt`)).join('')))))");
