// ---------- Sound: all synthesised, original tune ----------
const A={on:true,music:true,voice:true,ctx:null,
 init(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C;this.out=this.ctx.createDynamicsCompressor();this.out.connect(this.ctx.destination);this.mg=this.ctx.createGain();this.mg.gain.value=.5;this.mg.connect(this.out);this.vg=this.ctx.createGain();this.vg.gain.value=1.25;this.vg.connect(this.out);const n=this.ctx.sampleRate*2;this.nb=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const d=this.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}if(this.ctx.state==='suspended')this.ctx.resume()},
 tone(f,t,d,{type='triangle',v=.2,to,out}={}){const c=this.ctx,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+.008);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(out||this.out);o.start(s);o.stop(s+d+.03)},
 noise(t,d,{v=.2,f=2000,q=.8,type='bandpass',to,out}={}){const c=this.ctx,n=c.createBufferSource(),g=c.createGain(),b=c.createBiquadFilter(),s=c.currentTime+t;n.buffer=this.nb;b.type=type;b.frequency.setValueAtTime(f,s);if(to)b.frequency.exponentialRampToValueAtTime(to,s+d);b.Q.value=q;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);n.connect(b);b.connect(g);g.connect(out||this.out);n.start(s,Math.random());n.stop(s+d+.02)},
 fx(k,a){if(!this.on||!this.ctx)return;const T=(...x)=>this.tone(...x),N=(...x)=>this.noise(...x);({
  ding(){const b=880*(1+(a||0)*.06);T(b,0,.9,{type:'sine',v:.3});T(b*1.5,.07,.9,{type:'sine',v:.22});T(b*2,.14,1.1,{type:'sine',v:.2})},
  toast(){T(300,0,.09,{type:'square',v:.16,to:900});N(0,.08,{f:3000,v:.3});T(150,.16,.55,{type:'sawtooth',v:.26,to:92});T(158,.16,.55,{type:'square',v:.14,to:88})},
  buzz(){T(520,0,.32,{type:'square',v:.2});T(660,.02,.3,{type:'square',v:.14})},
  clap(){for(let i=0;i<46;i++)N(Math.random()*1.9*(.4+Math.random()*.6),.05+Math.random()*.05,{f:1100+Math.random()*1500,v:.12})},
  boo(){for(let i=0;i<6;i++)T(150+i*14,i*.03,1.1,{type:'sawtooth',v:.035,to:105+i*9})},
  moo(){T(170,0,1.1,{type:'sawtooth',v:.16,to:118});T(85,.05,1,{v:.18,to:70})},
  drum(){for(let i=0;i<(a||12);i++)N(i*.07,.07,{f:220,v:.1+i*.013,q:.6})},
  whoosh(){N(0,.5,{f:300,to:2600,v:.09,q:1.2})},
  tick(){T(1300,0,.04,{type:'square',v:.05})},
  lock(){T(500,0,.08,{type:'square',v:.1});T(760,.08,.13,{type:'square',v:.1})},
  join(){[392,523,659].forEach((f,i)=>T(f*(a||1),i*.07,.2,{v:.2}))},
  coin(){T(980,0,.07,{type:'square',v:.06});T(1470,.05,.12,{type:'square',v:.06})},
  fan(){[[523,0],[523,.13],[523,.26],[698,.4],[880,.62],[1046,.84]].forEach(([f,t])=>{T(f,t,.34,{type:'sawtooth',v:.11});T(f*.75,t,.34,{type:'sawtooth',v:.07});T(f/2,t,.3,{v:.16})});N(.84,1.2,{type:'highpass',f:5000,v:.12})},
  wah(){[311,294,277,262].forEach((f,i)=>T(f,i*.32,i==3?1:.3,{type:'sawtooth',v:.13,to:f*(i==3?.92:.98)}))},
  rim(){T(190,0,.12,{type:'sine',v:.5,to:90});N(0,.08,{f:1800,v:.25});T(190,.16,.12,{type:'sine',v:.5,to:90});N(.16,.08,{f:1800,v:.25});N(.42,.9,{type:'highpass',f:5200,v:.22})},
  crickets(){for(let r=0;r<3;r++)for(let i=0;i<5;i++)T(4300+i*20,r*.62+i*.055,.035,{type:'sine',v:.05})},
  gravy(){for(let i=0;i<9;i++)T(180+i*45,i*.09,.13,{type:'sine',v:.22,to:260+i*70})},
  gold(){[1047,1319,1568,2093,2637].forEach((f,i)=>T(f,i*.08,.5,{type:'sine',v:.2}))},
  horn(){[0,.16,.32].forEach((t,i)=>{T(415,t,i==2?.6:.12,{type:'sawtooth',v:.14});T(523,t,i==2?.6:.12,{type:'sawtooth',v:.12})})}
 }[k]||(()=>{}))()},
 // step sequencer, 16ths. Two bars of bass, clav and a call-and-answer lead in D dorian.
 play(kind){this.stop();if(!this.ctx||!this.music||!kind)return;this.kind=kind;const bpm={theme:126,lobby:104,think:112}[kind],st=60/bpm/4;let i=0,next=this.ctx.currentTime+.06;
  const hz=n=>146.83*2**(n/12),B=[0,,,0,,,3,,5,,,5,,7,,5,-2,,,-2,,,2,,3,,5,,7,,3,],C=[,,7,,,10,,,,,7,,10,,,,,,5,,,9,,,,,5,,10,,9,],L1=[12,,,15,,14,12,,,17,,,15,,12,,10,,,14,,12,10,,7,,10,,12,,,],L2=[19,,17,,15,,,17,,,15,14,12,,,,14,,14,15,,14,10,,12,,,,,,,,];
  const go=()=>{const c=this.ctx;while(next<c.currentTime+.25){const t=Math.max(0,next-c.currentTime),s=i%32,bar=Math.floor(i/32)%4,o={out:this.mg};
   if(B[s]!==undefined)this.tone(hz(B[s])/2,t,st*1.9,{type:'sawtooth',v:kind=='think'?.12:.2,...o});
   if(kind!='think'&&C[s]!==undefined){this.tone(hz(C[s])*2,t,st*.8,{type:'square',v:.05,...o});this.tone(hz(C[s]+5)*2,t,st*.8,{type:'square',v:.04,...o})}
   if(kind=='theme'||(kind=='lobby'&&bar>1)){const l=bar%2?L2:L1;if(l[s]!==undefined)this.tone(hz(l[s])*2,t,st*1.7,{type:'triangle',v:kind=='theme'?.24:.1,...o})}
   if(s%8==0)this.tone(130,t,.14,{type:'sine',v:.42,to:45,...o});if(s%16==8||s%16==4&&kind=='theme')this.noise(t,.12,{f:1900,v:kind=='think'?.05:.16,...o});if(s%2==0)this.noise(t,.035,{type:'highpass',f:7500,v:s%4==2?.09:.045,...o});
   next+=st;i++}};go();this.mt=setInterval(go,60)},
 stop(){clearInterval(this.mt);this.kind=null},
 pick(){const v=(window.speechSynthesis?speechSynthesis.getVoices():[]).filter(v=>/^en/i.test(v.lang));if(!v.length)return[];const f=r=>v.find(x=>r.test(x.name));return[f(/Google UK English Male|Daniel|Guy|Ryan|David/)||v[0],f(/Google UK English Female|Google US English|Samantha|Aria|Zira/)||v[v.length-1]]},
 duck(on){if(this.mg)this.mg.gain.setTargetAtTime(on?.16:.5,this.ctx.currentTime,.12)},
 crowd(k,v=.55){if(!this.on||!this.ctx)return;V.clip('c_'+k).then(b=>{if(!b)return;const s=this.ctx.createBufferSource(),g=this.ctx.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(this.out);s.start()})},
 sys(text,who,end){if(!window.speechSynthesis)return false;const vs=this.pick();if(!vs.length)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=vs[who=='toaster'?1:0];u.pitch=who=='toaster'?1.75:.85;u.rate=1.1;u.onend=u.onerror=end;this.u=u;speechSynthesis.speak(u);return true}catch(e){return false}},
 // returns false when nothing will be spoken, so the caption timing is used instead
 talk(text,who,end){if(!this.voice||!this.ctx)return false;const id=this.tid=(this.tid||0)+1;V.stop();V.plan(text,who).then(b=>{if(this.tid!==id)return;if(b.every(x=>x))V.play(b,who,end);else if(!this.sys(plain(text),who,end))setTimeout(end,900+text.length*45)});return true},
 hush(){this.tid=(this.tid||0)+1;V.stop();try{speechSynthesis.cancel()}catch(e){}}
};
if(window.speechSynthesis)speechSynthesis.getVoices();
