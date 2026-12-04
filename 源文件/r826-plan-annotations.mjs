export function annotateP0(p,shaft){
 if(p.p0AnnotationsApplied)return p;
 const row=shaft.relocations.find(r=>p.id==='a2f'+r.floor);if(!row)return p;
 const move=row.moves.find(m=>m.assetId==='FOCUS_WORK'||m.assetId==='CTO_DESK');
 for(const l of p.labels||[]){
  if(p.floor===1&&l.zone==='SERVICE'){l.at[0]=67.95;l.at[2]=-15.4;}
  if(move&&(l.zone==='FOCUS'||l.cn.includes('技术主管'))&&move.delta){l.at[0]+=move.delta[0];l.at[2]+=move.delta[2];}
  if(p.floor>=26&&l.zone===String(p.floor)+'06'){l.at[0]=68.5;l.at[2]=-11.3;}
 }
 if(move){const item=p.items.find(a=>a.id===move.assetId),r=item?.rect;
  if(r)p.focusViews={...p.focusViews,FOCUS:{position:[(r[0]+r[2])/2+3,p.elevation+3.2,(r[1]+r[3])/2+3],target:[(r[0]+r[2])/2,p.elevation+1.2,(r[1]+r[3])/2]}};
 }
 p.p0AnnotationsApplied=true;return p;
}
