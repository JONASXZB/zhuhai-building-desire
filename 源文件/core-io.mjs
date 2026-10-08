import fs from 'node:fs/promises';
import path from 'node:path';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export const root=path.resolve(import.meta.dirname,'..');
export const base=path.resolve(root,'基线');
export async function load(file){const b=await fs.readFile(file),l=new GLTFLoader();l.register(()=>({name:'GEOMETRY_ONLY',loadTexture:()=>Promise.resolve(null)}));const g=await l.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');g.scene.updateMatrixWorld(true);return g;}
export const bounds=o=>new T.Box3().setFromObject(o);
export const rect=b=>[b.min.x,b.min.z,b.max.x,b.max.z];
export const known={1:'F01_-_reception_access_and_Starbucks_concept',2:'02F_Lanxi_Restaurant',3:'03F_Business_Conference_Center',4:'HAIXU_4F_FITNESS_CLUB_V2_1_OPEN_PLAN',5:'05F_Innovation_Suites',6:'06F_Instance',7:'07F_Client_Business',8:'08F_Research_Management',12:'F12_-_sample_office_-_local_floor_origin',21:'HAIXU_HOTEL_21F_REPAIRED',23:'HAIXU_HOTEL_23F_REPAIRED',24:'HAIXU_HOTEL_24F_REPAIRED',B1:'B1',B2:'B2'};
known[22]='22F_STILLWAVE__静澜';known[25]='25F_TIDE_100__潮序';
export function findFloor(scene,f){let found=scene.getObjectByName(known[f]||('Rental_'+String(f).padStart(2,'0')+'F'));if(!found&&typeof f==='number')scene.traverse(o=>{if(!found&&o.name.startsWith(String(f)+'F_')&&o.children.length>=10)found=o;});return found;}
export const elevation=f=>f==='B2'?-7.8:f==='B1'?-4.2:f===1?0:4.8+(f-2)*3.9;
export function touches(o,b){const geo=o.geometry,pos=geo?.attributes?.position;if(!pos||!bounds(o).intersectsBox(b))return false;const ix=geo.index,sz=ix?ix.count:pos.count,a=new T.Vector3(),v=new T.Vector3(),c=new T.Vector3(),tri=new T.Triangle();for(let i=0;i<sz;i+=3){a.fromBufferAttribute(pos,ix?ix.getX(i):i).applyMatrix4(o.matrixWorld);v.fromBufferAttribute(pos,ix?ix.getX(i+1):i+1).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(pos,ix?ix.getX(i+2):i+2).applyMatrix4(o.matrixWorld);tri.set(a,v,c);if(b.intersectsTriangle(tri))return true;}return false;}
export async function assets(){const s=await fs.readFile(base+'/data-r78.js','utf8');return JSON.parse(s.match(/window\.ASSETS\s*=(\{.*?\});/s)[1]);}
