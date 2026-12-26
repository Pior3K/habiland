import json,subprocess,glob,re,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
from pedalboard import *
SR=44100;D=80;N=D*SR;R=np.random.default_rng(3);S='..'
G=f'{S}/sfx/game-sound-effects/package/public/sounds/';F=f'{S}/sfx/_fastmotion_sfx/package/sounds/';M=f'{S}/sfx/media-cut-workbench-sounds-sfx/package/audio/'
C={}
def ld(p):
    if p not in C:
        r=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
        C[p]=np.frombuffer(r,np.float32).reshape(-1,2).T.copy()
    return C[p]
bus=lambda:np.zeros((2,N),np.float32)
def pit(x,r):
    n=int(x.shape[-1]/r);i=np.arange(n)*r;k=np.arange(x.shape[-1]);return np.stack([np.interp(i,k,c) for c in x]).astype(np.float32)
def put(b,x,t,g=1,pan=0,a=0,z=0,r=1,peak=True,dur=None):
    if isinstance(x,str): x=ld(x)
    x=np.atleast_2d(x); x=np.repeat(x,2,0) if x.shape[0]==1 else x
    if r!=1: x=pit(x,r)
    if peak: # ucina ciszę z przodu i normalizuje
        m=abs(x).max(0);q=np.argmax(m>.06*m.max());x=x[:,max(0,q-60):]/(m.max()+1e-9)
    if dur: x=x[:,:int(dur*SR)]
    x=x*g;n=x.shape[1]
    if a: k=min(n,int(a*SR));x[:,:k]*=np.linspace(0,1,k)
    k=min(n,int((z or .004)*SR));x[:,-k:]*=np.linspace(1,0,k)
    i=int(t*SR);n=min(n,N-i)
    if n>0:b[0,i:i+n]+=x[0,:n]*min(1,1-pan);b[1,i:i+n]+=x[1,:n]*min(1,1+pan)
# ---------- instrumenty z próbek
def bank(files,rx,f):
    o={}
    for p in files:
        m=re.search(rx,p)
        if m:o[f(m)]=p
    return o
rh=lambda v:bank(glob.glob(f'{S}/src/rhodes/jRhodes3d-mono/*_{v}.flac'),r'A_(\d+)__',lambda m:int(m[1]))
NN={'C#':1,'D#':3,'F':5,'G':7,'A':9,'B':11};kn=bank(glob.glob(f'{S}/src/knight/*.wav'),r'rr1_([A-G]#?)(\d)',lambda m:NN[m[1]]+12*(int(m[2])+OCT))if 0 else None
def f0(x):
    y=x[0,int(.15*SR):int(.15*SR)+16384]*np.hanning(16384);s=np.abs(np.fft.rfft(y,65536));h=s[:16000].copy()
    for k in(2,3):h*=s[::k][:16000][:len(h)] if len(s[::k])>=16000 else np.pad(s[::k],(0,16000-len(s[::k])))
    return (np.argmax(h[60:])+60)*SR/65536
OCT=round((69+12*np.log2(f0(ld(f'{S}/src/knight/Player_vl1_rr1_A3.wav'))/440)-9)/12)-3
kn=bank(glob.glob(f'{S}/src/knight/*.wav'),r'rr1_([A-G]#?)(\d)',lambda m:NN[m[1]]+12*(int(m[2])+OCT))
def note(b,bk,t,n,g,l,pan=0,rel=.25):
    k=min(bk,key=lambda q:abs(q-n));x=ld(bk[k]);m=abs(x).max(0);q=np.argmax(m>.02*m.max());x=x[:,max(0,q-80):q+int(6*SR)]
    x=pit(x,2**((n-k)/12))[:,:int((l+rel)*SR)].copy();r=int(rel*SR)
    if x.shape[1]>r:x[:,-r:]*=np.linspace(1,0,r)**2
    put(b,x/(m.max()+1e-9)*g,t,1,pan,peak=False)
RH={v:rh(v) for v in(1,2,3,4,5)};print('oktawa',OCT,'rhodes',sorted(RH[2]),'knight',sorted(kn))
sp=f'{S}/src/spi/etc/samples/'
# ---------- lo-fi 78 bpm
ep=bus();dr=bus();bs=bus();pn=bus();B=60/78;T0=5.7
CH=[([53,57,60,64],38,[76,None,74,72]),([53,57,59,64],43,[None,71,74,None]),([52,55,59,62],36,[67,None,71,74]),([52,55,60,61],33,[73,None,69,None])]
bar=0
while T0+bar*4*B<30.6:
    t=T0+bar*4*B;c,b,ml=CH[bar%4];h=lambda s:.004*R.standard_normal()
    for st,l,g in((0,1.55,.30),(1.66,.7,.17),(2.5,1.3,.25)):
        for i,n in enumerate(c):note(ep,RH[3 if g<.2 else 2 if 2 in RH else 1],t+st*B+i*.014+h(0),n,g*(1+.12*R.standard_normal()),l*B,(-.25,.1,.25,-.1)[i])
    for s,n,l,g in((0,b,1.3,.62),(1.66,b+7 if b<41 else b-5,.55,.4),(2.5,b,1.2,.55),(3.66,b+12 if b<36 else b-1 if 0 else b+2,.3,.3)):note(bs,RH[2],t+s*B,n,g,l*B,0,.08)
    if bar>=1:
        for k,n in enumerate(ml):
            if n:note(pn,kn,t+(k+(.66 if (k+bar)%2 else 0))*B+h(0),n,.2,1.4*B,.2,.5)
    if bar>=1 or 1:
        for s,g in((0,.85),(1.66,.42),(2.5,.7)):put(dr,sp+'bd_jazz.flac',t+s*B+h(0),g)
        for s in(1,3):put(dr,sp+'drum_snare_soft.flac',t+s*B+.012+h(0),.5,.05);put(dr,sp+'sn_dub.flac',t+s*B+.012,.12)
        for k in range(8):put(dr,sp+('drum_cymbal_pedal.flac' if k==7 else 'drum_cymbal_closed.flac'),t+(k//2+(.62 if k%2 else 0))*B+h(0),(.17 if k%2==0 else .10)*(1+.2*R.standard_normal()),.25)
    bar+=1
ep=Pedalboard([Chorus(.7,.18,7,.1,.35),LowpassFilter(4200),HighpassFilter(140)])(ep,SR)
bs=Pedalboard([LowpassFilter(420),Compressor(-18,3),Gain(3)])(bs,SR)
pn=Pedalboard([HighpassFilter(250),LowpassFilter(5200),Delay(.75*B,.3,.22),Reverb(.5,wet_level=.22)])(pn,SR)
dr=Pedalboard([Bitcrush(12),LowpassFilter(7800),Compressor(-16,3,8,80),Reverb(.12,wet_level=.06)])(dr,SR)
mus=ep*.95+bs*.8+pn*.8+dr*.62
sd=np.convolve(np.abs(dr[0]),np.ones(3000)/3000,'same');mus-= (ep*.95+bs*.4)*np.clip(sd*2,0,.35)
# kołysanie taśmy
i=np.arange(N,dtype=np.float64);w=i+np.sin(i/SR*2*np.pi*.55)*55+np.sin(i/SR*2*np.pi*5.2)*2.2;mus=np.stack([np.interp(w,i,c) for c in mus]).astype(np.float32)
a,b_=int(29.55*SR),int(30.45*SR);n=b_-a;tail=mus[:,a:b_].copy();ix=np.cumsum(np.linspace(1,0,n)**1.1);mus[:,a:b_]=np.stack([np.interp(ix,np.arange(n),c) for c in tail])*np.linspace(1,.25,n);mus[:,b_:]=0
hs=ld(sp+'vinyl_hiss.flac');hs=hs/(np.sqrt((hs**2).mean()))*.006;t=T0
while t<29.6:put(mus,hs,t,1,peak=False,dur=min(hs.shape[1]/SR,29.7-t),a=.02,z=.02);t+=hs.shape[1]/SR-.02
put(mus,sp+'vinyl_scratch.flac',T0-.12,.2)
# ---------- ciepły temat (pianino + rhodes) 60.9 -> 73.9
wm=bus();B2=60/76;W0=60.9
W=[([41,60,64,67],[(0,76),(1.5,79),(2.5,76)]),([43,59,62,67],[(0,74),(1.5,71),(3,74)]),([45,60,64,67],[(0,72),(2,76),(3,79)]),([40,59,64,67],[(0,74),(2.5,71)]),([41,57,60,64],[(0,72)])]
for k,(c,ml) in enumerate(W):
    t=W0+k*4*B2
    if t>73.9:break
    note(wm,kn,t,c[0],.42,3.8*B2,-.1,1);note(wm,kn,t+.01,c[0]-12,.25,3.8*B2,-.1,1)
    for j in range(8):
        if t+j*.5*B2<73.6:note(wm,kn,t+j*.5*B2+.006*R.standard_normal(),c[[1,2,3,2,1,2,3,2][j]],(.2 if j else .27)*(1+.1*R.standard_normal()),1.1*B2,-.15,.6)
    for s,n in ml:
        if t+s*B2<73.4:note(wm,kn,t+s*B2,n,.37,1.8*B2,.12,.8)
    for i_,n in enumerate(c[1:]):note(wm,RH[2],t+.02*i_,n-0,.13,3.9*B2,.2*(i_-1),1)
wm=Pedalboard([HighpassFilter(50),HighShelfFilter(3500,2),Reverb(.72,damping=.5,wet_level=.24,width=1)])(wm,SR)
a=int(73.55*SR);wm[:,a:a+int(.45*SR)]*=np.linspace(1,0,int(.45*SR));wm[:,a+int(.45*SR):]=0
mus=mus+wm*1.0
# ---------- tła (nagrania)
amb=bus()
def bed(p,t0,t1,rms,lp=None,a=.12,off=0):
    x=ld(p);x=x/np.sqrt((x**2).mean())*rms
    if lp:x=Pedalboard([LowpassFilter(lp)])(x,SR)
    x=np.tile(x,(1,3))[:,int(off*SR):]
    put(amb,x,t0,1,peak=False,dur=t1-t0,a=a,z=a)
og=G+'opengameart/';fr=G+'freesound/'
for a,b in((0,4.15),(34.2,66.2)):
    bed(fr+'traffic-2.mp3',a,b,.012,3000);bed(og+'forest-2.mp3',a,b,.004)
bed(og+'forest-1.mp3',5.6,8.65,.018);put(amb,og+'bird-2.mp3',5.7,.12,.3,dur=2.8,z=.3);put(amb,og+'bird-4.mp3',7.2,.07,-.4)
for a,b in((8.6,20.6),(23.3,34.2)):bed(og+'forest-1.mp3',a,b,.006,1300,off=3)
bed(og+'forest-1.mp3',20.6,23.3,.015,off=7)
for t,k,g,p in((1.3,3,.05,.5),(38.2,5,.05,-.5),(43.2,3,.06,.6),(47.0,4,.07,.5),(58.3,5,.05,-.6),(64.6,4,.05,.4)):put(amb,og+f'bird-{k}.mp3',t,g,p,dur=2.4,z=.4)
bed(og+'crickets-2.mp3',66.2,74,.0075,5000);bed(og+'wind-1.mp3',66.2,74,.004,700);bed(og+'crickets-2.mp3',75,77.5,.003,2500)
# ---------- efekty
fx=bus();ev=[]
def e(t,p,g,pan=0,**k):put(fx,p,t,g,pan,**k);ev.append(t)
TL=.83+np.sqrt(2*(.41-.265)/9.8);ii=G+'interface-sounds/';im=G+'impact-sounds/';rp=G+'rpg-audio/'
e(.78,F+'money/money-coin-drop.flac',.10,.05,dur=.12,z=.08);e(TL-.01,og+'splash-4.mp3',.85);e(TL,F+'everyday-props/props-splash.flac',.6);e(TL+.02,F+'pops/pop-large-bubble.flac',.3,r=.7);e(TL+.42,fr+'drip-4.mp3',.22,.2,dur=1.0,z=.3)
e(2.35,rp+'cloth2.mp3',.2);e(2.5,M+'171-cup-clink.wav',.10,r=.7)
e(4.13,F+'mechanical/mechanical-shutter-heavy.flac',.5);e(4.22,F+'swishes-and-zips/swish-medium.flac',.22);e(4.6,sp+'vinyl_rewind.flac',.33,dur=1.05,z=.08)
e(8.7,og+'breath-3.mp3',.12,dur=1.6,z=.4,r=.85);e(10.9,rp+'cloth1.mp3',.14)
e(11.85,rp+'cloth3.mp3',.32,.2)
sn=ld(og+'breath-2.mp3')
for t,g in((12.2,.30),(12.36,.26),(12.52,.3),(13.41,.3),(13.56,.26)):put(fx,Pedalboard([HighpassFilter(900),HighShelfFilter(3000,6)])(sn,SR),t,g,0,r=1.5,dur=.13,z=.05)
e(12.95,rp+'cloth4.mp3',.3,.3);e(13.12,rp+'cloth1.mp3',.3,-.3);e(14.0,rp+'cloth2.mp3',.22,-.2);e(17.3-2.4+2.4-0,F+'pops/pop-small-bubble.flac',.0);e(17.3-0.0,F+'pops/pop-small-bubble.flac',.0)
e(14.32,F+'pops/pop-medium-bubble.flac',.0)
for c0 in(14.9,16.25):
    e(c0+.06,M+'172-cup-clink.wav',.16,-.1,r=1.25);e(c0+.13,rp+'handleSmallLeather2.mp3',.16);e(c0+.5,M+'171-cup-clink.wav',.07,r=1.6)
    for k,(dt,g) in enumerate(((.68,.42),(.95,.34),(1.2,.28))):e(c0+dt,og+f'eat-{1+(k+int(c0))%5}.mp3',g,r=1.15,dur=.33,z=.1)
e(17.62,F+'phone/phone-vibrate-table.flac',.42,dur=.58,z=.05);e(18.57,F+'phone/phone-vibrate-table.flac',.42,dur=.52,z=.05)
for t in(17.66,18.6):
    for k,n in enumerate((76,79,83)):note(fx,RH[1],t+k*.13,n+12,.09,.25)
e(19.3,rp+'handleSmallLeather.mp3',.25);e(19.55,rp+'cloth2.mp3',.22);e(19.62,G+'interface-sounds/drop_002.mp3',.4,r=.8);e(19.62,rp+'dropLeather.mp3',.4)
e(20.5,rp+'doorOpen_2.mp3',.45,.1,dur=1.1,z=.2);e(20.52,rp+'creak2.mp3',.2,.2);e(20.95,im+'footstep_wood_002.mp3',.3,.2);e(22.95,rp+'cloth4.mp3',.12)
e(25.0,og+'breath-3.mp3',.18,r=.8,dur=1.1,z=.5)
for k,t in enumerate((30.6,31.4,32.2)):e(t-.02,fr+f'lighter-{(3,4,3)[k]}.mp3',.75,.08,dur=.4,z=.15);e(t+.0,rp+'metalClick.mp3',.10,.1,r=1.5)
e(34.25,im+'footstep_concrete_001.mp3',.28,.4);e(34.5,im+'footstep_concrete_003.mp3',.28,.35);e(34.75,rp+'cloth2.mp3',.12,.3)
e(38.8,rp+'cloth3.mp3',.16,.2);e(49.3,rp+'cloth1.mp3',.28,.25);e(50.0,rp+'dropLeather.mp3',.22,.25);e(50.95,rp+'cloth4.mp3',.13,.25)
e(59.1,rp+'cloth1.mp3',.28,.25);e(59.7,im+'footstep_concrete_000.mp3',.22,.3);e(60.6,im+'footstep_concrete_002.mp3',.25,.3)
for k in range(9):q=k*.34;e(60.95+q,im+f'footstep_concrete_00{k%5}.mp3',.55*np.exp(-q*.75),min(.8,.3+k*.07),r=1.05)
e(63.15,F+'everyday-props/props-drip.flac',.3,dur=.8,z=.2);e(63.3,rp+'handleCoins2.mp3',.12);e(64.35,F+'shimmers/shimmer-medium-soft.flac',.11);e(65.5,og+'breath-3.mp3',.06,r=.9,dur=.9,z=.4)
e(66.35,rp+'creak1.mp3',.10,-.3);e(66.9,F+'money/money-coin-spin.flac',.13,.15);e(68.5,rp+'cloth2.mp3',.1)
f_=F+'interface/'
e(71.0,f_+'click-tap-firm.flac',.32);e(71.17,F+'pops/pop-small-bubble.flac',.12)
for k in range(11):e(71.32+k*.05+k*k*.0042,f_+'click-rocker-soft.flac',.17,(k%2-.5)*.2)
e(72.58,f_+'click-toggle-on-firm.flac',.4);e(72.62,F+'notifications/notification-success-bubble.flac',.09)
# budzik: głośnik telefonu
al=bus();al_=[]
for i in range(7):
    t=74.05+i*.5
    if t<77.4:
        for k,n in enumerate((88,88,95)):note(al,RH[1],t+k*.12,n,.42 if t<75 else .5,.09,0,.06)
        put(al,F+'phone/phone-vibrate-table.flac',t,.35,dur=.3,z=.04)
al=Pedalboard([HighpassFilter(320),Distortion(8),LowpassFilter(6500),Gain(-9)])(al,SR);cut=int(77.45*SR);al[:,cut:]=0
q=int(.95*SR);s0=int(74*SR);al[:,s0:s0+q]=Pedalboard([LowpassFilter(1500),Gain(-1)])(al[:,s0:s0+q],SR);fx+=al*.55
for t in(75.5,76.25,76.95):e(t,og+'heartbeat-1.mp3',.6,r=.9)
e(77.5,F+'booms-and-bass/boom-hit-soft.flac',.55);e(78.3,F+'shimmers/shimmer-short-soft.flac',.10)
note(fx,kn,77.62,60,.3,2,0,.4);note(fx,kn,77.62,67,.24,2,0,.4);note(fx,kn,78.3,74,.26,1.4,0,.3)
# przestrzeń: osobno wnętrze i ulica
# ---------- głosy
vo=bus();L=json.loads(open('lines.js').read()[12:])
for l in L:
    x,sr=sf.read(f"vo/{l['id']}.wav");x=np.concatenate([x,np.zeros(sr)]).astype(np.float32)
    if sr!=SR:x=resample_poly(x,SR,sr).astype(np.float32)
    k=l['id'][0];off=k=='o';out_=k in'mb' and l['id']!='b2'
    ch=[HighpassFilter(80 if k!='m' else 130),PeakFilter(300,-2,1),PeakFilter(3200,2,.9),Compressor(-22,3.2,3,90),HighShelfFilter(7500,2.5)]
    if off:ch+=[LowShelfFilter(180,2.5),Reverb(.08,wet_level=.03)]
    elif out_:ch+=[Reverb(.18,damping=.9,wet_level=.035)]
    else:ch+=[Reverb(.22,damping=.7,wet_level=.09)]
    y=Pedalboard(ch)(np.stack([x,x]),SR);rms=np.sqrt((y[abs(y)>.02]**2).mean())
    put(vo,y*({'m0':.12}.get(l['id'],.165))/rms,l['t'],1,{'m':.12,'b':-.08}.get(k,0),peak=False)
k=int(.15*SR);en=fftconvolve(np.abs(vo).max(0),np.ones(k)/k,'same');g=1-.5*np.clip(en/.05,0,1);k=int(.1*SR);g=fftconvolve(g,np.ones(k)/k,'same').astype(np.float32);g[:k]=g[k]
lofg=1.0
mix=vo+mus*g*.62+amb*1.7*(.45+.55*g)+fx*(.6+.4*g)*1.0
mix=mix[:,:N]
def master(x,gain):return Pedalboard([Gain(gain),Compressor(-14,1.6,15,150),Limiter(-1.6,120)])(x,SR)
def lufs(x):
    sf.write('t.wav',x.T,SR);o=subprocess.run(['ffmpeg','-i','t.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;return float(re.findall(r'I:\s+(-?[\d.]+)',o)[-1])
gn=3.
for _ in range(3):
    m=master(mix,gn);l=lufs(m);gn+=-14-l
m=master(mix,gn);m=np.tanh(np.clip(m,-3,3)*1.0)*1.0 if 0 else np.clip(m,-.85,.85);m[:,-int(.4*SR):]*=np.linspace(1,0,int(.4*SR));print('LUFS',lufs(m),'peak',20*np.log10(abs(m).max()));sf.write('mix.wav',m.T,SR,subtype='PCM_16')
db=lambda z,a,b:round(20*np.log10(np.sqrt((z[:,int(a*SR):int(b*SR)]**2).mean())+1e-6),1)
for a,b in((0,2),(2.2,4),(5.7,8),(11.8,17.6),(17.6,20),(26,29.5),(30.5,33),(34.2,49),(50,60),(61,63),(66.2,72),(74,77.4),(77.5,80)):print(a,b,'vo/mus/amb/fx/mix',[db(z,a,b) for z in(vo,mus*g*.62,amb*1.7*(.45+.55*g),fx*.8,m)])
