import sherpa_onnx as so,soundfile as sf,numpy as np,glob,sys,time
D=glob.glob('../dl/super/*/')[0]
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=1)))
A='../dl/asr/sherpa-onnx-whisper-small/small-'
r=so.OfflineRecognizer.from_whisper(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',tokens=A+'tokens.txt',language='pl',num_threads=1)
from scipy.signal import resample_poly
def f0(x,sr):
    o=[]
    for i in range(0,len(x)-2048,1024):
        w=x[i:i+2048]-x[i:i+2048].mean()
        if np.sqrt((w**2).mean())<.03: continue
        a=np.correlate(w,w,'full')[2047:]; lo,hi=sr//400,sr//70; k=lo+a[lo:hi].argmax()
        if a[k]>.5*a[0]: o.append(sr/k)
    return (np.median(o),np.std(12*np.log2(np.array(o)/np.median(o)))) if o else (0,0)
import json,re
L=json.load(open('lines3.json'));V={'B':[8],'M':[1],'K':[5]};me=sys.argv[1];norm=lambda s:re.sub(r'[^\wąćęłńóśźż ]','',s.lower()).strip()
for k,(w,s,sp) in L.items():
    if w not in me: continue
    for sid in V[w]:
        for n in range(4):
            g=so.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=sp;g.extra['lang']='pl'
            a=t.generate(s,g);x=np.array(a.samples);sr=a.sample_rate;q=np.where(abs(x)>.006)[0]
            if len(q)==0: continue
            x=x[max(0,q[0]-400):q[-1]+5000];sf.write(f'tk3/{k}_{sid}_{n}.wav',x,sr)
            st=r.create_stream();st.accept_waveform(16000,np.concatenate([np.zeros(4800),resample_poly(x,160,sr//100),np.zeros(8000)]).astype(np.float32));r.decode_stream(st)
            ok=norm(st.result.text)==norm(s);p=f0(x,sr);print(k,sid,n,'OK ' if ok else 'ZLE','%.2fs f0 %d var %.1f'%(len(x)/sr,*p),'' if ok else st.result.text,flush=True)
