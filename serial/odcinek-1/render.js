// node render.js stills t1,t2.. | node render.js seg f0 f1 out.mp4
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),http=require('http'),path=require('path');
(async()=>{const [mode,a,b,out]=process.argv.slice(2);const srv=http.createServer((q,r)=>{const f=path.join(__dirname,path.basename(q.url)||'index.html');fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('html')?'text/html':f.endsWith('js')?'text/javascript':'font/woff2'});r.end(d||'')})}).listen(0);
const br=await chromium.launch();const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.evaluate(()=>init());
const g=async(t,q)=>Buffer.from((await p.evaluate(([t,q])=>{draw(t);return cv.toDataURL('image/jpeg',q)},[t,q])).slice(23),'base64');
if(mode=='stills'){for(const t of a.split(',')){const s=Date.now();try{fs.writeFileSync(`st/${(+t).toFixed(2).padStart(5,'0')}.jpg`,await g(+t,.9))}catch(e){console.log(t,e.message.split('\n')[0])}if(b)console.log(t,Date.now()-s)}}
else{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-threads','1',out]);ff.stderr.pipe(process.stderr);const done=new Promise(r=>ff.on('close',r));for(let f=+a;f<+b;f++)if(!ff.stdin.write(await g(f/24,.95)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await done}
await br.close();srv.close()})()
