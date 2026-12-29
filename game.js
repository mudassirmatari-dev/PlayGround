import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';

const canvas = document.querySelector('#world');
const $ = (id) => document.getElementById(id);
const ui = {
  loading: $('loading'), guide: $('field-guide'), toast: $('toast'), status: $('callout-text'), prompt: $('choice-prompt'),
  choiceArea: $('choice-area'), objective: $('objective-text'), health: $('health-fill'), stamina: $('stamina-fill'), danger: $('danger-fill'),
  healthValue: $('health-value'), staminaValue: $('stamina-value'), dangerValue: $('danger-value'), bond: $('bond-value'), hearts: $('bond-hearts')
};
const isMobile = matchMedia('(max-width: 650px)').matches || 'ontouchstart' in window;
if (isMobile) document.body.classList.add('mobile-show');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x737e91);
scene.fog = new THREE.FogExp2(0x7e8999, 0.028);
const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 180);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;

scene.add(new THREE.HemisphereLight(0x9fb3cb, 0x252738, 1.65));
const moonLight = new THREE.DirectionalLight(0xa4c7e2, 2.25);
moonLight.position.set(-7, 11, 6); moonLight.castShadow = true; moonLight.shadow.mapSize.set(1024,1024); moonLight.shadow.camera.left=-15; moonLight.shadow.camera.right=15; moonLight.shadow.camera.top=15; moonLight.shadow.camera.bottom=-15; scene.add(moonLight);
const warmLight = new THREE.PointLight(0xffa950, 18, 10, 2); warmLight.position.set(-1.2,2.4,1.7); scene.add(warmLight);
const lightningLight = new THREE.PointLight(0xc3e9ff, 0, 36, 1.3); lightningLight.position.set(4,10,-9); scene.add(lightningLight);
const tealLight = new THREE.PointLight(0x50bdc3, 7, 13, 2); tealLight.position.set(0,1,-5); scene.add(tealLight);

const mat = (color, roughness=0.85, extra={}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
const stone = mat(0x454b57, .92), stoneLight=mat(0x58606a,.9), stoneDark=mat(0x303743,.97), wetStone=mat(0x48535d,.25,{metalness:.27}), grassMat=mat(0x414c50,1), gold=mat(0xffbf68,.28,{emissive:0xc96d24,emissiveIntensity:1.6}), goldBright=mat(0xffd78a,.25,{emissive:0xffaa36,emissiveIntensity:2.8}), cloth=mat(0x344859,.86), scarfMat=mat(0xd06f64,.72), skin=mat(0xc88867,.8), foxFur=mat(0xe4985d,.78), foxCream=mat(0xf6d3a0,.8), eyeMat=mat(0x131521,.3), tealGlow=mat(0x8ae7de,.25,{emissive:0x2caeb0,emissiveIntensity:1.5});
const boxGeo = new THREE.BoxGeometry(1,1,1), sphereGeo = new THREE.SphereGeometry(1,18,14);
function mesh(geo, material, pos, scale, parent=scene, rot=null) { const m=new THREE.Mesh(geo,material); m.position.set(...pos); if(scale)m.scale.set(...scale); if(rot)m.rotation.set(...rot); m.castShadow=true; m.receiveShadow=true; parent.add(m); return m; }
function group(parent=scene,pos=[0,0,0]) { const g=new THREE.Group(); g.position.set(...pos); parent.add(g); return g; }

// Twilight atmosphere: layered mountain silhouettes, roiling cloud banks and a cold moon.
const skyDome=mesh(new THREE.SphereGeometry(85,32,22),new THREE.MeshBasicMaterial({color:0x455671,side:THREE.BackSide}),[0,0,0],[1,1,1]);
const moon=mesh(sphereGeo,new THREE.MeshBasicMaterial({color:0xf7dfb5}),[-12,13,-32],[2.4,2.4,2.4]);
const moonHalo=mesh(sphereGeo,new THREE.MeshBasicMaterial({color:0xe3c99b,transparent:true,opacity:.075,depthWrite:false}),[-12,13,-32],[4.7,4.7,4.7]);
function mountain(x,z,sx,sy,sz,color){const m=mesh(new THREE.ConeGeometry(1,1,7),new THREE.MeshStandardMaterial({color,roughness:1}),[x,sy*.45,z],[sx,sy,sz]);m.rotation.y=.3;return m;}
for(let i=0;i<18;i++){const x=(i-8.5)*4+Math.sin(i*7)*2,z=-22-Math.random()*19;mountain(x,z,4+Math.random()*5,9+Math.random()*12,4+Math.random()*6,i%3===0?0x343c51:0x41495d);}
const cloudMat=new THREE.MeshStandardMaterial({color:0x7c8793,roughness:1,transparent:true,opacity:.56,depthWrite:false});
const clouds=[]; for(let i=0;i<18;i++){const c=group(scene,[(Math.random()-.5)*42,7+Math.random()*12,-18-Math.random()*26]);for(let j=0;j<4;j++)mesh(sphereGeo,cloudMat,[(j-1.5)*2,Math.random()*1.2,(Math.random()-.5)*2],[2.3+Math.random()*2,.48+Math.random()*.7,1.6],c);clouds.push(c);}

// The ravine and its broken, shifting stone span.
mesh(new THREE.PlaneGeometry(200,200),mat(0x282e3b,1),[0,-5.8,-20],[1,1,1]).rotation.x=-Math.PI/2;
const cliffMat=mat(0x414653,.94), cliffShadow=mat(0x303644,.96);
for(let side of [-1,1]){
  const shelf=mesh(new THREE.BoxGeometry(9,2.8,24),cliffMat,[side*6.4,-.5,-1]);
  shelf.rotation.z=side*.05;
  for(let i=0;i<30;i++){let x=side*(2.2+Math.random()*7.4),z=-12+Math.random()*23,y=-2+Math.random()*1.7;const r=mesh(new THREE.DodecahedronGeometry(.7+Math.random()*1.2,0),i%2?cliffMat:cliffShadow,[x,y,z],[1+Math.random(),.7+Math.random()*1.8,1+Math.random()]);r.rotation.set(Math.random(),Math.random(),Math.random());}
  for(let i=0;i<36;i++){const x=side*(2+Math.random()*8),z=-12+Math.random()*22;mesh(new THREE.ConeGeometry(.11+Math.random()*.2,.7+Math.random()*1.5,5),grassMat,[x,.8,z],[1,1,1],scene,[0,0,(Math.random()-.5)*.5]);}
}
// Cracked basalt approaches and rune pillars.
for(let side of [-1,1]){
  for(let i=0;i<7;i++){
    const z=4-i*2.55, x=side*(4.1+Math.sin(i*2)*.42);
    const pillar=group(scene,[x,.65,z]);
    mesh(boxGeo,i%2?stone:stoneLight,[0,.65,0],[.78,1.3,.88],pillar,[0,(Math.random()-.5)*.15,0]);
    mesh(boxGeo,stoneDark,[0,1.34,0],[.98,.17,1.06],pillar);
    if(i%2===0){const rune=mesh(boxGeo,tealGlow,[0,.68,side*.447],[.12,.27,.025],pillar);rune.rotation.z=.25;}
    for(let k=0;k<3;k++)mesh(new THREE.DodecahedronGeometry(.26,0),stoneDark,[x+(Math.random()-.5)*1.7,.14,z+(Math.random()-.5)*1.2],[1, .6, 1]);
  }
}
// Bridge piers, suspended chain links, uneven stepping slabs with missing gaps.
for(let side of [-1,1]){for(let z of [-2,-6,-10]){mesh(new THREE.CylinderGeometry(.12,.27,3.4,7),stoneDark,[side*2.15,-.25,z]);mesh(new THREE.CylinderGeometry(.43,.55,.36,7),stone,[side*2.15,1.12,z]);}}
const bridgePieces=[];
for(let i=0;i<13;i++){
  const z=4-i*1.05; if(i===7)continue;
  const b=mesh(new THREE.BoxGeometry(3.65,.3,.91),i%3===0?wetStone:stoneLight,[0,1.17,z]);
  b.rotation.y=(Math.random()-.5)*.06;b.rotation.z=(Math.random()-.5)*.025;b.userData={baseY:1.17,index:i};bridgePieces.push(b);
  // inset cracks on some blocks
  if(i%3===1){const crack=mesh(new THREE.BoxGeometry(.035,.012,.55),stoneDark,[.4,1.33,z-.08]);crack.rotation.y=.17;}
}
// Chain ropes strung over the gap, each a little link of dark iron.
for(let side of [-1,1]){for(let i=0;i<17;i++){const z=4-i*.82;const y=2.15+Math.sin(i/16*Math.PI)*.67;const link=mesh(new THREE.TorusGeometry(.17,.035,6,9),mat(0x56616b,.45,{metalness:.52}),[side*1.85,y,z]);link.rotation.x=Math.PI/2;link.rotation.y=.16;}}
// Old gate and broken arch framing the far end.
for(let side of [-1,1]){
  mesh(boxGeo,stoneDark,[side*2.1,2.1,-10.4],[.42,3.9,.55]);
  mesh(boxGeo,stone,[side*2.1,4.08,-10.4],[.72,.35,.72]);
}
for(let i=0;i<5;i++){const wedge=mesh(new THREE.BoxGeometry(.7,.36,.6),i%2?stone:stoneLight,[(i-2)*.72,4.03,-10.4]);wedge.rotation.z=(i-2)*.08;}

// Lanterns, runes and ember lantern motes.
const lanterns=[];
function makeLantern(pos,scale=1){const g=group(scene,pos);mesh(new THREE.CylinderGeometry(.12*scale,.16*scale,.37*scale,7),gold,[0,0,0],null,g);mesh(new THREE.SphereGeometry(.12*scale,12,8),goldBright,[0,.06*scale,0],null,g);mesh(new THREE.TorusGeometry(.19*scale,.025*scale,6,12),mat(0xd8a86c,.4,{metalness:.4}),[0,0,0],null,g,[Math.PI/2,0,0]);const light=new THREE.PointLight(0xffa949,3.3*scale,6*scale,2);light.position.set(0,0,0);g.add(light);lanterns.push({g,light,base:pos[1],phase:Math.random()*6});return g;}
makeLantern([-1.3,2.5,1.9],1.1);makeLantern([3,3.4,-3.2],.75);makeLantern([-3,2.9,-7.6],.72);
// Characters — an explorer with an ember-satchel and their loyal fox-spirit guide.
const player=group(scene,[0,1.15,2.1]);
mesh(new THREE.CapsuleGeometry(.27,.58,5,9),cloth,[0,.63,0],null,player);
mesh(new THREE.SphereGeometry(.245,16,12),skin,[0,1.2,.035],null,player);
mesh(new THREE.SphereGeometry(.29,12,8),mat(0x26384a,.86),[0,1.28,-.01],[1, .72, 1],player);
// Hood edge, shoulders, scarf curling behind the explorer.
mesh(new THREE.TorusGeometry(.25,.045,7,16),gold,[0,1.04,.03],null,player,[Math.PI/2,0,0]);
const scarf=mesh(new THREE.ConeGeometry(.13,.85,7),scarfMat,[.12,.94,.46],[1,1,1],player,[Math.PI/2,.2,-.4]);
mesh(boxGeo,mat(0x243443),[-.31,.78,.04],[.24,.48,.26],player,[0,0,-.12]);
// glowing satchel with amber core
mesh(new THREE.BoxGeometry(.37,.45,.24),mat(0x78533f),[.3,.72,-.19],null,player,[0,-.18,-.06]);
mesh(new THREE.SphereGeometry(.105,12,10),goldBright,[.3,.76,-.325],null,player);
const playerLamp=new THREE.PointLight(0xffaa4c,4,6,2);playerLamp.position.set(.3,.76,-.35);player.add(playerLamp);
const legs=[];for(let side of [-1,1])legs.push(mesh(new THREE.CapsuleGeometry(.09,.34,4,7),mat(0x252e3d),[side*.13,.2,0],null,player));
const fox=group(scene,[-.95,1.12,2.25]);
mesh(new THREE.SphereGeometry(.43,18,12),foxFur,[0,.32,0],[1.25,.72,.75],fox);
mesh(new THREE.SphereGeometry(.29,16,12),foxFur,[0,.7,.12],[1,.92,.9],fox);
mesh(new THREE.SphereGeometry(.2,14,10),foxCream,[0,.63,.29],[1,.62,.52],fox);
for(let s of [-1,1]){mesh(new THREE.ConeGeometry(.13,.42,8),foxFur,[s*.19,1.02,.08],null,fox,[0,0,s*-.22]);mesh(new THREE.SphereGeometry(.047,8,6),eyeMat,[s*.105,.76,.34],null,fox);mesh(new THREE.SphereGeometry(.045,8,6),tealGlow,[s*.105,.76,.377],null,fox);}
const tail=mesh(new THREE.CapsuleGeometry(.13,.59,5,9),foxFur,[0,.38,-.48],[1,1,1],fox,[Math.PI/2,.2,0]);
mesh(new THREE.SphereGeometry(.145,12,8),foxCream,[0,.35,-.79],null,fox);
const foxAura=new THREE.PointLight(0xffa857,2.4,4,2);foxAura.position.set(0,.65,0);fox.add(foxAura);

// Swaying rune grass, drifting embers, rain and mist motes.
const particleCount=570, pArray=new Float32Array(particleCount*3), pVelocity=[];
for(let i=0;i<particleCount;i++){pArray[i*3]=(Math.random()-.5)*26;pArray[i*3+1]=Math.random()*12-1;pArray[i*3+2]=-15+Math.random()*30;pVelocity.push(.008+Math.random()*.025);}
const particleGeo=new THREE.BufferGeometry();particleGeo.setAttribute('position',new THREE.BufferAttribute(pArray,3));
const embers=new THREE.Points(particleGeo,new THREE.PointsMaterial({color:0xffbd70,size:.055,transparent:true,opacity:.74,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(embers);
const rainCount=700,rainArray=new Float32Array(rainCount*3);for(let i=0;i<rainCount;i++){rainArray[i*3]=(Math.random()-.5)*28;rainArray[i*3+1]=Math.random()*16;rainArray[i*3+2]=(Math.random()-.5)*32;}
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainArray,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0x9dc9d8,size:.025,transparent:true,opacity:.45,depthWrite:false}));scene.add(rain);
const rainStreaks=[];for(let i=0;i<90;i++){const streak=mesh(new THREE.BoxGeometry(.012,.25,.012),new THREE.MeshBasicMaterial({color:0xa2c7d5,transparent:true,opacity:.25}),[(Math.random()-.5)*25,Math.random()*12,(Math.random()-.5)*30]);rainStreaks.push(streak);}

// Responsive controls and a smooth, over-the-shoulder follow camera.
const keys=new Set(), pointer={x:0,y:0,down:false,lastX:0,lastY:0}, playerVel=new THREE.Vector3();
let cameraYaw=0,cameraPitch=.12,stamina=78,health=92,danger=24,bond=3,choiceMade=false,sceneContinued=false,hasInteracted=false,calloutUntil=0,storm=0,clock=new THREE.Clock();
const cameraTarget=new THREE.Vector3();
const onKeyDown=(e)=>{const key=e.key.toLowerCase();if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(key))e.preventDefault();keys.add(key);if(key==='g')toggleGuide();if(key==='e')interact();if(key==='q')callNoori();if(['1','2','3'].includes(key))choose(['brave','smart','heart'][Number(key)-1]);};
window.addEventListener('keydown',onKeyDown);window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
canvas.addEventListener('pointerdown',e=>{pointer.down=true;pointer.lastX=e.clientX;pointer.lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener('pointerup',()=>pointer.down=false);
canvas.addEventListener('pointermove',e=>{if(pointer.down){cameraYaw-=(e.clientX-pointer.lastX)*.004;cameraPitch=THREE.MathUtils.clamp(cameraPitch+(e.clientY-pointer.lastY)*.002,-.14,.42);}pointer.lastX=e.clientX;pointer.lastY=e.clientY;});
window.addEventListener('blur',()=>{keys.clear();pointer.down=false;});

function toast(message){ui.toast.textContent=message;ui.toast.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>ui.toast.classList.remove('show'),2450);}
function say(message){ui.status.textContent=message;calloutUntil=performance.now()+4200;document.querySelector('.companion-callout').style.opacity='1';}
function toggleGuide(force){const open=force??!ui.guide.classList.contains('open');ui.guide.classList.toggle('open',open);ui.guide.setAttribute('aria-hidden',String(!open));}
$('spec-toggle').addEventListener('click',()=>toggleGuide());$('close-guide').addEventListener('click',()=>toggleGuide(false));

function updateStatus(){ui.health.style.width=`${health}%`;ui.stamina.style.width=`${stamina}%`;ui.danger.style.width=`${danger}%`;ui.healthValue.textContent=Math.round(health);ui.staminaValue.textContent=Math.round(stamina);ui.dangerValue.textContent=Math.round(danger);ui.bond.textContent=`${bond}/5`;ui.hearts.innerHTML='♥ '.repeat(bond)+`<span>${'♡ '.repeat(5-bond)}</span>`;}
function callNoori(){say('Noori gives a bright little chime and pads closer.');foxAura.intensity=5;setTimeout(()=>foxAura.intensity=2.4,900);bond=Math.min(5,bond+0);toast('Noori is right beside you.');}
function interact(){if(choiceMade&&!sceneContinued){continueStory();return;}const distance=player.position.distanceTo(new THREE.Vector3(0,1, -3));if(distance<5.3){hasInteracted=true;const runes=bridgePieces.filter((_,i)=>i%3===0);runes.forEach(b=>{b.material=tealGlow;});say('The old runes answer your lantern. The bridge remembers a rhythm.');ui.objective.textContent='Choose how to cross';toast('Rune marker studied · objective updated');}else{say('The wind carries a low whisper from the bridge.');toast('Move closer to the rune marker to interact.');}}

const outcomes={
 brave:{title:'You chose the fast way.',line:'“Then we run together,” Noori yips, already racing ahead.',desc:'The span bucks under your boots. You leap the broken stones as thunder cracks overhead. At the far side, Noori waits with a proud, rain-soaked grin.',objective:'Reach the far watchpost',bond:0,danger:22,health:-8,call:'Noori races ahead, tail bright as a comet.'},
 smart:{title:'You chose to listen first.',line:'“That’s it,” Noori whispers. “The stones breathe between the thunder.”',desc:'A quiet pulse travels through the carved runes. One by one, the bridge settles into a safe rhythm. The storm still rages—but now you know when it will let you pass.',objective:'Follow the rune rhythm',bond:0,danger:-12,health:0,call:'The runes glow under Noori’s careful paw.'},
 heart:{title:'You chose to trust Noori.',line:'Noori presses their forehead to your hand. “Always, little lantern.”',desc:'A warm chime blooms in the mist. Noori leads you to a hidden, sheltered path beneath the bridge. You cross side by side, lantern light braided with foxfire.',objective:'Stay close to Noori',bond:1,danger:-8,health:4,call:'Noori glows warmly, keeping close to your side.'}
};
function choose(kind){if(choiceMade)return;choiceMade=true;const o=outcomes[kind];bond=Math.min(5,bond+o.bond);danger=THREE.MathUtils.clamp(danger+o.danger,5,100);health=THREE.MathUtils.clamp(health+o.health,0,100);updateStatus();ui.prompt.innerHTML=`<span style="color:#f0bd75">${o.title}</span> &nbsp; ${o.line}`;ui.choiceArea.classList.add('locked');ui.choiceArea.querySelector('.choice-intro').innerHTML='<span class="choice-line"></span><span>YOUR STORY TAKES SHAPE</span><span class="choice-line"></span>';ui.choiceArea.querySelector('#choice-locked').innerHTML=`<span>✦</span> ${o.desc} <button id="continue-button" class="continue-button">CONTINUE&nbsp; →</button>`;ui.objective.textContent=o.objective;say(o.call);toast(`${kind==='brave'?'A bold':kind==='smart'?'A thoughtful':'A heartfelt'} choice. Noori won’t forget.`);document.body.classList.add('choice-focus');setTimeout(()=>document.body.classList.remove('choice-focus'),750);$('continue-button').addEventListener('click',continueStory);}
function continueStory(){if(!choiceMade||sceneContinued)return;sceneContinued=true;ui.choiceArea.classList.remove('locked');ui.choiceArea.classList.add('after-choice');ui.choiceArea.querySelector('.choice-intro').innerHTML='<span class="choice-line"></span><span>BEYOND THE BRIDGE</span><span class="choice-line"></span>';ui.prompt.textContent='A lantern flickers on the far ridge. The storm has only just begun.';ui.choiceArea.querySelector('#choice-grid').innerHTML='<button class="choice-card heart" id="next-chapter"><span class="choice-num">✦</span><span class="choice-icon">✧</span><strong>Answer the distant light</strong><small>CHAPTER 01 · CONTINUE</small><span class="choice-desc">Step toward the watchpost with Noori at your side.</span><i class="choice-arrow">↗</i></button>';ui.choiceArea.querySelector('#choice-locked').style.display='none';$('next-chapter').addEventListener('click',nextScene);ui.objective.textContent='Reach the far watchpost';toast('The crossing is behind you. A new light calls ahead.');}
function nextScene(){ui.choiceArea.classList.add('locked');ui.choiceArea.querySelector('.choice-intro').innerHTML='<span class="choice-line"></span><span>CHAPTER 01 · THE FAR WATCHPOST</span><span class="choice-line"></span>';ui.prompt.textContent='The ridge opens onto an ancient lookout. Somewhere in the fog, something answers your lantern.';ui.choiceArea.querySelector('#choice-locked').style.display='block';ui.choiceArea.querySelector('#choice-locked').innerHTML='<span>✦</span> New scene unlocked. Explore the watchpost with Noori.';sceneContinued=true;ui.objective.textContent='Explore the far watchpost';danger=THREE.MathUtils.clamp(danger+8,0,100);updateStatus();toast('A new scene unfolds. Stay close to Noori.');say('Noori’s light flickers once. Then they stand bravely at your side.');}
$('choice-grid').addEventListener('click',e=>{const card=e.target.closest('[data-choice]');if(card)choose(card.dataset.choice);});
$('sound-toggle').addEventListener('click',toggleSound);

// A small on-device synth score: warm, slow chords and a restrained suspense pulse.
let audioCtx=null,master=null,soundOn=true,musicTimer=null;
function startAudio(){if(audioCtx||!soundOn)return;try{audioCtx=new (window.AudioContext||window.webkitAudioContext)();master=audioCtx.createGain();master.gain.value=.12;master.connect(audioCtx.destination);playDrone();musicTimer=setInterval(playNote,2600);}catch(e){soundOn=false;}}
function playDrone(){if(!audioCtx)return;const now=audioCtx.currentTime;[110,164.81,220].forEach((freq,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=i===0?'triangle':'sine';o.frequency.value=freq;o.detune.value=(Math.random()-.5)*5;g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(i===0?.055:.025,now+1.5);g.gain.linearRampToValueAtTime(.0001,now+5.5);o.connect(g);g.connect(master);o.start(now);o.stop(now+5.6);});}
function playNote(){if(!audioCtx||!soundOn)return;const now=audioCtx.currentTime;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=[329.63,392,493.88,587.33][Math.floor(Math.random()*4)];g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.024,now+.08);g.gain.exponentialRampToValueAtTime(.0001,now+1.7);o.connect(g);g.connect(master);o.start(now);o.stop(now+1.8);}
function toggleSound(){soundOn=!soundOn;$('sound-label').textContent=soundOn?'SOUND ON':'SOUND OFF';$('sound-icon').textContent=soundOn?'♫':'♪';if(soundOn){startAudio();if(audioCtx)master.gain.setTargetAtTime(.12,audioCtx.currentTime,.2);}else if(audioCtx)master.gain.setTargetAtTime(0,audioCtx.currentTime,.12);}
window.addEventListener('pointerdown',()=>{if(soundOn)startAudio();},{once:true});

// Touch support: virtual directional pad plus drag-look. The whole scene is draggable on mobile.
let touchMove={x:0,y:0};const stick=$('touch-stick');stick.addEventListener('pointerdown',e=>{e.stopPropagation();stick.setPointerCapture(e.pointerId);});stick.addEventListener('pointermove',e=>{if(e.buttons){const r=stick.getBoundingClientRect();touchMove.x=THREE.MathUtils.clamp((e.clientX-(r.left+r.width/2))/28,-1,1);touchMove.y=THREE.MathUtils.clamp((e.clientY-(r.top+r.height/2))/28,-1,1);}});stick.addEventListener('pointerup',()=>touchMove={x:0,y:0});$('touch-interact').addEventListener('click',interact);$('touch-call').addEventListener('click',callNoori);

const clockStart=performance.now();
let stormTimer=5+Math.random()*4, lightningFade=0, timeSinceStart=0;
const tmpVec=new THREE.Vector3();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.04), t=clock.elapsedTime; timeSinceStart+=dt;
  const forward=(keys.has('w')||keys.has('arrowup')?-1:0)+(keys.has('s')||keys.has('arrowdown')?1:0)-touchMove.y;
  const side=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+touchMove.x;
  const running=keys.has('shift')&&stamina>1&&(forward!==0||side!==0), speed=running?4.6:2.65;
  if(forward||side){
    const dx=(side*Math.cos(cameraYaw)+forward*Math.sin(cameraYaw)), dz=(forward*Math.cos(cameraYaw)-side*Math.sin(cameraYaw));
    const len=Math.hypot(dx,dz)||1; playerVel.x=dx/len*speed;playerVel.z=dz/len*speed;
    player.position.x=THREE.MathUtils.clamp(player.position.x+playerVel.x*dt,-5.8,5.8);
    player.position.z=THREE.MathUtils.clamp(player.position.z+playerVel.z*dt,-11.7,6.1);
    player.rotation.y=Math.atan2(playerVel.x,playerVel.z)+Math.PI;
    legs[0].rotation.x=Math.sin(t*12)*.58;legs[1].rotation.x=-Math.sin(t*12)*.58;
    if(running)stamina=Math.max(0,stamina-dt*8);
    const onSpan=player.position.z<1&&player.position.z>-9;
    if(onSpan&&!choiceMade)danger=Math.min(86,danger+dt*1.7);
  }else{playerVel.multiplyScalar(.88);legs[0].rotation.x*=.86;legs[1].rotation.x*=.86;}
  stamina=Math.min(100,stamina+dt*(running?0:4.5));
  player.position.y=1.15+Math.sin(t*2.5)*.035;
  scarf.rotation.x=Math.sin(t*4.4)*.16;scarf.rotation.z=-.3+Math.sin(t*3)*.13;
  const foxTarget=tmpVec.set(player.position.x-.92,1.1+Math.sin(t*3.4)*.13,player.position.z+.55);
  fox.position.lerp(foxTarget,Math.min(1,dt*3.6));fox.rotation.y=player.rotation.y+Math.sin(t*1.3)*.16;
  fox.rotation.z=Math.sin(t*3.4)*.055;tail.rotation.z=Math.sin(t*4)*.34;
  foxAura.intensity=2.1+Math.sin(t*4)*.45;
  warmLight.intensity=16+Math.sin(t*5)*2;playerLamp.intensity=3.5+Math.sin(t*4.7)*.55;
  for(const item of lanterns){item.g.position.y=item.base+Math.sin(t*1.25+item.phase)*.14;item.g.rotation.z=Math.sin(t+item.phase)*.055;item.light.intensity=2.8+Math.sin(t*4+item.phase)*.6;}
  bridgePieces.forEach((b,i)=>{const stress=(danger/100)*.06;b.position.y=b.userData.baseY+Math.sin(t*1.45+i*.7)*stress; b.rotation.z=Math.sin(t*.9+i)*stress*.18;});
  clouds.forEach((c,i)=>{c.position.x+=dt*(i%2?.08:-.055);if(c.position.x>25)c.position.x=-25;if(c.position.x<-25)c.position.x=25;c.position.y+=Math.sin(t*.25+i)*.0009;});
  for(let i=0;i<particleCount;i++){pArray[i*3+1]+=pVelocity[i]*dt*5;pArray[i*3]+=(Math.sin(t+i)*.002);if(pArray[i*3+1]>12){pArray[i*3+1]=-1;pArray[i*3]=(Math.random()-.5)*26;pArray[i*3+2]=-15+Math.random()*30;}}
  particleGeo.attributes.position.needsUpdate=true;
  for(let i=0;i<rainCount;i++){rainArray[i*3+1]-=dt*(8+danger*.035);rainArray[i*3]+=.8*dt;if(rainArray[i*3+1]<-1){rainArray[i*3+1]=15;rainArray[i*3]=(Math.random()-.5)*28;rainArray[i*3+2]=(Math.random()-.5)*32;}}
  rainGeo.attributes.position.needsUpdate=true;
  rainStreaks.forEach((r,i)=>{r.position.y-=dt*7;if(r.position.y<-.8){r.position.y=11+Math.random()*3;r.position.x=(Math.random()-.5)*25;}});
  stormTimer-=dt;if(stormTimer<0){stormTimer=7+Math.random()*10;lightningFade=.48;lightningLight.intensity=32;storm=.5;toast('⚡ Lightning across the ridge');}
  if(lightningFade>0){lightningFade-=dt;lightningLight.intensity=Math.max(0,lightningLight.intensity-dt*75);}
  if(storm>0)storm=Math.max(0,storm-dt);
  cameraTarget.set(player.position.x*.34,player.position.y+1.18,player.position.z-.55);
  const dist=8.8;
  const desired=new THREE.Vector3(player.position.x+Math.sin(cameraYaw)*dist,player.position.y+3.15+cameraPitch*5,player.position.z+Math.cos(cameraYaw)*dist);
  camera.position.lerp(desired,1-Math.exp(-dt*2.6));
  camera.lookAt(cameraTarget.x,cameraTarget.y+Math.sin(cameraPitch)*2,cameraTarget.z-1.0);
  if(danger>66&&!choiceMade){camera.position.x+=Math.sin(t*17)*.018;camera.position.y+=Math.sin(t*13)*.013;}
  scene.fog.density=.026+Math.sin(t*.16)*.002+(storm>0?.004:0);
  if(performance.now()>calloutUntil&&document.querySelector('.companion-callout').style.opacity==='1')document.querySelector('.companion-callout').style.opacity='.48';
  updateStatus();
  renderer.render(scene,camera);
}

function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<650?54:48;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight);}
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',()=>setTimeout(resize,150));
updateStatus();
const introTimer=setInterval(()=>{
  if(performance.now()-clockStart>950){clearInterval(introTimer);ui.loading.classList.add('done');}
},120);
requestAnimationFrame(()=>{camera.position.set(0,4.5,11);camera.lookAt(0,1,-.5);animate();});
