import {guardR827FirstFrame,downgradeR827FirstFrame} from './r827-render-readiness.mjs';

const PREVIOUS='/*R827_FIRST_FRAME_READINESS*/if((window.R826_DATA||window.R827_DATA)&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;/*R827_RENDER_CADENCE*/if(window.R827_DATA&&window.HAIXU_R827_UI?.renderCadence&&!window.HAIXU_R827_UI.renderCadence.shouldRender())return;';
const CURRENT='/*R828_FIRST_FRAME_READINESS*/if((window.R826_DATA||window.R827_DATA||window.R828_DATA)&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;/*R828_RENDER_CADENCE*/if(window.R828_DATA&&window.HAIXU_R828_UI?.renderCadence&&!window.HAIXU_R828_UI.renderCadence.shouldRender())return;';

export function guardR828FirstFrame(source){
 if(typeof source!=='string')throw new TypeError('R828 renderer source must be a string');
 if(source.includes('/*R828_RENDER_CADENCE*/')&&!source.includes('/*R828_FIRST_FRAME_READINESS*/'))throw Error('R828 cadence guard is missing its readiness guard');
 if(source.includes('/*R828_FIRST_FRAME_READINESS*/')){
  if(source.split(CURRENT).length!==2||source.split('/*R828_FIRST_FRAME_READINESS*/').length!==2||source.split('/*R828_RENDER_CADENCE*/').length!==2)throw Error('R828 readiness or cadence guard is duplicated or malformed');
  const previous=source.replace(CURRENT,PREVIOUS);guardR827FirstFrame(previous);return source;
 }
 const checked=guardR827FirstFrame(source);if(checked.split(PREVIOUS).length!==2)throw Error('R828 predecessor guard must occur exactly once');return checked.replace(PREVIOUS,CURRENT);
}

export function downgradeR828FirstFrame(source){
 if(typeof source!=='string'||!source.includes('/*R828_FIRST_FRAME_READINESS*/'))throw Error('An existing R828 readiness guard is required for downgrade');
 const checked=guardR828FirstFrame(source),previous=checked.replace(CURRENT,PREVIOUS);downgradeR827FirstFrame(previous);return previous;
}
