
export const LIMIT=64;
export function totals(slots){const out={};for(const s of slots||[])if(s&&typeof s.key==='string'&&Number.isInteger(s.count)&&s.count>0)out[s.key]=(out[s.key]||0)+s.count;return out}
export function same(a,b){return (a?.key||null)===(b?.key||null)&&(a?.count||0)===(b?.count||0)}
// Aggregate quantities remain authoritative for existing crafting/harvesting. Preserve layout on every change.
export function reconcile(bag,previous,capacity){
 const remaining=Object.fromEntries(Object.entries(bag||{}).filter(([,n])=>Number.isSafeInteger(n)&&n>0));
 const out=Array.from({length:capacity},()=>null);
 for(let i=0;i<capacity;i++){const s=previous?.[i];if(!s||!Object.hasOwn(remaining,s.key))continue;const n=Math.min(LIMIT,remaining[s.key],Math.max(0,Number(s.count)||0));if(n){out[i]={key:s.key,count:n};remaining[s.key]-=n}}
 for(const [key,n] of Object.entries(remaining)){let left=n;if(!left)continue;for(const s of out){if(s?.key===key&&s.count<LIMIT){const take=Math.min(LIMIT-s.count,left);s.count+=take;left-=take;if(!left)break}}while(left){let i=out.indexOf(null);if(i<0){ // Compact only when a legacy aggregate operation needs the space.
 const compact=[];for(const [k,v] of Object.entries(bag))for(let count=v;count>0;count-=LIMIT)compact.push({key:k,count:Math.min(LIMIT,count)});if(compact.length>capacity)throw Error('Inventory exceeds slot capacity');return Array.from({length:capacity},(_,j)=>compact[j]||null)}
 const take=Math.min(LIMIT,left);out[i]={key,count:take};left-=take}}
 return out
}
export function moveSlots(from,to,a,b,amount,expectedFrom,expectedTo,{allowSwap=true}={}){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=from.length||b>=to.length||from===to&&a===b)return false;
 const src=from[a],dst=to[b];if(!src||!same(src,expectedFrom)||!same(dst,expectedTo)||!Number.isSafeInteger(amount)||amount<1||amount>src.count)return false;
 if(dst&&dst.key!==src.key){if(!allowSwap||amount!==src.count)return false;from[a]={...dst};to[b]={...src};return true}
 const n=Math.min(amount,LIMIT-(dst?.count||0));if(n<1)return false;
 to[b]={key:src.key,count:(dst?.count||0)+n};from[a]=src.count===n?null:{key:src.key,count:src.count-n};return true
}
export function sortSlots(slots){const sorted=Object.entries(totals(slots)).sort(([a],[b])=>a.localeCompare(b)),out=[];for(const [key,n] of sorted)for(let i=n;i>0;i-=LIMIT)out.push({key,count:Math.min(i,LIMIT)});return Array.from({length:slots.length},(_,i)=>out[i]||null)}

/** Transfer an entire stack into matching stacks first, then empty slots. */
export function quickMove(from,to,index,expected,indices,{emptyOnly=false}={}){
 if(!Number.isInteger(index)||index<0||index>=from.length||!from[index]||!same(from[index],expected))return false;
 const key=from[index].key,eligible=[...new Set(indices)].filter(i=>Number.isInteger(i)&&i>=0&&i<to.length&&!(from===to&&i===index));
 const order=[...eligible.filter(i=>!emptyOnly&&to[i]?.key===key&&to[i].count<LIMIT),...eligible.filter(i=>!to[i])];let moved=0;
 for(const i of order){const src=from[index];if(!src)break;const n=Math.min(src.count,LIMIT-(to[i]?.count||0));if(n>0&&moveSlots(from,to,index,i,n,src,to[i],{allowSwap:false}))moved+=n}
 return moved>0
}
/** Gather matching stacks into one selected slot without changing the total. */
export function collectStack(slots,index,expected){
 if(!Number.isInteger(index)||index<0||index>=slots.length||!slots[index]||!same(slots[index],expected))return false;
 let moved=0;for(let i=0;i<slots.length;i++){if(i===index||slots[i]?.key!==slots[index].key||slots[index].count>=LIMIT)continue;const n=Math.min(slots[i].count,LIMIT-slots[index].count);if(moveSlots(slots,slots,i,index,n,slots[i],slots[index],{allowSwap:false}))moved+=n}return moved>0
}
export function sortBackpack(slots){return [...slots.slice(0,9),...sortSlots(slots.slice(9))]}
