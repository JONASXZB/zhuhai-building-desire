const MARKER='/*R826_FIRST_FRAME_READINESS*/';
const GUARD=MARKER+'if(window.R826_DATA&&document.body.dataset.r7Ready!=="true"&&!document.body.dataset.r7Error)return;';

// Patch only the main frame loop after its self-scheduling call. The Three.js
// bundle also contains an unrelated sn() handler; that handler is not an anchor.
export function guardR826FirstFrame(source){
 if(typeof source!=='string')throw new TypeError('R826 renderer source must be a string');
 const anchors=[...source.matchAll(/function sn\((?:[A-Za-z_$][\w$]*)?\)\{requestAnimationFrame\(sn\)([;,])/g)];
 if(anchors.length!==1)throw new Error('R826 first-frame anchor must occur exactly once; found '+anchors.length);
 const anchor=anchors[0],end=anchor.index+anchor[0].length;
 if(source.includes(MARKER)){
  if(source.split(MARKER).length!==2||anchor[1]!==';'||source.slice(end,end+GUARD.length)!==GUARD)throw new Error('R826 first-frame guard is duplicated or misplaced');
  return source;
 }
 // A comma schedule prefix becomes a statement before the early return. The
 // remainder of the frame body stays byte-for-byte unchanged in either form.
 return source.slice(0,end-1)+';'+GUARD+source.slice(end);
}
