
import * as T from '/three/three.module.js';
import {swords,isSword} from './items.js';
const palette=[0xb58d61,0xa5b2b5,0xb9c7d4,0xf2c45a,0x65e4dd,0xc2a1f5,0xf4e8a5];
const cube=new T.BoxGeometry(1,1,1),gem=new T.OctahedronGeometry(1),ball=new T.IcosahedronGeometry(1,1),cylinder=new T.CylinderGeometry(.85,1,1,8),materials=new Map();
const color=k=>isSword(k)?palette[swords.indexOf(k)]:({wood:0x9e6b3d,stone:0x87949a,metal:0x849eae,ingot:0xb7cbd3,gold:0xe8bc4f,diamond:0x50dadb,skyCrystal:0xb19be8,crystal:0x7bc5bd,food:0xc55e45,water:0x4cb2e8,flask:0x64c9da,torch:0xf4b34b,fiber:0x77aa58,planks:0xb58a52,rope:0xc5ac73,bandage:0xe4e5d9,cloth:0xe1d4b8,fish:0x7faeba,cookedFish:0xc18c5b,meal:0xb77846})[k]||0xc1ad7b;
const category=k=>/Bow$/.test(k)?'bow':k==='runeArrow'?'arrow':isSword(k)?'sword':/Axe|Pick|hammer/i.test(k)?'tool':/water|flask/i.test(k)?'bottle':/food|meal|ration|fish/i.test(k)?'food':/Kit$|^place_|chest/i.test(k)?'kit':/wood|planks/i.test(k)?'wood':/torch/i.test(k)?'torch':/rope|fiber|cloth|bandage/i.test(k)?'bundle':'gem';
function part(g,geo,c,x,y,z,a,b,d){if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.8,flatShading:true}));const m=new T.Mesh(geo,materials.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);g.add(m);return m}
export function itemModel(k){const g=new T.Group();if(!k)return g;const c=color(k),type=category(k);
if(type==='bow'){const tint=k==='crystalBow'?0x73d8e5:0x9b7750;for(let j=0;j<7;j++){const a=-1.2+j*.4;part(g,gem,tint,Math.cos(a)*.42,Math.sin(a)*.61,0,.11,.14,.09)}part(g,cube,0xa5e3dc,.14,0,0,.025,1.08,.025);part(g,gem,0x7ef0df,.43,0,0,.10,.16,.10)}else if(type==='arrow'){part(g,gem,0x83f5f2,0,.2,0,.12,.36,.12);part(g,gem,0xb8e9f0,0,-.2,0,.10,.2,.1)}else if(type==='sword'){part(g,cube,0x78513a,0,-.28,0,.11,.36,.11);part(g,cube,0xcba05b,0,-.08,0,.34,.08,.14);part(g,cube,c,0,.31,0,.13,.73,.08);part(g,gem,c,0,.73,0,.09,.13,.05)}
else if(type==='tool'){part(g,cylinder,0x8c6240,0,0,0,.09,.86,.09);part(g,cube,0x9eafb6,.10,.39,0,.46,.18,.14)}
else if(type==='bottle'){part(g,cylinder,c,0,0,0,.28,.55,.28);part(g,cylinder,0xb5e5e9,0,.33,0,.17,.16,.17);part(g,cube,0xf2e1ac,0,-.05,.14,.23,.18,.03)}
else if(type==='food'){part(g,ball,c,0,0,0,.30,.27,.34);part(g,ball,0xe4a66a,0,.15,.04,.23,.08,.25)}
else if(type==='kit'){part(g,cube,c,0,0,0,.48,.42,.43);for(const x of [-.18,.18])part(g,cube,0x76573c,x,0,.23,.06,.44,.04);part(g,cube,0xe4bc74,0,.02,.25,.18,.12,.04)}
else if(type==='wood'){for(const x of [-.14,.14]){const p=part(g,cylinder,c,x,0,0,.18,.56,.18);p.rotation.z=.12;part(g,cylinder,0xe0b47a,x,.29,0,.16,.03,.16)}}
else if(type==='torch'){part(g,cylinder,0x8b6240,0,-.1,0,.09,.65,.09);part(g,gem,0xf9bc44,0,.31,0,.16,.28,.16)}
else if(type==='bundle'){part(g,ball,c,0,0,0,.32,.23,.26);part(g,cube,0x9b805a,0,0,.18,.11,.42,.10)}
else{part(g,gem,c,0,.02,0,.34,.39,.30);part(g,gem,c, .22,-.13,.06,.17,.20,.15)}return g}
const ns='http://www.w3.org/2000/svg';
export function itemIcon(k){const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 40 40');svg.setAttribute('class','itemArt');svg.setAttribute('aria-hidden','true');const c='#'+color(k).toString(16).padStart(6,'0'),type=category(k);const path=(d,fill,stroke='#24383a')=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill',fill);p.setAttribute('stroke',stroke);p.setAttribute('stroke-width','1.25');p.setAttribute('stroke-linejoin','round');svg.append(p)};
if(type==='bow'){path('M9 7 Q36 9 33 31 L26 35 Q29 15 9 7 Z',k==='crystalBow'?'#73d8e5':'#ad8456');path('M9 7 L26 35','none','#d3f2e3');path('M7 27 L28 11 34 8 31 15 10 30 Z','#91f4e9')}else if(type==='arrow'){path('M7 29 L27 9 34 5 31 15 11 34 Z','#8be6df');path('M5 24 L15 30 10 36 4 31 Z','#b9d9e6')}else if(type==='sword'){path('M9 31 L14 25 17 28 11 35 7 35 Z','#89613b');path('M11 23 L15 19 23 27 19 31 Z','#c7a76c');path('M17 20 L30 6 35 5 34 11 22 25 Z',c);path('M19 20 L33 7 22 22 Z','#f3f3d8','none')}
else if(type==='tool'){path('M10 34 L7 30 25 10 29 14 Z','#a17749');path('M16 7 L28 5 36 13 33 19 23 13 16 14 Z','#a9b7bd')}
else if(type==='bottle'){path('M15 5 H25 V13 L30 19 V34 H10 V19 L15 13 Z',c);path('M14 4 H26 V9 H14 Z','#c6bf9f');path('M12 20 H28 V29 H12 Z','#d2f0ed');path('M16 12 V18 L13 22 V31','#ffffff','none')}
else if(type==='wood'){path('M7 12 L27 5 34 13 34 29 14 36 7 27 Z',c);path('M7 12 L14 19 34 13 27 5 Z','#e2bb80');path('M14 19 V36 L34 29 V13 Z','#967046');path('M19 19 V32 M25 17 V30','none','#604a35')}
else if(type==='food'){path('M6 18 Q9 8 18 11 Q29 6 34 18 Q37 29 25 34 L13 32 Q3 28 6 18 Z',c);path('M13 15 Q20 11 27 15 L23 20 14 20 Z','#f4c286','none')}
else if(type==='kit'){path('M5 13 L20 6 35 13 V31 L20 37 5 30 Z',c);path('M5 13 L20 20 35 13 20 6 Z','#e3c78c');path('M20 20 V37 M10 16 V32 M30 16 V32','none','#76573d');path('M17 21 H23 V26 H17 Z','#f4d99a')}
else if(type==='torch'){path('M17 17 H23 V35 H17 Z','#987142');path('M20 3 Q32 13 25 21 H15 Q8 14 20 3 Z','#f0a43f');path('M20 11 Q26 16 20 20 Q14 17 20 11 Z','#fff1a3','none')}
else if(type==='bundle'){path('M7 13 Q20 6 33 13 L35 28 Q20 36 5 28 Z',c);path('M17 10 H23 V32 H17 Z','#8b765b')}
else{path('M20 4 L34 15 29 32 12 36 5 19 Z',c);path('M20 4 L22 19 34 15 M22 19 L29 32 M22 19 L5 19','none','#e7efdd')}
return svg}
export function equipModel(holder,key){if(holder.userData.itemKey===key)return;holder.clear();holder.userData.itemKey=key;if(key){const model=itemModel(key);model.rotation.x=Math.PI/2;model.position.z=.28;holder.add(model)}holder.visible=!!key}
