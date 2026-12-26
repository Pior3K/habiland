import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm';
export const ld=new GLTFLoader();ld.register(p=>new VRMLoaderPlugin(p));
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// przemalowanie tekstury: px=(r,g,b,lum,x,y)->[r,g,b], potem domalowanie na canvasie
function repaint(tex,px,draw){const im=tex.image,cv=document.createElement('canvas');const K=Math.min(1,(/HAIR|Eye|Brow/.test(tex.kk||'')?1024:2048)/im.width);cv.width=im.width*K;cv.height=im.height*K;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,cv.width,cv.height);
 if(px){const d=g.getImageData(0,0,cv.width,cv.height),a=d.data;for(let i=0,p=0;i<a.length;i+=4,p++){if(!a[i+3])continue;const l=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255,o=px(a[i],a[i+1],a[i+2],l,(p%cv.width)/cv.width,(p/cv.width|0)/cv.height);if(o){a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}}g.putImageData(d,0,0)}
 if(draw){g.save();g.scale(cv.width/1000,cv.height/1000);draw(g);g.restore()}
 const t=new THREE.CanvasTexture(cv);t.flipY=tex.flipY;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;t.anisotropy=8;return t}
export const ramp=(...c)=>{const k=c.map(([p,h])=>[p,hex(h)]);return l=>{let i=0;while(i<k.length-2&&l>k[i+1][0])i++;const[a,A]=k[i],[b,B]=k[i+1],q=Math.min(1,Math.max(0,(l-a)/(b-a)));return A.map((v,j)=>v+(B[j]-v)*q)}};
function mats(v,key,f){v.scene.traverse(o=>{if(o.isMesh)for(const m of[].concat(o.material))if(m.name.includes(key))f(m)})}
const RV='1';const H=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)};
export async function dye(v,key,px,draw,shade){const memo=new Map(),L=[];mats(v,key,m=>{if(!m.map)return;L.push(m);if(!memo.has(m.map))memo.set(m.map,null)});let i=0;
 for(const tex of memo.keys()){const id=H(RV+v.tag+key+(i++)+px+draw),url='bake/'+id+'.png',r=await fetch(url);let t;if(r.ok){const im=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none'});t=new THREE.Texture(im);t.flipY=tex.flipY;t.colorSpace=THREE.SRGBColorSpace;t.wrapS=tex.wrapS;t.wrapT=tex.wrapT;t.anisotropy=8;t.needsUpdate=true}else{t=repaint(tex,px,draw);if(window.saveTex)await saveTex(id,t.image.toDataURL('image/png'))}memo.set(tex,t)}
 for(const m of new Set(L)){m.map=memo.get(m.map);if('shadeMultiplyTexture'in m)m.shadeMultiplyTexture=m.map;if(shade&&m.shadeColorFactor)m.shadeColorFactor.set(shade);m.needsUpdate=true}}
function part(v,key){let r=[];v.scene.traverse(o=>{if(o.isSkinnedMesh&&[].concat(o.material).some(m=>m.name.includes(key)))r.push(o)});return r}
function wear(v,donor,key,scale){const bones={};v.scene.traverse(o=>{if(o.isBone)bones[o.name]=o});part(v,key).forEach(o=>o.visible=false);
 for(const d of part(donor,key)){const bs=d.skeleton.bones.map(b=>{let q=b;while(q&&!bones[q.name])q=q.parent;return q?bones[q.name]:bones[Object.keys(bones)[0]]});
  const inv=d.skeleton.boneInverses.map((m,i)=>{let b=d.skeleton.bones[i],q=b;while(q&&!bones[q.name])q=q.parent;if(q===b||!q)return m.clone();const j=d.skeleton.bones.indexOf(q);return j>=0?d.skeleton.boneInverses[j].clone():m.clone()});
  const s=new THREE.SkinnedMesh(d.geometry,d.material);s.name='worn_'+key;s.frustumCulled=false;if(scale)inv.forEach(m=>m.premultiply(new THREE.Matrix4().makeScale(...scale)));part(v,key)[0]?.parent.add(s);s.bind(new THREE.Skeleton(bs,inv),new THREE.Matrix4());s.bindMode='attached';for(const m of[].concat(d.material))if(v.materials&&!v.materials.includes(m))v.materials.push(m)}}
async function load(n){const g=await ld.loadAsync('vrm/'+n+'.vrm'),v=g.userData.vrm;VRMUtils.rotateVRM0(v);v.scene.traverse(o=>{o.frustumCulled=false;if(o.isMesh)o.castShadow=true});v.tag=n;return v}
export async function cast(){const T0=performance.now(),lap=n=>console.log('> '+n+' '+((performance.now()-T0)|0));
 const [bolo,maja,zyga,dC,dB]=await Promise.all(['HairSample_Male','AvatarSample_A','Sakurada_Fumiriya','AvatarSample_C','AvatarSample_B'].map(load));const dH=await load('HairSample_Male');
 lap('load');const stain=(g,x,y,r,c,s)=>{const q=rng(s);for(let i=0;i<9;i++){g.fillStyle=c;g.beginPath();g.ellipse(x+(q()-.5)*r,y+(q()-.5)*r*.8,r*(.25+q()*.4),r*(.2+q()*.3),q()*3,0,7);g.fill()}};
 // --- Bolo
 const ol=ramp([.25,'#1f2413'],[.55,'#4b5431'],[.8,'#78814f'],[.97,'#99a06c']);
 await dye(bolo,'Tops',(r,g,b,l)=>ol(l),g=>{stain(g,560,720,46,'rgba(50,30,14,.16)',4);stain(g,440,830,30,'rgba(60,34,14,.16)',9);stain(g,130,300,36,'rgba(40,26,14,.13)',5);g.strokeStyle='rgba(30,34,16,.5)';g.lineWidth=2;for(const[x,y]of[[610,650],[400,560]]){g.setLineDash([6,5]);g.strokeRect(x,y,44,38);g.setLineDash([])}},'#8f86a6');
 await dye(bolo,'HAIR',(r,g,b,l)=>ramp([0,'#1d110d'],[.2,'#3a241a'],[.5,'#6d4730'],[1,'#c49468'])(Math.min(1,l*1.5)),null,'#7f6a7c');
 await dye(bolo,'FaceBrow',(r,g,b,l)=>[52,32,24]);
 await dye(bolo,'EyeIris',(r,g,b,l)=>ramp([0,'#120d0a'],[.25,'#33391f'],[.5,'#76834a'],[1,'#c6cf8a'])(Math.min(1,l*1.25)));
 const manly=async(v,{bags,st,seed})=>dye(v,'Face_00_SKIN',(r,g,b)=>[r*.985,g*.955,b*.93],g=>{
  g.save();g.filter='blur(9px)';if(bags){for(const s of[-1,1]){g.strokeStyle='rgba(120,60,92,.42)';g.lineWidth=13;g.beginPath();g.ellipse(500+s*152,566,66,34,0,.25,2.9);g.stroke()}g.fillStyle='rgba(205,92,80,.20)';g.beginPath();g.ellipse(500,650,70,30,0,0,7);g.fill()}
  g.filter='blur(16px)';g.fillStyle=`rgba(74,60,66,${st*.2})`;g.beginPath();g.moveTo(230,740);g.quadraticCurveTo(330,790,400,745);g.quadraticCurveTo(500,712,600,745);g.quadraticCurveTo(670,790,770,740);g.quadraticCurveTo(740,900,500,935);g.quadraticCurveTo(260,900,230,700);g.fill();g.restore();
  if(bags){g.strokeStyle='rgba(120,56,72,.55)';g.lineWidth=2.4;for(const s of[-1,1]){g.beginPath();g.ellipse(500+s*150,562,62,38,0,.55,2.5);g.stroke()}}
  const q=rng(seed);g.lineCap='round';for(let i=0;i<1250;i++){const x=240+q()*520,y=690+q()*230,dx=(x-500)/250;if(y>930-dx*dx*140)continue;if(y<718+Math.abs(dx)*70&&Math.abs(dx)<.45)continue;if(y<738&&q()<.5)continue;if(Math.abs(x-500)<92&&y>738&&y<788)continue;if(Math.abs(dx)>.45&&y<770-(Math.abs(dx)-.45)*90)continue;g.strokeStyle=`rgba(58,40,38,${st*(.16+q()*.34)})`;g.lineWidth=1+q()*.7;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx*5+q()*2-1,y+5+q()*5);g.stroke()}});
 await manly(bolo,{bags:1,st:.85,seed:3});
 await dye(bolo,'Bottoms',(r,g,b,l)=>ramp([0,'#1c2233'],[.2,'#3b4a66'],[.5,'#6d82a3'],[1,'#b8c6d8'])(Math.min(1,l*1.7)),g=>stain(g,300,500,40,'rgba(70,50,30,.2)',3),'#8d86ad');
 await dye(bolo,'Shoes',(r,g,b,l)=>ramp([0,'#4a433c'],[.3,'#a79c8b'],[1,'#e9e2d2'])(Math.min(1,l*2)));
 // --- Maja
 const teal=ramp([0,'#07363b'],[.16,'#0f6f73'],[.24,'#1ba39c'],[.34,'#46c9bb']),cor=ramp([.35,'#c44b45'],[.6,'#ff7a66'],[.75,'#ffa08a']);
 await dye(dC,'Tops',(r,g,b,l,x,y)=>r-g>40?[255,240,220]:l>.8?[255,250,240]:l>.36?cor(l):teal(l),g=>{g.fillStyle='#17908c';g.fillRect(538,158,50,34);},'#b59ac9');
 await dye(dB,'Shoes',(r,g,b,l)=>b-r>60?[255,122,102]:l>.55?[Math.min(255,r*1.15),Math.min(255,g*1.12),Math.min(255,b*1.08)]:ramp([0,'#b84a48'],[.2,'#ff8a76'],[.5,'#ffc0ae'])(l),g=>{},'#c0a8c8');
 wear(maja,dC,'Tops');wear(maja,dB,'Shoes');
 await dye(maja,'HAIR',(r,g,b,l)=>ramp([0,'#260c0a'],[.12,'#4a1a12'],[.35,'#7c3018'],[.65,'#b4522a'],[1,'#f2a566'])(l),null,'#a07088');
 await dye(maja,'FaceBrow',()=>[112,48,30]);
 await dye(maja,'EyeIris',(r,g,b,l)=>ramp([0,'#0d1c1d'],[.3,'#1f5a55'],[.6,'#4fb49a'],[1,'#d6fff0'])(Math.min(1,l*1.3)));
 await dye(maja,'Face_00_SKIN',(r,g,b,l)=>l<.4&&r-b<60?[r*1.5+20,g*.9+8,b*.6+4]:[r*.97,g*.925,b*.9],g=>{const q=rng(8);for(let i=0;i<34;i++){const s=q()<.5?-1:1,x=500+s*(40+q()*150),y=618+q()*62;g.fillStyle=`rgba(176,92,58,${.12+q()*.16})`;g.beginPath();g.arc(x,y,1.5+q()*1.6,0,7);g.fill()}g.filter='blur(14px)';g.fillStyle='rgba(255,120,100,.16)';for(const s of[-1,1]){g.beginPath();g.ellipse(500+s*150,650,60,30,0,0,7);g.fill()}});
 await dye(maja,'Body_00',(r,g,b,l,x,y)=>{const leg=(x<.24||x>.76)&&y>.49||(x>=.24&&x<=.76&&y>.45&&y<.8);if(leg&&r-b<75&&l<.62)return ramp([0,'#1b1730'],[.3,'#2c2547'],[.7,'#4b4170'])(l);return[r*.97,g*.925,b*.9]});
 await dye(maja,'Bottoms',(r,g,b,l)=>ramp([0,'#0f5a5e'],[.3,'#178a86'],[1,'#5fd0c2'])(Math.min(1,l*1.6)));
 // --- Zyga
 const red=ramp([.25,'#3b1016'],[.55,'#7d2230'],[.8,'#b43a42'],[.97,'#d95a55']);
 await dye(dH,'Tops',(r,g,b,l,x,y)=>(y>.62&&y<.67&&x>.09&&x<.91)||(y>.70&&y<.73&&x>.09&&x<.91)||(y>.25&&y<.30&&(x<.3||x>.7))?ramp([.25,'#8d7a70'],[.95,'#fff3dc'])(l):red(l),null,'#9a86a8');
 wear(zyga,dH,'Tops');part(zyga,'AccessoryNeck').forEach(o=>o.visible=false);
 await dye(zyga,'HAIR',(r,g,b,l)=>ramp([0,'#4a3018'],[.35,'#a97a38'],[.65,'#e9c56a'],[1,'#fff0b8'])(l),null,'#a88a8a');await dye(zyga,'FaceBrow',()=>[120,82,40]);
 await dye(zyga,'EyeIris',(r,g,b,l)=>ramp([0,'#140c08'],[.4,'#6a4022'],[1,'#d79a58'])(Math.min(1,l*1.25)));await manly(zyga,{bags:0,st:.4,seed:7});
 lap('dye');return {bolo,maja,zyga}}
