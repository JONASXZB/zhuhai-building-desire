import {guardR826FirstFrame} from './r826-render-readiness.mjs';

const OLD='/*R826_FIRST_FRAME_READINESS*/if(window.R826_DATA&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;';
const PREVIOUS='/*R827_FIRST_FRAME_READINESS*/if((window.R826_DATA||window.R827_DATA)&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;';
const CADENCE='/*R827_RENDER_CADENCE*/if(window.R827_DATA&&window.HAIXU_R827_UI?.renderCadence&&!window.HAIXU_R827_UI.renderCadence.shouldRender())return;';
const CURRENT=PREVIOUS+CADENCE;

export function guardR827FirstFrame(source){
 if(typeof source!=='string')throw new TypeError('R827 renderer source must be a string');
 if(source.includes('/*R827_RENDER_CADENCE*/')&&!source.includes('/*R827_FIRST_FRAME_READINESS*/'))throw new Error('R827 cadence guard is missing its readiness guard');
 if(source.includes('/*R827_FIRST_FRAME_READINESS*/')){
  // Accept only the exact prior cached R827 guard or the exact current pair.
  // Validate placement by reverting to the unchanged strict R826 validator.
  // A cached prior guard is upgraded; the current pair remains idempotent.
  const original=source.includes('/*R827_RENDER_CADENCE*/')?CURRENT:PREVIOUS;
  if(source.split(original).length!==2||source.split('/*R827_FIRST_FRAME_READINESS*/').length!==2||source.includes('/*R827_RENDER_CADENCE*/')&&source.split('/*R827_RENDER_CADENCE*/').length!==2)throw new Error('R827 readiness or cadence guard is duplicated or malformed');
  const reverted=source.replace(original,OLD);
  guardR826FirstFrame(reverted);
  return source.replace(original,CURRENT);
 }
 const guarded=guardR826FirstFrame(source);
 if(guarded.split(OLD).length!==2)throw new Error('R827 predecessor guard must occur exactly once');
 return guarded.replace(OLD,CURRENT);
}

export function downgradeR827FirstFrame(source){
 if(typeof source!=='string'||!source.includes('/*R827_FIRST_FRAME_READINESS*/'))throw new Error('An existing R827 readiness guard is required for downgrade');
 const checked=guardR827FirstFrame(source),reverted=checked.replace(CURRENT,OLD);
 guardR826FirstFrame(reverted);
 return reverted;
}
