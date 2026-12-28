
import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {io} from 'socket.io-client';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
test('creative rooms isolate test commands and never enter saved worlds',{timeout:20000},async()=>{
 const dir=mkdtempSync(join(tmpdir(),'kailano-creative-')),file=join(dir,'worlds.json'),port=23200+Math.floor(Math.random()*1000),url='http://127.0.0.1:'+port;
 const proc=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),KAILANO_TEST_BUILD:'1',KAILANO_SAVE_PATH:file},stdio:'ignore'});let c;
 try{let ready=false;for(let i=0;i<70;i++){try{if((await fetch(url+'/health')).ok){ready=true;break}}catch{}await wait(100)}assert.ok(ready);
 c=io(url,{transports:['websocket'],reconnection:false});await once(c,'connect');let state;c.on('state',s=>state=s);
 const send=(event,data)=>new Promise((resolve,reject)=>c.timeout(3000).emit(event,data,(err,res)=>err?reject(err):resolve(res)));
 const normal=await send('create',{mode:'survival'});assert.ok(normal.ok);assert.equal((await send('testCommand',{command:'grant',key:'wood',amount:64})).ok,false);
 const creative=await send('createTest',{});assert.ok(creative.ok);assert.equal(creative.state.sandbox,true);assert.equal((await send('saveWorld',null)).ok,false);
 assert.ok((await send('testCommand',{command:'grant',key:'wood',amount:64})).ok);await wait(180);assert.equal(state.inventory.wood,76);
 assert.ok((await send('testCommand',{command:'flight'})).ok);await wait(180);assert.ok(state.players.find(p=>p.id===creative.id).testFlight);
 assert.ok((await send('testCommand',{command:'unlock'})).ok);await wait(180);assert.ok(state.testBypass);assert.equal(state.unlocked.length,3);
 assert.ok((await send('testCommand',{command:'travel',destination:'sky'})).ok);await wait(180);assert.equal(state.players.find(p=>p.id===creative.id).zone,'sky');
 c.disconnect();const done=once(proc,'exit');proc.kill('SIGTERM');await done;const saved=JSON.parse(readFileSync(file,'utf8'));assert.ok(saved.worlds.some(w=>w.code===normal.code));assert.ok(!saved.worlds.some(w=>w.code===creative.code));
 }finally{c?.disconnect();if(proc.exitCode===null){const done=once(proc,'exit');proc.kill('SIGTERM');await done}rmSync(dir,{recursive:true,force:true})}
});