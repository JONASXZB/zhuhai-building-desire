import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const sourceFiles = {
  options: '数据/R83/service-transport-options.json',
  tasks: '数据/R8214/logistics-tasks.json',
  lifts: '数据/R8214/lift-traffic.json',
  issues: '数据/R8214/issue-ledger.json',
  intake: '数据/R83/service-transport-intake.json',
};
const output = '发布/service-transport-r83.html';
const outputCsv = '发布/service-transport-r83-intake.csv';
const readJson = async name => JSON.parse(await fs.readFile(path.join(root, name), 'utf8'));
const requireFact = (condition, message) => { if (!condition) throw Error(message); };
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));

const taskNames = {
  FOOD_CLEAN: '洁净食材',
  CROCKERY_DIRTY: '脏餐具',
  LINEN_CLEAN: '洁净布草',
  LINEN_DIRTY: '污布草',
  WASTE: '垃圾',
  EQUIPMENT: '设备',
};

export async function createServiceTransportReview() {
  const [options, tasks, lifts, issues, intake] = await Promise.all(Object.values(sourceFiles).map(readJson));
  requireFact(options.version === 'R8.3' && options.issueId === 'P0-01', 'Unexpected service transport version or issue');
  requireFact(options.shaftSV1 === 'WITHDRAWN' && options.selectedOption === null && options.approved === false,
    'Service transport approval state changed; review before publishing');
  requireFact(issues.find(issue => issue.id === 'P0-01')?.status === 'OPEN_PROFESSIONAL_DEPENDENCY',
    'P0-01 changed; review before publishing');
  requireFact(lifts.grouping?.service === 'UNRESOLVED' && lifts.approved === false &&
    lifts.manufacturer?.ratedLoadKg === null && lifts.hotelPeakDemand === null && lifts.servicePeakDemand === null,
    'Lift evidence changed; review before publishing');
  requireFact(options.options.length === 2 && new Set(options.options.map(item => item.id)).size === 2 &&
    options.options.every(item => item.status === 'CANDIDATE_UNASSESSED' && item.blockingInputs.length > 0),
    'Option screening state changed; review before publishing');
  requireFact(tasks.length === 6 && options.routeClosure.length === tasks.length &&
    tasks.every(task => task.shaftSV1 === 'WITHDRAWN' && task.selectedLift === null &&
      task.verifiedWorldRoute === null && task.approval === false),
    'Source logistics task state changed; review before publishing');
  const closures = new Map(options.routeClosure.map(item => [item.taskId, item]));
  requireFact(closures.size === tasks.length && tasks.every(task => {
    const row = closures.get(task.id);
    return row && row.status === 'BLOCKED' && row.verticalCarrierChosen === false &&
      row.originToLiftVerified === false && row.liftToDestinationVerified === false &&
      row.cleanDirtyControlsApproved === false;
  }), 'Route closure state changed; review before publishing');
  requireFact(intake.version === options.version && intake.issueId === options.issueId &&
    intake.routeEvidenceFields.length === 6 && intake.tasks.length === tasks.length &&
    new Set(intake.tasks.map(item => item.taskId)).size === tasks.length &&
    tasks.every(task => intake.tasks.some(item => item.taskId === task.id && item.operatingInputs)),
    'Service transport intake does not match the six source tasks');
  const evidence = new Map(intake.tasks.map(item => [item.taskId, item]));
  return {
    version: options.version,
    shaftSV1: options.shaftSV1,
    selectedOption: options.selectedOption,
    options: options.options,
    tasks: tasks.map(task => ({...task, name: taskNames[task.id], closure: closures.get(task.id),
      operatingInputs: evidence.get(task.id).operatingInputs})),
    routeEvidenceFields: intake.routeEvidenceFields,
    liftGroups: lifts.grouping,
    liftEvidence: {
      manufacturer: lifts.manufacturer,
      hotelPeakDemand: lifts.hotelPeakDemand,
      servicePeakDemand: lifts.servicePeakDemand,
      actualWaitingTime: lifts.actualWaitingTime,
    },
    selectionGate: options.selectionGate,
    decisionStatus: options.decisionStatus,
  };
}

const csvCell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
export function renderServiceTransportIntakeCsv(review) {
  const headers = ['任务编号','任务','起点（功能描述）','暂存（功能描述）','终点（功能描述）','周转车类型',
    '运营需提供','车长 mm','车宽 mm','车高 mm','含货总重 kg','峰值批次与时段',
    '起点世界坐标/门位','候梯点世界坐标/门位','终点世界坐标/门位',
    '起点至候梯连续路线/最窄净宽/转弯','选定梯号/停站/载荷/轿厢与门净尺寸',
    '出梯至终点连续路线/最窄净宽/转弯','洁污分车分时/暂存/清消/交接',
    '建筑/结构/消防/电梯/运营核对人及证据链接','当前状态'];
  const rows = review.tasks.map(item => [item.id,item.name,item.origin,item.staging,item.destination,item.carrier,
    item.operatingInputs,'','','','','','','','','','','','','','BLOCKED / 待提资']);
  return '\ufeff' + [headers,...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

export function renderServiceTransportReview(review) {
  const optionCards = review.options.map((item, index) => `
    <article class="option">
      <div class="option-top"><span class="option-num">0${index + 1}</span><span class="badge">待核候选</span></div>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="option-id">${escapeHtml(item.id)}</p>
      <h4>缺少的关键资料</h4>
      <ul>${item.blockingInputs.map(input => `<li>${escapeHtml(input)}</li>`).join('')}</ul>
      <div class="reject"><strong>否决条件</strong><p>${escapeHtml(item.rejectionCondition)}</p></div>
    </article>`).join('');
  const taskRows = review.tasks.map(item => `<tr>
    <th scope="row"><span class="task-name">${escapeHtml(item.name)}</span><small>${escapeHtml(item.id)}</small></th>
    <td>${escapeHtml(item.origin)}<span class="arrow">→</span>${escapeHtml(item.staging)}<span class="arrow">→</span>${escapeHtml(item.destination)}</td>
    <td>${escapeHtml(item.carrier)}</td>
    <td>${escapeHtml(item.requiredCheck)}</td>
    <td><span class="badge">路线未闭环</span></td>
  </tr>`).join('');
  const routeCards = review.tasks.map(item => {
    const missing = [
      ['起点 → 候梯', item.closure.originToLiftVerified],
      ['垂直运输工具', item.closure.verticalCarrierChosen],
      ['出梯 → 终点', item.closure.liftToDestinationVerified],
      ['洁污与交接控制', item.closure.cleanDirtyControlsApproved],
    ];
    return `<details class="route-card"><summary><span>${escapeHtml(item.name)} <small>${escapeHtml(item.id)}</small></span><span class="badge">4 项待核</span></summary><div class="route-content"><p><strong>功能链：</strong>${escapeHtml(item.origin)} → ${escapeHtml(item.staging)} → ${escapeHtml(item.destination)}</p><ol class="route-steps">${missing.map(([name, verified]) => `<li><span>${escapeHtml(name)}</span><strong>${verified ? '有记录，仍需专业复核' : '缺证据'}</strong></li>`).join('')}</ol><p><strong>运营提资：</strong>${escapeHtml(item.operatingInputs)}</p><p><strong>路径提资：</strong>${escapeHtml(review.routeEvidenceFields.join('；'))}。</p></div></details>`;
  }).join('');
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="海序 R8.3 后勤运输替代方案与六类待核任务。">
  <title>海序 R8.3 · 后勤运输方案比选</title>
  <style>
    :root{color-scheme:light;--ink:#1c3239;--muted:#536a6f;--line:#d4e2e1;--teal:#0d6b73;--pale:#eef5f2;--warn:#7b430f}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.65 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f5f8f6;color:var(--ink)}
    a{color:var(--teal);text-decoration-thickness:1px;text-underline-offset:3px}a:focus-visible{outline:3px solid #127781;outline-offset:3px}
    .wrap{width:min(1160px,calc(100% - 40px));margin:0 auto}.topbar{padding:18px 0;border-bottom:1px solid var(--line);background:#fff}.topbar .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px}.brand{font-size:13px;font-weight:800;letter-spacing:.12em;color:#184a52}.back{font-size:14px}
    .hero{padding:66px 0 54px;background:linear-gradient(135deg,#e4f0ed,#f7faf7 65%);border-bottom:1px solid var(--line)}.eyebrow{font-size:13px;font-weight:800;letter-spacing:.14em;color:var(--teal);text-transform:uppercase}h1{font-size:clamp(32px,5vw,54px);line-height:1.15;letter-spacing:-.035em;margin:12px 0 20px}h2{font-size:clamp(24px,3.2vw,34px);line-height:1.25;margin:0 0 14px}h3{font-size:22px;line-height:1.25;margin:14px 0 4px}h4{font-size:14px;margin:22px 0 8px}.lead{max-width:760px;color:#334f55;font-size:18px}.callout{display:inline-block;background:#fff2de;border:1px solid #efd4af;color:var(--warn);border-radius:8px;padding:10px 14px;font-weight:800}.meta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.meta span{background:#fff;border:1px solid var(--line);padding:7px 12px;border-radius:6px;font-size:14px}
    main{padding:52px 0 78px}section+section{margin-top:62px}.section-intro{max-width:800px;color:var(--muted);margin:0 0 24px}.options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.option{background:#fff;border:1px solid var(--line);border-radius:12px;padding:26px;box-shadow:0 8px 30px #173c3c08}.option-top{display:flex;align-items:center;justify-content:space-between}.option-num{font-size:32px;font-weight:800;line-height:1;color:#9cb8b6}.option-id{font-size:12px;letter-spacing:.06em;color:var(--muted);margin:0}.option ul{margin:0;padding-left:20px}.option li+li{margin-top:8px}.reject{margin-top:24px;border-top:1px solid var(--line);padding-top:16px}.reject strong{font-size:14px}.reject p{margin:4px 0 0;color:var(--muted)}.badge{display:inline-block;background:#fff1dd;color:var(--warn);border:1px solid #eed5b0;border-radius:100px;padding:3px 10px;font-size:12px;font-weight:800;white-space:nowrap}
    .table-scroll{overflow:auto;border:1px solid var(--line);border-radius:12px;background:#fff}table{width:100%;min-width:900px;border-collapse:collapse}th,td{padding:14px 16px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}thead th{background:var(--pale);font-size:13px;white-space:nowrap}tbody tr:last-child th,tbody tr:last-child td{border-bottom:0}tbody th{min-width:140px}.task-name{display:block}.task-name+small{display:block;color:var(--muted);font-size:11px;font-weight:400}.arrow{margin:0 5px;color:var(--teal);font-weight:800}
    .gate{background:#eaf2ef;border-left:4px solid var(--teal);padding:24px 28px;border-radius:0 10px 10px 0}.gate p{margin:8px 0 0}.gate ul{margin:12px 0 0;padding-left:20px}.foot{padding:24px 0;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
    .download{display:inline-flex;align-items:center;margin:0 0 22px;padding:9px 15px;border:1px solid var(--teal);border-radius:7px;background:#fff;font-weight:750}.route-list{display:grid;gap:10px}.route-card{background:#fff;border:1px solid var(--line);border-radius:9px}.route-card summary{display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;padding:14px 17px;font-weight:750}.route-card summary small{font-size:11px;color:var(--muted);font-weight:400}.route-content{padding:0 17px 18px}.route-content p{margin:10px 0}.route-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0;padding:0;list-style:none}.route-steps li{padding:10px;background:#f4f7f5;border:1px solid var(--line);border-radius:6px;font-size:13px}.route-steps strong{display:block;color:var(--warn);font-size:12px}
    @media(max-width:750px){.hero{padding:42px 0}.options{grid-template-columns:1fr}.wrap{width:min(100% - 28px,1160px)}main{padding-top:36px}.option{padding:20px}section+section{margin-top:44px}.route-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
  </style>
</head>
<body>
  <header class="topbar"><div class="wrap"><span class="brand">HAI XU / R8.3</span><a class="back" href="/">返回大楼查看器 ↗</a></div></header>
  <div class="hero"><div class="wrap"><div class="eyebrow">P0-01 / SERVICE TRANSPORT</div><h1>后勤运输方案比选</h1><p class="lead">六类后勤任务已列清，但垂直运输工具和连续路线尚未确定。以下两项是需要建筑、结构、消防、电梯及运营共同核对的候选方案。</p><div class="callout">全部待核 · 尚无可投用方案</div><div class="meta"><span>SV1 已撤回</span><span>候选方案 ${review.options.length} 项，均未选定</span><span>运输任务 ${review.tasks.length} 类，均未闭环</span></div></div></div>
  <main class="wrap">
    <section aria-labelledby="options-title"><h2 id="options-title">两个候选方向</h2><p class="section-intro">两种方案都没有指定井道或电梯。先补齐可行性资料，再决定是否更新建筑模型与运营方式。</p><div class="options">${optionCards}</div></section>
    <section aria-labelledby="tasks-title"><h2 id="tasks-title">六类任务的路线缺口</h2><p class="section-intro">以下起点、暂存与终点是功能需求。每一类都还缺少已核对的“起点到电梯、电梯到终点”实际路径。</p><div class="table-scroll"><table><thead><tr><th>任务</th><th>功能链</th><th>周转方式</th><th>重点核对</th><th>当前状态</th></tr></thead><tbody>${taskRows}</tbody></table></div></section>
    <section aria-labelledby="evidence-title"><h2 id="evidence-title">逐段闭环与提资</h2><p class="section-intro">展开任务可逐项查看仍缺的路线证据。提资表保留已知功能描述，其余测量和专业结论字段留空，供后续核对。</p><a class="download" href="./service-transport-r83-intake.csv" download>下载六类任务提资表 CSV ↓</a><div class="route-list">${routeCards}</div></section>
    <section aria-labelledby="gate-title"><h2 id="gate-title">何时能选方案</h2><div class="gate"><strong>当前决策门槛：资料不足，保持未选定。</strong><p>${escapeHtml(review.selectionGate)}</p><ul><li>现有五梯为三部总部电梯、两部酒店电梯；服务梯用途仍未确定。</li><li>尚无厂商额定载荷、酒店和后勤峰值、实际等候时间，不能据办公室算术表判断货运余量。</li><li>食品、布草、垃圾和设备的车体、重量、批次、时段与洁污交接需要运营方确认。</li></ul></div></section>
  </main>
  <footer class="foot"><div class="wrap">来源：R8.2.14 后勤任务、电梯敏感性研究及问题台账；R8.3 候选方案数据。此页为概念方案审查资料，不代表工程、消防或运营批准。</div></footer>
</body>
</html>\n`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const review = await createServiceTransportReview();
  const html = renderServiceTransportReview(review);
  const csv = renderServiceTransportIntakeCsv(review);
  const outputPath = path.join(root, output);
  const csvPath = path.join(root, outputCsv);
  if (process.argv.includes('--check')) {
    requireFact((await fs.readFile(outputPath, 'utf8')) === html, `${output} needs regeneration`);
    requireFact((await fs.readFile(csvPath, 'utf8')) === csv, `${outputCsv} needs regeneration`);
  } else {
    await fs.writeFile(outputPath, html);
    await fs.writeFile(csvPath, csv);
  }
  console.log(JSON.stringify({mode:process.argv.includes('--check')?'check':'build', options:review.options.length,
    blockedTasks:review.tasks.length, shaftSV1:review.shaftSV1, selectedOption:review.selectedOption}));
}
