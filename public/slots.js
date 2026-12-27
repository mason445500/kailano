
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
