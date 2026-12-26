
import * as T from '/three/three.module.js';
import {height,random} from './world.js';
// Original coastal props and distant silhouettes; no imported game assets.
export function coast(scene){
 const rng=random(802),box=new T.BoxGeometry(1,1,1),ball=new T.IcosahedronGeometry(1,1),cyl=new T.CylinderGeometry(1,1,1,10),cone=new T.ConeGeometry(1,1,10);
 const mats=new Map(),groups=new Map(),d=new T.Object3D();
 function put(g,c,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,shadow=true){let k=g.uuid+':'+c+':'+shadow;if(!groups.has(k))groups.set(k,{g,c,shadow,matrices:[]});d.position.set(x,y,z);d.scale.set(sx,sy,sz);d.rotation.set(rx,ry,rz);d.updateMatrix();groups.get(k).matrices.push(d.matrix.clone())}
 const dark=0x594536,wood=0x976d47,plank=0xc2a075,rope=0xb6a17b,cream=0xe4d6ad;
 // Small waterfront market: canvas shades, individual planks and cargo.
 for(let k=0;k<3;k++){let x=4+k*5,z=65,y=height(x,z);if(y<.15)continue;
 for(let a of [-1,1])for(let b of [-1,1])put(box,dark,x+a*1.65,y+1.45,z+b*1.2,.13,2.9,.13);
 for(let j=0;j<7;j++)put(box,j%2?cream:[0xa05d48,0x548e91,0x879350][k],x-1.5+j*.5,y+2.95,z,.49,.13,2.65,0,0,.04*Math.sin(j));
 put(box,wood,x,y+.8,z+.65,3.1,.18,.75);for(let a of [-1,1])put(box,dark,x+a*1.2,y+.4,z+.65,.13,.8,.13);
 for(let j=0;j<3;j++){put(box,plank,x-1+j*.95,y+1.03,z+.65,.64,.29,.51);for(let a of [-1,1])put(box,dark,x-1+j*.95+a*.24,y+1.04,z+.65,.055,.31,.54)}
 }
 // Extend dock with a side pier, posts, rope rails and lanterns.
 for(let i=0;i<13;i++){let x=9+i*.85,z=88;put(box,plank,x,.74,z,.81,.23,3.3);if(i%3===0){for(let a of [-1,1]){put(cyl,dark,x,-.25,z+a*1.44,.19,2.65,.19);put(cyl,dark,x,1.15,z+a*1.44,.12,.6,.12)}if(i<10)for(let a of [-1,1])put(box,rope,x+1.27,1.26,z+a*1.44,2.55,.05,.05)}}
 for(let i=0;i<4;i++){let x=7.4,z=80+i*3.8;put(box,dark,x,1.65,z,.12,1.9,.12);put(box,dark,x+.26,2.55,z,.55,.12,.12);put(box,0xe6ac56,x+.46,2.32,z,.25,.38,.25);put(box,dark,x+.46,2.55,z,.34,.08,.34)}
 // A harbor beacon on the far shore, recognizable at a distance.
 const lx=-52,lz=56,ly=height(lx,lz);
 put(cyl,0x9b9a84,lx,ly+.5,lz,2.1,1,2.1);
 for(let i=0;i<6;i++){let r=1.42-i*.085;put(cyl,i%2?0xd6c5a0:0xb5684f,lx,ly+1.45+i*.91,lz,r,.94,r)}
 put(cyl,dark,lx,ly+6.64,lz,1.38,.29,1.38);put(cyl,0xe7c47c,lx,ly+7.33,lz,.93,1.1,.93);
 for(let i=0;i<8;i++){let a=i*Math.PI/4;put(box,dark,lx+.99*Math.cos(a),ly+7.33,lz+.99*Math.sin(a),.09,1.2,.09)}
 put(cone,0x745448,lx,ly+8.25,lz,1.42,1.2,1.42);
 // Decorative original boats with curved hulls, decks, ribs, sails and masts.
 const hullGeo=new T.SphereGeometry(1,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2);
 for(let n=0;n<4;n++){let x=23+n*11,z=98+(n%2)*10,s=1+n*.19;
 put(hullGeo,[0x795038,0x865e41,0x68554b,0x9e7047][n],x,.48,z,1.35*s,1.05*s,3.4*s);
 put(ball,wood,x,.47,z,1.26*s,.14*s,3.1*s);
 for(let j=-3;j<=3;j++)put(box,plank,x,.62,z+j*.7*s,2.05*s,.07,.53*s);
 put(cyl,dark,x,2.45*s,z,.095*s,3.7*s,.095*s);
 put(box,dark,x,3.7*s,z,2.6*s,.09*s,.1*s);
 put(box,cream,x,2.9*s,z+.12,2.3*s,1.45*s,.08*s,0,0,.09);
 put(box,0xb85d48,x+.42*s,4.45*s,z,.8*s,.4*s,.05);
 }
 for(let i=0;i<60;i++){let a=rng()*6.28,r=76+rng()*16,x=Math.cos(a)*r,z=Math.sin(a)*r,y=height(x,z);if(y<.2||y>1.5)continue;put(ball,i%2?0x9f9d8b:0xc0b59a,x,y+.07,z,.2+rng()*.22,.13,.22,0,a,0,false)}
 for(const b of groups.values()){if(!mats.has(b.c))mats.set(b.c,new T.MeshStandardMaterial({color:b.c,roughness:.88,flatShading:true,side:T.DoubleSide}));let m=new T.InstancedMesh(b.g,mats.get(b.c),b.matrices.length);b.matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.castShadow=b.shadow;m.receiveShadow=true;m.computeBoundingSphere();scene.add(m)}
}
