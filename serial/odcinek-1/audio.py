import json,subprocess,numpy as np,soundfile as sf,mido
from scipy.signal import butter,sosfilt,resample_poly
from pedalboard import Pedalboard,Compressor,Reverb,HighpassFilter,LowpassFilter,Gain,Limiter,HighShelfFilter
SR=44100;N=int(79.8*SR);R=np.random.default_rng(3)
bus=lambda:np.zeros((2,N),np.float32)
def put(b,x,t,g=1,pan=0):
    x=np.asarray(x,np.float32); x=np.stack([x,x]) if x.ndim==1 else x
    i=int(t*SR); n=min(x.shape[1],N-i)
    if n>0: b[0,i:i+n]+=x[0,:n]*g*min(1,1-pan); b[1,i:i+n]+=x[1,:n]*g*min(1,1+pan)
T=lambda d:np.arange(int(d*SR))/SR
def nz(d,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),R.standard_normal(int(d*SR)))
ex=lambda t,k:np.exp(-t*k)
def fade(x,a=.01,b=.05):
    n=len(x);e=np.minimum(1,np.minimum(np.arange(n)/(a*SR),(n-np.arange(n))/(b*SR)));return x*e
# --- muzyka
def song(name,bpm,ev,prog):
    m=mido.MidiFile(ticks_per_beat=480)
    a=[]
    for ch,b,n,v,l in ev: a+=[(b,1,ch,n,v),(b+l,0,ch,n,0)]
    a.sort(); tr=mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm)))
    for ch,p in prog.items(): tr.append(mido.Message('program_change',channel=ch,program=p))
    last=0
    for b,on,ch,n,v in a:
        k=int(b*480); tr.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=n,velocity=int(v),time=k-last)); last=k
    m.save(name+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.8','-r',str(SR),'-F',name+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',name+'.mid'],check=True,capture_output=True)
    x,_=sf.read(name+'.wav'); return x.T.astype(np.float32)
CH=[([50,57,60,64,65],38),([43,53,59,62,64],31),([48,55,59,62,64],36),([45,55,60,61,64],33)] # Dm9 G13 Cmaj9 A7
ev=[];sw=.12
for bar in range(9):
    c,b=CH[bar%4]; o=bar*4
    for st,l in((0,1.6),(2.5+sw,1.2)):
        for i,n in enumerate(c): ev.append((0,o+st+i*.02,n,52+R.integers(0,14),l))
    ev+=[(1,o,b,84,1.4),(1,o+1.5+sw,b+7,66,.4),(1,o+2.5+sw,b+12,74,1)]
    mel=[[(0,76),(1,74),(1.5,72),(3,69)],[(0.5,71),(2,74),(2.5,71)],[(0,67),(1.5,71),(2,72),(3.5,76)],[(1,73),(2,69),(3,67)]][bar%4]
    if bar>1: ev+=[(2,o+s+(sw if s%1 else 0),n,58,.8) for s,n in mel]
    for k in range(8): ev.append((9,o+k*.5+(sw if k%2 else 0),42,40+18*(k%2==0)+R.integers(0,8),.1))
    ev+=[(9,o,36,98,.2),(9,o+2.5+sw,36,82,.2),(9,o+1,37,78,.2),(9,o+3,37,82,.2),(9,o+1,39,30,.2),(9,o+3,39,34,.2)]
lofi=song('lofi',80,ev,{0:4,1:32,2:26})
lofi=Pedalboard([LowpassFilter(5200),HighpassFilter(45),Compressor(-20,3),Reverb(.3,wet_level=.12)])(lofi,SR)
ev=[]
for bar,(c,b) in enumerate([([53,60,64,67],41),([55,59,62,67],43),([57,60,64,67],45),([48,55,59,64],36),([53,60,64,67],41)]):
    for k in range(8): ev.append((0,bar*4+k*.5,c[[0,1,2,3,2,1,2,3][k]],56+8*(k==0),1.4))
    ev+=[(1,bar*4,n,38,4.2) for n in c[1:]]+[(2,bar*4,b,60,3.5)]
    ev+=[(3,bar*4+s,n,62,1.6) for s,n in [[(0,79),(2,76)],[(0,74),(3,72)],[(0,72),(2,76)],[(0,71)],[(0,72)]][bar]]
warm=song('warm',84,ev,{0:24,1:89,2:32,3:0})
warm=Pedalboard([Reverb(.6,wet_level=.25),LowpassFilter(8000)])(warm,SR)
mus=bus()
a=lofi[:,:int(24.75*SR)].copy()
# zatrzymana taśma
n=int(.75*SR); tail=a[:,-n:]; ix=np.cumsum(np.linspace(1,0,n)**1.2); a[:,-n:]=np.stack([np.interp(ix,np.arange(n),ch) for ch in tail])*np.linspace(1,.3,n)
put(mus,a,5.7,.8)
w=warm[:,:int(12.3*SR)].copy(); w[:,-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); w[:,:int(.4*SR)]*=np.linspace(0,1,int(.4*SR)); put(mus,w,61.4,.75)
# --- tło
amb=bus()
def ambience(t0,t1,kind):
    d=t1-t0
    for p in(-.4,.4):
        put(amb,fade(nz(d,60,500)*(1+.3*np.sin(T(d)*.7+p)),.25,.25),t0,.016,p)
        if kind=='night': put(amb,fade(nz(d,150,900),.2,.2),t0,.006,p)
    if kind in('day','city'):
        t=t0+.4
        while t<t1-.6:
            f=R.uniform(2800,4600); p=R.uniform(-.8,.8)
            for k in range(R.integers(2,6)):
                q=T(.07); put(amb,np.sin(2*np.pi*(f*q+R.uniform(-9000,9000)*q*q))*np.sin(np.pi*q/.07),t+k*.1,.018 if kind=='day' else .009,p)
            t+=R.uniform(.9,2.6)
    if kind=='night':
        t=t0
        while t<t1-.4:
            q=T(.32); put(amb,np.sin(2*np.pi*4300*q)*(np.sin(2*np.pi*28*q)>0)*np.sin(np.pi*q/.32),t,.007,.5); t+=.75
ambience(0,4.25,'city');ambience(5.7,8.9,'day');ambience(8.9,34.6,'room');ambience(34.6,65.3,'city');ambience(65.3,73.6,'night')
# --- efekty
fx=bus()
def ding(f,d,k): q=T(d); return sum(np.sin(2*np.pi*f*r*q)*g*ex(q,k*(1+i*.4)) for i,(r,g) in enumerate([(1,1),(2.76,.6),(5.4,.35),(8.9,.2)]))
q=T(.25); plop=np.sin(2*np.pi*(260*q+1500*q*q))*ex(q,16)
put(fx,ding(2900,.3,14),.42,.05); put(fx,plop,.9,.6); put(fx,nz(.5,500,5000)*ex(T(.5),9),.92,.22); [put(fx,np.sin(2*np.pi*(f*T(.08)+4000*T(.08)**2))*ex(T(.08),40),1.15+i*.11,.16,p) for i,(f,p) in enumerate([(700,.3),(950,-.3),(820,.1)])]
q=T(.55); scr=nz(.55,500,4200)*np.abs(np.sin(2*np.pi*(5*q-5*q*q)))+.5*np.sin(2*np.pi*np.cumsum(900+700*np.sin(2*np.pi*4*q))/SR)*np.sin(np.pi*q/.55); put(fx,fade(scr),4.22,.3)
put(fx,nz(.3,200,2500)*np.sin(np.pi*T(.3)/.3)**2,4.4,.2)
for t in(12.68,12.86,13.88,14.05): put(fx,nz(.16,900,5200)*np.sin(np.pi*T(.16)/.16),t,.16,-.3 if t<13.5 else .3)
put(fx,plop,14.75,.12)
for c0 in(15.3,16.55):
    put(fx,ding(2100,.25,18),c0+.12,.05)
    for k in range(4 if c0<16 else 3): put(fx,sum(np.roll(nz(.12,900,6500)*ex(T(.12),45),int(R.uniform(0,.05)*SR)) for _ in range(4)),c0+.72+k*.24,.1)
for k in(0,.9): 
    if 17.8+k<19.5: q=T(.55); put(fx,fade((np.sign(np.sin(2*np.pi*155*q))*.5+np.sin(2*np.pi*78*q))),17.8+k,.09); [put(fx,ding(f,.35,9),17.82+k+i*.13,.07) for i,f in enumerate((1047,1319,1568,1319))]
put(fx,nz(.3,200,1800)*np.sin(np.pi*T(.3)/.3),19.55,.12); put(fx,np.sin(2*np.pi*85*T(.2))*ex(T(.2),24)+nz(.2,100,900)*ex(T(.2),40),19.85,.4)
put(fx,sum(np.sin(2*np.pi*(320+60*np.sin(9*T(.5)))*T(.5)*h)/h for h in(1,2,3))*np.sin(np.pi*T(.5)/.5),20.7,.05)
put(fx,nz(1.1,400,2600)*np.sin(np.pi*T(1.1)/1.1)**2,25.2,.13)
for t in(30.9,31.7,32.5):
    put(fx,nz(.09,2500,11000)*ex(T(.09),30),t-.05,.4,.1); put(fx,ding(3300,.12,60),t,.22,.1); put(fx,nz(.05,300,2000)*ex(T(.05),90),t+.02,.4,.1)
def step(t,g,p=0): put(fx,nz(.12,120,1500)*ex(T(.12),38),t,g,p)
step(34.8,.12,.3);step(35.05,.12,.3)
put(fx,nz(.5,500,3500)*np.sin(np.pi*T(.5)/.5)**2,49.4,.08,.3);step(50.1,.22,.3)
put(fx,nz(.4,500,3500)*np.sin(np.pi*T(.4)/.4)**2,59.4,.08,.3)
for i in range(9): step(61.4+i*.349/2*1.0,.32*(1-i*.09),min(.9,.3+i*.08))
put(fx,plop[::-1],64.0,.2); [put(fx,np.sin(2*np.pi*(900*T(.07)+6000*T(.07)**2))*ex(T(.07),45),64.3+i*.2,.12) for i in range(4)]
put(fx,ding(2637,1.2,4),64.65,.07); put(fx,ding(2200,.6,9),65.9,.03)
tick=nz(.02,1500,7000)*ex(T(.02),200)
put(fx,tick,70.5,.6);[put(fx,tick,70.85+i*.055*(1+i*.07),.22) for i in range(12)];put(fx,tick,72.1,.6);put(fx,ding(1319,.4,10),72.12,.08)
for i in range(8):
    t=73.7+i*.5
    if t<77.3:
        for k in range(3): q=T(.075); put(fx,fade(np.sign(np.sin(2*np.pi*988*q))*.5+np.sin(2*np.pi*1976*q)*.5,.003,.01),t+k*.1,.05 if t<74.8 else .085)
for t in(75.9,76.5,77.0):
    for o,g in((0,1),(.16,.7)): q=T(.2); put(fx,np.sin(2*np.pi*(62*q-60*q*q))*ex(q,14),t+o,.42*g)
q=T(2.2); put(fx,np.sin(2*np.pi*(48*q+6*(1-ex(q,9))))*ex(q,2.2)+nz(2.2,60,500)*ex(q,7)*.5,77.5,.42); put(fx,ding(1760,1.5,3),78.3,.05)
fx=Pedalboard([Reverb(.25,wet_level=.1,dry_level=.9)])(fx,SR)
# --- głosy
vo=bus();L=json.loads(open('lines.js').read()[12:])
for l in L:
    x,sr=sf.read(f"vo/{l['id']}.wav"); x=resample_poly(x,SR,sr).astype(np.float32); x=np.concatenate([x,np.zeros(SR,np.float32)])
    off=l['id'][0]=='o'
    fxs=[HighpassFilter(85),Compressor(-20,3.5,4,90),HighShelfFilter(5500,2.5),Gain(4)]+([Reverb(.12,wet_level=.05)] if off else [Reverb(.28,damping=.7,wet_level=.09)])
    y=Pedalboard(fxs)(x,SR); rms=np.sqrt((y[abs(y)>.02]**2).mean()); put(vo,y*.17/rms,l['t'],1,{'m':.12,'b':-.08}.get(l['id'][0],0))
# ducking
e=np.abs(vo).max(0); k=int(.12*SR); e=np.convolve(e,np.ones(k)/k,'same'); g=1-.55*np.clip(e/.06,0,1)
out=vo+mus*g+amb*(.5+.5*g)+fx
blk=int(4.0*SR)
out=Pedalboard([Gain(3),Limiter(-1.5,120)])(out,SR)
sf.write('mix.wav',out.T,SR)
for a,b in((0,4),(6,30),(31,33),(35,60),(62,73),(74,79)): print(a,b,'RMS dB vo/mus/fx',[round(20*np.log10(np.sqrt((z[:,a*SR:b*SR]**2).mean())+1e-6),1) for z in(vo,mus,fx)])
