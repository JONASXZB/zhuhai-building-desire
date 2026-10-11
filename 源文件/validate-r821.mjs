import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {read} from './glb-append.mjs';
import {inspectFloor} from './r821-geometry.mjs';
const root=import.meta.dirname+'/..',local=process.argv.includes('--local'),get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8'));
const plans=await get('数据/R821/plans.json'),reports=[];
let build;if(!local)build=await get('数据/R821/build.json');
for(const p of plans)reports.push(inspectFloor(await read(root+(local?'/模型/R821/'+p.id+'.glb':'/发布'+build.assetUpdates[p.id])),p));
const checks=[];
if(!local) {
  const whole=await read(root+'/发布'+build.whole),src=await read(root+'/发布'+build.sourceWhole);
  for(const key of ['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers'])checks.push({id:'Immutable R8.2 '+key,pass:(src.j[key]||[]).every((n,i)=>key==='nodes'&&build.mutableNodes.includes(i)||JSON.stringify(n)===JSON.stringify(whole.j[key][i]))});
  checks.push({id:'Unchanged binary resource prefix',pass:src.bin.equals(whole.bin.subarray(0,src.bin.length))});
  checks.push({id:'Whole SHA and GLB readback',pass:crypto.createHash('sha256').update(whole.b).digest('hex')===build.whole.split('/').pop().slice(0,64)});
}
const report={version:'R8.2.1',passed:reports.every(r=>r.passed)&&checks.every(c=>c.pass),floors:reports,checks,scope:'Actual world geometry, per-room containment, column triangles, asset volumes, sampled room doors and public ring; preserved facade and core resources',professionalApproval:false,pending:['Bridge supports and fire strategy','Actual facade maintenance and escape requirements','Manufacturer operating clearances','Tea-bar water drainage electrical and hygiene','Hotel linen / waste service lift','Structural loads and acoustic / accessibility / star assessment']};
await fs.writeFile(root+'/验证/R821/'+(local?'local-geometry':'validation-report')+'.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({passed:report.passed,checks:reports.reduce((n,r)=>n+r.checks.length,checks.length),failed:[...reports.flatMap(r=>r.checks.filter(c=>!c.pass).map(c=>({floor:r.floor,...c}))),...checks.filter(c=>!c.pass)]}));
if(!report.passed)process.exitCode=1;
