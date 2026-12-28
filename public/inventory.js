
export const STACK=64,PLAYER_SLOTS=36;
export const pretty=k=>String(k).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,x=>x.toUpperCase());
export const countSlots=bag=>Object.values(bag||{}).reduce((n,v)=>n+Math.ceil(Math.max(0,v)/STACK),0);
export function canAdd(bag,items,capacity=PLAYER_SLOTS){const result={...bag};for(const [k,v] of Object.entries(items))result[k]=(result[k]||0)+v;return countSlots(result)<=capacity}
export function addItems(bag,items,capacity=PLAYER_SLOTS){if(!canAdd(bag,items,capacity))return false;for(const [k,v] of Object.entries(items))bag[k]=(bag[k]||0)+v;return true}
export function transfer(from,to,key,amount,capacity=PLAYER_SLOTS){if(typeof key!=='string'||!Object.hasOwn(from,key)||!Number.isSafeInteger(amount)||amount<1||amount>from[key]||!canAdd(to,{[key]:amount},capacity))return false;from[key]-=amount;if(!from[key])delete from[key];addItems(to,{[key]:amount},capacity);return true}
export function stacks(bag){return Object.entries(bag||{}).flatMap(([key,n])=>Array.from({length:Math.ceil(Math.max(0,n)/STACK)},(_,i)=>({key,count:Math.min(STACK,n-i*STACK)})))}
export function starter(){return {wood:12,food:4,water:4,woodTableKit:1,woodSword:1}}
