
import * as T from '/three/three.module.js';
import {random,height,trailDistance,regions} from './world.js';
export function groundTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d'),im=ctx.createImageData(256,256),r=random(108);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){const i=(y*256+x)*4;const n=220+r()*27;im.data[i]=im.data[i+1]=im.data[i+2]=n;im.data[i+3]=255}
 ctx.putImageData(im,0,0);const tex=new T.CanvasTexture(canvas);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(28,28);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
export function atmosphere(scene){
 const sky=new T.Mesh(new T.SphereGeometry(420,32,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{night:{value:0}},vertexShader:'varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v; uniform float night; void main(){float h=normalize(v).y;vec3 horizon=vec3(.74,.87,.83), top=vec3(.22,.54,.76);vec3 c=mix(horizon,top,smoothstep(-.02,.72,h));float sun=pow(max(0.,dot(normalize(v),normalize(vec3(-.65,.48,.43)))),100.);c+=vec3(1.,.67,.35)*sun*.5;c=mix(c,mix(vec3(.055,.10,.17),vec3(.008,.015,.045),smoothstep(-.02,.72,h)),night);gl_FragColor=vec4(c,1.);}'}));sky.name='skyDome';sky.renderOrder=-10;scene.add(sky);
 const r=random(303), rockGeo=new T.IcosahedronGeometry(1,1),mats=[0x647d75,0x768783,0x8d9b8f,0x6c9279].map(color=>new T.MeshStandardMaterial({color,roughness:1,flatShading:true}));
 for(let j=0;j<6;j++){let a=j*1.047+.35,dist=130+r()*48,cx=Math.cos(a)*dist,cz=Math.sin(a)*dist;
 for(let i=0;i<9;i++){let x=cx+(r()-.5)*24,z=cz+(r()-.5)*20,h=3+r()*12;const m=new T.Mesh(rockGeo,mats[i%4]);m.position.set(x,h*.18-1,z);m.scale.set(6+r()*7,h,5+r()*8);m.rotation.y=r()*6;scene.add(m)}
 }
}
export function landmark(scene){
 const r=random(61),g=new T.Group(),stone=new T.MeshStandardMaterial({color:0x929685,roughness:1,flatShading:true}),wood=new T.MeshStandardMaterial({color:0x785439,roughness:1}),gold=new T.MeshStandardMaterial({color:0xe5c57b,roughness:.8});
 function add(geo,mat,x,y,z,sx,sy,sz,ry=0){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
 const box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.8,1,1,8),rock=new T.IcosahedronGeometry(1,0);
 // A distant ridge-top lookout, with a distinct silhouette.
 const x=-32,z=-35,y=height(x,z);
 for(let i=0;i<4;i++)add(box,stone,x,y+.17+i*.36,z,7-i*.65,.36,7-i*.65);
 for(let i=0;i<4;i++){let a=i*Math.PI/2+.785;add(cyl,stone,x+Math.cos(a)*2,y+3,z+Math.sin(a)*2,.45,4,.45)}
 add(box,stone,x,y+5.1,z,5.7,.5,5.7);add(new T.ConeGeometry(1,1,4),wood,x,y+6.35,z,4.2,2.1,4.2,Math.PI/4);
 add(cyl,wood,x,y+8.0,z,.07,2.4,.07);add(box,gold,x+.65,y+8.7,z,1.2,.65,.06);
 // Rock shelves give mountain slopes a layered silhouette rather than smooth mounds.
 for(let i=0;i<62;i++){let a=r()*6.28,rad=8+r()*14,cx=i%2?-34:36,cz=i%2?-35:-38,xx=cx+Math.cos(a)*rad,zz=cz+Math.sin(a)*rad;if(trailDistance(xx,zz)<5)continue;let h=height(xx,zz),s=1.1+r()*2.6;const m=add(rock,stone,xx,h-.3,zz,s,s*.7,s*.92,r()*6);m.rotation.z=(r()-.5)*.5}
 // Wooden trail direction markers, placed just off the main routes.
 for(const p of [{x:4,z:0,rot:0},{x:23,z:14,rot:.8},{x:-19,z:17,rot:-.6},{x:15,z:57,rot:.3}]){const y=height(p.x,p.z);add(box,wood,p.x,y+1,p.z,.13,2,.13);add(box,gold,p.x,y+1.6,p.z,1.4,.35,.12,p.rot)}
 scene.add(g)
}
