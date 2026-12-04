const $=s=>document.querySelector(s);

export function interiorSummary(plan){
 const updates=plan?.interiorUpdates||[],lights=plan?.interiorLighting||[];
 return {updates,lights,updated:updates.length>0||lights.length>0,text:updates.length||lights.length?`${updates.length} 组家具深化 · ${lights.length} 组灯具组件`:'本层本版未修改室内环境，沿用既有布局。'};
}

export function fillInteriorUpdates(section,plan){
 const summary=interiorSummary(plan);section.dataset.updateCount=String(summary.updates.length);section.dataset.lightingCount=String(summary.lights.length);
 section.querySelector('[data-interior-summary]').textContent=summary.text;
 const list=section.querySelector('[data-interior-list]');list.replaceChildren();
 for(const update of summary.updates){const row=document.createElement('li');row.textContent=(update.name||update.type||update.id)+'：'+(update.summary||update.description||'家具与配套细节更新');list.append(row);}
 if(summary.lights.length){const row=document.createElement('li');row.textContent='灯具独立显示，关闭天花仍可查看；灯具位置与发光材质属于概念表达，照度与安装条件待专业复核。';list.append(row);}
 return summary;
}


// New luminaires are independent sibling groups, so hiding ceilings cannot
// hide their ancestors. Re-apply after legacy layer passes and API selection.
export function applyR828Lighting({api}){
 if(typeof window!=='undefined'&&window.R829_DATA&&window.HAIXU_R829_UI?.applyLighting){window.HAIXU_R829_UI.applyLighting();return;}
 for(const model of Object.values(api.models))model.traverse(o=>{if(o.userData.r828&&o.userData.role==='interiorLighting')o.visible=!!api.state.lighting;});
 for(const selector of ['#r828Lighting','#lighting','[data-r7="lighting"]']){const node=$(selector);if(node)node.checked=!!api.state.lighting;}
}
