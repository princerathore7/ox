const $=id=>document.getElementById(id), V=THREE.Vector3;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9fd3f0); scene.fog=new THREE.Fog(0x9fd3f0,200,800);
const cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,1500);
const ren=new THREE.WebGLRenderer({antialias:true}); ren.setSize(innerWidth,innerHeight); document.body.appendChild(ren.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0x556644,.8));
const sun=new THREE.DirectionalLight(0xfff0d0,.6); sun.position.set(100,200,80); scene.add(sun);
const walls=[], places={}, cars=[], npcs=[];
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.75});
function mesh(geo,c,x,y,z,par=scene){const m=new THREE.Mesh(geo,mat(c));m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);par.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
function wall(w,h,d,c,x,y,z){box(w,h,d,c,x,y,z);if(y-h/2<2)walls.push([x-w/2,x+w/2,z-d/2,z+d/2,y+h/2])}
function label(text,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');
 g.fillStyle='#000a';g.fillRect(0,0,512,64);g.fillStyle='#fff';g.font='32px sans-serif';g.textAlign='center';g.fillText(text,256,43);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(24,3,1);s.position.set(x,y,z);scene.add(s);return s}
// enterable hall: door on the +z side
const halls=[];function hall(name,x,z,w,d,h,c){const t=1,door=8,s=(w-door)/2;
 wall(w,h,t,c,x,h/2,z-d/2);wall(t,h,d,c,x-w/2,h/2,z);wall(t,h,d,c,x+w/2,h/2,z);
 wall(s,h,t,c,x-door/2-s/2,h/2,z+d/2);wall(s,h,t,c,x+door/2+s/2,h/2,z+d/2);
 box(door,h-6,t,c,x,6+(h-6)/2,z+d/2);halls.push({name,x,z,w,d,h,hide:[box(w+2,1,d+2,0x777777,x,h,z)]});box(w,.2,d,0xd8cfc0,x,.1,z);
 for(let y=6;y<h-2;y+=5)for(let i=-w/2+4;i<w/2-3;i+=6)if(Math.abs(i)>5)box(3,2.5,.2,0x335577,x+i,y,z+d/2+.6);
 label(name,x,h+5,z);places[name]=[x,z+d/2+12]}
const dome=(r,c,x,y,z)=>mesh(new THREE.SphereGeometry(r,20,12,0,7,0,1.7),c,x,y,z);
const tower=(r,h,c,x,z)=>{mesh(new THREE.CylinderGeometry(r*.7,r,h,12),c,x,h/2,z);dome(r,c,x,h,z);walls.push([x-r,x+r,z-r,z+r,h])};
function person(c){const g=new THREE.Group(),skin=0xc68a62,cyl=(r1,r2,h,col,x,y,z,p)=>mesh(new THREE.CylinderGeometry(r1,r2,h,14),col,x,y,z,p),ball=(r,col,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,16,12),col,x,y,z,p);
 const body=cyl(.46,.34,1.1,c,0,1.75,0,g);body.scale.z=.65;g.shirt=body.material;cyl(.35,.36,.25,0x222222,0,1.18,0,g).scale.z=.7;cyl(.13,.14,.2,skin,0,2.36,0,g);
 ball(.3,skin,0,2.68,0,g).scale.y=1.15;mesh(new THREE.SphereGeometry(.32,16,10,0,7,0,1.25),0x140c06,0,2.76,-.02,g);
 for(const x of[-.11,.11])ball(.04,0x111111,x,2.72,.28,g);ball(.055,skin,0,2.63,.3,g);box(.14,.025,.02,0x8a3b34,0,2.52,.28,g);
 const limb=(x,y,r,len,col,end,leg)=>{const p=new THREE.Group();p.position.set(x,y,0);cyl(r,r*.75,len,col,0,-len/2,0,p);ball(r,col,0,0,0,p);
  if(leg)box(.24,.14,.45,end,0,-len,.1,p);else ball(r*.9,end,0,-len,0,p);g.add(p);return p};
 g.limbs=[limb(-.2,1.15,.17,1.08,0x223355,0x111111,true),limb(.2,1.15,.17,1.08,0x223355,0x111111,true),limb(-.55,2.2,.13,1,c,skin),limb(.55,2.2,.13,1,c,skin)];
 scene.add(g);return g}
const swing=(g,t)=>g.limbs.forEach((l,i)=>l.rotation.x=Math.sin(t)*.6*(i==0||i==3?1:-1));
box(1600,1,1600,0x6b8f4e,0,-.55,0);
// places (compressed map)
hall('Rajwada',0,0,44,26,28,0x9c6b43);for(const i of[-18,0,18])dome(4,0x7a4a2a,i,28,0);
hall('Chappan Dukan',260,90,90,16,7,0xe07a3f);for(let i=0;i<14;i++)box(5,3,2,[0xcc3344,0x33aa66,0x3366cc,0xeecc33][i%4],221+i*6,1.5,85);
hall('Phoenix Citadel Mall',370,-270,70,50,22,0xbfb6a8);
hall('C21 Mall',190,-200,46,34,40,0x8899aa);
hall('C21 Business Park',230,-380,50,36,64,0x5f7f99);
for(let i=0;i<8;i++){const x=215+(i%4)*10,z=-390+Math.floor(i/4)*12;box(4,.3,2,0x885522,x,1.6,z);box(1.5,1,.2,0x111111,x,2.3,z-.6);
 const p=person(0x3355aa);p.position.set(x,-.4,z+1.6);p.rotation.y=Math.PI;p.limbs[0].rotation.x=p.limbs[1].rotation.x=-1.5;p.limbs[2].rotation.x=p.limbs[3].rotation.x=-1;npcs.push(p)}
hall('Khatu Shyam Mandir',-250,150,26,22,12,0xf5e6c8);dome(6,0xffaa33,-250,13,150);box(.4,8,.4,0x555555,-250,22,150);box(5,3,.2,0xff5500,-247.5,24,150);box(3,3,2,0xffcc44,-250,2,142);
hall('Ujjain Mahakal',-100,-600,36,30,16,0xc9a27a);for(let i=0;i<5;i++)box(14-i*2.4,4,14-i*2.4,0xd8b080,-100,18+i*4,-606);mesh(new THREE.CylinderGeometry(.8,1.2,3,12),0x222222,-100,1.5,-610);
hall('Taj Mahal (Agra)',500,450,30,30,18,0xf4f1ec);dome(11,0xffffff,500,20,450);for(const a of[-26,26])for(const b of[-26,26])tower(2,34,0xf4f1ec,500+a,450+b);
hall('Lal Qila (Delhi)',-500,450,90,40,16,0xa63a2a);for(const a of[-45,-9,9,45])tower(4,24,0xa63a2a,-500+a,470);
// graphics
ren.setPixelRatio(Math.min(devicePixelRatio*1.25,2.5));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
ren.toneMapping=THREE.ACESFilmicToneMapping;ren.outputEncoding=THREE.sRGBEncoding;
const hemi=scene.children.find(o=>o.isHemisphereLight);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);
Object.assign(sun.shadow.camera,{left:-90,right:90,top:90,bottom:-90,far:600});scene.add(sun.target);
hall('Sarafa Bazaar',-200,-120,60,18,7,0xc2452d);hall('Kanch Mandir',-350,-250,24,20,14,0xbfe8ff);
hall('Lalbagh Palace',0,300,60,30,18,0xe8d3a8);hall('Pipliyapala Park',-300,300,50,40,3,0x3f8f46);
// roads with lane marks, footpaths, street lamps
const segs=[],bulbs=[],bulbMat=new THREE.MeshBasicMaterial({color:0x777766});
function road(x1,z1,x2,z2){const h=z1==z2,len=Math.abs(h?x2-x1:z2-z1),cx=(x1+x2)/2,cz=(z1+z2)/2;
 const strip=(w,l,c,y,off)=>{const m=box(h?l:w,.04,h?w:l,c,cx+(h?0:off),y,cz+(h?off:0));m.castShadow=false};
 strip(32,len+32,0x2b2d31,.02,0);for(const o of[-18,18])strip(4,len,0xa9a39a,.03,o);strip(.5,len,0xffcc00,.07,0);segs.push([x1,z1,x2,z2]);for(const o of[-12,-8,-4,4,8,12])for(let d=-len/2;d<len/2;d+=10){box(h?4:.2,.02,h?.2:4,0xeeeeee,cx+(h?d:o),.06,cz+(h?o:d)).castShadow=false}
 
 for(let d=-len/2+10;d<len/2;d+=40){const x=cx+(h?d:18),z=cz+(h?18:d);box(.25,7,.25,0x333333,x,3.5,z);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.6,8,8),bulbMat);b.position.set(x,7.2,z);scene.add(b);bulbs.push(b)}}
for(const[x,z]of Object.values(places)){road(0,30,x+60,30);road(x+60,30,x+60,z);road(x+60,z,x,z)}
const nearRoad=(x,z,m)=>segs.some(([a,b,c,d])=>x>Math.min(a,c)-m&&x<Math.max(a,c)+m&&z>Math.min(b,d)-m&&z<Math.max(b,d)+m);
const free=(x,z)=>!nearRoad(x,z,28)&&!Object.values(places).some(([a,b])=>Math.hypot(x-a,z-b+20)<75);
for(let x=-460,i=0;x<=460;x+=30)for(let z=-520;z<=420;z+=30,i++){if(!free(x,z))continue;
 if(i%4==0){box(1.6,9,1.6,0x6b4423,x,4.5,z);mesh(new THREE.IcosahedronGeometry(6,2),i%8?0x2f7d32:0x4a9438,x,12,z);continue}
 const h=8+i%3*3;box(14,h,12,[0xf2c9a0,0xe8e0cf,0xa8d0c0,0xf4a6a0,0xc9b6e4][i%5],x,h/2,z);const r=mesh(new THREE.ConeGeometry(11,5,4),0x9b3b2a,x,h+2.5,z);r.rotation.y=Math.PI/4;
 box(2.5,4,.2,0x5a3318,x,2,z+6.1);for(const o of[-4.5,4.5])box(2.5,2.5,.2,0x335577,x+o,h-3,z+6.1);walls.push([x-7,x+7,z-6,z+6,h])}
// cars and bikes
const paint=c=>new THREE.MeshStandardMaterial({color:c,metalness:.7,roughness:.22});
function wheel(g,x,z){const w=mesh(new THREE.CylinderGeometry(.65,.65,.45,18),0x111111,x,.65,z,g);w.rotation.z=Math.PI/2;
 const rim=mesh(new THREE.CylinderGeometry(.35,.35,.48,10),0xd9d9d9,x,.65,z,g);rim.rotation.z=Math.PI/2}
function vehicle(bike,c,x,z){const g=new THREE.Group(),p=(w,h,d,y,zz,m)=>{const b=box(w,h,d,0,0,y,zz,g);b.material=m;return b};
 const glass=new THREE.MeshStandardMaterial({color:0x223344,metalness:.9,roughness:.05});
 if(bike){wheel(g,0,-1.3);wheel(g,0,1.3);p(.6,.6,2,1.2,0,paint(c));p(.5,.2,1,1.6,-.5,glass);p(1.3,.12,.12,2,1,glass)}
 else{p(3,.8,6,1,0,paint(c));p(2.6,.75,2.8,1.75,-.4,glass);p(2.7,.12,2,2.18,-.5,paint(c));p(3.1,.2,.8,1.6,-2.8,paint(c));
  for(const a of[-1.5,1.5])for(const b of[-2,2])wheel(g,a,b)}
 for(const a of bike?[0]:[-1,1]){p(.5,.25,.1,1.2,bike?1.6:3.02,new THREE.MeshBasicMaterial({color:0xffffee})).position.x=a;
  p(.5,.2,.1,1.2,bike?-1.6:-3.02,new THREE.MeshBasicMaterial({color:0xff2222})).position.x=a}
 g.position.set(x,0,z);g.userData.bike=bike;scene.add(g);cars.push(g)}
Object.values(places).forEach(([x,z],i)=>{const c=[0xc8102e,0x0b3d91,0xf2c200,0x101010,0xe8e8e8,0x007a5e][i%6];vehicle(false,c,x+10,z);vehicle(true,c,x-10,z)});
const head=new THREE.SpotLight(0xfff5cc,0,90,.5,.4);scene.add(head,head.target);
// player and controls
const me=person(0xff8800);me.position.set(0,0,30);const keys={},joy={x:0,y:0};
let yaw=0,pitch=.25,car=null,night=false,lights=false,run=false,step=0,drag=null;
const fwd=()=>new V(-Math.sin(yaw),0,-Math.cos(yaw));
const blocked=(x,z,r)=>walls.some(w=>x>w[0]-r&&x<w[1]+r&&z>w[2]-r&&z<w[3]+r);
const act={car(){const p=me.position;if(car){const s=[[4,0],[-4,0],[0,4],[0,-4]].find(([a,b])=>!blocked(p.x+a,p.z+b,.5));if(s){p.x+=s[0];p.z+=s[1];car=null}}
  else car=cars.find(c=>c.position.distanceTo(p)<8)||null;me.visible=!car||car.userData.bike},
 light(){lights=!lights},run(){run=!run},map(){travelMenu()},
 night(){night=!night;const sky=night?0x0a1030:0x9fd3f0;scene.background.set(sky);scene.fog.color.set(sky);sun.intensity=night?.12:.8;hemi.intensity=night?.25:.8;bulbMat.color.set(night?0xffe9a0:0x777766)}};
for(const k in act)$(k).onclick=act[k];
onkeydown=e=>{keys[e.code]=true;const k={KeyE:'car',KeyL:'light',KeyN:'night',KeyM:'map',KeyF:'use',KeyH:'horn'}[e.code];if(k&&!e.repeat)act[k]()};
onkeyup=e=>keys[e.code]=false;onblur=()=>{for(const k in keys)keys[k]=false};
const st=$('stick');
function move(e){const r=st.getBoundingClientRect();let x=(e.clientX-r.left-65)/45,y=(e.clientY-r.top-65)/45;const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;st.firstChild.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`}
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);move(e)};st.onpointermove=e=>{if(st.hasPointerCapture(e.pointerId))move(e)};
st.onpointerup=st.onpointercancel=()=>{joy.x=joy.y=0;st.firstChild.style.transform=''};
const cv=ren.domElement;cv.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag||drag.id!=e.pointerId)return;yaw-=(e.clientX-drag.x)*.005;pitch=Math.max(0,Math.min(1.1,pitch+(e.clientY-drag.y)*.003));drag.x=e.clientX;drag.y=e.clientY};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
let prev=performance.now();
function loop(now){const dt=Math.min((now-prev)/1000,.05);prev=now;
 const f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-joy.y,s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x,p=me.position;
 const d=fwd().multiplyScalar(f).add(new V(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(s));
 if(d.length()>.05){const amt=Math.min(1,d.length()),sp=(car?(car.userData.bike?40:50):(run||keys.ShiftLeft?15:8))*dt*amt;d.normalize();
  const r=car&&!car.userData.bike?2.5:.7,nx=p.x+d.x*sp,nz=p.z+d.z*sp;if(!blocked(nx,p.z,r))p.x=nx;if(!blocked(p.x,nz,r))p.z=nz;
  me.rotation.y=Math.atan2(d.x,d.z);if(car)car.rotation.y=me.rotation.y;swing(me,car?0:step+=dt*10)}else swing(me,0);
 if(car){car.position.copy(p);if(car.userData.bike){me.rotation.y=car.rotation.y;me.limbs[0].rotation.x=me.limbs[1].rotation.x=-1.3}}
 const dir=car?new V(Math.sin(car.rotation.y),0,Math.cos(car.rotation.y)):fwd();
 head.intensity=lights?3:0;head.position.set(p.x,2,p.z).addScaledVector(dir,2);head.target.position.copy(head.position).addScaledVector(dir,20).setY(0);
 sun.position.set(p.x+80,150,p.z+60);sun.target.position.copy(p);
 const back=car?16:8;cam.position.copy(p).addScaledVector(fwd(),-back*Math.cos(pitch));cam.position.y=3.5+back*Math.sin(pitch);cam.lookAt(p.x,2.5,p.z);
 $('info').textContent=`Indore Simulator\n${car?(car.userData.bike?'Bike':'Car')+' chala rahe ho':'Paidal'}\nWASD / joystick, screen ghumao`;
 hook(dt,p,now);ren.render(scene,cam);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)};

// floors, jobs, shopping, people, sound
let money=1000,energy=100,floor=0,job=null,card=null,engine,audio;const seen={},bag=[];
function beep(f,t=.12,v=.08,type='sine'){if(!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+t);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+t)}
function sound(){if(audio)return audio.resume();audio=new(window.AudioContext||webkitAudioContext)();const o=audio.createOscillator();engine=audio.createGain();engine.gain.value=0;o.type='sawtooth';o.frequency.value=70;o.connect(engine).connect(audio.destination);o.start();engine.osc=o}
addEventListener('pointerdown',sound);addEventListener('keydown',sound);
function show(title,opts){const m=$('menu');m.innerHTML='';const h=document.createElement('h3');h.textContent=title;m.appendChild(h);
 for(const[t,fn]of[...opts,['Band karo',()=>{}]]){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{m.hidden=true;beep(600);fn()};m.appendChild(b)}m.hidden=false}
function travelMenu(){show('Kahan jaana hai?',Object.keys(places).map(n=>[n,()=>{car=null;me.visible=true;floor=0;me.position.set(places[n][0],0,places[n][1])}]))}
const inside=p=>halls.find(h=>Math.abs(p.x-h.x)<h.w/2&&Math.abs(p.z-h.z)<h.d/2);
for(const h of halls){const n=h.name=='C21 Mall'?10:h.name=='C21 Business Park'?16:1;h.floors=n;
 for(let f=1;f<n;f++){h.hide.push(box(h.w-1,.3,h.d-1,0xd8cfc0,h.x,f*4-.2,h.z));h.hide[h.hide.length-1].userData.f=f;
  for(let i=-1;i<2;i++){const d=box(5,1.2,2,h.name=='C21 Mall'?[0xcc3366,0x3388cc,0xeeaa22][i+1]:0x885522,h.x+i*12,f*4+.6,h.z-10);d.userData.f=f;h.hide.push(d)}}}
// fountain
const drops=[];{const x=190,z=-200;mesh(new THREE.CylinderGeometry(5,5.4,.8,32),0xcccccc,x,.4,z);mesh(new THREE.CylinderGeometry(4.5,4.5,.2,32),0x2299dd,x,.85,z);mesh(new THREE.CylinderGeometry(.5,.8,3,16),0xdddddd,x,2,z);
 walls.push([x-5,x+5,z-5,z+5,1]);for(let i=0;i<60;i++)drops.push(mesh(new THREE.SphereGeometry(.12,6,6),0x99ddff,x,3,z))}
// people walking on footpaths
const crowd=[];for(let i=0;i<70;i++){const q=person([0xd93a3a,0x2e7dd1,0x2f9e62,0xf2b01e,0x8e44ad,0xeeeeee][i%6]);q.seg=segs[i%12];q.t=(i*.137)%1;q.dir=1;q.side=i%2?18:-18;crowd.push(q)}
function interview(){const Q=[['Team me deadline miss hone wali ho to?',['Turant team ko batao','Chup raho','Ghar chale jao'],0],['HTML ka full form?',['High Tech Machine Language','HyperText Markup Language','Home Tool Markup'],1],['15 ka 20% kitna?',['2','5','3'],2]];
 let n=0,ok=0;const ask=()=>{if(n==3){if(ok<2)return show('Fail ho gaye ('+ok+'/3). Dobara try karo.',[['Phir se',interview]]);
   const k=Math.floor(Math.random()*4),c=[0xe02020,0x1e5bd8,0x1fa14a,0xf5c518][k];job=['Red','Blue','Green','Yellow'][k];if(card)me.remove(card);card=new THREE.Group();box(.34,.46,.06,c,0,1.75,.35,card);box(.22,.14,.07,0xffffff,0,1.83,.36,card);
   for(const x of[-.12,.12]){box(.04,.6,.04,c,x,2.12,.32,card).rotation.z=x*-1.3}me.add(card);beep(880,.4);return show('Pass! '+job+' ID card mil gaya. Ab F dabakar kaam karo.',[])}
  const[t,o,a]=Q[n];show(t,o.map((x,i)=>[x,()=>{ok+=i==a;n++;ask()}]))};ask()}
const pay=(cost,fn)=>{if(money<cost)return show('Paise kam hain. C21 Business Park me job karo.',[]);money-=cost;fn();beep(990)};
act.use=()=>{if(car)return;const h=inside(me.position);if(!h)return show('Kisi jagah ke andar jaakar F / Action dabao.',[]);const n=h.name,o=[];
 if(h.floors>1)o.push(['Lift: upar',()=>floor=Math.min(h.floors-1,floor+1)],['Lift: neeche',()=>floor=Math.max(0,floor-1)],['Top floor',()=>floor=h.floors-1],['Ground floor',()=>floor=0]);
 if(n=='C21 Business Park')o.push(job?['Kaam karo (+₹500)',()=>{if(energy<20)return show('Thak gaye ho. Kuch kha lo.',[]);energy-=20;money+=500;beep(1200)}]:['Interview do',interview]);
 else if(/Mall|Phoenix/.test(n))for(const[t,c]of[['Laal shirt',0xcc2222],['Kaali shirt',0x151515],['Safed shirt',0xf0f0f0]])o.push([t+' ₹400',()=>pay(400,()=>{me.shirt.color.set(c);me.limbs[2].children[0].material.color.set(c);me.limbs[3].children[0].material.color.set(c);bag.push(t)})]);
 else if(/Sarafa|Chappan/.test(n))o.push(['Poha-jalebi ₹60',()=>pay(60,()=>energy=Math.min(100,energy+30))],['Bhutte ka kees ₹90',()=>pay(90,()=>energy=Math.min(100,energy+50))]);
 else if(/Mandir|Mahakal/.test(n))o.push(['Darshan karo',()=>{for(const f of[523,659,784])beep(f,1.5);energy=100}]);
 else if(/Park/.test(n))o.push(['Aaram karo',()=>energy=100]);
 else o.push(['Ghoomo aur guide ka kaam lo (+₹200, ek baar)',()=>{if(!seen[n]){seen[n]=1;money+=200;beep(1000)}}]);
 show(n+(h.floors>1?' - floor '+(floor+1)+'/'+h.floors:''),o)};
act.horn=()=>{sound();beep(330,.5,.2,'square')};
for(const[id,t]of[['use','Action (F)'],['horn','Horn (H)']]){const b=document.createElement('button');b.id=id;b.textContent=t;b.onclick=act[id];$('btns').prepend(b)}
let foot=0;
function hook(dt,p,now){const h=inside(p);if(!h)floor=0;
 if(h&&floor){p.x=Math.max(h.x-h.w/2+2,Math.min(h.x+h.w/2-2,p.x));p.z=Math.max(h.z-h.d/2+2,Math.min(h.z+h.d/2-2,p.z))}
 p.y=floor*4;for(const q of halls)for(const m of q.hide)m.visible=q!==h||(m.userData.f!==undefined&&m.userData.f<=floor);
 if(h){const back=7;cam.position.copy(p).addScaledVector(fwd(),-back);cam.position.x=Math.max(h.x-h.w/2+1,Math.min(h.x+h.w/2-1,cam.position.x));cam.position.z=Math.max(h.z-h.d/2+1,Math.min(h.z+h.d/2-1,cam.position.z));cam.position.y=p.y+3.6+pitch*2;cam.lookAt(p.x,p.y+2,p.z)}
 for(const q of crowd){const[a,b,c,d]=q.seg,len=Math.hypot(c-a,d-b)||1;q.t+=q.dir*dt*4/len;if(q.t>1||q.t<0){q.dir*=-1;q.t=Math.max(0,Math.min(1,q.t))}
  q.position.set(a+(c-a)*q.t+(b==d?0:q.side),0,b+(d-b)*q.t+(b==d?q.side:0));q.rotation.y=Math.atan2((c-a)*q.dir,(d-b)*q.dir);swing(q,now/150+q.side)}
 drops.forEach((m,i)=>{const t=(now/900+i/60)%1,a=i*2.4;m.position.set(190+Math.cos(a)*t*4,3.5+t*5-t*t*7.5,-200+Math.sin(a)*t*4)});
 const moving=joy.x||joy.y||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD;
 if(engine){engine.gain.value=car?.025:0;engine.osc.frequency.value=car&&moving?140:60}
 if(moving&&!car&&(foot+=dt)>.33){foot=0;beep(90,.06,.1,'triangle')}
 $('info').textContent+=`\n₹${money}  Energy ${Math.round(energy)}${job?'  ID: '+job:''}\nF action, H horn`}
