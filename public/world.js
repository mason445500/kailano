
export const radius=100;
export function height(x,z){
 const r=Math.hypot(x,z), coast=1-Math.min(1,Math.max(0,(r-72)/28));
 return -1.6+coast*(4.2+2.0*Math.sin(x*.045)*Math.cos(z*.06)+4.5*Math.exp(-((x+26)**2+(z+28)**2)/900));
}
export function random(seed=141){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const rng=random();
export const nodes=[];
for(let i=0;i<100;i++){
 let a=rng()*Math.PI*2,r=19+Math.sqrt(rng())*60,x=Math.cos(a)*r,z=Math.sin(a)*r;
 if(Math.abs(x-30)<13&&Math.abs(z-12)<14)continue;
 nodes.push({id:'n'+i,type:i%5===0?'stone':i%7===0?'food':'wood',x,z});
}
export const chests=Array.from({length:18},(_,i)=>{let a=i*2.39996,r=18+(i%5)*14;return{id:'c'+i,x:Math.cos(a)*r,z:Math.sin(a)*r,type:'chest'}});
export const spawn={x:0,z:12};
