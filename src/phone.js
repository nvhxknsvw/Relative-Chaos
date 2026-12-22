// ---------- Phone / laptop controller ----------
const C={snap:null,key:'',me:null,out:null};
function startPhone(code){code=code.toUpperCase();$('#home').hidden=true;$('#phone').hidden=false;C.code=code;let pid=store.get('pid');if(!pid){pid=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);store.set('pid',pid)}C.pid=pid;C.k=hash(pid).toString(36);C.n=store.get('name','');C.ch=store.get('ch',pickOf(CK));
 C.net=new Net(code,false,m=>{if(!m.pl)return;if(C.snap&&(m.h<C.snap.h||m.h===C.snap.h&&m.v<=C.snap.v))return;const newer=!C.snap||C.snap.h!==m.h;C.snap=m;C.at=performance.now();if(newer)C.key='';if(C.out&&m.ak&&m.ak[C.k]===C.out.a)C.out=null;drawPhone()},()=>netp());
 setInterval(()=>{if(C.joined){C.net.send({t:'join',pid,n:C.n,ch:C.ch})}netp()},4000);setInterval(()=>{if(C.out)C.net.send(C.out)},700);setInterval(bar,100);
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
 drawPhone()}
function netp(){const e=$('#pnet');if(!e)return;const quiet=C.snap&&performance.now()-C.at>9000;e.hidden=C.net.up&&!quiet&&!!C.snap;e.textContent=!C.net.up?'Connecting...':C.snap?'The TV went quiet. Hang on...':`Looking for show ${C.code} on the TV...`}
function bar(){const i=$('#pbar');if(!i||!C.snap||!C.snap.in)return;const I=C.snap.in,l=C.snap.pz?I.left:Math.max(0,I.left-(performance.now()-C.at));i.style.transform=`scaleX(${l/(I.secs*1000)})`}
function sendAct(I,v){C.out={t:'act',pid:C.pid,a:I.id+'.'+Math.random().toString(36).slice(2,6),id:I.id,v,ms:Math.round(performance.now()-C.shown)};C.net.send(C.out);C.done=I.id;C.said=v;C.key='';drawPhone()}
function drawPhone(){const s=C.snap,el=$('#pmain'),me=s&&s.pl.find(p=>p[0]===C.k);
 if(!C.joined||s&&!me&&s.pl.length>=16){if(C.key==='join')return;C.key='join';$('#ptop').innerHTML='<h2 style="font-size:40px;color:var(--yel)">Relative Chaos</h2>';$('#pcheer').hidden=true;
  el.innerHTML=`<form class="card" autocomplete="off"><h2>Grab a seat</h2><input id="pname" maxlength="14" placeholder="Your name" aria-label="Your name" value="${esc(C.n)}"><div class="pickgrid">${CK.map(k=>`<button type="button" data-ch="${k}" aria-pressed="${k===C.ch}">${CH[k].d()}${CH[k].n}</button>`).join('')}</div><button class="go" style="font-size:22px">Sit on the couch</button></form>`;
  el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{C.ch=b.dataset.ch;el.querySelectorAll('[data-ch]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  el.querySelector('form').onsubmit=e=>{e.preventDefault();const n=$('#pname').value.trim();if(!n)return $('#pname').focus();C.n=n;store.set('name',n);store.set('ch',C.ch);C.joined=true;C.key='';C.net.send({t:'join',pid:C.pid,n,ch:C.ch});drawPhone()};netp();return}
 const team=me&&s.md==='teams'?s.tm[me[3]]:null;$('#ptop').innerHTML=`<div class="pic">${CH[C.ch].d()}</div><div><b>${esc(C.n)}</b><small>${team?esc(team[0]):CH[C.ch].n}</small></div>${me&&s.ph!=='lobby'?`<div class="sc sh">${team?team[1]:me[4]}</div>`:''}`;$('#pcheer').hidden=!me;
 const I=s&&s.in,mine=I&&I.who.includes(C.k)&&!I.got.includes(C.k)&&C.done!==I.id&&!s.pz;
 const key=mine?'in'+I.id:'w'+JSON.stringify(s&&me?[s.ph,s.pz,s.q,s.bd,s.st,s.bk,s.sub,I&&I.id,C.done,s.win,s.tm]:0);if(key===C.key)return;C.key=key;netp();
 if(mine){C.shown=performance.now();el.innerHTML=`<div class="card"><div class="q">${esc(I.prompt)}</div><div class="tbar"><i id="pbar"></i></div><div id="pform"></div></div>`;form($('#pform'),I,v=>sendAct(I,v));if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}bar();return}
 if(!s||!me){el.innerHTML='<div class="card"><h2>Finding your seat...</h2><div>Make sure the TV shows the same code: <b>'+esc(C.code)+'</b></div></div>';return}
 if(s.ph==='lobby'){el.innerHTML=`<div class="card" style="text-align:center"><div style="width:180px;margin:20px auto 0" class="cheer">${CH[C.ch].d()}</div><h2>You're on the couch!</h2><div>${s.pl.length} here so far. The show starts from the TV.</div><button id="pedit" type="button">Change name or character</button></div>`;$('#pedit').onclick=()=>{C.joined=false;C.key='';drawPhone()};return}
 if(s.ph==='final'){el.innerHTML=`<div class="card" style="text-align:center"><h2>${esc(s.win)} won!</h2><div style="width:180px;margin:20px auto 0" class="cheer">${CH[C.ch].d()}</div></div>`;return}
 el.innerHTML=`<div class="card">${s.pz?'<h2>Paused</h2>':''}${s.q?`<div class="q">${esc(s.q)}</div><div class="minib">${s.bd.map((b,i)=>b?`<div class="on"><span>${esc(b[0])}</span><b>${b[1]}</b></div>`:`<div>${i+1}</div>`).join('')}</div>`:'<h2>Eyes on the TV</h2>'}${I&&C.done===I.id&&I.type==='text'?`<div>Locked in: <b>${esc(C.said)}</b></div>`:s.sub?`<div>${esc(s.sub)}</div>`:''}</div>`}
// ---------- boot ----------
{const cast=['tea','bri','dog','gran',null,'baby','cat','disco','fish'];$('#cast').innerHTML=cast.map(k=>k?`<div>${CH[k].d()}</div>`:`<div class="mid">${HOST}</div>`).join('');
 $('#hostb').onclick=()=>startHost();const jn=()=>{const c=$('#jcode').value.trim();if(c.length===4){history.replaceState(null,'','#'+c.toUpperCase());startPhone(c)}else $('#jcode').focus()};$('#jform').onsubmit=e=>{e.preventDefault();jn()};
 const sv=store.get('save');if(sv&&sv.players&&Date.now()-sv.at<6*36e5){$('#resume').hidden=false;$('#resume').textContent=`Resume the last show (round ${sv.round})`;$('#resume').onclick=()=>startHost(sv)}
 $('#pcheer').onclick=e=>{const b=e.target.closest('button');if(b&&C.net){C.net.send({t:'fx',pid:C.pid,f:b.dataset.f});b.disabled=true;setTimeout(()=>b.disabled=false,1400)}};
 $('#bskip').onclick=e=>{skip();e.currentTarget.blur()};$('#bpause').onclick=e=>{pause();e.currentTarget.blur()};$('#bfull').onclick=e=>{e.currentTarget.blur();try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(x){}};
 const h=location.hash.slice(1);if(/^[a-z]{4}$/i.test(h))startPhone(h)}
