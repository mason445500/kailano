
export const swords=['woodSword','stoneSword','ironSword','goldSword','diamondSword','skySword','paradiseSword'];
export const swordPower=Object.fromEntries(swords.map((key,i)=>[key,12+i*7]));
export const isSword=k=>Object.hasOwn(swordPower,k);
export const consumables={food:{hunger:20},meal:{hunger:45},ration:{hunger:70},water:{thirst:35},flask:{thirst:60},bandage:{health:35},cookedFish:{hunger:40}};
export function selectedItem(p,index){return Number.isInteger(index)&&index>=0&&index<9?p.slots?.[index]:null}
export function removeSlot(p,index,amount,expected){const s=p.slots?.[index];if(!Number.isInteger(index)||index<0||!s||s.key!==expected?.key||s.count!==expected?.count||!Number.isSafeInteger(amount)||amount<1||amount>s.count||!Object.hasOwn(p.inventory,s.key)||p.inventory[s.key]<amount)return false;p.inventory[s.key]-=amount;if(!p.inventory[s.key])delete p.inventory[s.key];p.slots[index]=s.count===amount?null:{key:s.key,count:s.count-amount};return true}
export function consumeSlot(p,index,expected){const s=selectedItem(p,index),stats=s&&Object.hasOwn(consumables,s.key)?consumables[s.key]:null;if(!stats)return 'Select food, drink or a healing item';if(Object.keys(stats).every(k=>p[k]>=100))return 'Already full';if(!removeSlot(p,index,1,expected))return 'Item changed';for(const [k,v] of Object.entries(stats))p[k]=Math.min(100,p[k]+v);return ''}
export const atollFishingSpot={x:144,z:36,zone:'ocean'};

export const runeBows={runeBow:14,crystalBow:30};
export const isRuneBow=k=>Object.hasOwn(runeBows,k);
