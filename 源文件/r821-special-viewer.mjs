import {mountReview} from './r82-ui.mjs';
import {guestRoutes} from './r821-ui.mjs';
(async()=>{
  window.R81_SPECIAL=window.R821_DATA;
  await import('./r81-special-viewer.mjs');
  let mounted=false;
  function update(){
    const api=window.HAIXU_R81_SPECIAL;if(!api||document.body.dataset.ready!=='true')return;
    window.HAIXU_R821_SPECIAL=api;window.HAIXU_R82_SPECIAL=api;
    const p=window.R821_DATA.plans.find(p=>p.id===api.state.id);
    guestRoutes(api.models[api.state.id],p);api.apply();
    if(!mounted){mounted=true;mountReview({root:document.querySelector('aside'),getId:()=>api.state.id,getModel:id=>api.models[id]});}
    if(p.floor===21)document.querySelector('#info').textContent=`${p.name.join(' / ')} · ${p.area}㎡ · +${p.elevation.toFixed(2)}m · 礼宾、阅读、住客办公与茶咖啡吧`;
    document.body.dataset.r821Ready='true';
  }
  let active='';new MutationObserver(()=>{const id=document.body.dataset.floor;if(document.body.dataset.ready==='true'&&active!==id){active=id;update();}}).observe(document.body,{attributes:true,attributeFilter:['data-ready','data-floor']});
  active=document.body.dataset.floor||'';update();
})().catch(e=>{document.body.dataset.error=String(e);});
