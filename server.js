
import express from 'express';
import {createServer} from 'node:http';
import {Server} from 'socket.io';
import {randomBytes} from 'node:crypto';
import {nodes,chests,spawn,height,normalizeLook} from './public/world.js';
const app=express(), server=createServer(app), io=new Server(server,{maxHttpBufferSize:16384});
app.disable('x-powered-by');
app.use('/three',express.static('node_modules/three/build'));
app.use(express.static('public',{maxAge:0,etag:true,setHeaders(res){res.setHeader('Cache-Control','no-cache')}}));
app.get('/health',(_,res)=>res.json({ok:true}));
const rooms=new Map();
const palette=[0x27c8bc,0xf3ad40,0xe97566,0x7d9df4,0x9c79cc,0x89ce5e];
function snapshot(room){return {mode:room.mode,players:[...room.players.values()].map(({last,...p})=>p),used:[...room.used],builds:room.builds,seconds:Math.max(0,Math.ceil((room.end-Date.now())/1000))}}
function leave(socket){const code=socket.data.code,room=rooms.get(code);if(!room)return;room.players.delete(socket.id);socket.leave(code);socket.data.code=null;if(!room.players.size)rooms.delete(code);}
function enter(socket,room,look){leave(socket);const i=room.players.size;const p={id:socket.id,x:spawn.x+i*2,z:spawn.z,y:0,rot:0,color:palette[i%palette.length],look:normalizeLook(look),wood:0,stone:0,food:0,xp:0,score:0,last:Date.now()};room.players.set(socket.id,p);socket.data.code=room.code;socket.join(room.code);return {ok:true,code:room.code,id:p.id,state:snapshot(room)}}
io.on('connection',socket=>{
 socket.on('create',(data,ack)=>{if(typeof ack!=='function')return;if(rooms.size>=100)return ack({ok:false,error:'Server is full'});const mode=data?.mode==='battle'?'battle':'survival';let code;do{code=randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code));const room={code,mode,players:new Map(),used:new Set(),builds:[],end:Date.now()+180000};rooms.set(code,room);ack(enter(socket,room,data?.look))});
 socket.on('join',(data,ack)=>{if(typeof ack!=='function')return;const room=rooms.get(String(data?.code??'').trim().toUpperCase());if(!room||room.players.size>=12)return ack({ok:false,error:'Room not found or full'});if(socket.data.code===room.code)return ack({ok:false,error:'Already in room'});ack(enter(socket,room,data?.look))});
 socket.on('leave',()=>leave(socket));
 socket.on('move',data=>{const room=rooms.get(socket.data.code),p=room?.players.get(socket.id);if(!p||!data||![data.x,data.z,data.y,data.rot].every(Number.isFinite))return;const now=Date.now(),dt=Math.min(.6,Math.max(.03,(now-p.last)/1000));if(Math.hypot(data.x,data.z)>94||Math.hypot(data.x-p.x,data.z-p.z)>dt*15+2)return;p.x=data.x;p.z=data.z;p.y=Math.max(0,Math.min(4,data.y));p.rot=data.rot;p.last=now;});
 socket.on('interact',id=>{const room=rooms.get(socket.data.code),p=room?.players.get(socket.id);if(!p||typeof id!=='string'||room.used.has(id))return;const item=(room.mode==='battle'?chests:nodes).find(n=>n.id===id);if(!item||Math.hypot(item.x-p.x,item.z-p.z)>4)return;if(room.mode==='battle'&&Date.now()>room.end)return;room.used.add(id);if(room.mode==='battle')p.score+=10;else{p[item.type]+=item.type==='wood'?3:2;p.xp+=10;}});
 socket.on('build',()=>{const room=rooms.get(socket.data.code),p=room?.players.get(socket.id);if(!p||room.mode!=='survival'||p.wood<3||room.builds.length>=150)return;const x=Math.round((p.x+Math.sin(p.rot)*3)/3)*3,z=Math.round((p.z+Math.cos(p.rot)*3)/3)*3;if(Math.hypot(x,z)>82||height(x,z)<.5||room.builds.some(b=>b.x===x&&b.z===z))return;p.wood-=3;p.xp+=5;room.builds.push({x,z,id:room.builds.length});});
 socket.on('disconnect',()=>leave(socket));
});
setInterval(()=>{for(const room of rooms.values())io.to(room.code).emit('state',snapshot(room))},100);
server.listen(process.env.PORT||3000,'0.0.0.0');
