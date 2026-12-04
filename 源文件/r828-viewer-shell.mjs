import {specialViewerHTML as previousSpecialViewerHTML,R827_LOADING_HELPER} from './r827-viewer-shell.mjs';
export const R828_LOADING_HELPER=R827_LOADING_HELPER;
const INTERIOR_SECTION='<section id="r828InteriorUpdates" class="r828-interior-updates"><h3>本版室内更新</h3><p id="r828InteriorSummary" data-interior-summary></p><ul id="r828InteriorList" data-interior-list></ul><button id="r828InteriorFocus" class="r827-button">近看本版更新</button></section>';
export function specialViewerHTML({data,css}){
 let html=previousSpecialViewerHTML({data,css}).replaceAll('R8.2.7','R8.2.8').replaceAll('r827-special-data.js','r828-special-data.js').replaceAll('r827-special.js','r828-special.js');
 html=html.replace('桥廊与楼层查看器</title>','办公室内环境与楼层查看器</title>').replace('<body data-r827-shell="true">','<body data-r827-shell="true" data-r828-shell="true">');
 html=html.replace('天花与照明<input','天花<input').replace('<label class="special-layer">核心筒', '<label class="special-layer">灯具与工作照明<input type="checkbox" data-layer="lighting" checked></label><label class="special-layer">核心筒');
 html=html.replace('<details class="r827-detail-fold" open>',INTERIOR_SECTION+'<details class="r827-detail-fold" open>');
 html=html.replace('货梯方案已撤回；楼层恢复既有布局。当前专项保留桥廊概念。','SV1货梯方案保持撤回。本版深化办公家具、照明与配套；贯通服务梯及后勤闭环待另提方案。');
 html=html.replace('</style>','.r828-interior-updates{padding:12px;border:1px solid #cbd8cb;border-radius:10px;background:#eff4e9;margin:14px 0}.r828-interior-updates h3{font-size:13px;margin:0 0 7px}.r828-interior-updates p,.r828-interior-updates li{font-size:12px;line-height:1.7;color:#526c5e}.r828-interior-updates ul{padding-left:17px;margin:8px 0}</style>');
 return html;
}
