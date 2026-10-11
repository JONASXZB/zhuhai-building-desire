import * as T from 'three';
export function guestRoutes(model,plan) {
  if(plan.floor!==21||model.getObjectByName('R821_GUEST_ROUTES'))return;
  model.updateWorldMatrix(true,false);
  const g=new T.Group();g.name='R821_GUEST_ROUTES';g.userData.category='routes';
  g.matrixAutoUpdate=false;g.matrix.copy(model.matrixWorld).invert();model.add(g);
  for(const r of plan.routes.filter(r=>r.id!=='PUBLIC_RING'))for(let i=1;i<r.points.length;i++) {
    const a=new T.Vector3(r.points[i-1][0],plan.elevation+.08,r.points[i-1][1]),b=new T.Vector3(r.points[i][0],plan.elevation+.08,r.points[i][1]);
    const o=new T.Mesh(new T.CylinderGeometry(.025,.025,a.distanceTo(b),8),new T.MeshBasicMaterial({color:r.id==='TEA_STAFF_AISLE'?'#b4926a':'#438b83'}));
    o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());g.add(o);
  }
  g.visible=false;
}
export function configureR821({api,label}) {
  const d=window.R821_DATA;if(!d)return;
  for(const p of d.plans) {
    const v=api.VIEWS.find(v=>v.id===p.id);
    v.note='R8.2.1实际几何修复；原核心筒、结构柱、幕墙与其他楼层保留。工程、运营及星级条件仍待专项复核。';
    v.sub=p.floor===21?'空中礼宾 · 茶咖啡吧 · 艺术阅读 · 住客办公 · 行李寄存':'12间客房 · 2间套房 · 家具和隔墙位于幕墙内';
    v.desc=p.floor===21?'保留原开放分区，增加完整茶咖啡设备、阅读书架、洽谈休息、住客工作桌与行李柜；2m公共环廊保留，茶吧员工通道按1.2m概念几何检查。':'已移除旧的西向2m平移矩阵，逐件核对房间边界、柱位和门扇；12号客房衣柜及入口局部修正，门洞保持公共环廊直接进入。';
    api.LABELS[p.id]=p.labels.map(l=>label(l.cn,l.en,l.at));
    guestRoutes(api.models[p.id],p);
    const f=api.models.whole.getObjectByName('A2_'+String(p.floor).padStart(2,'0')+'F');if(f)guestRoutes(f,p);
  }
  for(const id of ['whole','a2whole','campus']){const v=api.VIEWS.find(v=>v.id===id);if(v)v.sub='R8.2.1 · 酒店边界修复与21F空中礼宾完善';}
}
export function mountR821({api}) {
  const d=window.R821_DATA;if(!d)return;
  function update(){const p=d.plans.find(p=>p.id===api.state.view);if(p){const a=document.querySelector('#detail');if(a){a.href='/special/海序_R8.2.1_酒店边界与21F礼宾_专项查看器.html#'+p.id;a.textContent='打开本层R8.2.1专项查看器';a.hidden=false;}}}
  new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  window.HAIXU_R821=d;document.body.dataset.r821Ready='true';update();
}
