
import express from 'express';
import {createServer} from 'node:http';
import {Server} from 'socket.io';
import {randomBytes} from 'node:crypto';
import {nodes,chests,spawn,height,normalizeLook,recipes,pieces,canAfford,spend,placement} from './public/world.js';
const app=express(),server=createServer(app),io=new Server(server,{maxHttpBufferSize:16384});
app.disable('x-powered-by');app.use('/three',express.static('node_modules/three/build'));app.use(express.static('public',{maxAge:0,etag:true,setHeaders(res){res.setHeader('Cache-Control','no-cache')}}));app.get('/health',(_,res)=>res.json({ok:true,version:'0.6.0'}));
const rooms=new Map();
function snapshot(r){return{mode:r.mode,players:[...r.players.values()].map(({last,actionAt,...p})=>p),stock:r.stock,used:[...r.used.keys()],builds:r.builds,seconds:Math.max(0,Math.ceil((r.end-Date.now())/1000))}}
function leave(s){const r=rooms.get(s.data.code);if(!r)return;r.players.delete(s.id);s.leave(r.code);s.data.code=null;if(!r.players.size)rooms.delete(r.code)}
function enter(s,r,look){leave(s);const i=r.players.size,p={id:s.id,x:spawn.x+i*1.2,z:spawn.z,y:0,rot:0,look:normalizeLook(look),tier:0,hammer:false,xp:0,score:0,last:Date.now(),actionAt:0};r.players.set(s.id,p);s.data.code=r.code;s.join(r.code);return{ok:true,code:r.code,id:s.id,state:snapshot(r)}}
io.on('connection',s=>{
 const context=()=>{let r=rooms.get(s.data.code);return[r,r?.players.get(s.id)]};
 function action(ack,fn){if(typeof ack!=='function')return;const [r,p]=context();if(!p)return ack({ok:false,error:'Join a room first'});if(Date.now()-p.actionAt<160)return ack({ok:false,error:'Try again'});p.actionAt=Date.now();const error=fn(r,p);ack(error?{ok:false,error}:{ok:true});if(!error)io.to(r.code).emit('state',snapshot(r))}
 s.on('create',(data,ack)=>{if(typeof ack!=='function')return;if(rooms.size>=100)return ack({ok:false,error:'Server full'});let code;do{code=randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code));const r={code,mode:data?.mode==='battle'?'battle':'survival',players:new Map(),stock:{wood:0,stone:0,metal:0,food:0,fiber:0,planks:0,rope:0},used:new Map(),builds:[],end:Date.now()+180000};rooms.set(code,r);ack(enter(s,r,data?.look))});
 s.on('join',(data,ack)=>{if(typeof ack!=='function')return;const r=rooms.get(String(data?.code??'').trim().toUpperCase());if(!r||r.players.size>=12)return ack({ok:false,error:'Room not found or full'});if(s.data.code===r.code)return ack({ok:false,error:'Already in room'});ack(enter(s,r,data?.look))});
 s.on('leave',()=>leave(s));
 s.on('move',data=>{const [r,p]=context();if(!p||!data||![data.x,data.z,data.y,data.rot].every(Number.isFinite))return;const now=Date.now(),dt=Math.min(.6,Math.max(.03,(now-p.last)/1000));if(Math.hypot(data.x,data.z)>94||Math.hypot(data.x-p.x,data.z-p.z)>dt*15+2)return;p.x=data.x;p.z=data.z;p.y=Math.max(0,Math.min(4,data.y));p.rot=data.rot;p.last=now;});
 s.on('interact',(id,ack)=>action(ack,(r,p)=>{if(typeof id!=='string'||r.used.has(id))return 'Already collected';const n=(r.mode==='battle'?chests:nodes).find(n=>n.id===id);if(!n||Math.hypot(n.x-p.x,n.z-p.z)>4.3)return 'Move closer';if(r.mode==='battle'){if(Date.now()>r.end)return 'Round over';r.used.set(id,Infinity);p.score+=10;return}if(n.type==='metal'&&p.tier<2)return 'Craft a stone axe to gather metal';const amount=n.type==='wood'?3+p.tier*3:n.type==='food'?2:2+Math.max(0,p.tier-1)*2;r.stock[n.type]=Math.min(9999,r.stock[n.type]+amount);if(n.type==='wood'||n.type==='food')r.stock.fiber=Math.min(9999,r.stock.fiber+2);r.used.set(id,Date.now()+45000);p.xp+=10;}));
 s.on('craft',(key,ack)=>action(ack,(r,p)=>{if(r.mode!=='survival'||!Object.hasOwn(recipes,key))return 'Invalid recipe';const a=recipes[key];if(a.flag&&p[a.flag])return 'Already crafted';if(a.tier&&p.tier>=a.tier)return 'Already unlocked';if(a.tier&&p.tier!==a.tier-1)return 'Craft the previous tool first';if(!canAfford(r.stock,a.cost))return 'Not enough shared resources';spend(r.stock,a.cost);if(a.tier)p.tier=a.tier;if(a.flag)p[a.flag]=true;if(a.output)for(const [k,v] of Object.entries(a.output))r.stock[k]=Math.min(9999,r.stock[k]+v);p.xp+=5;}));
 s.on('build',(data,ack)=>action(ack,(r,p)=>{if(r.mode!=='survival'||!data||!Object.hasOwn(pieces,data.kind))return 'Invalid piece';if(!p.hammer)return 'Craft a building hammer first';if(r.builds.length>=250)return 'Room building limit reached';if(!Number.isFinite(data.x)||!Number.isFinite(data.z)||Math.hypot(data.x-p.x,data.z-p.z)>7)return 'Move closer';const b=placement(r.builds,data.kind,data.x,data.z,data.side);if(!b)return 'Choose a clear foundation or free edge';const cost=pieces[b.kind].cost;if(!canAfford(r.stock,cost))return 'Not enough shared materials';spend(r.stock,cost);r.builds.push({...b,id:r.builds.length});p.xp+=5;}));
 s.on('disconnect',()=>leave(s));
});
setInterval(()=>{const now=Date.now();for(const r of rooms.values()){for(const [id,until] of r.used)if(until<=now)r.used.delete(id);io.to(r.code).emit('state',snapshot(r))}},125);
server.listen(process.env.PORT||3000,'0.0.0.0');
