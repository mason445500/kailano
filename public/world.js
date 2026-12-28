
import {swords} from './items.js';
import {bossRegionGate} from './guardians.js';
export const radius=100;
function rawHeight(x,z){
 const a=Math.atan2(z,x), r=Math.hypot(x,z), edge=99+5*Math.sin(a*3)+4*Math.cos(a*5)+2*Math.sin(a*8);
 const coast=Math.max(0,Math.min(1,(edge-r)/24));
 const hill=(cx,cz,h,w)=>h*Math.exp(-((x-cx)**2+(z-cz)**2)/w);
 const terrain=4.8+1.55*Math.sin(x*.075)*Math.cos(z*.09)+hill(-34,-35,24,540)+hill(36,-38,19,410)+hill(-39,35,12,460)+hill(3,-51,7,320)+hill(56,6,6,260);
 const ravine=3.1*Math.exp(-((x-(5+10*Math.sin(z*.045)))**2)/42)*Math.exp(-((z+12)**2)/1100);
 return -2.1+coast*(terrain-ravine+.75*Math.sin(x*.21+z*.1)*Math.sin(z*.16));
}
export function random(seed=141){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export const expeditions=[{id:'ocean',name:'Diamond Atoll',x:165,z:15,r:38,base:0,spawn:{x:165,z:38}},{id:'sky',name:'Cloud Citadel',x:-160,z:-115,r:34,base:43,spawn:{x:-160,z:-94}},{id:'paradise',name:'Kailano Paradise',x:157,z:-141,r:43,base:0,spawn:{x:157,z:-115}}];
export const huts=[{x:31,z:13,c:0xdca36d},{x:45,z:19,c:0xe3bd84},{x:30,z:28,c:0x82a9a0},{x:-25,z:20,c:0xc6a475},{x:12,z:66,c:0xcfaa79},{x:22,z:69,c:0xbda47e},{x:-41,z:-19,c:0x9f9a77},{x:44,z:-24,c:0xd8a16c}];
export const ruins=[{x:-19,z:-47},{x:11,z:-30},{x:-53,z:23},{x:48,z:41}];
export const caves=[{id:'cave0',name:'Moonstone Grotto',x:-57,z:-43,level:3},{id:'cave1',name:'Sunken Crystal Cavern',x:53,z:-35,level:5}];
export function height(x,z){const island=expeditions.find(q=>Math.hypot(x-q.x,z-q.z)<q.r+5);if(island){const dx=x-island.x,dz=z-island.z,r=Math.hypot(dx,dz),t=Math.max(0,Math.min(1,(island.r-r)/8));return island.base-1.8+t*(4.3+2.3*Math.sin(dx*.13)*Math.cos(dz*.11)+5*Math.exp(-((dx+9)**2+(dz+10)**2)/170))}let y=rawHeight(x,z);for(const h of huts){const d=Math.max(Math.abs(x-h.x),Math.abs(z-h.z));if(d<8){const t=Math.max(0,Math.min(1,(8-d)/3.8));y+=(rawHeight(h.x,h.z)-y)*t*t*(3-2*t)}}for(const h of ruins){const d=Math.max(Math.abs(x-h.x),Math.abs(z-h.z));if(d<7){const t=Math.max(0,Math.min(1,(7-d)/3.3));y+=(rawHeight(h.x,h.z)-y)*t*t*(3-2*t)}}for(const c of caves){const d=Math.max(Math.abs(x-c.x),Math.abs(z-c.z));if(d<8){const t=Math.min(1,(8-d)/3);y+=(rawHeight(c.x,c.z)-y)*t*t*(3-2*t)}}return y}
export const trails=[[{x:0,z:12},{x:12,z:17},{x:24,z:16},{x:31,z:17},{x:43,z:22},{x:46,z:37},{x:28,z:55},{x:15,z:65}],[{x:0,z:12},{x:-12,z:14},{x:-25,z:23},{x:-41,z:26},{x:-53,z:27}],[{x:0,z:12},{x:3,z:-1},{x:8,z:-17},{x:12,z:-25},{x:14,z:-38},{x:1,z:-48},{x:-18,z:-43}],[{x:12,z:-25},{x:25,z:-19},{x:39,z:-19},{x:44,z:-20}]];
export function trailDistance(x,z){let d=1e4;for(const path of trails)for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));d=Math.min(d,Math.hypot(x-a.x-t*dx,z-a.z-t*dz))}return d}
export const regions=[{name:'Coconut Cove',x:17,z:65},{name:'Sunset Village',x:35,z:20},{name:'Fernwood Jungle',x:-28,z:20},{name:'Cloudpeak Ridge',x:-34,z:-35},{name:'Old Temple',x:11,z:-30},{name:'Emerald Highlands',x:36,z:-38},{name:'Coral Strand',x:53,z:47},{name:'Tidewater Valley',x:0,z:12}];
export const rocks=[{x:-12,z:-23},{x:21,z:-12},{x:-48,z:-39},{x:57,z:-13},{x:-31,z:46},{x:54,z:50},{x:3,z:-67},{x:-64,z:3}];
export function blocked(x,z,mode='battle'){return (mode==='battle'&&huts.some(h=>Math.abs(x-h.x)<3.5&&Math.abs(z-h.z)<3.2&&(Math.abs(x-h.x)>2.4||z<h.z-2.05||z>h.z+2.05&&Math.abs(x-h.x)>1.1)))||rocks.some(r=>Math.hypot(x-r.x,z-r.z)<2.25)||ruins.some(r=>Math.abs(x-r.x)<3.5&&Math.abs(z-r.z)<3.5&&(Math.abs(x-r.x)>2.45||z<r.z-2.45))}
const rng=random(), clear=(x,z)=>!huts.some(h=>Math.hypot(x-h.x,z-h.z)<8)&&!ruins.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&!rocks.some(h=>Math.hypot(x-h.x,z-h.z)<5)&&Math.hypot(x,z-12)>8&&trailDistance(x,z)>2.6;
export const nodes=[];
for(let i=0;i<255;i++){let a=rng()*Math.PI*2,r=12+Math.sqrt(rng())*68,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!clear(x,z)||height(x,z)<.75)continue;nodes.push({id:'n'+i,type:i%11===0?'metal':i%5===0?'stone':i%13===0?'clay':i%17===0?'herb':i%7===0?'food':i%19===0?'fiber':'wood',x,z});}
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
 cavePass:{name:'Cave explorer kit',category:'Tools',icon:'chest',cost:{rope:4,metal:8,cloth:3},flag:'cavePass',requires:'metalPick',station:'workbench',desc:'Craft at a workbench after obtaining the metal pickaxe. Complete camp and collection challenges to enter the caves.'},
 goldAxe:{name:'Golden axe',category:'Tools',icon:'axe',cost:{gold:12,wood:6,metal:4},tier:4,desc:'Rare cave-tier tool. Increases wood yield.'},
 diamondAxe:{name:'Diamond axe',category:'Tools',icon:'axe',cost:{diamond:12,gold:5,wood:6},tier:5,desc:'Atoll-tier harvesting tool.'},
 goldPick:{name:'Golden pickaxe',category:'Tools',icon:'hammer',cost:{gold:10,metal:5,wood:4},flag:'goldPick',requires:'metalPick',desc:'Collect diamond deposits on the advanced island.'},
 diamondPick:{name:'Diamond pickaxe',category:'Tools',icon:'hammer',cost:{diamond:10,gold:6,wood:4},flag:'diamondPick',requires:'goldPick',desc:'Unlocks sky crystals.'},
 nails:{name:'Fasteners',category:'Materials',icon:'chest',cost:{metal:2},output:{nails:5},desc:'Used for advanced construction and ship upgrades.'},
 canvas:{name:'Sailcloth',category:'Materials',icon:'planks',cost:{cloth:3,rope:2},output:{canvas:2},desc:'Crafted fabric for ocean voyages.'},
 raftKit:{name:'Voyage raft kit',category:'Expedition',icon:'floor',cost:{planks:24,rope:12,canvas:6,nails:10,gold:12},flag:'raftKit',station:'workbench',desc:'After clearing both caves, craft this kit and visit the harbor to unlock ocean travel.'},
 compass:{name:'Island compass',category:'Expedition',icon:'chest',cost:{metal:6,crystal:4,gold:3},flag:'compass',desc:'Required to navigate to Diamond Atoll.'},
 skyKey:{name:'Sky beacon',category:'Expedition',icon:'chest',cost:{diamond:18,gold:12,crystal:12,canvas:4},flag:'skyKey',requires:'diamondPick',desc:'Earn the atoll challenges and activate the sky gate.'},
 paradiseKey:{name:'Paradise compass',category:'Expedition',icon:'chest',cost:{skyCrystal:18,diamond:12,gold:12},flag:'paradiseKey',requires:'skyKey',desc:'Complete the sky trials and use the paradise gate.'},
 trailMeal:{name:'Expedition ration',category:'Supplies',icon:'chest',cost:{meal:2,food:3},output:{ration:2},desc:'Packaged meals for the voyage challenges.'},
 flask:{name:'Water flask',category:'Supplies',icon:'chest',cost:{water:3,cloth:1},output:{flask:2},desc:'Portable water supplies. Required for ocean voyages.'}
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
 reinforcedWall:{name:'Reinforced stone wall',category:'Structure',icon:'wall',cost:{brick:4,wood:2,nails:1}},
 crystalLamp:{name:'Crystal lamp',category:'Furniture',icon:'chest',cost:{crystal:2,planks:2,metal:1}},
 crate:{name:'Decorative supply crate',category:'Furniture',icon:'chest',cost:{planks:3}}
};
export const furnishings=['bed','table','bench','chest','purifier','campfire','garden','workbench','lantern','rug','crystalLamp','crate','woodTable','stoneTable','goldTable','diamondTable','skyTable','paradiseTable','furnace','grill','torchPost','largeChest','rainCollector','flowerPlanter','boatDock'];
export const tile=3;
export function canAfford(stock,cost){return Object.entries(cost).every(([k,n])=>(stock[k]||0)>=n)}
export function spend(stock,cost){for(const [k,n] of Object.entries(cost))stock[k]-=n}
export function placement(builds,kind,x,z,side){
 if(!Object.hasOwn(pieces,kind)||!Number.isInteger(side)||side<0||side>3||![x,z].every(Number.isFinite)||Math.abs(x%tile)>0.001||Math.abs(z%tile)>0.001||!zoneAt(x,z)||zoneAt(x,z)==='main'&&Math.hypot(x,z)>85)return null;
 const base=builds.find(b=>b.kind==='foundation'&&b.x===x&&b.z===z);
 if(kind==='foundation'){
 if(base||blocked(x,z,'survival')||caves.some(c=>Math.hypot(c.x-x,c.z-z)<8)||height(x,z)<.7||[...nodes,...rareNodes].some(n=>Math.hypot(x-n.x,z-n.z)<1.8))return null;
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
export const wildlifeSpecies={deer:{speed:2.2,flight:4.4,scale:1,food:true},rabbit:{speed:2.5,flight:4.8,scale:.58,food:true},chicken:{speed:1.4,flight:2.9,scale:.62,food:true},turtle:{speed:.65,flight:1.1,scale:.7,food:false},frog:{speed:1.2,flight:2.4,scale:.38,food:false},bird:{speed:3,flight:5,scale:.48,food:false},butterfly:{speed:1.5,flight:2.2,scale:.22,food:false}};
export const wildlife=Array.from({length:30},(_,i)=>{const species=['deer','rabbit','chicken','deer','rabbit','chicken','turtle','frog','bird','butterfly'][i%10],coast=['turtle','frog'].includes(species);const a=Math.floor(i/3)*2.39996+(i%3)*.15,r=coast?74:22+(Math.floor(i/3)%4)*12;return{id:'a'+i,species,x:Math.cos(a)*r,z:Math.sin(a)*r}});
export function recipeReady(r,p,stock,builds){return !(r.flag&&p[r.flag]||r.tier&&p.tier!==r.tier-1||r.requires&&!p[r.requires]||r.station&&!recipeStation(r,p,builds))&&canAfford(stock,r.cost)}

export const mainLimit=101;
export function zoneAt(x,z){if(Math.hypot(x,z)<=mainLimit)return 'main';const q=expeditions.find(a=>Math.hypot(x-a.x,z-a.z)<=a.r-1);return q?.id||null}
export const voyagePorts=[{id:'harbor',zone:'main',dest:'ocean',x:9,z:78,label:'Voyage to Diamond Atoll'},{id:'atollHome',zone:'ocean',dest:'main',x:165,z:38,label:'Return to main island'},{id:'skyGate',zone:'ocean',dest:'sky',x:165,z:-5,label:'Ascend to Cloud Citadel'},{id:'skyHome',zone:'sky',dest:'ocean',x:-160,z:-94,label:'Return to Diamond Atoll'},{id:'paradiseGate',zone:'sky',dest:'paradise',x:-160,z:-133,label:'Unlock Kailano Paradise'},{id:'paradiseHome',zone:'paradise',dest:'main',x:157,z:-115,label:'Return to main island'}];
export const rareNodes=expeditions.flatMap(q=>Array.from({length:q.id==='paradise'?24:12},(_,i)=>{const a=i*2.39996,r=9+(i%4)*5;return{id:q.id+'n'+i,type:q.id==='ocean'?'diamond':q.id==='sky'?'skyCrystal':['wood','stone','metal','food','gold','diamond','crystal','skyCrystal','herb','clay','fiber','gameFood'][i%12],x:q.x+Math.cos(a)*r,z:q.z+Math.sin(a)*r,zone:q.id}}));
export const trials=[{id:'atoll0',zone:'ocean',x:153,z:2,label:'Atoll shrine I'},{id:'atoll1',zone:'ocean',x:183,z:4,label:'Atoll shrine II'},{id:'atoll2',zone:'ocean',x:165,z:26,label:'Atoll shrine III'},{id:'sky0',zone:'sky',x:-176,z:-117,label:'Cloud trial I'},{id:'sky1',zone:'sky',x:-145,z:-123,label:'Cloud trial II'},{id:'sky2',zone:'sky',x:-157,z:-101,label:'Cloud trial III'}];
export const rides=[{id:'pad0',type:'pad',x:10,z:1,toX:10,toZ:-16,duration:1450,arc:10},{id:'pad1',type:'pad',x:27,z:39,toX:14,toZ:28,duration:1450,arc:9},{id:'pad2',type:'pad',x:-37,z:11,toX:-23,toZ:4,duration:1450,arc:9},{id:'zip0',type:'zip',x:-32,z:-27,toX:-10,toZ:3,duration:2600,arc:4},{id:'zip1',type:'zip',x:31,z:-33,toX:12,toZ:-11,duration:2400,arc:3},{id:'zip2',type:'zip',x:-35,z:26,toX:-9,toZ:39,duration:2300,arc:3}];
export const coverSpots=Array.from({length:22},(_,i)=>{const a=i*2.39996,r=16+(i%5)*10;return{x:Math.cos(a)*r,z:Math.sin(a)*r}}).filter(p=>!blocked(p.x,p.z,'battle')&&!chests.some(c=>Math.hypot(c.x-p.x,c.z-p.z)<4)&&!rides.some(c=>Math.hypot(c.x-p.x,c.z-p.z)<4||Math.hypot(c.toX-p.x,c.toZ-p.z)<4)&&Math.hypot(p.x,p.z-12)>7);
export function coverBlocked(x,z){return coverSpots.some(p=>Math.abs(x-p.x)<1.5&&Math.abs(z-p.z)<.65)}
export const lootTable=[{name:'Bubble tagger',type:'tagger'},{name:'Shield cell',type:'shield'},{name:'Snack pack',type:'heal'},{name:'Dash token',type:'dash'},{name:'Treasure medal',type:'score'},{name:'Shield cell',type:'shield'}];
export function challengeList(r){const c=r.challenge||{},b=r.builds||[],done=r.trials||[];return [
 {id:'wood',name:'Gather 30 wood',value:c.wood||0,goal:30},
 {id:'stone',name:'Gather 24 stone',value:c.stone||0,goal:24},
 {id:'metal',name:'Gather 24 metal',value:c.metal||0,goal:24},
 {id:'camp',name:'Build six pieces including a bed, purifier and workbench',value:Math.min(3,b.filter(x=>['bed','purifier','workbench'].includes(x.kind)).reduce((s,x)=>s.add(x.kind),new Set()).size)+(b.length>=6?1:0),goal:4},
 {id:'caves',name:'Open both caves',value:r.caves.length,goal:2},
 {id:'gold',name:'Collect 30 cave gold',value:c.gold||0,goal:30},
 {id:'atoll',name:'Activate three atoll shrines',value:done.filter(x=>x.startsWith('atoll')).length,goal:3},
 {id:'diamond',name:'Collect 40 diamonds',value:c.diamond||0,goal:40},
 {id:'sky',name:'Activate three cloud trials',value:done.filter(x=>x.startsWith('sky')).length,goal:3},
 {id:'skyCrystal',name:'Collect 40 sky crystals',value:c.skyCrystal||0,goal:40}
 ]}
export function challengeDone(r,ids){return challengeList(r).filter(q=>ids.includes(q.id)).every(q=>q.value>=q.goal)}

export const ageNames=['Wood','Stone','Iron','Gold','Diamond','Sky','Paradise'];
export const ageTables=['woodTable','stoneTable','workbench','goldTable','diamondTable','skyTable','paradiseTable'];
const kitNames=['Wood crafting table','Stone crafting table','Metal workbench','Gold crafting table','Diamond crafting table','Sky crafting table','Paradise crafting table'];
const kitCosts=[{wood:8},{wood:12,stone:16},{planks:8,metal:12,brick:4},{gold:12,metal:8,crystal:4},{diamond:12,gold:8,planks:8},{skyCrystal:12,diamond:8,gold:6},{skyCrystal:20,diamond:20,gold:20}];
for(let i=0;i<ageTables.length;i++){const key=ageTables[i];pieces[key]={name:kitNames[i],category:'Stations',icon:'table',cost:{[key+'Kit']:1},desc:'Place the crafted kit on a foundation to unlock age-specific recipes.'};recipes[key+'Kit']={name:kitNames[i]+' kit',category:'Stations',icon:'table',cost:kitCosts[i],output:{[key+'Kit']:1},station:i?ageTables[i-1]:null,desc:'Craft the kit, then use B and the building menu to place the '+ageNames[i]+' Age station.'}}
Object.assign(recipes,{
 torch:{name:'Explorer torch',category:'Supplies',icon:'chest',cost:{wood:2,fiber:2},output:{torch:1},station:'woodTable',desc:'Reusable in-game light. Press T to turn it on or off.'},
 clayBrick:{name:'Clay brick',category:'Materials',icon:'planks',cost:{clay:4,wood:1},output:{brick:3},station:'furnace',desc:'Refine clay into building materials.'},
 metalIngot:{name:'Metal ingot',category:'Materials',icon:'planks',cost:{metal:3,wood:1},output:{ingot:2},station:'furnace',desc:'Refined metal for storage upgrades and expeditions.'},
 grilledMeal:{name:'Grilled meal',category:'Supplies',icon:'chest',cost:{gameFood:2,herb:1},output:{meal:2},station:'grill',desc:'Cook food from cartoon wildlife encounters with herbs. Press F to eat.'},
 herbWrap:{name:'Herbal wrap',category:'Supplies',icon:'rope',cost:{herb:3,cloth:1},output:{bandage:2},station:'stoneTable',desc:'In-game healing supplies. Press H to restore health.'},
 chestUpgrade:{name:'Storage expansion kit',category:'Supplies',icon:'chest',cost:{planks:8,ingot:3},output:{chestUpgrade:1},station:'workbench',desc:'Use at your chest to double capacity.'},
 boatKit:{name:'Expedition boat kit',category:'Expedition',icon:'floor',cost:{planks:16,canvas:4,ingot:6,rope:6},flag:'boatKit',station:'goldTable',desc:'Upgrade transport for guided voyages across the ocean.'},
 skyCharm:{name:'Cloud charm',category:'Supplies',icon:'chest',cost:{skyCrystal:6,diamond:2},output:{skyCharm:1},station:'skyTable',desc:'Reduces hunger drain on the floating island.'},
 paradiseMeal:{name:'Paradise feast',category:'Supplies',icon:'chest',cost:{food:5,gameFood:3,herb:2},output:{ration:4},station:'paradiseTable',desc:'Advanced expedition food. Press F to eat.'}
});
Object.assign(pieces,{
 furnace:{name:'Furnace',category:'Stations',icon:'chest',cost:{brick:6,stone:8,wood:3},desc:'Refines clay and metal.'},
 grill:{name:'Cooking grill',category:'Stations',icon:'chest',cost:{stone:6,metal:3,wood:3},desc:'Cook wildlife food into meals.'},
 torchPost:{name:'Torch post',category:'Furniture',icon:'chest',cost:{wood:2,fiber:2},desc:'Camp decoration.'},
 largeChest:{name:'Large chest',category:'Furniture',icon:'chest',cost:{planks:10,ingot:4},desc:'Personal storage with 24 stacks.'},
 rainCollector:{name:'Rain collector',category:'Survival',icon:'chest',cost:{planks:5,cloth:3,rope:2},desc:'Passively produces water.'},
 flowerPlanter:{name:'Flower planter',category:'Furniture',icon:'floor',cost:{wood:3,clay:2,herb:2},desc:'Decorate your base with flowers.'},
 boatDock:{name:'Voyage dock',category:'Furniture',icon:'floor',cost:{planks:10,rope:4,nails:2},desc:'Decorative dock for your base.'}
});
const stationMap={hammer:'woodTable',woodAxe:'woodTable',stoneAxe:'stoneTable',metalAxe:'workbench',planks:'woodTable',rope:'woodTable',stonePick:'stoneTable',metalPick:'workbench',tracker:'woodTable',cloth:'woodTable',brick:'stoneTable',bandage:'woodTable',repairKit:'stoneTable',goldAxe:'goldTable',goldPick:'goldTable',diamondAxe:'diamondTable',diamondPick:'diamondTable',nails:'workbench',canvas:'workbench',raftKit:'goldTable',compass:'goldTable',skyKey:'diamondTable',paradiseKey:'skyTable',trailMeal:'campfire',flask:'woodTable'};
for(const [key,station] of Object.entries(stationMap))recipes[key].station=station;
recipes.cavePass.desc='Craft at a metal workbench after the metal pickaxe. Complete the camp and collection challenges to enter the caves.';
export function recipeStation(r,p,builds){return r?.station?builds.filter(b=>b.kind===r.station&&zoneAt(b.x,b.z)===(p.zone||zoneAt(p.x,p.z))&&Math.hypot(b.x-p.x,b.z-p.z)<6).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0]:null}
export function ageOf(p){if(Number.isInteger(p.age))return p.age;if(p.zone==='paradise')return 6;if(p.zone==='sky')return 5;if(p.zone==='ocean')return 4;if(p.goldPick||p.tier>=4)return 3;if(p.metalPick||p.tier>=3)return 2;if(p.stonePick||p.tier>=2)return 1;return 0}
export function harvestSpec(n,p){const type=n.type;if(type==='metal'&&!p.stonePick)return {error:'Craft a stone pickaxe first'};if(type==='gold'&&!p.metalPick)return {error:'Craft a metal pickaxe first'};if(type==='diamond'&&!p.goldPick)return {error:'Craft a golden pickaxe first'};if(type==='skyCrystal'&&!p.diamondPick)return {error:'Craft a diamond pickaxe first'};const pick=p.paradisePick?7:p.skyPick?6:p.diamondPick?5:p.goldPick?4:p.metalPick?3:p.stonePick?2:1,axe=Math.max(1,p.tier||1),mineral=['stone','metal','gold','diamond','skyCrystal','crystal','clay'].includes(type),base=({metal:3100,gold:3700,diamond:4400,skyCrystal:5200,crystal:3400})[type]||2000,tier=mineral?pick:type==='wood'?axe:1;return {duration:Math.round(Math.max(650,base/(1+.32*(tier-1)))),amount:type==='wood'?3+axe*3:['food','fiber','herb','clay'].includes(type)?3:2+pick*2}}

Object.assign(recipes,{
 skyAxe:{name:'Sky crystal axe',category:'Tools',icon:'axe',cost:{skyCrystal:12,diamond:8,wood:6},tier:6,station:'skyTable',desc:'Sky Age wood-gathering upgrade. Automatically equips when crafted.'},
 paradiseAxe:{name:'Paradise axe',category:'Tools',icon:'axe',cost:{skyCrystal:16,diamond:16,gold:10},tier:7,station:'paradiseTable',desc:'Final axe tier with the fastest wood harvesting. Automatically equips.'},
 skyPick:{name:'Sky crystal pickaxe',category:'Tools',icon:'hammer',cost:{skyCrystal:12,diamond:8,wood:6},flag:'skyPick',requires:'diamondPick',station:'skyTable',desc:'Faster mineral harvesting. Automatically equips.'},
 paradisePick:{name:'Paradise pickaxe',category:'Tools',icon:'hammer',cost:{skyCrystal:18,diamond:16,gold:12},flag:'paradisePick',requires:'skyPick',station:'paradiseTable',desc:'Final mineral tool tier. Automatically equips.'}
});
export function recipeGate(key,r){if(r.sandbox&&r.testBypass)return '';const boss=({stoneTableKit:'forest',workbenchKit:'golem',goldTableKit:'titan'})[key];if(boss){const gate=bossRegionGate({guardiansRequired:r.guardiansRequired??r.guardians?.required,guardianWins:r.guardianWins??r.guardians?.wins},boss);if(gate)return gate}const c=r.challenge||{},unlocked=r.unlocked||[];switch(key){case 'stoneTableKit':return c.wood>=30?'':'Gather 30 wood as a crew';case 'workbenchKit':return c.stone>=24?'':'Gather 24 stone as a crew';case 'goldTableKit':return r.caves?.includes('cave0')&&c.gold>=12?'':'Open Moonstone Grotto and collect 12 gold';case 'diamondTableKit':return unlocked.includes('ocean')&&c.diamond>=12?'':'Reach Diamond Atoll and gather 12 diamonds';case 'skyTableKit':return unlocked.includes('sky')&&c.skyCrystal>=12?'':'Reach Cloud Citadel and collect 12 sky crystals';case 'paradiseTableKit':return unlocked.includes('paradise')?'':'Complete cloud trials and reach Paradise';default:return ''}}

export const callsigns=['Explorer','Cove Scout','Jungle Ranger','Sky Voyager','Harbor Pilot','Trailblazer','Moon Keeper','Coral Seeker'];
export const loreSites=[
 {id:'l0',zone:'main',x:11,z:-30,title:'The First Landing',text:'The ancient crew left a record of seven workshops. Wood and stone were only the beginning. Their next clue lies in the western ruins.',reward:{wood:8,food:3}},
 {id:'l1',zone:'main',x:-53,z:23,title:'The Tidekeepers',text:'The builders learned to read the tides. Their map points toward a waterfall that hides Moonstone Grotto.',reward:{rope:3,cloth:2}},
 {id:'l2',zone:'main',x:-57,z:-45,title:'The Golden Passage',text:'Beyond the waterfall, a golden inscription describes two cave keys and a compass that can find Diamond Atoll.',reward:{gold:4,crystal:2}},
 {id:'l3',zone:'ocean',x:153,z:2,title:'The Three Shrines',text:'Only a crew that completes the three trials may ascend to the sky.',reward:{diamond:4}},
 {id:'l4',zone:'sky',x:-176,z:-117,title:'The Last Horizon',text:'Three cloud trials and a compass reveal the final passage to Paradise.',reward:{skyCrystal:4}},
 {id:'l5',zone:'paradise',x:157,z:-115,title:'The Lost Civilization',text:'Paradise was the home the ancient explorers built together. Your crew has rediscovered it.',reward:{gold:8,diamond:8,skyCrystal:8}}
];
export function nextLore(r){return loreSites.find(q=>!(r.lore||[]).includes(q.id))}
export function weatherFor(day,cycle,night){const n=(day*13+Math.floor((night?180-cycle:480-cycle)/95))%7;return n===2?'Rain':n===4?'Fog':n===5?'Storm':'Clear'}
Object.assign(recipes,{explorerPack:{name:'Explorer backpack',category:'Supplies',icon:'chest',cost:{cloth:6,rope:4,planks:3},flag:'explorerPack',station:'stoneTable',desc:'Adds 18 inventory stacks to your personal backpack.'},fishingRod:{name:'Island fishing kit',category:'Tools',icon:'hammer',cost:{wood:4,rope:2},flag:'fishingRod',station:'woodTable',desc:'Collect in-game fish food at the harbor.'}});
export const fishingSpot={x:4,z:74};
pieces.sharedChest={name:'Crew supply chest',category:'Furniture',icon:'chest',cost:{planks:8,metal:2},desc:'Shared storage for everyone in your crew.'};furnishings.push('sharedChest');

const relicRecipes=[['heartwood','Forest charm','woodTable',{heartwood:1,wood:4}],['golemCore','Golem lantern','stoneTable',{golemCore:1,stone:4}],['ancientGear','Titan keepsake','workbench',{ancientGear:1,metal:4}],['sunScale','Sun medallion','goldTable',{sunScale:1,gold:3}],['prismHeart','Prism pendant','diamondTable',{prismHeart:1,diamond:3}],['stormFeather','Storm crest','skyTable',{stormFeather:1,skyCrystal:3}],['paradiseStar','Paradise beacon','paradiseTable',{paradiseStar:1,skyCrystal:5}]];
for(const [key,name,station,cost] of relicRecipes)recipes[key+'Relic']={name,category:'Supplies',icon:'chest',station,cost,output:{[key+'Relic']:1},desc:'A collectible trophy crafted from a guardian reward. Keep it in your inventory or display it in your personal collection chest.'};

const swordCosts=[{wood:4},{wood:3,stone:5},{wood:3,ingot:5},{wood:3,gold:8},{wood:3,diamond:8},{wood:3,skyCrystal:8},{diamond:10,skyCrystal:10,gold:8}];
for(let i=0;i<swords.length;i++)recipes[swords[i]]={name:ageNames[i]+' sword',category:'Equipment',icon:'sword',station:ageTables[i],cost:swordCosts[i],output:{[swords[i]]:1},desc:'Fantasy guardian equipment. Move it into a hotbar slot and select it for arcade encounters.'};
export const placeableItems={};
for(const [kind,p] of Object.entries(pieces)){const existing=ageTables.includes(kind),key=existing?kind+'Kit':'place_'+kind;placeableItems[key]=kind;if(!existing)recipes[key]={name:p.name+' kit',category:'Building',icon:p.icon,cost:{...p.cost},station:'woodTable',output:{[key]:1},desc:'Craft a portable building kit. Select it in the hotbar and left-click to preview placement; E places it. Existing hammer construction is also available.'}}
recipes.cookedFish={name:'Cooked island fish',category:'Supplies',icon:'chest',cost:{fish:2,wood:1},station:'campfire',output:{cookedFish:2},desc:'Cook fish from Diamond Atoll at a campfire. Select in the hotbar and left-click to eat.'};
recipes.fishingRod.desc='Craft a fishing kit, then visit the marked fishing spot on Diamond Atoll. Catch fish and cook them at a campfire.';

export function regionRequirements(r,p,dest){
 if(dest==='main'||(r.unlocked||[]).includes(dest))return [];
 const wins=r.guardianWins||r.guardians?.wins||{},required=r.guardiansRequired??r.guardians?.required;
 const c=r.challenge||{},opened=r.caves||[],trials=r.trials||[],bag=p.inventory||r.inventory||{};
 const rows=[];const add=(label,done)=>rows.push({label,done:!!done});
 const boss={ocean:'serpent',sky:'colossus',paradise:'dragon'}[dest];if(required&&boss)add(({serpent:'Golden Serpent restored',colossus:'Crystal Colossus restored',dragon:'Storm Dragon restored'})[boss],wins[boss]);
 if(dest==='ocean'){add('Both caves open',opened.length>=2);add('Cave gold '+Math.min(c.gold||0,30)+'/30',c.gold>=30);add('Voyage raft kit',p.raftKit);add('Island compass',p.compass);add('Rations '+Math.min(bag.ration||0,4)+'/4',bag.ration>=4);add('Flasks '+Math.min(bag.flask||0,4)+'/4',bag.flask>=4)}
 if(dest==='sky'){add('Atoll shrines '+trials.filter(t=>t.startsWith('atoll')).length+'/3',trials.filter(t=>t.startsWith('atoll')).length>=3);add('Diamonds '+Math.min(c.diamond||0,40)+'/40',c.diamond>=40);add('Sky beacon',p.skyKey)}
 if(dest==='paradise'){add('Cloud trials '+trials.filter(t=>t.startsWith('sky')).length+'/3',trials.filter(t=>t.startsWith('sky')).length>=3);add('Sky crystals '+Math.min(c.skyCrystal||0,40)+'/40',c.skyCrystal>=40);add('Paradise compass',p.paradiseKey)}return rows
}
export function caveRequirements(r,p,id){
 if((r.caves||[]).includes(id))return [];
 const c=r.challenge||{},bag=p.inventory||r.inventory||{},wins=r.guardianWins||r.guardians?.wins||{},required=r.guardiansRequired??r.guardians?.required,rows=[];const add=(label,done)=>rows.push({label,done:!!done});
 add('Wood collected '+Math.min(c.wood||0,30)+'/30',c.wood>=30);add('Stone collected '+Math.min(c.stone||0,24)+'/24',c.stone>=24);
 if(id==='cave0'&&required){add('Forest Guardian restored',wins.forest);add('Stone pickaxe',p.stonePick);add('Torch',bag.torch>=1)}
 else{add('Iron pickaxe',p.metalPick);add('Cave explorer kit',p.cavePass);add('Metal collected '+Math.min(c.metal||0,24)+'/24',c.metal>=24);add('Working camp (six pieces, bed, purifier, workbench)',challengeDone(r,['camp']))}
 if(id==='cave1'){add('Moonstone Grotto open',(r.caves||[]).includes('cave0'));add('Cave gold '+Math.min(c.gold||0,12)+'/12',c.gold>=12)}return rows
}

Object.assign(recipes,{
 runeBow:{name:'Runebow',category:'Equipment',icon:'sword',station:'woodTable',cost:{wood:8,crystal:1},output:{runeBow:1},desc:'Magical arcade bow for guardian sanctuaries. Select it and left-click to release a glowing rune arrow.'},
 crystalBow:{name:'Crystal runebow',category:'Equipment',icon:'sword',station:'diamondTable',cost:{diamond:6,crystal:4},output:{crystalBow:1},desc:'Rare magical bow for guardian trials. Uses rune arrows.'},
 runeArrows:{name:'Rune arrows',category:'Equipment',icon:'chest',station:'woodTable',cost:{stone:3},output:{runeArrow:8},desc:'Glowing fantasy projectiles used by runebows during guardian trials.'}
});
