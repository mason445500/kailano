
import {ageNames,ageTables,recipes,caves,voyagePorts,zoneAt} from './world.js';
import {guardians} from './guardians.js';
const titles=['Establish your expedition','Explore the waterfall','Discover the forgotten civilization','Prepare for the ocean','Uncover Diamond Atoll','Reach the skies','Restore Paradise'];
export function questChapters(s,p){const c=s.challenge||{},builds=s.builds||[],bag=s.inventory||{},wins=s.guardians?.wins||{},trials=s.trials||[],opened=s.caves||[],regions=s.unlocked||[];
const built=k=>builds.some(b=>b.kind===k),station=k=>builds.find(b=>b.kind===k),flag=k=>!!p[k],count=(id,n)=>Math.min(c[id]||0,n)+' / '+n;
const row=(title,done,detail,target)=>({title,done:!!done,detail,target});
const gather=(id,n,name)=>row('Gather '+n+' '+name,(c[id]||0)>=n,count(id,n)+' collected by your crew. Find the matching resource markers on M and press E to gather.');
const craft=k=>{const r=recipes[k],needs=Object.entries(r.cost).map(([key,n])=>key+' '+(bag[key]||0)+'/'+n).join(' · '),at=r.station,b=station(at);return row('Craft '+r.name,r.flag?flag(r.flag):r.output?Object.keys(r.output).every(x=>bag[x]>=r.output[x]):false,(at?'Approach the '+at.replace(/([A-Z])/g,' $1')+'. TAB → choose recipe → deposit ingredients → craft. ':'TAB → choose recipe → craft. ')+needs,b?{x:b.x,z:b.z,zone:zoneAt(b.x,b.z)||p.zone}:null)};
const table=i=>{const k=ageTables[i],r=recipes[k+'Kit'];return row('Place '+r.name.replace(' kit',''),built(k),'Build a foundation, craft the kit'+(i?' at the previous age station':' (you start with one)')+', select it and left-click to preview; E to place. Recipe: '+Object.entries(r.cost).map(([k,n])=>n+' '+k).join(', ')+'.')};
const boss=i=>row('Restore '+guardians[i].name,wins[guardians[i].id]>0,guardians[i].requirement+'. Approach the marked sanctuary and press E. Complete the guardian’s magical trial and collect the reward.',guardians[i]);
const cave=i=>row('Open '+caves[i].name,opened.includes(caves[i].id),i?'Craft the cave explorer kit, complete camp and metal goals, open the first cave and gather 12 gold. Press E at the entrance.':'Bring a torch and stone pickaxe, complete wood/stone goals and restore the Forest Guardian (new worlds). Press E at the waterfall entrance.',{...caves[i],zone:'main'});
const trial=(prefix,n)=>row('Activate '+n+' regional shrines',trials.filter(t=>t.startsWith(prefix)).length>=n,trials.filter(t=>t.startsWith(prefix)).length+' / '+n+' complete. Check M for shrine locations. Each requires '+(prefix==='atoll'?'2 diamonds':'3 sky crystals')+'.');
const travel=(id,dest,detail)=>row('Unlock '+dest,regions.includes(id),detail,voyagePorts.find(v=>v.dest===id));
const camp=row('Establish a working camp',built('bed')&&built('purifier')&&built('workbench')&&builds.length>=6,'Place at least six pieces including bed, purifier and workbench. Press L near your bed to rest; E near purifier to collect water.');
return [
[table(0),gather('wood',30,'wood'),boss(0),table(1)],
[gather('stone',24,'stone'),craft('stonePick'),craft('torch'),cave(0),boss(1)],
[table(2),craft('metalPick'),gather('metal',24,'metal'),camp,craft('cavePass'),boss(2),gather('gold',12,'gold'),cave(1)],
[table(3),craft('goldPick'),gather('gold',30,'gold'),boss(3),craft('raftKit'),craft('compass'),travel('ocean','Diamond Atoll','Bring 4 rations, 4 flasks, raft kit and compass. Open both caves, gather 30 gold and complete the Golden Serpent; E at the harbor.')],
[table(4),craft('diamondPick'),trial('atoll',3),gather('diamond',40,'diamonds'),boss(4),craft('skyKey'),travel('sky','Cloud Citadel','Complete all atoll shrines and gather 40 diamonds; craft Sky beacon and use the sky gate.')],
[table(5),craft('skyPick'),trial('sky',3),gather('skyCrystal',40,'sky crystals'),boss(5),craft('paradiseKey'),travel('paradise','Paradise Island','Complete cloud trials, gather 40 sky crystals and craft the Paradise compass. Use the final gate.')],
[table(6),craft('paradisePick'),boss(6)]
].map((steps,i)=>({age:ageNames[i],title:titles[i],steps,done:steps.every(q=>q.done)}))}
export function currentQuest(chapters){return chapters.flatMap(c=>c.steps.map(step=>({...step,age:c.age}))).find(q=>!q.done)||null}
