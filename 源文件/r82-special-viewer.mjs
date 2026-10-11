import {mountReview}from'./r82-ui.mjs';
(async()=>{window.R81_SPECIAL=window.R82_DATA;
await import('./r81-special-viewer.mjs');
function attach(){const api=window.HAIXU_R81_SPECIAL;if(!api||document.body.dataset.ready!=='true')return false;window.HAIXU_R82_SPECIAL=api;mountReview({root:document.querySelector('aside'),getId:()=>api.state.id,getModel:id=>api.models[id]});return true;}
if(!attach()){const o=new MutationObserver(()=>{if(attach())o.disconnect()});o.observe(document.body,{attributes:true,attributeFilter:['data-ready']});}
})().catch(e=>{document.body.dataset.error=String(e)});
