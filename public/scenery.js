
import * as T from '/three/three.module.js';
import {height,huts,ruins,rocks,nodes,random,blocked,trailDistance} from './world.js';
const rng=random(877), dummy=new T.Object3D();
const palette=new Map();
const box=new T.BoxGeometry(1,1,1),rock=new T.IcosahedronGeometry(1,0),trunk=new T.CylinderGeometry(.72,1,1,7),ball=new T.IcosahedronGeometry(1,1),leaf=new T.BufferGeometry();
leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.38,.23,.62,0,.12,1.45, -.38,.23,.62,0,.37,.64],3));leaf.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);leaf.computeVertexNormals();
function batch(scene){
 const batches=new Map();
 return {put(g,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,shadow=true){const key=g.uuid+':'+c+':'+shadow;let b=batches.get(key);if(!b){b={g,c,shadow,matrices:[]};batches.set(key,b)}dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();b.matrices.push(dummy.matrix.clone())},finish(){for(const b of batches.values()){let m=palette.get(b.c);if(!m){m=new T.MeshStandardMaterial({color:b.c,roughness:.93,flatShading:true,side:T.DoubleSide});palette.set(b.c,m)}const o=new T.InstancedMesh(b.g,m,b.matrices.length);b.matrices.forEach((v,i)=>o.setMatrixAt(i,v));o.castShadow=b.shadow;o.receiveShadow=true;o.computeBoundingSphere();scene.add(o)}}}
}
export function decorate(scene){
 const b=batch(scene),put=b.put, ground=(x,z)=>height(x,z);
 const wood=0x765032, boards=0xa87648, straw=0xcfa552;
 for(const h of huts){const x=h.x,z=h.z,y=ground(x,z);put(box,boards,x,y+.18,z,6.4,.36,5.8);
 for(const dx of [-2.9,2.9]){put(box,h.c,x+dx,y+1.65,z,.24,3.1,5.8);for(const dz of [-2.7,2.7])put(box,wood,x+dx,y+1.85,z+dz,.35,3.7,.35)}
 put(box,h.c,x,y+1.65,z-2.7,6,3.1,.25);
 for(const dx of [-1.95,1.95]){put(box,h.c,x+dx,y+1.65,z+2.7,1.85,3.1,.25);put(box,wood,x+dx,y+2.05,z+2.86,1.15,.95,.16);put(box,0x4b8587,x+dx,y+2.05,z+2.98,.82,.65,.13)}
 put(box,wood,x,y+2.92,z+2.7,2.1,.55,.32);
 for(const side of [-1,1]){put(box,straw,x+side*1.75,y+3.87,z,4.1,.33,6.7,0,0,-side*.48);for(let i=0;i<12;i++)put(box,i%2?0xdcb767:0xb58a43,x+side*1.75,y+4.06,z-3.1+i*.56,4.13,.16,.14,0,0,-side*.48)}
 put(box,wood,x,y+4.85,z,.28,.27,6.8);for(let i=0;i<4;i++)put(box,boards,x,y+.08,z+3.1+i*.26,2,.18,.27);
 put(box,0x7f5536,x+1.9,y+.55,z-1.7,1.05,1.1,.85);put(box,0xb78b5b,x+1.9,y+1.12,z-1.7,1.17,.12,.95);
 for(let i=0;i<5;i++){const xx=x-3.7-i*.48,zz=z+2.9;put(box,wood,xx,ground(xx,zz)+.6,zz,.16,1.2,.16);put(box,boards,xx-.23,ground(xx,zz)+.76,zz,.5,.12,.1)}
 }
 for(const r of ruins){let x=r.x,z=r.z,y=ground(x,z);put(box,0x9a9b86,x,y+.14,z,6.6,.28,6.6);for(let j=0;j<4;j++){for(const dx of [-3,3])put(box,j%2?0x8e9381:0xa6a792,x+dx,y+.4+j*.7,z, .85,.68,5.9);put(box,0xa6a792,x,y+.4+j*.7,z-3,5.8,.68,.8)}for(const dx of [-2.8,2.8])put(box,0x6f7969,x+dx,y+3.1,z+2.7,.9,1.2,.9);put(box,0xb0ad92,x,y+3.45,z-2.9,6.9,.36,1.2)}
 for(const r of rocks){let y=ground(r.x,r.z);put(rock,0x7b8589,r.x,y+1.9,r.z,3.0,4.4,3.1,.2,rng()*6,.2);put(rock,0x9aa3a1,r.x-2,y+.85,r.z+1.2,1.8,2,1.6,0,2,.3);put(rock,0x666f72,r.x+.8,y+.65,r.z+2.2,1.8,1.6,1.5,.4,0,0)}
 // Instanced palms, ferns, beach grass and cliff scatter.
 for(let i=0;i<660;i++){let a=rng()*6.283,r=18+Math.sqrt(rng())*69,x=Math.cos(a)*r,z=Math.sin(a)*r,y=ground(x,z);if(y<.4||trailDistance(x,z)<2.4||blocked(x,z)||huts.some(h=>Math.hypot(x-h.x,z-h.z)<6)||ruins.some(h=>Math.hypot(x-h.x,z-h.z)<5)||nodes.some(n=>Math.hypot(x-n.x,z-n.z)<1.6)||Math.hypot(x,z-12)<7)continue;
 if(i%5===0){let h=4+rng()*4;put(trunk,0x99704b,x,y+h/2,z,.24,h,.24,0,0,.12);for(let j=0;j<7;j++){let a=j*6.283/7+rng()*.2;put(leaf,j%2?0x287c46:0x4eac4e,x-h*.055,y+h,z,1.7,1.4,2.1,-.17,a,0)}for(let j=0;j<3;j++)put(ball,0x695333,x-.3+Math.cos(j*2)*.25,y+h-.45,z+Math.sin(j*2)*.25,.19,.21,.19)}
 else if(i%5===1){put(rock,i%2?0x9a9f94:0x757f83,x,y+.45,z,.7+rng(),.65+rng(),.8,.2,rng()*6,.15)}
 else{let scale=.55+rng()*.7;for(let j=0;j<5;j++)put(leaf,j%2?0x3b8748:0x7dae47,x,y+.07,z,scale*.6,scale*.6,scale,0,j*1.26,0,false)}
 }
 for(let i=0;i<1450;i++){let a=rng()*6.28,r=Math.sqrt(rng())*84,x=Math.cos(a)*r,z=Math.sin(a)*r,y=ground(x,z);if(y<1.1||trailDistance(x,z)<1.7||blocked(x,z)||huts.some(h=>Math.hypot(x-h.x,z-h.z)<4))continue;let s=.14+rng()*.34;put(leaf,i%3?0x6f9e40:0x92b952,x,y+.02,z,s,s,s,.4,rng()*6.28,0,false);if(i%17===0)put(ball,0xf3d96e,x,y+.25,z,.09,.09,.09,0,0,0,false)}
 // Harbor details and fishing boats.
 for(let i=0;i<17;i++){let z=78+i*.85;put(box,boards,9,.75,z,4,.24,.79);if(i%4===0)for(let x of [7.2,10.8]){put(trunk,wood,x,-.35,z,.19,2.8,.19);put(box,wood,x,1.25,z,.22,.8,.22)}}
 for(let i=0;i<3;i++){let x=15+i*4.5,z=91+i*2;put(rock,0x976037,x,.05,z,1.35,.5,2.5,0,.18,0);put(box,0xd2a574,x,.37,z,1.1,.1,2.4);put(box,wood,x,.8,z,.13,1.1,.13);put(box,0xe5d6af,x+.45,1.25,z,.92,.9,.06,0,.12,.2)}
 b.finish();
}
export function ocean(scene){
 const uniforms={time:{value:0}};
 const material=new T.ShaderMaterial({uniforms,vertexShader:'varying vec2 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 vP; uniform float time; void main(){float r=length(vP);float shallow=1.-smoothstep(77.,112.,r);vec3 c=mix(vec3(.025,.37,.52),vec3(.20,.77,.72),shallow);float w=sin(vP.x*.45+vP.y*.24+time*.75)*sin(vP.y*.52-vP.x*.17-time*.55);float ripple=smoothstep(.73,.99,w);c+=ripple*.12;float foam=smoothstep(.94,.99,sin(vP.x*.33+vP.y*.62+time*.5))*shallow*.15;c+=foam;gl_FragColor=vec4(c,1.); }'});
 const m=new T.Mesh(new T.PlaneGeometry(1000,1000),material);m.rotation.x=-Math.PI/2;m.position.y=-.15;scene.add(m);return uniforms.time;
}
