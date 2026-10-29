import * as T from 'three';

// R8.3 direction B is a reversible conceptual presentation layer. It derives
// its envelope from existing façade features and never edits source meshes,
// structures, storeys, materials or the committed glTF. Placement indicates
// appearance only; real attachment, wind, fire, glare and power are unverified.
export function createR83FacadeAccent({model,scene}) {
 if(!model?.isObject3D||!scene?.isObject3D)throw new TypeError('R8.3 requires the source model and scene');
 model.updateWorldMatrix(true,true);
 const fins=model.getObjectByName('Vertical_facade_fins'),sails=model.getObjectByName('A2_FUTURE_FACADE_RIBBONS');
 if(!fins||!sails)throw Error('R8.3 facade requires the actual A1 fins and A2 sail features');
 const root=new T.Group();root.name='R83_FACADE_ACCENTS';root.userData={r83Facade:true,category:'facade',conceptOnly:true,professionalApproval:false};
 const a1=new T.Group(),a2=new T.Group(),a1Day=new T.Group(),a2Day=new T.Group();
 a1.name='R83_A1_ACCENTS';a2.name='R83_A2_ACCENTS';
 a1Day.name='R83_A1_DAYTIME_SECOND_SKIN';a2Day.name='R83_A2_DAYTIME_SECOND_SKIN';root.add(a1,a2);
 const geom=new T.BoxGeometry(1,1,1),materials={
  aqua:new T.MeshStandardMaterial({color:0x64bfcc,emissive:0x29d6e9,emissiveIntensity:.22,metalness:.4,roughness:.32}),
  gold:new T.MeshStandardMaterial({color:0xc9ae79,emissive:0xffd68b,emissiveIntensity:.17,metalness:.5,roughness:.35})
 },records=[];
 const dayMaterials={
  A1:new T.MeshStandardMaterial({color:0xc4ded9,metalness:.68,roughness:.29}),
  A2:new T.MeshStandardMaterial({color:0x91ced0,metalness:.66,roughness:.28})
 },dayRecords=[];
 function curvedCandidate(group,tower,source,box,x,side){
  const low=Math.max(box.min.y+1.5,6),high=box.max.y-1.5;
  if(!(high-low>10)||![x,low,high,box.min.z,box.max.z].every(Number.isFinite))return;
  const face=side<0?box.min.z:box.max.z;
  // The curve is a rendering candidate outside a source feature's bounding
  // face. Its setback and radius are visual parameters, not fixing dimensions.
  const points=[0,.25,.5,.75,1].map(t=>new T.Vector3(
   x+(tower==='A1'?.95:1.4)*Math.sin(Math.PI*t),
   low+(high-low)*t,
   face+side*(.32+.55*Math.sin(Math.PI*t))
  ));
  const mesh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),48,.17,6,false),dayMaterials[tower]);
  mesh.name='R83_'+tower+'_DAYTIME_CURVE_'+dayRecords.length;
  mesh.userData={r83Facade:true,r83DaytimeCandidate:true,category:'facade',conceptOnly:true,
   sourceFeature:source.name,tower,professionalApproval:false,notForConstruction:true};
  group.add(mesh);
  dayRecords.push({name:mesh.name,tower,sourceFeature:source.name,
   sourceWorldBounds:[box.min.x,box.min.y,box.min.z,box.max.x,box.max.y,box.max.z],
   points:points.map(point=>point.toArray()),status:'VISUAL_CANDIDATE',
   fixing:'UNASSESSED',wind:'UNASSESSED',fire:'UNASSESSED',maintenance:'UNASSESSED'});
 }
 function strip(group,tower,source,box,x,z,color){
  const low=Math.max(box.min.y,4.8),high=box.max.y-.1;if(!(high>low)||![x,z,low,high].every(Number.isFinite))return;
  const mesh=new T.Mesh(geom,materials[color]);mesh.name='R83_'+tower+'_'+color.toUpperCase()+'_ACCENT_'+records.length;
  mesh.position.set(x,(low+high)/2,z);mesh.scale.set(.25,high-low,.09);mesh.userData={r83Facade:true,category:'facade',conceptOnly:true,tower,sourceFeature:source.name,professionalApproval:false};group.add(mesh);
  records.push({name:mesh.name,tower,color,sourceFeature:source.name,worldBounds:[box.min.x,box.min.y,box.min.z,box.max.x,box.max.y,box.max.z],position:mesh.position.toArray(),length:high-low});
 }
 // Reuse a sparse selection of actual full-height A1 vertical fin envelopes on
 // both main faces; retain their entrance setbacks and existing fin geometry.
 const finMeshes=[];fins.traverse(o=>{if(!o.isMesh)return;const b=new T.Box3().setFromObject(o,true),size=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());if(size.y>20&&size.x<.5&&size.z<.5&&Math.abs(c.z)>15.6)finMeshes.push({o,b,c});});
 finMeshes.sort((a,b)=>a.c.z-b.c.z||a.c.x-b.c.x);let a1Count=0;
 for(const side of[-1,1]){
  const list=finMeshes.filter(q=>Math.sign(q.c.z)===side);const targets=[-12.8,-6.4,6.4,12.8];
  for(let k=0;k<targets.length;k++){const candidates=list.filter(q=>Math.abs(q.c.x-targets[k])<.5);if(!candidates.length)continue;const q=candidates[0];strip(a1,'A1',q.o,q.b,q.c.x,side<0?q.b.min.z-.06:q.b.max.z+.06,k%2?'gold':'aqua');curvedCandidate(a1Day,'A1',q.o,q.b,q.c.x,side);a1Count++;}
 }
 let a2Count=0;sails.traverse(o=>{
  if(!o.isMesh||!/^(North|South)[_ ]silver[_ ]sail(?:_\d+)?$/i.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true),size=b.getSize(new T.Vector3()),side=/^North/i.test(o.name)?-1:1;
  if(size.y<5||size.x<5||size.z>1)return;
  // Two strips per existing stepped sail segment; offsets are intentionally
  // separate from the old surface, not claims of detailed fixing design.
  for(const [fraction,color]of [[.12,'aqua'],[.84,'gold']]){const x=b.min.x+size.x*fraction;strip(a2,'A2',o,b,x,side<0?b.min.z-.06:b.max.z+.06,color);curvedCandidate(a2Day,'A2',o,b,x,side);a2Count++;}
 });
 if(a1Count<4||a2Count<4||dayRecords.length<a1Count+a2Count){geom.dispose();Object.values({...materials,...dayMaterials}).forEach(m=>m.dispose());for(const group of[a1Day,a2Day])group.traverse(o=>{if(o.isMesh)o.geometry.dispose()});throw Error('R8.3 source facade envelopes are incomplete');}
 a1.add(a1Day);a2.add(a2Day);scene.add(root);let disposed=false,mode='day',daytimeEnabled=true;
 function refreshDaytime(){a1Day.visible=a2Day.visible=daytimeEnabled&&mode==='day';root.userData.daytimeCandidateVisible=a1Day.visible;}
 function setMode(next){if(!['day','sunset','night'].includes(next))throw Error('Unknown R8.3 light mode');mode=next;const intensity={day:[.22,.17],sunset:[.8,.65],night:[1.6,1.15]}[next];materials.aqua.emissiveIntensity=intensity[0];materials.gold.emissiveIntensity=intensity[1];root.userData.mode=next;refreshDaytime();}
 function setDaytimeEnabled(next){daytimeEnabled=Boolean(next);refreshDaytime();}
 function setView(view){root.visible=['whole','a1whole','a2whole'].includes(view);a1.visible=view==='whole'||view==='a1whole';a2.visible=view==='whole'||view==='a2whole';root.userData.currentView=view;}
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();geom.dispose();for(const group of[a1Day,a2Day])group.traverse(o=>{if(o.isMesh)o.geometry.dispose()});Object.values({...materials,...dayMaterials}).forEach(m=>m.dispose());root.clear();}
 setMode('day');setView('whole');
 return {group:root,setMode,setView,setDaytimeEnabled,dispose,
  stats:{fixtures:records.length,a1:a1Count,a2:a2Count,records,
   daytimeCandidates:dayRecords.length,daytimeRecords:dayRecords,sourceGeometryModified:false,professionalApproval:false},
  get mode(){return mode;},get daytimeEnabled(){return daytimeEnabled;}};
}
