
import * as T from '/three/three.module.js';
const box=new T.BoxGeometry(1,1,1),mats=new Map();
function material(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.92}));return mats.get(c)}
export function makePiece(b,ghost=false){
 const g=new T.Group();g.position.set(b.x,b.y,b.z);let list=[];
 function add(x,y,z,w,h,d,c){const m=new T.Mesh(box,ghost?new T.MeshBasicMaterial({color:0x79e4a0,transparent:true,opacity:.36,depthWrite:false}):material(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=false;m.receiveShadow=!ghost;g.add(m);list.push(m)}
 const wood=0xac8153,trim=0x765033;
 if(b.kind==='foundation'||b.kind==='roof'){const y=b.kind==='roof'?2.55:-.12;for(let i=0;i<6;i++)add(-1.25+i*.5,y,0,.49,.24,2.97,i%2?wood:0xb88d5e);if(b.kind==='foundation')for(let x of [-1.3,1.3])for(let z of [-1.3,1.3])add(x,-.6,z,.28,1.1,.28,trim)}
 else{g.rotation.y=b.side*Math.PI/2;let z=1.5;for(let x of [-1.4,1.4])add(x,1.25,z,.2,2.5,.23,trim);
 for(let i=0;i<6;i++){let y=.2+i*.4;if(b.kind==='doorway'&&i<5){add(-1.09,y,z,.62,.38,.19,wood);add(1.09,y,z,.62,.38,.19,wood)}else if(b.kind==='window'&&i>=2&&i<=4){add(-1.05,y,z,.7,.38,.19,wood);add(1.05,y,z,.7,.38,.19,wood)}else add(0,y,z,2.67,.38,.19,i%2?wood:0xba9061)}
 add(0,2.5,z,3,.16,.24,trim)}
 g.userData.parts=list;return g;
}
export function ghostColor(g,valid){for(const m of g.userData.parts)m.material.color.setHex(valid?0x79e4a0:0xef7766)}
export function disposeGhost(g){for(const m of g.userData.parts)m.material.dispose()}
