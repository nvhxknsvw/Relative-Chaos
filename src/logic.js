// ---------- Questions and answer matching ----------
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const pickOf=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function points(q,n){let h=hash(q);const r=()=>{h=Math.imul(h^h>>>15,2246822519)+0x9e3779b9>>>0;return h/4294967296};
  const w=Array.from({length:n},(_,i)=>.74**i*(.82+r()*.36)).sort((a,b)=>b-a),t=w.reduce((a,b)=>a+b),S=85+Math.floor(r()*13);let p=w.map(x=>Math.max(2,Math.round(x/t*S)));for(let i=1;i<n;i++)if(p[i]>=p[i-1])p[i]=Math.max(1,p[i-1]-1);return p}
function parseQ(txt){const out=[];let cat='';for(const l of txt.split('\n')){if(!l.trim())continue;if(l[0]==='#'){cat=l.slice(1).trim();continue}const[q,...a]=l.split('|'),p=points(q,a.length);out.push({cat,q,ans:a.map((x,i)=>{const al=x.split('/').map(s=>s.trim()).filter(Boolean);return{t:al[0],al,p:p[i]}})})}return out}
const STOP=new Set('a an the my your his her their our some of to in on at for with is are it its im i am and be being get getting do does doing too so very really that this they them he she you me something someone somebody one just up out'.split(' '));
const SYN={};`mom mother mommy mama mum|dad father daddy papa|tv television telly tvs|phone cellphone iphone smartphone cell mobile|car vehicle automobile auto|kid child children toddler|money cash dollars bucks|bathroom restroom washroom|clothes clothing outfit|dog puppy doggy pup doggo|cat kitty kitten|grandma grandmother granny nana|grandpa grandfather gramps|couch sofa|fridge refrigerator|soda pop|photo picture pic photograph|fart gas toot farting|puke vomit barf|alcohol booze liquor|doctor physician|police cops cop|scared afraid|yell shout holler|argue argument fight fighting bicker|tired sleepy exhausted|garbage trash rubbish|present gift|costco warehouse`.split('|').forEach(g=>{const w=g.split(' ');w.forEach(x=>SYN[x]=w[0])});
const stem=w=>{if(SYN[w])return SYN[w];let x=w;if(x.length>4&&x.endsWith('ies'))x=x.slice(0,-3)+'y';else if(x.length>3&&x.endsWith('s')&&!x.endsWith('ss')&&!x.endsWith('us'))x=x.slice(0,-1);if(SYN[x])return SYN[x];if(x.length>5&&x.endsWith('ing'))x=x.slice(0,-3);else if(x.length>4&&x.endsWith('ed'))x=x.slice(0,-2);if(x.length>3&&x[x.length-1]===x[x.length-2]&&!/[aeiouls]$/.test(x))x=x.slice(0,-1);if(SYN[x])return SYN[x];if(x.length>3&&x.endsWith('e'))x=x.slice(0,-1);return x};
const raw=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
const toks=s=>{const w=raw(s).split(' ').filter(Boolean),k=w.filter(x=>!STOP.has(x));return(k.length?k:w).map(stem)};
function lev(a,b,max){if(Math.abs(a.length-b.length)>max)return 9;let p2,p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1)}p2=p;p=c}return p[b.length]}
const near=(a,b)=>{if(a===b)return true;const n=Math.min(a.length,b.length);if(n<4||a[0]!==b[0]&&n<6)return false;return lev(a,b,2)<=(n>=8?2:n>=5?1:0)};
function score(g,al){if(raw(g)===raw(al))return 120;const G=toks(g),P=toks(al);if(!G.length||!P.length)return 0;
  const inG=P.filter(p=>G.some(x=>near(x,p))).length,inP=G.filter(x=>P.some(p=>near(x,p))).length;
  if(inG===P.length&&inP===G.length)return 110;const jg=G.join(''),jp=P.join('');if(jg.length>4&&near(jg,jp))return 100;
  if(G.length<=6&&inG===P.length&&(jp.length>2||G.length<3))return 78+Math.min(18,jp.length);
  if(inP===G.length&&jg.length>2&&inP/P.length>=.5)return 60+30*inP/P.length;
  if(P.length>2&&inG/P.length>=.66&&inP/G.length>=.6)return 58;return 0}
function match(guess,ans){let best=-1,bs=55;if(!raw(guess))return-1;ans.forEach((a,i)=>a.al.forEach(x=>{const s=score(guess.slice(0,60),x);if(s>bs){bs=s;best=i}}));return best}
