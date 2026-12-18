"""Render one local sample bank for the interactive song, FluidR3 GM and original vowel synthesis."""
import ctypes as C, numpy as np, subprocess
from scipy.signal import butter,sosfilt
from pathlib import Path
dest=Path(__file__).resolve().parents[1]/'public'/'ost'
R=22050
lib=C.CDLL('libfluidsynth.so.3')
def fn(name,ret=C.c_int,args=()):
 f=getattr(lib,name);f.restype=ret;f.argtypes=args;return f
P=C.c_void_p
settings=fn('new_fluid_settings',P)()
fn('fluid_settings_setnum',args=[P,C.c_char_p,C.c_double])(settings,b'synth.sample-rate',R)
synth=fn('new_fluid_synth',P,[P])(settings)
def call(k,*args):return getattr(lib,'fluid_synth_'+k)(P(synth),*args)
assert call('sfload',b'/usr/share/sounds/sf2/FluidR3_GM.sf2',1)>=0
call('set_reverb_on',0);call('set_chorus_on',0)
def render(n):
 x=np.empty(n,dtype='f');y=x.copy()
 call('write_float',n,P(x.ctypes.data),0,1,P(y.ctypes.data),0,1)
 return (x+y)/2
rng=np.random.default_rng(24)
def vowel(n,v,style):
 """Glottal pulses through five formants. Pitch drifts a little; vibrato waits until the note is settled."""
 t=np.arange(4*R)/R
 senior=style=='senior';kid=style=='vale'
 f=440*2**((n-69)/12)
 def wander(rate,seed):
  k=np.random.default_rng(seed).normal(size=int(4*rate)+3)
  return np.interp(t*rate,np.arange(len(k)),k)
 seed=n*31+ord(v)
 depth=np.clip((t-.42)/.7,0,1)*(5 if kid else 34 if senior else 24)
 cents=-34*np.exp(-t*30)+depth*np.sin(2*np.pi*np.cumsum((4.6 if senior else 5.4)+.25*wander(3,seed))/R)
 cents=cents+3.5*wander(5,seed+1)+1.4*wander(55,seed+2)
 ph=np.cumsum(f*2*np.pi/R*2**(cents/1200))
 form={'a':[820,1300,2850],'e':[480,2150,2850],'i':[320,2650,3250],'o':[500,930,2750],'u':[360,820,2700],'m':[260,1150,2300]}[v]+[3700,4600]
 gains=[1,.5,.3,.2,.08] if v!='m' else [1,.05,.03,.01,.004]
 size=1.18 if kid else .95 if senior else 1
 # Louder notes are brighter: the upper harmonics open with the note.
 open_=np.clip(t/.16,0,1)*(1+.06*wander(4,seed+3))
 y=0
 for h in range(1,int(7000/f)+1):
  a=sum(g/(1+((f*h-F*size)/w)**2) for F,g,w in zip(form,gains,[90,105,150,210,260]))
  y=y+np.sin(ph*h+.4*h*h%6.28)*(.07+a)/h**(.75 if v!='m' else 1.1)*open_**min(2,h/7)
 y/=np.max(abs(y))
 air=sosfilt(butter(2,[2200,7500],fs=R,btype='bandpass',output='sos'),rng.normal(size=len(t)))
 # Breath follows the pulse of the voice instead of sitting on top of it.
 return y*(1+.03*np.sin(2*np.pi*5.4*t)*np.clip(t-.5,0,1))+.017*air*(.5+.5*np.cos(ph))*(1+4*np.exp(-t*16))*(2 if senior else 1)
out=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','64k',str(dest/'timbres.mp3')],stdin=subprocess.PIPE)
def write(x):
 x[-2000:]*=np.linspace(1,0,2000)
 out.stdin.write((x*.8/max(abs(x.max()),abs(x.min()))).astype('f').tobytes())
for prog in [24,0,42,10,48]:
 call('program_change',0,prog)
 for n in range(36,85,4):
  call('noteon',0,n,62)
  x=render(4*R)
  call('all_sounds_off',0);render(512)
  write(x)
for style in ['ceci','vale','senior']:
 for v in ('m' if style=='senior' else 'aeioum'):
  for n in range(57,74,4):write(vowel(n+(12 if style=='vale' else -12 if style=='senior' else 0),v,style))
out.stdin.close();assert out.wait()==0
