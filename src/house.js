// Source of /js/house.js. Rebuild: npm i three@0.180.0 esbuild && npx esbuild src/house.js --bundle --minify --format=esm --outfile=js/house.js
// The Pixel House logo as a 3D object: 15 cells, three blocks deep, lit from inside.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const CELLS=[[2,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[4,3],[0,4],[1,4],[3,4],[4,4]];
const LIME=0xC6FF00,VIOLET=0x7B5CFF,DEPTH=3;
const ease=t=>1-Math.pow(1-t,4),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function glowTexture(rgb){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);
 for(let i=0;i<=16;i++){const t=i/16;g.addColorStop(t,`rgba(${rgb},${Math.pow(1-t,2.4).toFixed(3)})`)}x.fillStyle=g;x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function studio(renderer){const s=new THREE.Scene();const panel=(c,i,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new THREE.Color(0x050507);
 panel(0xffffff,9,1.2,9,-7,3,5);panel(0xffffff,5,9,1,0,9,1);panel(VIOLET,14,3,9,9,1,-2);panel(LIME,7,7,1.2,2,-6,5);panel(VIOLET,6,6,3,-6,-2,-7);panel(0xffffff,3,.5,6,5,3,8);
 const p=new THREE.PMREMGenerator(renderer),t=p.fromScene(s,.03).texture;p.dispose();return t}
function createHouse(canvas,{still=false,dpr=Math.min(devicePixelRatio,1.75)}={}){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:still});
 renderer.setPixelRatio(dpr);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 const scene=new THREE.Scene();scene.environment=studio(renderer);
 const cam=new THREE.PerspectiveCamera(30,1,.1,100);
 const root=new THREE.Group();scene.add(root);
 const mat=new THREE.MeshPhysicalMaterial({color:0x17171c,metalness:.85,roughness:.27,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.15});
 const N=CELLS.length*DEPTH,geo=new RoundedBoxGeometry(.975,.975,.975,4,.07),mesh=new THREE.InstancedMesh(geo,mat,N);mesh.frustumCulled=false;root.add(mesh);
 let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const blocks=[];for(let d=0;d<DEPTH;d++)for(const [c,r] of CELLS)blocks.push({home:new THREE.Vector3(c-2,2-r,(DEPTH-1)/2-d),dir:new THREE.Vector3((c-2)*1.3+(rnd()-.5)*5,(2-r)*1.1+(rnd()-.5)*5+1.5,(1-d)*2.5+(rnd()-.5)*8),rot:new THREE.Vector3((rnd()-.5)*4,(rnd()-.5)*4,(rnd()-.5)*4),delay:(4-r)*.07+rnd()*.22});
 // light inside the doorway
 const lit=new THREE.MeshBasicMaterial({color:new THREE.Color(LIME).multiplyScalar(1),toneMapped:false,transparent:true});
 const door=new THREE.Group();for(const [w,h,x,y] of [[3,1,0,-1],[1,1,0,-2]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lit);p.position.set(x,y,-1.1);door.add(p)}root.add(door);
 const l1=new THREE.PointLight(LIME,38,9,1.7);l1.position.set(0,-1.2,.6);root.add(l1);
 const l2=new THREE.PointLight(LIME,26,10,1.8);l2.position.set(0,-1.8,2.6);root.add(l2);
 const rim=new THREE.DirectionalLight(VIOLET,5);rim.position.set(6,3,-4);scene.add(rim);
 const key=new THREE.DirectionalLight(0xffffff,1.4);key.position.set(-4,6,6);scene.add(key);
 const glow=(rgb,s,x,y,z,o)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTexture(rgb),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o}));m.scale.setScalar(s);m.position.set(x,y,z);root.add(m);return m};
 const gDoor=glow('198,255,0',5.2,0,-1.3,1.75,.55),gBack=glow('123,92,255',17,2.6,.8,-5,.55),gBack2=glow('198,255,0',13,-2.4,-2.4,-5,.22);
 // floor: light spilling out of the door
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(11,8),new THREE.MeshBasicMaterial({map:glowTexture('198,255,0'),blending:THREE.AdditiveBlending,transparent:true,opacity:.5,depthWrite:false,toneMapped:false}));floor.rotation.x=-Math.PI/2;floor.position.set(0,-2.52,2.6);root.add(floor);
 const o=new THREE.Object3D();
 const state={build:still?1:0,burst:0,rx:0,ry:0,x:2.35,y:-.1,scale:1,light:1,time:0};
 function size(w,h){renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,.55,15.5);cam.lookAt(0,0,0);cam.updateProjectionMatrix()}
 function draw(){const s=state;
  blocks.forEach((b,i)=>{const t=ease(clamp((s.build-b.delay)/(1-.5))),k=(1-t)*1.5+s.burst;o.position.copy(b.home).addScaledVector(b.dir,k);o.rotation.set(b.rot.x*k*.5,b.rot.y*k*.5,b.rot.z*k*.5);o.scale.setScalar(clamp(t*4)*(1-clamp(s.burst*.5-.4)));o.updateMatrix();mesh.setMatrixAt(i,o.matrix)});mesh.instanceMatrix.needsUpdate=true;
  const L=s.light;door.visible=L>.02;lit.opacity=L;l1.intensity=38*L;l2.intensity=26*L;gDoor.material.opacity=.55*L;floor.material.opacity=.5*L;gBack2.material.opacity=.22*L;
  root.position.set(s.x,s.y+Math.sin(s.time*.8)*.06,0);root.scale.setScalar(s.scale);root.rotation.set(.1+s.rx,-.62+s.ry,0);renderer.render(scene,cam)}
 return {state,size,draw,renderer,scene,cam,root,blocks,THREE}}

const cv=document.getElementById('scene'),clamp01=x=>Math.min(1,Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
try{const h=createHouse(cv),s=h.state,start=document.getElementById('start'),story=document.getElementById('story'),calm=window.calm;let mx=0,my=0,ex=0,ey=0,t0=performance.now();
 const fit=()=>h.size(cv.clientWidth,cv.clientHeight);fit();addEventListener('resize',fit);addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 const pose=()=>{const vh=innerHeight,small=innerWidth<=860,y=scrollY,p=clamp01(y/(vh*(small?1.25:1))),f=clamp01(1-(start.getBoundingClientRect().top/vh)),sr=story.getBoundingClientRect();
  const visible=sr.bottom>0||f>0;if(f>0){s.burst=(1-f)*1.4;s.x=small?0:-2.6;s.y=small?2.1:-1.25;s.scale=small?.42:.56;s.ry=mix(1.6,1.05,f);s.rx=0;s.light=f;cv.style.opacity=1}
  else{s.burst=p*p*1.55;s.x=mix(small?0:2.75,0,p);s.y=mix(small?-2.35:-.05,0,p)+(small?(y/vh)*3*(1-p):0);s.scale=mix(small?.46:1,1.15,p);s.ry=p*1.5;s.rx=p*.25;s.light=clamp01(1-p*1.25);cv.style.opacity=1-p*.6}
  return visible};
 const loop=now=>{if(!calm)requestAnimationFrame(loop);if(document.hidden)return;if(!pose())return;s.time=calm?0:(now-t0)/1000;s.build=calm?1:clamp01((now-t0)/2600);ex+=(mx-ex)*.05;ey+=(my-ey)*.05;s.ry+=ex*.5+(calm?0:Math.sin(s.time*.35)*.07);s.rx+=ey*.25;h.draw()};
 window.houseReady=true;document.documentElement.classList.remove('nogl');requestAnimationFrame(loop);if(calm)addEventListener('scroll',()=>loop(0),{passive:true});
}catch(e){console.error(e);document.documentElement.classList.add('nogl')}
