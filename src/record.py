import json,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');os.makedirs('audio',exist_ok=True)
SP={'big':1.08,'dry':.93,'ask':1.0,'name':1.0}
def save(p,a,sr):
  i=np.where(np.abs(a)>.01)[0]
  if len(i): a=a[max(0,i[0]-300):i[-1]+900]
  a=a/max(.05,np.abs(a).max())*.92; a[-400:]*=np.linspace(1,0,400); sf.write(p,a.astype('float32'),sr,format='MP3')
def crowd(name,text,n,seed):
  r=np.random.default_rng(seed);vs=['af_heart','am_puck','af_nova','am_adam','bf_emma','am_echo','af_sky','bm_lewis','af_sarah','am_liam'];out=np.zeros(24000*5)
  for i in range(n):
    a,sr=k.create(text,voice=vs[i%len(vs)],speed=float(r.uniform(.95,1.25)));f=r.uniform(.88,1.22);a=np.interp(np.arange(0,len(a),f),np.arange(len(a)),a);s=int(r.uniform(0,.5)*24000);e=min(len(out),s+len(a));out[s:e]+=a[:e-s]*r.uniform(.5,1)
  save(f'audio/{name}.mp3',out,24000)
for n,t in [('c_good','Good answer! Good answer!'),('c_oh','Oh no!'),('c_steal','Steal it! Steal it! Steal it!'),('c_yeah','Yeah! Woo!'),('c_what','What?')]:
  if not os.path.exists(f'audio/{n}.mp3'): crowd(n,t,9,len(t))
c=json.load(open('clips.json'));c.sort(key=lambda x:{'big':0,'dry':0,'ask':1,'name':2}[x[3]])
for i,(key,who,s,st) in enumerate(c):
  p=f'audio/{key}.mp3'
  if os.path.exists(p): continue
  a,sr=k.create(s,voice='af_bella' if who=='toaster' else 'am_fenrir',speed=SP[st]*(.92 if who=='toaster' else 1),lang='en-us');save(p,a,sr)
  if i%50==0: print(i,len(c),flush=True)
print('done')
