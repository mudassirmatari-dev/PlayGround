import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const canvas = document.querySelector('#game');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.13;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#aec7c5');
scene.fog = new THREE.FogExp2('#aec7c5', .0023);
const camera = new THREE.PerspectiveCamera(54, innerWidth/innerHeight, .1, 700);
const clock = new THREE.Clock();
const world = new THREE.Group(); scene.add(world);
const mat = (color, roughness=.85, extra={}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
const mats = {
  road:mat('#303b3a'), sidewalk:mat('#a9aa9a'), curb:mat('#77847b'), grass:mat('#758d70'),
  white:mat('#f0ead8'), yellow:mat('#e8b85f'), building:[ '#c6b7a2','#d4c6ae','#aab9b1','#d0d2c7','#b8a58e','#a8b9b8','#d3c2a5','#889c99'].map(c=>mat(c)),
  glass:mat('#547571',.25,{metalness:.27}), darkGlass:mat('#263d40',.2,{metalness:.25}), lamp:mat('#f3ce82',.35,{emissive:'#ab7740',emissiveIntensity:.5}),
  green:mat('#86a878'), tree:mat('#4d725e'), bark:mat('#72583e'), marker:mat('#ccf46c',.35,{emissive:'#a4e34a',emissiveIntensity:.8}),
  body:mat('#c5523e',.28,{metalness:.32}), tire:mat('#202625',.9), metal:mat('#a9b0a5',.3,{metalness:.55}), player:mat('#b5c9ad'), pants:mat('#293c3b'), skin:mat('#c89672'),
  police:mat('#314b58',.3,{metalness:.25}), neon:mat('#bce9c4',.4,{emissive:'#73be8b',emissiveIntensity:.35})
};
const boxGeo = new THREE.BoxGeometry(1,1,1);
function box(parent, x,y,z, sx,sy,sz, material, cast=false) {
  const m=new THREE.Mesh(boxGeo,material); m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;
}
function cylinder(parent,x,y,z,r1,r2,h,material,segments=8){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
const hemi=new THREE.HemisphereLight('#e2f0ef','#65705c',2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff0d0',3.1);sun.position.set(-90,145,-80);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-95;sun.shadow.camera.right=95;sun.shadow.camera.top=95;sun.shadow.camera.bottom=-95;sun.shadow.bias=-.0002;scene.add(sun);
scene.add(new THREE.AmbientLight('#c7dedc',.35));
// City footprint, harbor water, roads and blocks
box(world,0,-.48,0,450,.8,450,mats.grass);
const water=mat('#578d91',.24,{metalness:.12});box(world,236,-.56,0,180,.4,520,water);
const roads=[]; const buildings=[]; const trees=[]; const traffic=[]; const pedestrians=[]; const cops=[];
const streetXs=[]; for(let x=-140;x<=140;x+=40)streetXs.push(x);
const streetZs=[]; for(let z=-140;z<=140;z+=40)streetZs.push(z);
for(const x of streetXs){
  box(world,x,-.12,0,11,.18,330,mats.road);box(world,x-6,-.06,0,1.1,.24,330,mats.sidewalk);box(world,x+6,-.06,0,1.1,.24,330,mats.sidewalk);
  for(let z=-156;z<156;z+=9)box(world,x,-.015,z, .14,.025,3.5,mats.yellow);
}
for(const z of streetZs){
  box(world,0,-.12,z,330,.18,11,mats.road);box(world,0,-.06,z-6,330,.24,1.1,mats.sidewalk);box(world,0,-.06,z+6,330,.24,1.1,mats.sidewalk);
  for(let x=-156;x<156;x+=9)box(world,x,-.015,z,3.5,.025,.14,mats.white);
}
// Crosswalk bars, curbs and simple traffic lights at major junctions
for(const x of streetXs)for(const z of streetZs){
  for(let i=-4;i<=4;i++){
    if(Math.abs(i)>1){box(world,x+i*.72,.015,z-7.9,.48,.035,2.1,mats.white);box(world,x+i*.72,.015,z+7.9,.48,.035,2.1,mats.white);}
  }
  const pole=cylinder(world,x+7,.9,z+7,.11,.16,1.8,mats.metal,7);
  box(world,x+7,2.0,z+7,.24,.55,.27,mat('#333e3a'));
  cylinder(world,x+7,2.13,z+6.84,.075,.075,.09,mat('#d9664f',.3,{emissive:'#d9664f',emissiveIntensity:.5}),8);
  // corner trees to break up hard edges
  if(Math.abs(x)>15||Math.abs(z)>15)for(const [dx,dz] of [[-10,-10],[10,10]])addTree(x+dx,.12,z+dz,.8);
}
function addTree(x,y,z,s=1){
  const g=new THREE.Group();g.position.set(x,y,z);world.add(g);cylinder(g,0,1.15*s,0,.16*s,.24*s,2.3*s,mats.bark,6);
  const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.05*s,1),mats.tree);crown.position.y=2.45*s;crown.castShadow=true;g.add(crown);trees.push(g);
}
// Downtown buildings with podiums, storefront glazing, rooftop details and facade rhythm
const buildingColors=mats.building;
function makeBuilding(x,z,w,d,h,idx){
  const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
  const base=box(g,0,h/2,0,w,h,d,buildingColors[idx%buildingColors.length],true);
  const isTower=h>24;
  box(g,0,.7,0,w+1.5,1.4,d+1.5,mat('#918d7d'));
  const front=z<0?1:-1;
  const floors=Math.max(2,Math.floor((h-2)/3.2));
  const winMat=idx%3===0?mats.darkGlass:mats.glass, windowMatrices=[];
  for(let floor=0;floor<floors;floor++){
    const wy=2.3+floor*3.1;if(wy>h-1)break;
    const count=Math.max(2,Math.floor(w/3.2));
    for(let j=0;j<count;j++){
      const wx=-w/2+(j+.5)*w/count;
      windowMatrices.push([wx,wy,front*(d/2+.018),Math.min(1.65,w/count*.57),1.25,.035,0]);
      if(d>18)windowMatrices.push([w/2+.018,wy,-d/2+(j+.5)*d/count,.035,1.25,Math.min(1.65,d/count*.5),Math.PI/2]);
    }
  }
  const windows=new THREE.InstancedMesh(boxGeo,winMat,windowMatrices.length),dummy=new THREE.Object3D();
  windowMatrices.forEach(([x,y,z,sx,sy,sz,rotation],i)=>{dummy.position.set(x,y,z);dummy.rotation.y=rotation;dummy.scale.set(sx,sy,sz);dummy.updateMatrix();windows.setMatrixAt(i,dummy.matrix);});
  windows.instanceMatrix.needsUpdate=true;g.add(windows);
  if(isTower){
    box(g,0,h+.35,0,w*.42,.7,d*.42,buildingColors[(idx+3)%buildingColors.length],true);
    if(idx%3===1)cylinder(g,0,h+5,0,.16,.05,9,mats.metal,6);
    for(let i=0;i<3;i++)box(g,-w*.3+i*w*.3,h+.5,0,.28,.3,d*.8,mats.metal);
  }else{
    // Shopfront and awning facing the nearest road
    box(g,0,1.5,front*(d/2+.04),w*.72,1.85,.08,mats.darkGlass);
    box(g,2.8,3.15,front*(d/2+.3),w*.68,.28,.75,idx%2?mat('#b56c4d'):mat('#d4aa58'),true);
    box(g,0,h+.2,0,w*.4,.4,d*.42,mat('#817e70'));
    if(idx%3===0){box(g,0,h+.7,0,3,.65,1.6,mats.neon,true);}
  }
  buildings.push({x,z,w,d,h,mesh:g});
}
// Reserve the starting intersection, an open plaza, and the waterfront promenade
let bi=0;
for(let ix=0;ix<streetXs.length-1;ix++)for(let iz=0;iz<streetZs.length-1;iz++){
  const cx=(streetXs[ix]+streetXs[ix+1])/2,cz=(streetZs[iz]+streetZs[iz+1])/2;
  if(Math.abs(cx)<24&&Math.abs(cz)<24){
    // central public square and its low fountain
    box(world,cx,-.04,cz,24,.12,24,mat('#b8b8a8'));
    cylinder(world,cx,.35,cz,3.5,4,.7,mat('#7caaa1'),20);cylinder(world,cx,.77,cz,1.5,2,.18,mat('#d4dfd1'),20);
    for(let t=0;t<8;t++)addTree(cx+Math.cos(t*Math.PI/4)*9,.12,cz+Math.sin(t*Math.PI/4)*9,.65);
    continue;
  }
  const h= (Math.abs(cx)<65&&Math.abs(cz)<65)? 20+((bi*17)%7)*5 : 8+((bi*13)%5)*2;
  const w=21+((bi*7)%7),d=20+((bi*11)%8);
  makeBuilding(cx,cz,w,d,h,bi++);
}
// Waterfront esplanade and cargo pier
box(world,150,-.12,0,14,.22,325,mat('#b5ad95'));
for(let z=-130;z<=130;z+=13){cylinder(world,145,.7,z,.11,.11,1.4,mats.metal,7);box(world,145,1.42,z,.35,.2,.35,mats.lamp);}
for(let i=0;i<8;i++){
  const x=177+(i%2)*6,z=-94+Math.floor(i/2)*23;
  box(world,x,1.2,z,7,2.4,11,mat(i%2?'#9d8e79':'#a99477'),true);
  box(world,x,2.5,z,7.2,.3,11.2,mat('#64716c'));
}
// A compact civic station, repair garage, and landmark hotel have readable silhouettes.
function sign(x,y,z,textColor='#d4f36a',width=7){
  const s=box(world,x,y,z,width,.55,.14,mat('#21302b',.5,{emissive:'#21302b',emissiveIntensity:.15}));
  box(world,x,y,z+.085,width*.8,.09,.025,mat(textColor,.4,{emissive:textColor,emissiveIntensity:.65}));return s;
}
sign(-79,4,-41,'#d4f36a',10);sign(41,3,79,'#f1bd75',8);sign(121,4,-40,'#93d6e0',11);
// Lamp posts, park seating, hydrants, and bollards bring street scale to the blocks.
for(const x of streetXs)for(let z=-120;z<=120;z+=40){
  for(const side of [-1,1]){const lx=x+side*7.8,lz=z+11;cylinder(world,lx,2.4,lz,.09,.13,4.8,mats.metal,7);box(world,lx,4.8,lz-.7,.13,.12,1.5,mats.metal);box(world,lx,4.7,lz-1.3,.22,.18,.25,mats.lamp);}
}
for(let x=-140;x<145;x+=40)for(let z=-140;z<145;z+=40){
  if(Math.abs(x)<24&&Math.abs(z)<24)continue;
  for(let q=0;q<2;q++){box(world,x+(q?9:-9),.48,z+12,3,.12,.8,mat('#776b58'));box(world,x+(q?9:-9),.8,z+12,.12,.55,.8,mat('#6c5e4b'));}
}
// Main character is an original low-poly streetwear model, with animated limbs.
const player=new THREE.Group();world.add(player);
const avatar=new THREE.Group();player.add(avatar);
const torso=box(avatar,0,1.42,0,.8,1.05,.44,mats.player,true);
box(avatar,0,.86,0,.78,.18,.46,mat('#50634e'));
const head=new THREE.Mesh(new THREE.SphereGeometry(.29,12,10),mats.skin);head.position.set(0,2.18,0);head.castShadow=true;avatar.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.30,10,7,0,Math.PI*2,0,Math.PI*.48),mat('#302e2a'));hair.position.set(0,2.32,0);avatar.add(hair);
const legs=[],arms=[];
for(const side of [-1,1]){
  const leg=box(avatar,side*.22,.43,0,.28,.82,.32,mats.pants,true);legs.push(leg);
  const arm=box(avatar,side*.53,1.48,0,.23,.77,.26,mats.player,true);arms.push(arm);
  const hand=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),mats.skin);hand.position.set(side*.53,1.05,0);avatar.add(hand);
}
box(avatar,0,2.03,-.015,.59,.08,.42,mat('#b9d175'));
player.position.set(0,0,1);player.rotation.y=0;
const state={started:false,paused:false,inCar:false,health:100,armor:25,stamina:100,cash:1250,fuel:82,ammo:12,ammoReserve:48,heat:0,mission:0,clock:8.7,day:0,crimeTimer:0,heatDecay:0,shootCooldown:0,attackCooldown:0,footstep:0,gameTime:0,quality:'medium',cameraYaw:0,cameraPitch:.18,speed:0,toastTimer:0,saveTick:0};
const carPalette=['#c04f3d','#3e7774','#d2a74e','#526985','#697266','#bd6b4b'];
function makeCar(color='#c5523e',police=false){
  const g=new THREE.Group();const shell=police?mats.police:mat(color,.27,{metalness:.3});
  box(g,0,.65,0,2,0.78,4.05,shell,true);box(g,0,1.25,-.18,1.66,.66,2.12,mat(police?'#789094':'#718c8b',.2,{metalness:.15}),true);
  box(g,0,1.6,.06,1.9,.11,1.5,shell);
  box(g,0,.48,-2.04,1.78,.24,.08,mats.metal);box(g,0,.48,2.04,1.78,.24,.08,mat('#8f453d'));
  const wheels=[];
  for(const side of [-1,1])for(const z of [-1.32,1.32]){
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.24,12),mats.tire);wheel.rotation.z=Math.PI/2;wheel.position.set(side*1.02,.42,z);wheel.castShadow=true;g.add(wheel);wheels.push(wheel);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.25,10),mats.metal);hub.rotation.z=Math.PI/2;hub.position.copy(wheel.position);g.add(hub);
  }
  for(const side of [-1,1]){box(g,side*.69,.75,-1.99,.44,.2,.035,mats.lamp);box(g,side*.69,.73,1.99,.4,.16,.04,mat('#b84539',.3,{emissive:'#a53b31',emissiveIntensity:.4}));}
  if(police){box(g,0,1.72,-.05,.85,.15,.35,mat('#e8ebe2'));box(g,-.32,1.82,-.05,.25,.17,.25,mat('#4d88cc',.3,{emissive:'#3075d0',emissiveIntensity:1}));box(g,.32,1.82,-.05,.25,.17,.25,mat('#d9483d',.3,{emissive:'#c42d28',emissiveIntensity:1}));}
  g.userData={wheels,police};return g;
}
const car=makeCar('#c5523e');world.add(car);car.position.set(0,0,-4);car.rotation.y=0;
function addTraffic(x,z,dir,color){
  const g=makeCar(color);g.scale.setScalar(.86);g.position.set(x,0,z);g.rotation.y=dir;world.add(g);
  traffic.push({mesh:g,dir,speed:3+Math.random()*2.6,axis:(Math.abs(Math.sin(dir))>.5?'x':'z'),startX:x,startZ:z});
}
// Ambient traffic uses two lanes; vehicles loop the playable road grid.
for(let i=0;i<14;i++){
  const z=-132+i*20,x=streetXs[(i%6)+1]+(i%2?2:-2);
  addTraffic(x,z,i%2?0:Math.PI,carPalette[i%carPalette.length]);
}
for(let i=0;i<10;i++){
  const x=-130+i*28,z=streetZs[(i%6)+1]+(i%2?2:-2);
  addTraffic(x,z,i%2?Math.PI/2:-Math.PI/2,carPalette[(i+2)%carPalette.length]);
}
function addPedestrian(x,z){
  const g=new THREE.Group();const palette=[mat('#d18e63'),mat('#778aa0'),mat('#ad9b70'),mat('#86759d'),mat('#bd6f5a')];
  box(g,0,1.23,0,.49,.68,.29,palette[Math.floor(Math.random()*palette.length)],true);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.18,9,7),mats.skin);h.position.y=1.73;g.add(h);
  const l=[];for(const s of [-1,1])l.push(box(g,s*.13,.43,0,.16,.66,.18,mats.pants,true));
  g.position.set(x,0,z);world.add(g);pedestrians.push({mesh:g,legs:l,angle:Math.random()*6.28,speed:.45+Math.random()*.55,turn:Math.random()*3});
}
for(let i=0;i<32;i++){
  const lane=streetXs[(i%6)+1];const z=-130+((i*37)%260);addPedestrian(lane+(i%2?8:-8),z);
}
const missionData=[
  {title:'A Favor for Frankie',type:'STORY • THE FIRST RUN',desc:'Pick up the package at Pier 9. Keep it quiet.',target:new THREE.Vector3(40,0,-78),label:'PIER 9',reward:350,action:'package'},
  {title:'No Questions Asked',type:'STORY • THE FIRST RUN',desc:'Get the package to the old garage before anyone notices.',target:new THREE.Vector3(-80,0,40),label:'OLD GARAGE',reward:650,action:'delivery'},
  {title:'Parts & Promises',type:'SIDE JOB • HARBOR AUTO',desc:'Take the spare parts to the mechanic on Market Street.',target:new THREE.Vector3(120,0,0),label:'HARBOR AUTO',reward:500,action:'parts'},
  {title:'Last Light',type:'STORY • A NEW CONNECTION',desc:"Meet Frankie by the water. There's a bigger job on the table.",target:new THREE.Vector3(40,0,-118),label:'THE PROMENADE',reward:900,action:'meet'}
];
const marker=new THREE.Group();world.add(marker);
const ring=new THREE.Mesh(new THREE.TorusGeometry(3.25,.12,8,36),mats.marker);ring.rotation.x=Math.PI/2;ring.position.y=.3;marker.add(ring);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.65,5,16,1,true),new THREE.MeshBasicMaterial({color:'#c5f56b',transparent:true,opacity:.14,side:THREE.DoubleSide}));beam.position.y=2.8;marker.add(beam);
const markerTop=new THREE.Mesh(new THREE.OctahedronGeometry(.55,0),mat('#e0ff9b',.25,{emissive:'#9ce24a',emissiveIntensity:1.1}));markerTop.position.y=5.5;marker.add(markerTop);
const objective=missionData[0];marker.position.copy(objective.target);
const ui={missionTitle:document.querySelector('#mission-title'),missionType:document.querySelector('#mission-type'),missionDesc:document.querySelector('#mission-desc'),missionDistance:document.querySelector('#mission-distance'),missionReward:document.querySelector('#mission-reward'),cash:document.querySelector('#cash'),health:document.querySelector('#health-value'),armor:document.querySelector('#armor-value'),stamina:document.querySelector('#stamina-value'),healthBar:document.querySelector('#health-bar'),armorBar:document.querySelector('#armor-bar'),staminaBar:document.querySelector('#stamina-bar'),wanted:document.querySelector('#wanted'),prompt:document.querySelector('#interaction-prompt'),speed:document.querySelector('#speed'),fuel:document.querySelector('#fuel-value'),fuelBar:document.querySelector('#fuel-bar'),vehicleHud:document.querySelector('#vehicle-hud'),toast:document.querySelector('#toast'),coords:document.querySelector('#coords'),clock:document.querySelector('#clock'),district:document.querySelector('#district-label'),center:document.querySelector('#center-notice'),crosshair:document.querySelector('#crosshair')};
let audioContext=null,engineOsc=null,soundOn=true;
function playTone(freq=440,duration=.12,type='sine',volume=.035){
  if(!soundOn)return;
  try{audioContext??=new AudioContext();const o=audioContext.createOscillator(),g=audioContext.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(volume,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);o.connect(g);g.connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+duration);}catch{}
}
function toast(text){ui.toast.textContent=text;ui.toast.classList.add('show');state.toastTimer=2.3;}
function showDistrict(text){ui.center.querySelector('b').textContent=text;ui.center.classList.add('show');setTimeout(()=>ui.center.classList.remove('show'),2600);}
function updateMissionUI(){
  const m=missionData[Math.min(state.mission,missionData.length-1)];
  ui.missionTitle.textContent=m.title;ui.missionType.textContent=m.type;ui.missionDesc.textContent=m.desc;ui.missionReward.textContent=`+$${m.reward}`;
  marker.position.copy(m.target);
}
function saveGame(){
  const data={cash:state.cash,health:state.health,armor:state.armor,mission:state.mission,fuel:state.fuel,x:player.position.x,z:player.position.z};
  try{localStorage.setItem('harborlight-save',JSON.stringify(data));toast('Progress saved to this device.');}catch{toast('Could not save in this browser.');}
}
try{const saved=JSON.parse(localStorage.getItem('harborlight-save')||'null');if(saved){state.cash=saved.cash??state.cash;state.health=saved.health??100;state.armor=saved.armor??25;state.mission=Math.min(saved.mission??0,missionData.length-1);state.fuel=saved.fuel??82;player.position.set(THREE.MathUtils.clamp(saved.x??0,-145,145),0,THREE.MathUtils.clamp(saved.z??1,-145,145));}}catch{}
updateMissionUI();
const keys=new Set();let mouseDown=false,dragging=false,lastPointer={x:0,y:0};
function keyDown(e){
  const k=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();keys.add(k);
  if(k==='escape')togglePause();if(k==='e')interact();if(k==='f')talk();if(k==='q')melee();if(k==='1'&&!state.inCar){ui.crosshair.style.display='block';toast(`Sidearm ready • ${state.ammo} rounds`);}
  if(k==='r'&&!state.inCar)reload();if(k==='r'&&state.inCar)repair();
}
function keyUp(e){keys.delete(e.key.toLowerCase());}
addEventListener('keydown',keyDown);addEventListener('keyup',keyUp);
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);dragging=true;lastPointer={x:e.clientX,y:e.clientY};if(e.button===0){mouseDown=true;if(state.started&&!state.paused&&!state.inCar)shoot();}});
canvas.addEventListener('pointerup',()=>{dragging=false;mouseDown=false;});
canvas.addEventListener('pointermove',e=>{if(dragging){state.cameraYaw-= (e.clientX-lastPointer.x)*.004;state.cameraPitch=THREE.MathUtils.clamp(state.cameraPitch+(e.clientY-lastPointer.y)*.002,-.08,.48);lastPointer={x:e.clientX,y:e.clientY};}});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
function nearestCar(){let best=null,dist=4.4;for(const c of [car,...traffic.map(t=>t.mesh)]){if(c.userData.police)continue;const d=c.position.distanceTo(player.position);if(d<dist){best=c;dist=d;}}return best;}
function wanted(level){state.heat=THREE.MathUtils.clamp(level,0,5);state.crimeTimer=0;state.heatDecay=0;if(state.heat){ui.wanted.classList.add('active');}else{ui.wanted.classList.remove('active');cops.forEach(c=>world.remove(c.mesh));cops.length=0;}ui.wanted.querySelector('b').textContent='★'.repeat(state.heat)+'☆'.repeat(5-state.heat);}
function interact(){
  if(!state.started||state.paused)return;
  if(state.inCar){state.inCar=false;player.visible=true;player.position.copy(car.position);player.position.x+=Math.cos(car.rotation.y)*2.8;player.position.z+=Math.sin(car.rotation.y)*2.8;player.rotation.y=car.rotation.y;state.speed=0;ui.vehicleHud.classList.remove('visible');toast('Back on foot.');return;}
  const found=nearestCar();if(found){state.inCar=true;player.visible=false;car.position.copy(found.position);car.rotation.copy(found.rotation);if(found!==car){world.remove(found);traffic.splice(traffic.findIndex(t=>t.mesh===found),1);}ui.vehicleHud.classList.add('visible');ui.crosshair.style.display='none';wanted(Math.max(1,state.heat));toast('Vehicle acquired • Police notified');playTone(145,.2,'sawtooth',.05);return;}
  const m=missionData[Math.min(state.mission,missionData.length-1)];if(player.position.distanceTo(m.target)<5){completeMission();return;}
  const garage=new THREE.Vector3(-80,0,40);if(player.position.distanceTo(garage)<9){repair();return;}
}
function talk(){if(!state.started||state.paused)return;let nearest=Infinity;for(const p of pedestrians)nearest=Math.min(nearest,p.mesh.position.distanceTo(state.inCar?car.position:player.position));if(nearest<4){toast('“Watch your back out here.”');playTone(520,.08);return;}toast('No one nearby to talk to.');}
function completeMission(){
  const m=missionData[Math.min(state.mission,missionData.length-1)];state.cash+=m.reward;state.mission++;
  playTone(660,.12);setTimeout(()=>playTone(880,.2),110);toast(`JOB COMPLETE  •  +$${m.reward}`);
  if(state.mission>=missionData.length){state.mission=0;state.cash+=250;setTimeout(()=>toast('STORY CHAPTER COMPLETE • Frankie remembers.'),1900);}
  updateMissionUI();saveGame();
}
function reload(){if(state.ammoReserve<=0||state.ammo===12)return;const n=Math.min(12-state.ammo,state.ammoReserve);state.ammo+=n;state.ammoReserve-=n;toast(`Reloaded • ${state.ammo}/ ${state.ammoReserve}`);playTone(220,.1,'triangle');}
function shoot(){if(state.ammo<=0){toast('Magazine empty • press R to reload');return;}if(state.shootCooldown>0)return;state.shootCooldown=.32;state.ammo--;ui.crosshair.style.display='block';playTone(105,.1,'sawtooth',.07);
  const dir=new THREE.Vector3();camera.getWorldDirection(dir);const ray=new THREE.Raycaster(camera.position,dir,0,32);const targets=pedestrians.map(p=>p.mesh);const hit=ray.intersectObjects(targets,true)[0];if(hit){const p=pedestrians.find(p=>hit.object===p.mesh||p.mesh.getObjectById(hit.object.id));if(p){p.angle+=Math.PI;state.cash+=5;toast('Suspect startled • witness alerted');wanted(Math.max(1,state.heat));}}
}
function melee(){if(!state.started||state.paused||state.inCar||state.attackCooldown>0)return;state.attackCooldown=.65;playTone(190,.11,'triangle',.045);let hit=false;for(const p of pedestrians){if(p.mesh.position.distanceTo(player.position)<2.1){p.angle+=Math.PI;hit=true;}}if(hit){toast('Back off!');wanted(Math.max(1,state.heat));}else toast('Swing and a miss.');}
function repair(){if(state.cash<80){toast('Repairs cost $80. Not enough cash.');return;}state.cash-=80;state.fuel=100;state.health=Math.min(100,state.health+25);if(state.inCar)state.speed=0;playTone(410,.18);toast('Vehicle serviced • $80');}
function togglePause(){if(!state.started)return;state.paused=!state.paused;document.querySelector('#pause-overlay').classList.toggle('hidden',!state.paused);}
// Touch controls mirror keyboard actions; joystick values are normalized and dead-zoned.
let touchMove={x:0,y:0};
const stickZone=document.querySelector('#stick-zone'),stickKnob=document.querySelector('.stick-knob');let stickId=null;
stickZone.addEventListener('pointerdown',e=>{stickId=e.pointerId;stickZone.setPointerCapture(stickId);moveStick(e);});
stickZone.addEventListener('pointermove',e=>{if(e.pointerId===stickId)moveStick(e);});
for(const event of ['pointerup','pointercancel'])stickZone.addEventListener(event,()=>{stickId=null;touchMove={x:0,y:0};stickKnob.style.transform='translate(0,0)';});
function moveStick(e){const r=stickZone.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=35,len=Math.min(max,Math.hypot(dx,dy)),ang=Math.atan2(dy,dx);touchMove={x:Math.cos(ang)*len/max,y:Math.sin(ang)*len/max};if(Math.abs(touchMove.x)<.12)touchMove.x=0;if(Math.abs(touchMove.y)<.12)touchMove.y=0;stickKnob.style.transform=`translate(${touchMove.x*35}px,${touchMove.y*35}px)`;}
let touchSprint=false,touchBrake=false;
document.querySelectorAll('.mobile-actions button').forEach(b=>{
  const act=b.dataset.action;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(act==='interact')interact();else if(act==='attack')melee();else if(act==='jump')keys.add(' ');else if(act==='sprint')touchSprint=true;else if(act==='brake')touchBrake=true;});
  for(const ev of ['pointerup','pointercancel'])b.addEventListener(ev,()=>{if(act==='jump')keys.delete(' ');if(act==='sprint')touchSprint=false;if(act==='brake')touchBrake=false;});
});
function resolveCollision(pos,radius){
  pos.x=THREE.MathUtils.clamp(pos.x,-149,149);pos.z=THREE.MathUtils.clamp(pos.z,-149,149);
  for(const b of buildings){const hx=b.w/2+radius,hz=b.d/2+radius,dx=pos.x-b.x,dz=pos.z-b.z;if(Math.abs(dx)<hx&&Math.abs(dz)<hz){
    const ox=hx-Math.abs(dx),oz=hz-Math.abs(dz);if(ox<oz)pos.x+=Math.sign(dx||1)*ox;else pos.z+=Math.sign(dz||1)*oz;
  }}
  if(pos.x>143)pos.x=143;
}
function spawnPolice(){
  const target=Math.min(5,state.heat);while(cops.length<target){
    const g=makeCar('#314b58',true);const side=Math.random()<.5?-1:1;g.position.set(THREE.MathUtils.clamp(car.position.x+side*(32+Math.random()*14),-130,130),0,THREE.MathUtils.clamp(car.position.z+(Math.random()-.5)*65,-130,130));world.add(g);cops.push({mesh:g,speed:9+state.heat*1.7,stun:0});
  }
  while(cops.length>target){world.remove(cops.pop().mesh);}
}
function updateWanted(dt){
  if(!state.heat)return;
  spawnPolice();let nearest=999;
  for(const cop of cops){
    const p=state.inCar?car.position:player.position,delta=p.clone().sub(cop.mesh.position);const d=delta.length();nearest=Math.min(nearest,d);
    if(cop.stun>0){cop.stun-=dt;continue;}
    const heading=Math.atan2(delta.x,-delta.z);cop.mesh.rotation.y=THREE.MathUtils.lerpAngle?THREE.MathUtils.lerpAngle(cop.mesh.rotation.y,heading,Math.min(1,dt*3)):heading;
    delta.y=0;delta.normalize();cop.mesh.position.addScaledVector(delta,cop.speed*dt);cop.mesh.position.y=0;
    if(d<3.3&&state.gameTime%1<dt){if(state.inCar){state.speed*=.55;}else{state.health=Math.max(0,state.health-8);toast('Police are on you!');if(state.health===0){state.health=55;state.cash=Math.max(0,state.cash-120);player.position.set(-8,0,5);wanted(0);toast('You came to in the clinic • $120 fee');}}}
    const blink=Math.sin(state.gameTime*13)>0;cop.mesh.children[9]?.material&&(cop.mesh.children[9].material.emissiveIntensity=blink?1:.08);cop.mesh.children[10]?.material&&(cop.mesh.children[10].material.emissiveIntensity=blink?.1:1);
  }
  if(nearest>58){state.heatDecay+=dt;if(state.heatDecay>18){wanted(state.heat-1);if(state.heat)toast('You lost them. Heat is dropping.');else toast('You lost the police.');}}
  else state.heatDecay=0;
}
function updatePlayer(dt,moveX,moveY,sprint){
  const forward=new THREE.Vector3(Math.sin(state.cameraYaw),0,-Math.cos(state.cameraYaw));const right=new THREE.Vector3(Math.cos(state.cameraYaw),0,Math.sin(state.cameraYaw));
  const d=forward.clone().multiplyScalar(-moveY).addScaledVector(right,moveX);if(d.lengthSq()>1)d.normalize();
  const running=sprint&&state.stamina>1&&d.lengthSq()>.02,speed=running?7.8:4.5;
  if(running)state.stamina=Math.max(0,state.stamina-25*dt);else state.stamina=Math.min(100,state.stamina+17*dt);
  if(d.lengthSq()>.01){player.position.addScaledVector(d,speed*dt);player.rotation.y=Math.atan2(d.x,-d.z);state.footstep+=dt*speed;}
  // A small hop with gravity gives the first-pass character an actual jump arc.
  if(keys.has(' ')&&!state.jumping){state.jumping=true;state.jumpVelocity=6.3;}
  if(state.jumping){player.position.y+=state.jumpVelocity*dt;state.jumpVelocity-=17*dt;if(player.position.y<=0){player.position.y=0;state.jumping=false;}}
  resolveCollision(player.position,.75);
  const gait=d.lengthSq()>.01?Math.sin(state.gameTime*(running?13:8))*.38:0;
  legs[0].rotation.x=gait;legs[1].rotation.x=-gait;arms[0].rotation.x=-gait*.8;arms[1].rotation.x=gait*.8;
  avatar.position.y=player.position.y;avatar.rotation.z=state.health<30?Math.sin(state.gameTime*4)*.04:0;
  if(state.footstep>2.6){state.footstep=0;playTone(95,.035,'triangle',.012);}
}
function updateVehicle(dt,moveX,moveY,brake){
  if(!state.inCar)return;
  const throttle=-moveY,steer=moveX;
  if(throttle>0&&state.fuel>0)state.speed=Math.min(28,state.speed+throttle*15*dt);
  else if(throttle<0)state.speed=Math.max(-6,state.speed+throttle*18*dt);
  else state.speed*=Math.max(0,1-dt*.75);
  if(brake||keys.has(' '))state.speed*=Math.max(0,1-dt*3.4);
  if(state.fuel<=0)state.speed*=Math.max(0,1-dt*2);
  car.rotation.y+=steer*dt*(.65+Math.min(Math.abs(state.speed)/13,1.1))*Math.sign(state.speed||1);
  const forward=new THREE.Vector3(Math.sin(car.rotation.y),0,-Math.cos(car.rotation.y));car.position.addScaledVector(forward,state.speed*dt);
  const oldX=car.position.x,oldZ=car.position.z;resolveCollision(car.position,1.55);
  if(Math.abs(oldX-car.position.x)+Math.abs(oldZ-car.position.z)>.01){state.speed*=-.22;state.health=Math.max(35,state.health-1);playTone(70,.08,'square',.025);}
  state.fuel=Math.max(0,state.fuel-Math.abs(state.speed)*dt*.0022);
  car.userData.wheels.forEach(w=>w.rotation.x+=state.speed*dt*1.4);
  state.cameraYaw=car.rotation.y;
  if(Math.abs(state.speed)>2&&Math.random()<dt*.6)playTone(75+Math.abs(state.speed)*5,.06,'sawtooth',.006);
}
function updateTraffic(dt){
  for(const t of traffic){
    const g=t.mesh;
    if(t.axis==='z'){g.position.z-=Math.cos(t.dir)*t.speed*dt;if(g.position.z>160)g.position.z=-160;if(g.position.z< -160)g.position.z=160;}
    else{g.position.x+=Math.sin(t.dir)*t.speed*dt;if(g.position.x>150)g.position.x=-150;if(g.position.x< -150)g.position.x=150;}
    g.userData.wheels.forEach(w=>w.rotation.x+=t.speed*dt);
  }
}
function updatePedestrians(dt){
  for(const p of pedestrians){
    const pos=p.mesh.position;const target=state.inCar?car.position:player.position;const dist=pos.distanceTo(target);
    if(dist<8&&state.heat){p.angle=Math.atan2(pos.x-target.x,-(pos.z-target.z));p.speed=2.8;}
    else{p.speed=dist<3?1.7:.75;if(Math.random()<dt*.09)p.angle+=(Math.random()-.5)*2;}
    const nx=pos.x+Math.sin(p.angle)*p.speed*dt,nz=pos.z-Math.cos(p.angle)*p.speed*dt;
    if(Math.abs(nx)>148||Math.abs(nz)>148||buildings.some(b=>Math.abs(nx-b.x)<b.w/2+.7&&Math.abs(nz-b.z)<b.d/2+.7))p.angle+=Math.PI*(.55+Math.random()*.45);
    else{pos.x=nx;pos.z=nz;}
    p.mesh.rotation.y=p.angle;const a=Math.sin(state.gameTime*7+p.turn)*.3;p.legs[0].rotation.x=a;p.legs[1].rotation.x=-a;
  }
}

function updateCamera(dt){
  const target=state.inCar?car.position.clone():player.position.clone();
  target.y+=state.inCar?1.35:1.7;
  const distance=state.inCar?10.5:7.5;
  const horizontal=Math.cos(state.cameraPitch)*distance;
  const vertical=distance*Math.sin(state.cameraPitch)+1.5;
  const yaw=state.cameraYaw;
  const desired=new THREE.Vector3(target.x-Math.sin(yaw)*horizontal,target.y+vertical,target.z+Math.cos(yaw)*horizontal);
  camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target);
}

function updateMinimap(){
  const map=document.querySelector('#minimap');const ctx=map.getContext('2d');
  const w=map.width,h=map.height,scale=w/330;ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#1a2824';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#718078';ctx.lineWidth=2;ctx.globalAlpha=.65;
  for(const x of streetXs){ctx.beginPath();ctx.moveTo(w/2+(x-5)*scale,h);ctx.lineTo(w/2+(x-5)*scale,0);ctx.moveTo(w/2+(x+5)*scale,h);ctx.lineTo(w/2+(x+5)*scale,0);ctx.stroke();}
  for(const z of streetZs){ctx.beginPath();ctx.moveTo(0,h/2+(z-5)*scale);ctx.lineTo(w,h/2+(z-5)*scale);ctx.moveTo(0,h/2+(z+5)*scale);ctx.lineTo(w,h/2+(z+5)*scale);ctx.stroke();}
  ctx.globalAlpha=1;ctx.fillStyle='#d4f36a';const mx=missionData[Math.min(state.mission,missionData.length-1)].target;
  ctx.beginPath();ctx.arc(w/2+mx.x*scale,h/2-mx.z*scale,4,0,Math.PI*2);ctx.fill();
  const pos=state.inCar?car.position:player.position;ctx.fillStyle='#ffb463';ctx.save();ctx.translate(w/2+pos.x*scale,h/2-pos.z*scale);ctx.rotate(-state.cameraYaw);ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(4,5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.restore();
}

function updateHUD(){
  ui.cash.textContent=state.cash.toLocaleString();ui.health.textContent=Math.ceil(state.health);ui.armor.textContent=Math.ceil(state.armor);ui.stamina.textContent=Math.ceil(state.stamina);
  ui.healthBar.style.width=`${state.health}%`;ui.armorBar.style.width=`${state.armor}%`;ui.staminaBar.style.width=`${state.stamina}%`;
  ui.speed.textContent=Math.min(999,Math.round(Math.abs(state.speed)*3.6)).toString().padStart(3,'0');ui.fuel.textContent=`${Math.ceil(state.fuel)}%`;ui.fuelBar.style.width=`${state.fuel}%`;
  const pos=state.inCar?car.position:player.position;ui.coords.textContent=`N ${Math.round(50-pos.z/10)} • E ${Math.round(12+pos.x/10)}`;
  ui.clock.textContent=String(Math.floor(state.clock)%24).padStart(2,'0')+':'+String(Math.floor((state.clock%1)*60)%60).padStart(2,'0');
  ui.district.textContent=Math.abs(pos.x)<65&&Math.abs(pos.z)<65?'OLD QUARTER':pos.x>145?'HARBOR FRONT':'HARBORLIGHT';
  const m=missionData[Math.min(state.mission,missionData.length-1)];ui.missionDistance.textContent=`OBJECTIVE • ${Math.ceil(pos.distanceTo(m.target))} M`;updateMinimap();
}

function setQuality(level){
  state.quality=level;
  if(level==='low'){renderer.setPixelRatio(1);renderer.shadowMap.enabled=false;sun.castShadow=false;scene.fog.density=.0034;}
  if(level==='medium'){renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.shadowMap.enabled=true;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.fog.density=.0023;}
  if(level==='high'){renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.fog.density=.0018;}
  renderer.setSize(innerWidth,innerHeight);
}

function bindUI(){
  document.querySelector('#play-btn').addEventListener('click',()=>{state.started=true;document.querySelector('#start-overlay').classList.add('hidden');showDistrict('OLD QUARTER');playTone(440,.18,'triangle',.04);});
  document.querySelector('#pause-btn').addEventListener('click',togglePause);
  document.querySelector('#resume-btn').addEventListener('click',()=>{state.paused=false;document.querySelector('#pause-overlay').classList.add('hidden');});
  document.querySelector('#help-btn').addEventListener('click',()=>{state.paused=true;document.querySelector('#help-overlay').classList.remove('hidden');});
  document.querySelector('#close-help').addEventListener('click',()=>{state.paused=false;document.querySelector('#help-overlay').classList.add('hidden');});
  document.querySelector('#save-btn').addEventListener('click',saveGame);
  document.querySelector('#reset-btn').addEventListener('click',()=>{localStorage.removeItem('harborlight-save');location.reload();});
  document.querySelector('#sound-toggle').addEventListener('click',e=>{soundOn=!soundOn;e.currentTarget.textContent=soundOn?'♫':'×';});
  document.querySelector('#quality').addEventListener('change',e=>setQuality(e.target.value));
  document.querySelector('#camera-btn').addEventListener('click',e=>{state.cameraYaw=state.inCar?car.rotation.y:player.rotation.y;e.currentTarget.textContent='FOLLOW';toast('Camera centered behind you.');});
}
bindUI();

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
showDistrict('HARBORLIGHT');

function animate(){
  requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);state.gameTime+=dt;
  if(state.started&&!state.paused){
    state.shootCooldown=Math.max(0,state.shootCooldown-dt);state.attackCooldown=Math.max(0,state.attackCooldown-dt);state.clock=(state.clock+dt*.012)%24;
    const moveX=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+touchMove.x;
    const moveY=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)+touchMove.y;
    if(state.inCar)updateVehicle(dt,moveX,moveY,touchBrake);else updatePlayer(dt,moveX,moveY,keys.has('shift')||touchSprint);
    updateTraffic(dt);updatePedestrians(dt);updateWanted(dt);marker.rotation.y+=dt*.7;markerTop.rotation.y-=dt*1.2;markerTop.position.y=5.5+Math.sin(state.gameTime*2)*.25;
    if(state.toastTimer>0){state.toastTimer-=dt;if(state.toastTimer<=0)ui.toast.classList.remove('show');}
    state.saveTick+=dt;if(state.saveTick>60){state.saveTick=0;saveGame();}
  }
  updateCamera(dt);updateHUD();renderer.render(scene,camera);
}
animate();
