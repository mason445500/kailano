
import * as T from '/three/three.module.js';
const box=new T.BoxGeometry(1,1,1),mats=new Map();
function material(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.92}));return mats.get(c)}
export function makePiece(b,ghost=false){
 const g=new T.Group();g.position.set(b.x,b.y,b.z);let list=[];
 function add(x,y,z,w,h,d,c){const m=new T.Mesh(box,ghost?new T.MeshBasicMaterial({color:0x79e4a0,transparent:true,opacity:.36,depthWrite:false}):material(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=false;m.receiveShadow=!ghost;g.add(m);list.push(m)}
 const wood=b.kind==='reinforcedWall'?0x8a9693:0xac8153,trim=b.kind==='reinforcedWall'?0x606f70:0x765033;
 if(b.kind==='foundation'||b.kind==='roof'){const y=b.kind==='roof'?2.55:-.12;for(let i=0;i<6;i++)add(-1.25+i*.5,y,0,.49,.24,2.97,i%2?wood:0xb88d5e);if(b.kind==='foundation')for(let x of [-1.3,1.3])for(let z of [-1.3,1.3])add(x,-.6,z,.28,1.1,.28,trim)}
 else if(['bed','table','bench','chest','purifier','campfire','garden','workbench','lantern','rug','crystalLamp','crate'].includes(b.kind)){g.rotation.y=b.side*Math.PI/2;if(b.kind==='crystalLamp'){add(0,.12,0,.55,.24,.55,trim);add(0,.58,0,.25,.7,.25,0x9bf5d8);add(0,.98,0,.45,.15,.45,0x74c2bb)}else if(b.kind==='crate'){add(0,.35,0,1.1,.7,.95,wood);for(const x of [-.44,.44])add(x,.36,.48,.12,.67,.08,trim)}else if(b.kind==='purifier'){add(0,.42,0,1.2,.84,1.2,trim);add(0,.88,0,1.35,.12,1.35,0x6aa8b4);add(.55,1.12,0,.14,.45,.14,0xb3bdaf);add(0,.2,.65,.8,.42,.22,0x537e8b)}else if(b.kind==='campfire'){for(let j=0;j<6;j++){let a=j*Math.PI/3;add(Math.cos(a)*.48,.13,Math.sin(a)*.48,.28,.26,.28,0x89928b)}add(0,.18,0,.65,.25,.65,trim);add(0,.45,0,.35,.5,.35,0xf9ad4e)}else if(b.kind==='garden'){add(0,.18,0,2.2,.35,2.2,trim);add(0,.38,0,2,.08,2,0x795d42);for(let j of [-.6,0,.6])for(let k of [-.6,0,.6])add(j,.62,k,.23,.44,.23,0x77b94c)}else if(b.kind==='lantern'){add(0,.1,0,.45,.2,.45,trim);add(0,.48,0,.33,.55,.33,0xf2bb59);add(0,.8,0,.47,.13,.47,trim)}else if(b.kind==='rug'){add(0,.025,0,2.1,.05,1.5,0x548a86);add(0,.057,0,1.8,.02,1.2,0xc7b475)}else if(b.kind==='bed'){add(0,.24,0,1.35,.35,2.5,trim);add(0,.48,0,1.28,.25,2.4,0xe5d4b1);add(0,.64,-.8,1.12,.17,.55,0xf2e9d7);add(0,.63,.45,1.29,.12,1.45,0x477f82);add(0,.65,-1.24,1.4,1.1,.16,wood)}else if(b.kind==='chest'){add(0,.48,0,1.35,.96,.83,wood);add(0,.99,0,1.43,.14,.92,trim);for(const x of [-.45,.45])add(x,.5,.43,.10,.85,.06,0xbfa46b);add(0,.65,.48,.22,.26,.08,0xd0b86b)}else{const h=['table','workbench'].includes(b.kind)?1:.55;add(0,h,0,1.65,.17,b.kind==='table'?1.05:.65,wood);for(const x of [-.65,.65])for(const z of [-.23,.23])add(x,h/2,z,.13,h,.13,trim)}}
 else{g.rotation.y=b.side*Math.PI/2;let z=1.5;for(let x of [-1.4,1.4])add(x,1.25,z,.2,2.5,.23,trim);
 for(let i=0;i<6;i++){let y=.2+i*.4;if(b.kind==='doorway'&&i<5){add(-1.09,y,z,.62,.38,.19,wood);add(1.09,y,z,.62,.38,.19,wood)}else if(b.kind==='window'&&i>=2&&i<=4){add(-1.05,y,z,.7,.38,.19,wood);add(1.05,y,z,.7,.38,.19,wood)}else add(0,y,z,2.67,.38,.19,i%2?wood:b.kind==='reinforcedWall'?0x9da6a0:0xba9061)}
 add(0,2.5,z,3,.16,.24,trim)}
 g.userData.parts=list;return g;
}
export function ghostColor(g,valid){for(const m of g.userData.parts)m.material.color.setHex(valid?0x79e4a0:0xef7766)}
export function disposeGhost(g){for(const m of g.userData.parts)m.material.dispose()}
