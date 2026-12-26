import json,sys,glob,soundfile as sf,numpy as np
from piper import PiperVoice,SynthesisConfig
v=sys.argv[1]; m=glob.glob(f"../dl/{v}-medium/*/*.onnx")[0]
p=PiperVoice.load(m,m+".json")
for i,vv,s,sp in json.load(open("lines.json")):
    if vv!=v: continue
    c=SynthesisConfig(length_scale=1/sp,noise_scale=.75,noise_w_scale=.9)
    ch=list(p.synthesize(s,c)); sr=ch[0].sample_rate; g=np.zeros(int(sr*.22))
    x=np.concatenate([y for k in ch for y in (k.audio_float_array,g)])
    k=np.where(abs(x)>.012)[0]; x=x[max(0,k[0]-300):k[-1]+1500]
    sf.write(f"vo/{i}.wav",x/abs(x).max()*.85,sr); print(i,round(len(x)/sr,2),s)
