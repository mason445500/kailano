
export const radius=100;
function rawHeight(x,z){
 const a=Math.atan2(z,x), r=Math.hypot(x,z), edge=94+5*Math.sin(a*3)+4*Math.cos(a*5)+2*Math.sin(a*8);
 const coast=Math.max(0,Math.min(1,(edge-r)/24));
 const hill=(cx,cz,h,w)=>h*Math.exp(-((x-cx)**2+(z-cz)**2)/w);
 const terrain=4.8+1.55*Math.sin(x*.075)*Math.cos(z*.09)+hill(-34,-35,24,540)+hill(36,-38,19,410)+hill(-39,35,12,460)+hill(3,-51,7,320)+hill(56,6,6,260);
 const ravine=3.1*Math.exp(-((x-(5+10*Math.sin(z*.045)))**2)/42)*Math.exp(-((z+12)**2)/1100);
 return -2.1+coast*(terrain-ravine+.75*Math.sin(x*.21+z*.1)*Math.sin(z*.16));
}
export function random(seed=141){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export const huts=[{x:31,z:13,c:0xdca36d},{x:45,z:19,c:0xe3bd84},{x:30,z:28,c:0x82a9a0},{x:-25,z:20,c:0xc6a475},{x:12,z:66,c:0xcfaa79},{x:22,z:69,c:0xbda47e},{x:-41,z:-19,c:0x9f9a77},{x:44,z:-24,c:0xd8a16c}];
export const ruins=[{x:-19,z:-47},{x:11,z:-30},{x:-53,z:23},{x:48,z:41}];
export const caves=[{id:'cave0',name:'Moonstone Grotto',x:-57,z:-43,level:3},{id:'cave1',name:'Sunken Crystal Cavern',x:53,z:-35,level:5}];
export function height(x,z){let y=rawHeight(x,z);for(const h of huts){const d=Math.max(Math.abs(x-h.x),Math.abs(z-h.z));if(d<8){const t=Math.max(0,Math.min(1,(8-d)/3.8));y+=(rawHeight(h.x,h.z)-y)*t*t*(3-2*t)}}for(const h of ruins){const d=Math.max(Math.abs(x-h.x),Math.abs(z-h.z));if(d<7){const t=Math.max(0,Math.min(1,(7-d)/3.3));y+=(rawHeight(h.x,h.z)-y)*t*t*(3-2*t)}}for(const c of caves){const d=Math.max(Math.abs(x-c.x),Math.abs(z-c.z));if(d<8){const t=Math.min(1,(8-d)/3);y+=(rawHeight(c.x,c.z)-y)*t*t*(3-2*t)}}return y}
export const trails=[[{x:0,z:12},{x:12,z:17},{x:24,z:16},{x:31,z:17},{x:43,z:22},{x:46,z:37},{x:28,z:55},{x:15,z:65}],[{x:0,z:12},{x:-12,z:14},{x:-25,z:23},{x:-41,z:26},{x:-53,z:27}],[{x:0,z:12},{x:3,z:-1},{x:8,z:-17},{x:12,z:-25},{x:14,z:-38},{x:1,z:-48},{x:-18,z:-43}],[{x:12,z:-25},{x:25,z:-19},{x:39,z:-19},{x:44,z:-20}]];
export function trailDistance(x,z){let d=1e4;for(const path of trails)for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));d=Math.min(d,Math.hypot(x-a.x-t*dx,z-a.z-t*dz))}return d}
export const regions=[{name:'Coconut Cove',x:17,z:65},{name:'Sunset Village',x:35,z:20},{name:'Fernwood Jungle',x:-28,z:20},{name:'Cloudpeak Ridge',x:-34,z:-35},{name:'Old Temple',x:11,z:-30},{name:'Emerald Highlands',x:36,z:-38},{name:'Coral Strand',x:53,z:47},{name:'Tidewater Valley',x:0,z:12}];
export const rocks=[{x:-12,z:-23},{x:21,z:-12},{x:-48,z:-39},{x:57,z:-13},{x:-31,z:46},{x:54,z:50},{x:3,z:-67},{x:-64,z:3}];
export function blocked(x,z,mode='battle'){return (mode==='battle'&&huts.some(h=>Math.abs(x-h.x)<3.5&&Math.abs(z-h.z)<3.2&&(Math.abs(x-h.x)>2.4||z<h.z-2.05||z>h.z+2.05&&Math.abs(x-h.x)>1.1)))||rocks.some(r=>Math.hypot(x-r.x,z-r.z)<2.25)||ruins.some(r=>Math.abs(x-r.x)<3.5&&Math.abs(z-r.z)<3.5&&(Math.abs(x-r.x)>2.45||z<r.z-2.45))}
const rng=random(), clear=(x,z)=>!huts.some(h=>Math.hypot(x-h.x,z-h.z)<8)&&!ruins.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&!rocks.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&Math.hypot(x,z-12)>8&&trailDistance(x,z)>2.6;
export const nodes=[];
for(let i=0;i<190;i++){let a=rng()*Math.PI*2,r=12+Math.sqrt(rng())*68,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!clear(x,z)||height(x,z)<.75)continue;nodes.push({id:'n'+i,type:i%11===0?'metal':i%5===0?'stone':i%7===0?'food':'wood',x,z});}
export const chests=[...huts.map(h=>({x:h.x-1.65,z:h.z-1.3})),...ruins.map(r=>({x:r.x+1.2,z:r.z-1.6})),...rocks.map(r=>({x:r.x+3.2,z:r.z-1.8}))].map((n,i)=>({...n,id:'c'+i,type:'chest'}));
export const spawn={x:0,z:12};
export const outfits=[{name:'Island explorer',shirt:0x258e83,pants:0x535748,gear:0xb38c53},{name:'Sunset scout',shirt:0xd76541,pants:0x374c60,gear:0xe8b65b},{name:'Harbor captain',shirt:0x3d659d,pants:0xddd2aa,gear:0x493d32},{name:'Jungle ranger',shirt:0x748c42,pants:0x454a38,gear:0x8e673d},{name:'Storm runner',shirt:0x614c83,pants:0x262f42,gear:0x90d3d6},{name:'Beach adventurer',shirt:0xe1b643,pants:0x526d89,gear:0xc47f55}];
export const skinTones=[0xf2c49c,0xdba078,0xb97954,0x89573e,0x5e3c2e];
export const hairColors=[0x33251e,0x79513b,0xd6ac64,0x20232a,0x9a4834];
export function normalizeLook(v){const safe=(n,max)=>Number.isInteger(n)&&n>=0&&n<max?n:0;return {outfit:safe(v?.outfit,outfits.length),skin:safe(v?.skin,skinTones.length),hair:safe(v?.hair,hairColors.length),hat:safe(v?.hat,4),pack:safe(v?.pack,3)}}

export const recipes={
 hammer:{name:'Building hammer',category:'Tools',icon:'hammer',cost:{wood:4,stone:2},flag:'hammer',desc:'Unlocks the construction wheel and lets you place building pieces.'},
 woodAxe:{name:'Wood axe',category:'Tools',icon:'axe',cost:{wood:5},tier:1,desc:'Gather more wood per resource node.'},
 stoneAxe:{name:'Stone axe',category:'Tools',icon:'axe',cost:{wood:4,stone:6},tier:2,desc:'Improves gathering and unlocks metal ore.'},
 metalAxe:{name:'Metal axe',category:'Tools',icon:'axe',cost:{wood:5,stone:4,metal:8},tier:3,desc:'Maximum resource gathering yield.'},
 planks:{name:'Wood planks',category:'Materials',icon:'planks',cost:{wood:2},output:{planks:4},desc:'Four refined planks for furniture and finishing.'},
 rope:{name:'Rope',category:'Materials',icon:'rope',cost:{fiber:3},output:{rope:2},desc:'Two lengths of rope from island plant fiber.'},
 stonePick:{name:'Stone pickaxe',category:'Tools',icon:'hammer',cost:{wood:3,stone:4},flag:'stonePick',desc:'Improves stone gathering and unlocks metal ore.'},
 metalPick:{name:'Metal pickaxe',category:'Tools',icon:'hammer',cost:{wood:4,metal:6},flag:'metalPick',requires:'stonePick',desc:'Improved stone and metal resource yields.'},
 tracker:{name:'Wildlife tracker',category:'Tools',icon:'hammer',cost:{wood:3,fiber:3,stone:2},flag:'tracker',desc:'Unlocks cartoon wildlife food encounters.'},
 cloth:{name:'Cloth',category:'Materials',icon:'planks',cost:{fiber:4},output:{cloth:2},desc:'Soft material for useful supplies.'},
 brick:{name:'Stone blocks',category:'Materials',icon:'planks',cost:{stone:4},output:{brick:2},desc:'Refined stone for repair supplies.'},
 meal:{name:'Cooked meal',category:'Supplies',icon:'chest',cost:{food:2,wood:1},output:{meal:1},station:'campfire',desc:'Restore more hunger than raw island food. Requires a nearby campfire.'},
 bandage:{name:'First aid wrap',category:'Supplies',icon:'rope',cost:{cloth:2},output:{bandage:1},desc:'Restores health when used.'},
 repairKit:{name:'Repair kit',category:'Supplies',icon:'hammer',cost:{planks:2,brick:1},output:{repairKit:1},desc:'Restores a damaged building piece.'},
 cavePass:{name:'Cave explorer kit',category:'Tools',icon:'chest',cost:{rope:2,metal:2,cloth:1},flag:'cavePass',desc:'Unlocks cave access at level 3.'}
};
export const pieces={
 foundation:{name:'Foundation',category:'Structure',icon:'floor',cost:{wood:5}},
 wall:{name:'Wall',category:'Structure',icon:'wall',cost:{wood:3}},
 doorway:{name:'Doorway',category:'Structure',icon:'door',cost:{wood:4}},
 window:{name:'Window wall',category:'Structure',icon:'window',cost:{wood:4}},
 roof:{name:'Flat roof',category:'Structure',icon:'roof',cost:{wood:4}},
 bed:{name:'Bed',category:'Furniture',icon:'bed',cost:{planks:4,rope:2}},
 table:{name:'Table',category:'Furniture',icon:'table',cost:{planks:5}},
 bench:{name:'Bench',category:'Furniture',icon:'bench',cost:{planks:3,rope:1}},
 chest:{name:'Storage chest',category:'Furniture',icon:'chest',cost:{planks:6,metal:1}},
 purifier:{name:'Water purifier',category:'Survival',icon:'chest',cost:{planks:4,stone:3,fiber:2}},
 campfire:{name:'Campfire',category:'Survival',icon:'floor',cost:{wood:3,stone:4}},
 garden:{name:'Garden plot',category:'Survival',icon:'floor',cost:{wood:4,fiber:3}},
 workbench:{name:'Workbench',category:'Furniture',icon:'table',cost:{planks:6,stone:2}},
 lantern:{name:'Lantern',category:'Furniture',icon:'chest',cost:{metal:2,rope:1}},
 rug:{name:'Woven rug',category:'Furniture',icon:'floor',cost:{fiber:5,rope:1}},
 reinforcedWall:{name:'Reinforced stone wall',category:'Structure',icon:'wall',cost:{brick:4,wood:2}},
 crystalLamp:{name:'Crystal lamp',category:'Furniture',icon:'chest',cost:{crystal:2,planks:2,metal:1}},
 crate:{name:'Decorative supply crate',category:'Furniture',icon:'chest',cost:{planks:3}}
};
export const furnishings=['bed','table','bench','chest','purifier','campfire','garden','workbench','lantern','rug','crystalLamp','crate'];
export const tile=3;
export function canAfford(stock,cost){return Object.entries(cost).every(([k,n])=>(stock[k]||0)>=n)}
export function spend(stock,cost){for(const [k,n] of Object.entries(cost))stock[k]-=n}
export function placement(builds,kind,x,z,side){
 if(!Object.hasOwn(pieces,kind)||!Number.isInteger(side)||side<0||side>3||![x,z].every(Number.isFinite)||Math.abs(x%tile)>0.001||Math.abs(z%tile)>0.001||Math.hypot(x,z)>78)return null;
 const base=builds.find(b=>b.kind==='foundation'&&b.x===x&&b.z===z);
 if(kind==='foundation'){
 if(base||blocked(x,z,'survival')||caves.some(c=>Math.hypot(c.x-x,c.z-z)<8)||height(x,z)<.7||nodes.some(n=>Math.hypot(x-n.x,z-n.z)<1.8))return null;
 const hs=[height(x,z),...[-1.4,1.4].flatMap(a=>[-1.4,1.4].map(b=>height(x+a,z+b)))];
 const adjacent=builds.find(b=>b.kind==='foundation'&&Math.abs(b.x-x)+Math.abs(b.z-z)===tile);
 const y=adjacent?adjacent.y:Math.max(...hs)+.18;
 if(Math.max(...hs)>y+.1||y-Math.min(...hs)>1.1)return null;
 return {kind,x,z,y,side:0};
 }
 if(!base)return null;
 if(furnishings.includes(kind)){if(builds.some(b=>furnishings.includes(b.kind)&&b.x===x&&b.z===z))return null;return{kind,x,z,y:base.y,side}}
 if(kind==='roof'){if(builds.some(b=>b.kind==='roof'&&b.x===x&&b.z===z))return null;return{kind,x,z,y:base.y,side:0}}
 const dx=[0,1,0,-1][side],dz=[1,0,-1,0][side];
 if(builds.some(b=>!['foundation','roof',...furnishings].includes(b.kind)&&((b.x===x&&b.z===z&&b.side===side)||(b.x===x+dx*tile&&b.z===z+dz*tile&&b.side===(side+2)%4))))return null;
 return{kind,x,z,y:base.y,side};
}
export function floorAt(builds,x,z){let y=height(x,z);for(const b of builds)if(b.kind==='foundation'&&Math.abs(x-b.x)<1.55&&Math.abs(z-b.z)<1.55)y=Math.max(y,b.y);return y}
export function wallAt(builds,x,z){for(const b of builds){if(!['wall','doorway','window','reinforcedWall'].includes(b.kind))continue;const dx=x-b.x-[0,1.5,0,-1.5][b.side],dz=z-b.z-[1.5,0,-1.5,0][b.side],along=b.side%2?dz:dx,across=b.side%2?dx:dz;if(Math.abs(across)<.36&&Math.abs(along)<1.68&&!(b.kind==='doorway'&&Math.abs(along)<.64))return true}return false}


export function caveBlocked(x,z,unlocked=[]){for(const c of caves){const dx=x-c.x,dz=z-c.z;if(Math.abs(dx)<4.1&&Math.abs(dz)<5.1){if(Math.abs(dx)>2.8||dz< -3.8)return true;if(!unlocked.includes(c.id)&&dz<3.8&&dz>2.7)return true}}return false}
export const wildlife=[{id:'a0',x:17,z:32},{id:'a1',x:-20,z:40},{id:'a2',x:36,z:-6},{id:'a3',x:-37,z:-4}];
export function recipeReady(r,p,stock,builds){return !(r.flag&&p[r.flag]||r.tier&&p.tier!==r.tier-1||r.requires&&!p[r.requires]||r.station&&!builds.some(b=>b.kind===r.station&&Math.hypot(b.x-p.x,b.z-p.z)<6))&&canAfford(stock,r.cost)}
