
export const radius=100;
export function height(x,z){
 const a=Math.atan2(z,x), r=Math.hypot(x,z), edge=94+5*Math.sin(a*3)+4*Math.cos(a*5)+2*Math.sin(a*8);
 const coast=Math.max(0,Math.min(1,(edge-r)/24));
 const hill=(cx,cz,h,w)=>h*Math.exp(-((x-cx)**2+(z-cz)**2)/w);
 return -2.1+coast*(4.7+1.2*Math.sin(x*.07)*Math.cos(z*.08)+hill(-31,-32,17,620)+hill(35,-37,12,460)+hill(-39,35,8,500)+hill(3,-48,5,350));
}
export function random(seed=141){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export const huts=[{x:31,z:13,c:0xdca36d},{x:45,z:19,c:0xe3bd84},{x:30,z:28,c:0x82a9a0},{x:-25,z:20,c:0xc6a475},{x:12,z:66,c:0xcfaa79},{x:22,z:69,c:0xbda47e},{x:-41,z:-19,c:0x9f9a77},{x:44,z:-24,c:0xd8a16c}];
export const ruins=[{x:-19,z:-47},{x:11,z:-30},{x:-53,z:23},{x:48,z:41}];
export const rocks=[{x:-12,z:-23},{x:21,z:-12},{x:-48,z:-39},{x:57,z:-13},{x:-31,z:46},{x:54,z:50},{x:3,z:-67},{x:-64,z:3}];
export function blocked(x,z){return huts.some(h=>Math.abs(x-h.x)<3.5&&Math.abs(z-h.z)<3.2&&(Math.abs(x-h.x)>2.4||z<h.z-2.05||z>h.z+2.05&&Math.abs(x-h.x)>1.1))||rocks.some(r=>Math.hypot(x-r.x,z-r.z)<2.25)||ruins.some(r=>Math.abs(x-r.x)<3.5&&Math.abs(z-r.z)<3.5&&(Math.abs(x-r.x)>2.45||z<r.z-2.45))}
const rng=random(), clear=(x,z)=>!huts.some(h=>Math.hypot(x-h.x,z-h.z)<8)&&!ruins.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&!rocks.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&Math.hypot(x,z-12)>8;
export const nodes=[];
for(let i=0;i<190;i++){let a=rng()*Math.PI*2,r=12+Math.sqrt(rng())*68,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!clear(x,z)||height(x,z)<.75)continue;nodes.push({id:'n'+i,type:i%5===0?'stone':i%7===0?'food':'wood',x,z});}
export const chests=[...huts.map(h=>({x:h.x-1.65,z:h.z-1.3})),...ruins.map(r=>({x:r.x+1.2,z:r.z-1.6})),...rocks.map(r=>({x:r.x+3.2,z:r.z-1.8}))].map((n,i)=>({...n,id:'c'+i,type:'chest'}));
export const spawn={x:0,z:12};
export const outfits=[{name:'Island explorer',shirt:0x258e83,pants:0x535748,gear:0xb38c53},{name:'Sunset scout',shirt:0xd76541,pants:0x374c60,gear:0xe8b65b},{name:'Harbor captain',shirt:0x3d659d,pants:0xddd2aa,gear:0x493d32},{name:'Jungle ranger',shirt:0x748c42,pants:0x454a38,gear:0x8e673d},{name:'Storm runner',shirt:0x614c83,pants:0x262f42,gear:0x90d3d6},{name:'Beach adventurer',shirt:0xe1b643,pants:0x526d89,gear:0xc47f55}];
export const skinTones=[0xf2c49c,0xdba078,0xb97954,0x89573e,0x5e3c2e];
export const hairColors=[0x33251e,0x79513b,0xd6ac64,0x20232a,0x9a4834];
export function normalizeLook(v){const safe=(n,max)=>Number.isInteger(n)&&n>=0&&n<max?n:0;return {outfit:safe(v?.outfit,outfits.length),skin:safe(v?.skin,skinTones.length),hair:safe(v?.hair,hairColors.length),hat:safe(v?.hat,4),pack:safe(v?.pack,3)}}
