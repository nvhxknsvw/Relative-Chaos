// ---------- Relay: a tiny MQTT 3.1.1 client (QoS 0). Messages go through every relay at once and are de-duplicated. ----------
const RELAYS=(new URLSearchParams(location.search).get('relay')||'wss://broker.emqx.io:8084/mqtt,wss://broker.hivemq.com:8884/mqtt,wss://test.mosquitto.org:8081/mqtt').split(',');
const enc=new TextEncoder,dec=new TextDecoder;
class Relay{
  constructor(url,sub,onmsg,onstate){Object.assign(this,{url,sub,onmsg,onstate,up:false,dead:false,back:1000});this.open()}
  open(){if(this.dead)return;clearTimeout(this.rt);let ws;try{ws=new WebSocket(this.url,'mqtt')}catch(e){return this.retry()}
    this.ws=ws;ws.binaryType='arraybuffer';this.buf=new Uint8Array(0);
    const kill=setTimeout(()=>{if(!this.up)ws.close()},9000);
    ws.onopen=()=>{const id='rc'+Math.random().toString(36).slice(2,14);this.tx(0x10,[...this.s('MQTT'),4,2,0,50,...this.s(id)])};
    ws.onmessage=e=>this.feed(new Uint8Array(e.data));
    ws.onclose=()=>{clearTimeout(kill);if(this.ws!==ws)return;clearInterval(this.pt);this.up=false;this.onstate();this.retry()};
    ws.onerror=()=>{}}
  retry(){clearTimeout(this.rt);this.rt=setTimeout(()=>this.open(),this.back);this.back=Math.min(this.back*1.7,12000)}
  s(t){const b=enc.encode(t);return[b.length>>8,b.length&255,...b]}
  tx(h,body){let n=body.length,l=[];do{let d=n%128;n=n>>7;if(n)d|=128;l.push(d)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);if(this.ws.readyState===1)this.ws.send(o)}
  feed(d){const b=new Uint8Array(this.buf.length+d.length);b.set(this.buf);b.set(d,this.buf.length);this.buf=b;
    for(;;){const a=this.buf;if(a.length<2)return;let i=1,m=1,n=0,c;do{if(i>=a.length)return;c=a[i++];n+=(c&127)*m;m*=128}while(c&128);if(a.length<i+n)return;this.pkt(a[0],a.subarray(i,i+n));this.buf=a.slice(i+n)}}
  pkt(h,p){const t=h>>4;if(t===2){if(p[1]!==0)return this.ws.close();this.up=true;this.back=1000;this.tx(0x82,[0,1,...this.s(this.sub),0]);clearInterval(this.pt);this.pt=setInterval(()=>this.tx(0xC0,[]),25000);this.onstate()}
    else if(t===3){const l=p[0]<<8|p[1];this.onmsg(dec.decode(p.subarray(2+l)))}}
  pub(topic,text){if(!this.up)return;const a=this.s(topic),b=enc.encode(text),o=new Uint8Array(a.length+b.length);o.set(a);o.set(b,a.length);this.tx(0x30,o)}
  close(){this.dead=true;clearTimeout(this.rt);clearInterval(this.pt);this.ws&&this.ws.close()}
}
class Net{
  constructor(code,host,onmsg,onstate){const base='relative-chaos/v1/'+code+'/';this.out=base+(host?'h':'c');this.seen=new Map;this.n=0;this.me=Math.random().toString(36).slice(2,8);
    const m=t=>{let o;try{o=JSON.parse(t)}catch(e){return}if(!o||typeof o!=='object'||this.seen.has(o._))return;this.seen.set(o._,1);if(this.seen.size>600)this.seen.delete(this.seen.keys().next().value);try{onmsg(o)}catch(e){console.error(e)}};
    this.r=RELAYS.map(u=>new Relay(u,base+(host?'c':'h'),m,()=>onstate&&onstate(this.up)));
    this.vis=()=>{if(!document.hidden)this.r.forEach(r=>{if(!r.up||r.ws.readyState>1){r.back=1000;r.open()}})};document.addEventListener('visibilitychange',this.vis)}
  get up(){return this.r.filter(r=>r.up).length}
  send(o){o._=this.me+(this.n++);const t=JSON.stringify(o);this.r.forEach(r=>r.pub(this.out,t))}
  close(){document.removeEventListener('visibilitychange',this.vis);this.r.forEach(r=>r.close())}
}
