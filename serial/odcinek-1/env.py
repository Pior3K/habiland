import json,glob,os,soundfile as sf,numpy as np
S={"b1":2.7,"o1":6.0,"o2":9.2,"k1":21.1,"b2":24.6,"o3":26.5,"o4":33.2,"m1":35.4,"b3":38.55,"m2":39.8,"b4":40.9,"m3":42.7,"b5":46.8,"m4":50.7,"b6":54.45,"m5":56.0,"b7":57.3,"m6":59.9,"o5":71.9}
T={l[0]:l[2] for l in json.load(open("lines.json"))}
o=[]
for k,s in S.items():
    x,sr=sf.read(f"vo/{k}.wav"); n=sr//24
    e=[float(np.sqrt((x[i:i+n]**2).mean())) for i in range(0,len(x),n)]; m=max(e)
    o.append(dict(id=k,t=s,d=len(x)/sr,text=T[k],env=[round(v/m,2) for v in e]))
open("lines.js","w").write("const LINES="+json.dumps(o,ensure_ascii=False))
