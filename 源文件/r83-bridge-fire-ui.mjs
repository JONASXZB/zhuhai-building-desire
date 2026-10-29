// Show the professional evidence gate at the point where a visitor inspects
// either bridge. All copy is derived from the generated review data.
export function mountR83BridgeFire({api, review}) {
 if (!review || document.getElementById('r83BridgeFireNotice')) return;
 if (review.stageGate?.status !== 'BLOCKED' || review.professionalApproval !== false || review.bridges?.length !== 2)
  throw Error('R8.3 bridge/fire review changed; inspect evidence before publishing');
 const byView = new Map(review.bridges.map(bridge => [`link${bridge.floor}`, bridge]));
 const stage = document.getElementById('stage');
 if (!stage) throw Error('Bridge/fire notice requires the main viewer stage');
 const notice = document.createElement('aside');
 notice.id = 'r83BridgeFireNotice';
 notice.hidden = true;
 notice.setAttribute('aria-label', '连桥专业证据状态');
 const title = document.createElement('strong');
 const summary = document.createElement('p');
 const blockers = document.createElement('small');
 const link = document.createElement('a');
 link.textContent = '查看逐桥与消防台账 ↗';
 link.target = '_blank';
 link.rel = 'noopener';
 notice.append(title, summary, blockers, link);
 stage.append(notice);
 const style = document.createElement('style');
 style.textContent = '#r83BridgeFireNotice:not([hidden]){display:grid;gap:5px;position:absolute;z-index:8;top:12px;left:12px;max-width:min(365px,calc(100% - 24px));padding:12px 14px;background:#fff8e9f5;border-left:4px solid #a66a1c;border-radius:8px;box-shadow:0 4px 16px #24352b28;color:#563811;font-size:12px;line-height:1.4}#r83BridgeFireNotice strong{font-size:14px}#r83BridgeFireNotice p{margin:0}#r83BridgeFireNotice small{color:#70583c}#r83BridgeFireNotice a{font-weight:700;color:#0a6670}@media(max-width:700px){#r83BridgeFireNotice:not([hidden]){top:8px;left:8px;max-width:min(320px,calc(100% - 16px));padding:9px 10px;font-size:11px}#r83BridgeFireNotice strong{font-size:12px}}';
 document.head.append(style);
 function sync() {
  const bridge = byView.get(api.state.view);
  notice.hidden = !bridge;
  if (!bridge) return;
  title.textContent = `${bridge.floor}F 连桥 · 专业证据未齐`;
  summary.textContent = `${bridge.modelEvidence.checkedClearance_m.width} m 局部通行带仅通过模型检查；支座反力、位移和防火分隔未核。连桥不计必要疏散出口。`;
  blockers.textContent = `待提资：${bridge.blockerIds.join(' / ')}`;
  const target = `bridge-fire-r83.html#bridge${bridge.floor}`;
  link.href = location.protocol === 'file:' ? new URL(target, location.href).href : `/${target}`;
 }
 new MutationObserver(sync).observe(document.body, {attributes:true, attributeFilter:['data-view']});
 sync();
 window.HAIXU_R83_BRIDGE_FIRE = {notice, sync};
 return {notice, sync};
}
