import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const sourceFiles = {
  bridge: '数据/R8213/bridge-study.json',
  coverage: '数据/R8214/floor-coverage.json',
  requests: '数据/R8214/professional-requests.json',
  issues: '数据/R8214/issue-ledger.json',
};
const read = async name => fs.readFile(path.join(root, name));
const parse = async name => JSON.parse((await read(name)).toString('utf8'));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const requireFact = (condition, message) => { if (!condition) throw Error(message); };
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export async function createBridgeFireReview() {
  const [study, coverage, requests, issues] = await Promise.all(Object.values(sourceFiles).map(parse));
  const byRequest = Object.fromEntries(requests.map(item => [item.id, item]));
  for (const id of ['STR-01', 'STR-02', 'FIR-01', 'ARC-01']) {
    requireFact(byRequest[id]?.status === 'AWAITING_SPECIALIST' && !byRequest[id].approvalReference,
      `${id}: unexpected professional approval state; review before publishing`);
  }
  for (const id of ['P0-02', 'P0-03']) {
    requireFact(issues.find(item => item.id === id)?.status === 'OPEN_PROFESSIONAL_DEPENDENCY',
      `${id}: issue state changed; review before publishing`);
  }
  requireFact(study.bridges.length === 2 && study.bridges.map(item => item.floor).sort((a,b)=>a-b).join(',') === '22,25',
    'Expected reviewed 22F and 25F bridge geometry only');
  requireFact(coverage.length === 78 && coverage.every(item => item.fire_design_population == null && item.full_egress_verified === false),
    'Floor coverage changed; revisit fire readiness statement');
  const bridges = study.bridges.map(item => {
    const floor = coverage.find(row => row.id === `a2f${item.floor}`);
    const link = coverage.find(row => row.id === `link${item.floor}`);
    requireFact(floor && link && item.supports.length === 4 && item.supports.every(s => !s.reactionsVerified),
      `${item.id}: support or floor evidence changed`);
    requireFact(item.joints.length === 2 && item.joints.every(j => j.illustrativeWidth === 0.01),
      `${item.id}: illustrative joint changed`);
    requireFact(item.fireSeparations.length === 2 && item.fireSeparations.every(f => f.doorHeightAndRating === 'UNRESOLVED' && !f.fireRated),
      `${item.id}: fire separation changed`);
    requireFact(item.notNecessaryEgress === true && item.clearance.width === 2.4 && item.clearance.headroom === 2.4,
      `${item.id}: concept egress or clearance assumption changed`);
    return {
      id: item.id,
      floor: item.floor,
      modelEvidence: {
        span_m: item.span,
        trussHeight_m: item.trussHeight,
        checkedClearance_m: {width: item.clearance.width, headroom: item.clearance.headroom},
        bearingConcept: '四处滑动支座示意；反力与水平约束未核',
        jointConcept: '两端10 mm仅为历史图示；设计缝宽待位移计算',
        separationConcept: '两端留有2.64 m毛开口、2.40 m模型通行带；门等级、闭合和排烟待核',
        routePolicy: '现阶段不将连桥计作必要疏散出口',
        a2FloorCoverage: floor.coverage,
        linkCoverage: link.coverage,
      },
      gateStatus: 'BLOCKED_SPECIALIST_EVIDENCE',
      approvalReference: null,
      blockerIds: item.floor === 22 ? ['STR-01','STR-02','FIR-01','ARC-01'] : ['STR-01','STR-02','FIR-01'],
    };
  });
  const actions = [
    {id:'STR-01', owner:'结构专业', deliverable:'22F、25F各支点竖向反力和荷载组合、塔身传力与锚固、水平约束体系及防落梁节点', closes:'两层均有签署的计算书、支座选型和节点图'},
    {id:'STR-02', owner:'结构专业', deliverable:'风、地震、温度及沉降组合下两塔差异位移包络；支座行程、设计缝宽和变形协调', closes:'签署的位移包络与节点图；10 mm图示值被核算值替代'},
    {id:'FIR-01', owner:'建筑及消防专业', deliverable:'逐层最大同时使用人数、独立楼梯与出口能力、疏散距离、防火分区与避难、两端门等级及闭合、桥内排烟', closes:'逐层消防设计与两层连桥接口图；不以连桥代替必要出口'},
    {id:'ARC-01', owner:'建筑专业', deliverable:'A2 22F完整墙、门、柱、家具、机电及坐标平面，明确桥端与公共交通空间连接', closes:'可核对的活动平面，再做通道及消防复核'},
  ].map(action => ({...action, status:'AWAITING_SPECIALIST', evidenceFile:null, signedBy:null, signedAt:null}));
  const hashes = Object.fromEntries(await Promise.all(Object.values(sourceFiles).map(async name => [name, sha(await read(name))])));
  const floorFireCoverage = coverage.map(row => ({
    id: row.id,
    tower: row.tower,
    floor: row.floor,
    program: row.program,
    planCoverage: row.coverage,
    fireDesignPopulation: row.fire_design_population,
    fullEgressVerified: row.full_egress_verified,
  }));
  return {
    version:'R8.3', scope:'22F/25F连桥与全楼消防审查准备',
    geometryChanged:false, professionalApproval:false, occupationReady:false,
    linkedIssueIds:['P0-02','P0-03','P0-04'],
    sourceHashes:hashes,
    bridgeGeometryCheck:'R8.2.8局部模型碰撞与净空检查通过；仅证明所检查的模型几何条件',
    bridges,
    wholeBuildingFire:{recordCount:coverage.length, knownFireDesignPopulations:0, fullyVerifiedEgressRecords:0,
      status:'BLOCKED_SPECIALIST_EVIDENCE', requiredRequest:'FIR-01'},
    floorFireCoverage,
    actions,
    stageGate:{status:'BLOCKED', reason:'缺结构计算、完整逐层消防设计及A2 22F活动平面；现有模型与局部检查不能证明施工或投用安全',
      reviewRule:'只有对应专业签署资料、模型接口复核及问题台账更新后，才可考虑关闭P0-02/P0-03'},
  };
}

export function renderBridgeFireReview(review) {
  const rows = review.bridges.map(bridge => `<tr id="bridge${bridge.floor}"><th>${bridge.floor}F</th><td>${escape(bridge.modelEvidence.span_m)} m桁架概念；${escape(bridge.modelEvidence.checkedClearance_m.width)} m局部通行带</td><td>${escape(bridge.modelEvidence.bearingConcept)}；${escape(bridge.modelEvidence.jointConcept)}</td><td>${escape(bridge.modelEvidence.separationConcept)}</td><td>${escape(bridge.blockerIds.join('、'))}</td></tr>`).join('');
  const actions = review.actions.map(item => `<tr><th>${escape(item.id)}</th><td>${escape(item.owner)}</td><td>${escape(item.deliverable)}</td><td>${escape(item.closes)}</td><td>待专业提交</td></tr>`).join('');
  const coverageRows = review.floorFireCoverage.map(item => `<tr data-tower="${escape(item.tower)}"><th scope="row">${escape(item.id)}</th><td>${escape(item.program)}</td><td>${escape(item.planCoverage)}</td><td>${item.fireDesignPopulation == null ? '待提供' : escape(item.fireDesignPopulation)}</td><td>${item.fullEgressVerified ? '已记录验证' : '未验证'}</td></tr>`).join('');
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>海序 R8.3 · 连桥与消防复核任务</title><style>body{font:16px/1.65 system-ui,-apple-system,sans-serif;color:#193b42;background:#f5f7f4;margin:0}main{max-width:1200px;margin:auto;padding:30px 20px 80px}h1{font-size:clamp(25px,4vw,38px);line-height:1.25}h2{margin-top:38px}.lead{font-size:18px}.status{display:inline-block;background:#fff2d6;color:#6b4308;padding:5px 12px;border-radius:100px;font-weight:700}.card{background:#fff;border:1px solid #d6e1df;border-radius:14px;padding:20px;margin:20px 0}.scroll{overflow:auto}table{border-collapse:collapse;width:100%;min-width:800px;background:white}th,td{border-bottom:1px solid #d8e2e1;padding:12px;text-align:left;vertical-align:top}thead{background:#e4eeea}a{color:#086c76}small{color:#547079}ul{padding-left:22px}.filters{display:flex;flex-wrap:wrap;align-items:end;gap:12px;margin:16px 0}.filters label{display:grid;gap:4px;font-size:13px;font-weight:700}.filters input,.filters select{font:inherit;padding:8px;border:1px solid #aebfbc;border-radius:8px;background:#fff}.filters output{font-size:13px;color:#547079}</style></head><body><main><p><a href="/">← 返回海序查看器</a></p><h1>连桥与消防复核任务</h1><p class="lead">R8.3 概念模型审查资料。<span class="status">专业证据未齐 · 不可视作施工或投用结论</span></p><div class="card"><strong>现有检查的边界</strong><p>R8.2.8 对 22F、25F 两座约 30 m 连桥的模型碰撞和局部净空作过检查。R8.3 未改变桥体。支座、位移、防火分隔和全楼疏散尚无专业核算；连桥目前不计作必要疏散出口。</p><p>覆盖台账共 ${review.wholeBuildingFire.recordCount} 条楼层及连接层记录，消防设计人数已确认 ${review.wholeBuildingFire.knownFireDesignPopulations} 条，全层疏散已验证 ${review.wholeBuildingFire.fullyVerifiedEgressRecords} 条。A2 22F 仍缺完整活动平面。</p></div><h2>逐桥待核问题</h2><div class="scroll"><table><thead><tr><th>连桥</th><th>已有概念检查</th><th>结构缺口</th><th>消防缺口</th><th>关联提资</th></tr></thead><tbody>${rows}</tbody></table></div><h2>专业交付与关闭证据</h2><div class="scroll"><table><thead><tr><th>编号</th><th>责任方</th><th>需要提交</th><th>关闭依据</th><th>状态</th></tr></thead><tbody>${actions}</tbody></table></div><h2>逐层消防资料台账</h2><p>按楼层查找尚缺的设计人数和全层疏散验证。状态直接取自现有覆盖台账；“局部检查”不等于全层消防审查。</p><div class="filters"><label>楼层或用途<input id="fireSearch" type="search" placeholder="例如 a2f22、酒店"></label><label>范围<select id="fireTower"><option value="">全部</option><option value="A1">A1</option><option value="A2">A2</option><option value="LINK">连桥</option><option value="A1/公共">A1 / 公共</option></select></label><output id="fireCount" aria-live="polite">显示 ${review.floorFireCoverage.length} / ${review.floorFireCoverage.length} 条</output></div><div class="scroll"><table id="fireCoverage"><thead><tr><th>记录</th><th>用途</th><th>平面覆盖</th><th>消防设计人数</th><th>全层疏散</th></tr></thead><tbody>${coverageRows}</tbody></table></div><div class="card"><strong>阶段门槛：${escape(review.stageGate.status)}</strong><p>${escape(review.stageGate.reason)}</p><p>${escape(review.stageGate.reviewRule)}</p></div><small>数据来源：R8.2.8 桥廊研究、R8.2.14 楼层覆盖与专业提资台账。几何、消防、运营状态独立记录。</small></main><script>const rows=[...document.querySelectorAll('#fireCoverage tbody tr')],search=document.getElementById('fireSearch'),tower=document.getElementById('fireTower'),count=document.getElementById('fireCount');function filter(){const query=search.value.trim().toLocaleLowerCase(),scope=tower.value;let visible=0;for(const row of rows){row.hidden=!!((scope&&row.dataset.tower!==scope)||(query&&!row.textContent.toLocaleLowerCase().includes(query)));if(!row.hidden)visible++}count.textContent='显示 '+visible+' / '+rows.length+' 条'}search.addEventListener('input',filter);tower.addEventListener('change',filter);</script></body></html>\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const review = await createBridgeFireReview();
  const json = JSON.stringify(review,null,2)+'\n';
  const html = renderBridgeFireReview(review);
  const outputs = [['数据/R83/bridge-fire-review.json',json],['发布/bridge-fire-r83.html',html]];
  if (process.argv.includes('--check')) {
    for (const [name, expected] of outputs) requireFact((await fs.readFile(path.join(root,name),'utf8')) === expected, `${name} needs regeneration`);
  } else {
    for (const [name, content] of outputs) await fs.writeFile(path.join(root,name),content);
  }
  console.log(JSON.stringify({status:review.stageGate.status,bridges:review.bridges.length,fireRecords:review.wholeBuildingFire.recordCount,mode:process.argv.includes('--check')?'check':'build'}));
}
