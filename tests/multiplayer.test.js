
import test from 'node:test';import assert from 'node:assert/strict';import {spawn as processSpawn} from 'node:child_process';import {once} from 'node:events';import {mkdtempSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import {io} from 'socket.io-client';import {placement,spawn,nodes,blocked,caveBlocked} from '../public/world.js';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
test('survival multiplayer inventory, deposits, harvesting, battle isolation', {timeout:30000}, async()=>{
 const dir=mkdtempSync(join(tmpdir(),'kailano-test-'));const port=19300+Math.floor(Math.random()*1000),url='http://127.0.0.1:'+port,proc=processSpawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),KAILANO_SAVE_PATH:join(dir,'worlds.json')},stdio:'ignore'});let a,b;
 try{let ready=false;for(let i=0;i<60;i++){try{ready=(await fetch(url+'/health')).ok;if(ready)break}catch{}await pause(100)}assert.ok(ready,'server should start');
 const connect=async()=>{const c=io(url,{transports:['websocket'],reconnection:false});await once(c,'connect');return c};a=await connect();b=await connect();let sa,sb;a.on('state',s=>sa=s);b.on('state',s=>sb=s);
 const send=(c,event,data)=>new Promise((resolve,reject)=>c.timeout(3000).emit(event,data,(err,res)=>err?reject(err):resolve(res)));
 const room=await send(a,'create',{mode:'survival'});assert.ok(room.ok);const joined=await send(b,'join',{code:room.code});assert.ok(joined.ok);await pause(220);
 assert.equal(sa.inventory.wood,12);assert.equal(sb.inventory.wood,12);assert.ok(sa.players.every(p=>!Object.hasOwn(p,'inventory')));
 const loc=[];for(let x=-6;x<=6;x+=3)for(let z=6;z<=18;z+=3)if(Math.hypot(x-spawn.x,z-spawn.z)<5&&placement([],'foundation',x,z,0))loc.push({x,z});assert.ok(loc.length,'starter foundation location');
 const q=loc[0];assert.ok((await send(a,'build',{kind:'foundation',...q,side:0})).ok);await pause(220);
 assert.ok((await send(a,'build',{kind:'woodTable',...q,side:0})).ok);await pause(220);
 assert.equal(sa.inventory.wood,7);assert.equal(sb.inventory.wood,12);
 assert.equal((await send(a,'craft','planks')).ok,false);await pause(220);
 assert.ok((await send(a,'deposit','planks')).ok);await pause(220);assert.equal(sa.inventory.wood,5);assert.equal(sb.inventory.wood,12);
 assert.ok((await send(a,'craft','planks')).ok);await pause(220);assert.equal(sa.inventory.planks,4);assert.equal(sb.inventory.planks,undefined);
 const node=nodes.filter(n=>n.type==='wood'&&Math.hypot(n.x-spawn.x,n.z-spawn.z)<35).sort((u,v)=>Math.hypot(u.x-spawn.x,u.z-spawn.z)-Math.hypot(v.x-spawn.x,v.z-spawn.z)).find(n=>{const d=Math.hypot(n.x-spawn.x,n.z-spawn.z),steps=Math.ceil(d/1.2);return Array.from({length:steps},(_,i)=>[(i+1)/steps]).every(([t])=>!blocked(spawn.x+(n.x-spawn.x)*t,spawn.z+(n.z-spawn.z)*t,'survival')&&!caveBlocked(spawn.x+(n.x-spawn.x)*t,spawn.z+(n.z-spawn.z)*t,[]))});
 assert.ok(node,'reachable tree');const steps=Math.ceil(Math.hypot(node.x-spawn.x,node.z-spawn.z)/1.2);for(let i=1;i<=steps;i++){a.emit('move',{x:spawn.x+(node.x-spawn.x)*i/steps,z:spawn.z+(node.z-spawn.z)*i/steps,y:0,rot:0});await pause(100)}await pause(220);
 const before=sa.inventory.wood;assert.ok((await send(a,'interact',node.id)).ok);await pause(400);assert.equal(sa.inventory.wood,before);assert.ok(sa.players.find(p=>p.id===room.id).harvest);await pause(1900);assert.ok(sa.inventory.wood>before);assert.equal(sb.inventory.wood,12);assert.ok(sa.used.includes(node.id));
 const previous=sa.inventory.wood;await send(a,'saveWorld',null);a.disconnect();await pause(250);a=await connect();a.on('state',s=>sa=s);const resumed=await send(a,'join',{code:room.code,resumeToken:room.resumeToken});assert.ok(resumed.ok);assert.equal(resumed.state.inventory.wood,previous);assert.ok(resumed.state.builds.length>=2);const battle=await send(b,'create',{mode:'battle'});assert.ok(battle.ok);assert.equal(battle.state.mode,'battle');assert.equal(battle.state.players[0].score,0);assert.equal(battle.state.players[0].shield,0);assert.equal(battle.state.players[0].harvest,null);
 }finally{a?.disconnect();b?.disconnect();proc.kill();await once(proc,'exit').catch(()=>{});rmSync(dir,{recursive:true,force:true})}
});
