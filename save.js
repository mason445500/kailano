
import {readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const file=resolve(process.env.KAILANO_SAVE_PATH||'data/worlds.json');
export function loadWorlds(){try{const data=JSON.parse(readFileSync(file,'utf8'));if(data.version!==1||!Array.isArray(data.worlds))throw Error('Unsupported save');return data.worlds}catch(e){if(e.code!=='ENOENT')console.error('Save load failed:',e.message);return []}}
export function writeWorlds(rooms){try{const worlds=[...rooms.values()].filter(r=>r.mode==='survival'&&!r.sandbox).map(r=>{const members=new Map(r.members);for(const p of r.players.values())members.set(p.memberId,{...p,id:null,harvest:null,voyage:null,ride:null,sleeping:false,owner:false});const {players,used,members:old,...world}=r;return {...world,used:[...used.entries()].filter(([,v])=>Number.isFinite(v)),members:[...members.entries()]}});mkdirSync(dirname(file),{recursive:true});writeFileSync(file+'.tmp',JSON.stringify({version:1,worlds}),{mode:0o600});renameSync(file+'.tmp',file);return true}catch(e){console.error('Save failed:',e.message);return false}}
