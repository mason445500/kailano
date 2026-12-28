
export const challenges={
forest:{name:'Restore the grove',labels:['Plant','Water','Bloom'],instructions:'Restore each seed in order: plant, water, bloom.',kind:'sequence',order:[0,1,2]},
golem:{name:'Crystal balance',labels:['Left crystal','Center crystal','Right crystal'],instructions:'Balance the crystals. Each switch toggles itself and its neighbors.',kind:'balance',initial:[0,1,0]},
titan:{name:'Power circuit',labels:['Turn gear A','Turn gear B','Turn gear C'],instructions:'Rotate all gears to the marked position. Gear A also rotates B.',kind:'gears',initial:[0,1,2]},
serpent:{name:'Temple path',labels:['Sun','Moon','Star'],instructions:'Follow the revealed path; after the preview, remember the symbols.',kind:'memory',order:[0,2,1,0]},
colossus:{name:'Prism alignment',labels:['Red','Green','Blue'],instructions:'Mix two light channels to create the requested color.',kind:'mix',target:[0,2]},
dragon:{name:'Wind current',labels:['Left gust','Center gust','Right gust'],instructions:'Select the wind column when the moving indicator reaches its glowing center.',kind:'timing'},
ancient:{name:'Ancient restoration',labels:['Leaf','Wave','Star'],instructions:'Complete the three previous challenge types: sequence, balance and light mix.',kind:'final'},
sprout:{name:'Seed sorting',labels:['Plant','Water','Bloom'],instructions:'Restore two seeds in order.',kind:'sequence',order:[0,1,0,1]},
shard:{name:'Shard tuning',labels:['Left crystal','Center crystal','Right crystal'],instructions:'Toggle the crystals until all glow.',kind:'balance',initial:[1,0,1]},
windling:{name:'Cloud rhythm',labels:['Left gust','Center gust','Right gust'],instructions:'Align with the glowing wind column.',kind:'timing'}
};
function setup(s){const c=challenges[s.id];s.step=0;s.bits=[...(c.initial||[0,0,0])];s.mix=[];s.started=0;s.last=0;return s}
export function newTrial(id,now=0){if(!challenges[id])throw Error('Unknown trial');const s=setup({id,phase:1,done:false,mistakes:0});s.started=now;return s}
export function task(s){const c=challenges[s.id];if(c.kind!=='final')return c;return [challenges.forest,challenges.golem,challenges.colossus][s.phase-1]}
export function trialView(s,now){const c=task(s),order=c.order||[],kind=c.kind;let text=c.instructions;if(kind==='sequence')text+=' · Step '+(s.step+1)+'/'+order.length;if(kind==='memory')text=now-s.started<3000?'Remember: '+order.map(i=>c.labels[i]).join(' → '):'Enter remembered symbol '+(s.step+1)+'/'+order.length;if(kind==='balance')text+=' · '+s.bits.map((b,i)=>c.labels[i]+': '+(b?'ON':'off')).join(' | ');if(kind==='gears')text+=' · Positions '+s.bits.join(' / ')+' — target 2 / 2 / 2';if(kind==='mix')text+=' · Target '+(s.phase%2?'magenta (red + blue)':'cyan (green + blue)')+' · Selected '+s.mix.map(i=>c.labels[i]).join(' + ');if(kind==='timing'){const a=Math.floor((now-s.started)/600)%3; text+=' · Active: '+c.labels[a]}return {text,labels:c.labels,phase:s.phase,done:s.done}}
export function trialAction(s,n,now){if(s.done||!Number.isInteger(n)||n<0||n>2)return 'Trial unavailable';const c=task(s),kind=c.kind;let complete=false;
if(kind==='sequence'||kind==='memory'){if(kind==='memory'&&now-s.started<3000)return 'Watch the preview first';if(n!==c.order[s.step]){s.step=0;s.mistakes++;return 'Sequence reset'}complete=++s.step===c.order.length}
else if(kind==='balance'){for(let i=Math.max(0,n-1);i<=Math.min(2,n+1);i++)s.bits[i]^=1;complete=s.bits.every(x=>x===1)}
else if(kind==='gears'){s.bits[n]=(s.bits[n]+1)%3;if(n===0)s.bits[1]=(s.bits[1]+1)%3;complete=s.bits.every(x=>x===2)}
else if(kind==='mix'){if(s.mix.includes(n))s.mix=s.mix.filter(x=>x!==n);else s.mix.push(n);if(s.mix.length===2){const target=s.phase%2?[0,2]:[1,2];complete=target.every(x=>s.mix.includes(x));if(!complete){s.mix=[];s.mistakes++;return 'Wrong light mix — try again'}}}
else if(kind==='timing'){if(now-s.last<400&&s.step)return 'Wait for the next gust';if(n!==Math.floor((now-s.started)/600)%3){s.step=0;s.mistakes++;return 'Missed the gust'}s.last=now;complete=++s.step>=3}
if(complete){if(s.phase===3)s.done=true;else{s.phase++;setup(s);s.bits=[...(task(s).initial||[0,0,0])];s.started=now}return s.done?'Trial complete':'Phase restored'}return 'Progress recorded'}
