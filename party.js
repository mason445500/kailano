
import {randomBytes} from 'node:crypto';
import {normalizeLook,callsigns} from './public/world.js';
export function attachParties(io,{createRoom,enter,rooms}){
 const parties=new Map();
 const get=s=>parties.get(s.data.party);
 const profile=data=>({look:normalizeLook(data?.look),name:callsigns[Number.isInteger(data?.callsign)?Math.max(0,Math.min(callsigns.length-1,data.callsign)):0]});
 const snapshot=p=>({code:p.code,leader:p.leader,mode:p.mode,public:p.public,members:[...p.members.values()].map(({id,look,name,ready})=>({id,look,name,ready}))});
 const publish=p=>io.to('party:'+p.code).emit('partyState',snapshot(p));
 function leave(s){const p=get(s);if(!p)return;p.members.delete(s.id);s.leave('party:'+p.code);s.data.party=null;if(!p.members.size){parties.delete(p.code);return}if(p.leader===s.id)p.leader=p.members.keys().next().value;publish(p)}
 function add(s,p,data){leave(s);p.members.set(s.id,{id:s.id,...profile(data),ready:false,ownerCode:typeof data?.ownerCode==='string'?data.ownerCode.slice(0,256):''});s.data.party=p.code;s.join('party:'+p.code);publish(p);return {ok:true,party:snapshot(p)}}
 function attach(s){
 const handle=(event,fn)=>s.on(event,(data,ack)=>{if(typeof ack!=='function')return;const now=Date.now();if(now-(s.data.partyAction||0)<100)return ack({ok:false,error:'Try again'});s.data.partyAction=now;try{ack(fn(data||{}))}catch(e){console.error('Party error:',e.message);ack({ok:false,error:'Party action failed'})}});
 handle('partyCreate',d=>{if(s.data.code)return {ok:false,error:'Leave your game first'};if(get(s))return {ok:false,error:'Leave your existing party first'};if(parties.size>=100)return {ok:false,error:'Party server full'};let code;do{code=randomBytes(3).toString('hex').toUpperCase()}while(parties.has(code));const p={code,leader:s.id,mode:d.mode==='battle'?'battle':'survival',public:false,members:new Map()};parties.set(code,p);return add(s,p,d)});
 handle('partyJoin',d=>{if(s.data.code)return {ok:false,error:'Leave your game first'};const p=parties.get(String(d.code||'').trim().toUpperCase());if(!p)return {ok:false,error:'Party not found'};if(get(s)===p)return {ok:true,party:snapshot(p)};if(p.members.size>=4)return {ok:false,error:'Party full'};return add(s,p,d)});
 handle('partyReady',d=>{const p=get(s),m=p?.members.get(s.id);if(!m)return {ok:false,error:'Join a party first'};m.ready=d.ready===true;publish(p);return {ok:true}});
 handle('partyProfile',d=>{const p=get(s),m=p?.members.get(s.id);if(!m)return {ok:false,error:'Join a party first'};Object.assign(m,profile(d));if(typeof d.ownerCode==='string')m.ownerCode=d.ownerCode.slice(0,256);publish(p);return {ok:true}});
 handle('partyMode',d=>{const p=get(s);if(!p||p.leader!==s.id)return {ok:false,error:'Only the party leader can select the mode'};p.mode=d.mode==='battle'?'battle':'survival';p.public=p.mode==='survival'&&d.public===true;for(const m of p.members.values())m.ready=false;publish(p);return {ok:true}});
 handle('partyLeave',()=>{leave(s);return {ok:true}});
 handle('partyStart',()=>{const p=get(s);if(!p||p.leader!==s.id)return {ok:false,error:'Only the leader can launch'};if(![...p.members.values()].every(m=>m.ready))return {ok:false,error:'Everyone must ready up'};const members=[...p.members.values()];const clients=members.map(m=>io.sockets.sockets.get(m.id));if(clients.some(c=>!c||c.data.code))return {ok:false,error:'A member is unavailable'};if(rooms.size>=100)return {ok:false,error:'World server full'};const r=createRoom({mode:p.mode,public:p.public});if(p.mode==='battle'){r.startAt=Date.now()+5000;r.end=r.startAt+180000}const replies=clients.map((c,i)=>enter(c,r,{look:members[i].look,callsign:callsigns.indexOf(members[i].name),ownerCode:members[i].ownerCode}));clients.forEach((c,i)=>{c.leave('party:'+p.code);c.data.party=null;c.emit('partyLaunch',replies[i])});parties.delete(p.code);return {ok:true}});
 s.on('disconnect',()=>leave(s));
 }
 return {attach,leave};
}
