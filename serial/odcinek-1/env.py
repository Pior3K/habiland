import json,sys,soundfile as sf,numpy as np
L=json.load(open('lines3.json'));L['b5'][1]='To trochę skomplikowane, wiesz?'
L['b6'][1]='Ale że... rano?';L['m5'][1]='A są dwie siódme?';L['m2'][1]='Nieważne!';L['m4'][1]='Dobra, zapraszam na kawę. Jutro o siódmej, tutaj.';L['o5'][1]='Przecież to tylko kawa.'
P=dict(b1=(8,3,2.8),o1=(8,1,6.1),o2=(8,3,9.0),k1=(5,3,21.05),b2=(8,3,24.2),o3a=(8,2,26.3),o3b=(8,0,27.45),o3c=(8,0,28.6),o4=(8,2,33.1),m1=(1,1,34.8),b3=(8,1,37.8),m2=(1,9,38.95),b4=(8,2,40.3),m3=(1,1,42.05),b5=(8,B5,46.0) if 0 else (8,int(sys.argv[1]),46.0),m0=(1,1,47.9),m4=(1,9,50.45),b6=(8,9,53.85),m5=(1,9,55.4),b7=(8,1,56.8),m6=(1,2,59.65),o5=(8,9,72.4))
o=[]
for k,(s,n,t) in P.items():
    x,sr=sf.read(f'tk3/{k}_{s}_{n}.wav');sf.write(f'vo/{k}.wav',x,sr);h=sr//24
    e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x),h)]);e=np.clip(e/np.percentile(e,92),0,1)
    o.append(dict(id=k,t=t,d=round(len(x)/sr-.1,2),text=L[k][1].replace('<laugh>','').strip(),env=[round(float(v),2) for v in e],mute=k=='m0'))
open('lines.js','w').write('const LINES='+json.dumps(o,ensure_ascii=False))
