from pathlib import Path
from html import escape
import json
ROOT=Path(__file__).resolve().parents[1]
def main():
    report=json.loads((ROOT/'数据/R8214/coordination.json').read_text())
    dining=report['dining'];lifts=report['lifts']
    out=['# 海序 R8.2.14 更新与问题处理记录','',
    '2026-10-26。基于 R8.2.13 / commit 685252f66062b141a072c5a371927974d05f4fed。独立分支 `codex/r8214-building-coordination`。',
    '', '## 本轮实际完成', '',
    'A2 4F原8组六人餐桌调整为30张四人桌、120张真实餐椅，48→120席。仅原餐桌组解除当前引用，历史节点、网格、材质与二进制保留。厨房、员工客厅、咖啡、创意、放松区、公共卫生间、墙柱与核心筒不改；其他49条平面及A2 20F艺术品保留。',
    '', '四条新增局部通道按1.20m宽、2.20m高检查至公共环廊；每桌椅后增加0.50m操作范围。家具底部对齐原+45mm地面饰层。上述尺寸是本轮概念检查条件，不是全层疏散、轮椅到每席或消防认证。',
    '', '另建立78条楼层/连接层覆盖记录、逐层公厕容量待核表、六类后勤任务、六个电梯敏感性工况、10项专业提资及9项问题台账。原楼层索引有滞后，本版用活动数据生成新索引，旧索引另存保留。',
    '', '## 餐厅容量与投用条件','',
    '| 情景 | 人数 | 五批座位容量 | 分批人数 | 结论 |','|---|---:|---:|---|---|']
    for label,key in [('改前：总部全员','before'),('改后：总部全员','after'),('改后：总部＋A1硬件','withHardware')]:
        c=dining[key];out.append(f"|{label}|{c['population']}|{c['capacity']}|{c['allocations'] or '原容量无法排入'}|{'座位算术可排入；运营待验证' if c['fitsSeatsOnly'] else '座位不足'}|")
    out += ['', '假设11:30—13:30五批，每批20分钟用餐、4分钟复位。498为总部固定岗位；48为A1硬件固定岗位，均不是消防设计峰值人数。访客、承包商及其他租户按实际预约追加，不默认已计入。',
    '', '总部方案需在100分钟实际配餐窗口内提供498餐，约5餐/分钟；同时验证洗消、清洁复位、排队、楼层到达及返程。若含硬件人员，按546餐重新核定生产负荷。厨房轻餐备餐用途未改，不能仅靠加座位宣称全员供餐。',
    '', '运营试验：先测实际厨房/洗消节拍，再试单批、连续两批，最后完整五批；记录出餐时间、候餐峰值、餐厅门口/电梯厅队列、延迟、洁污交叉与回收量，出现通道占用或温控/清洁问题即降低预约数。实际投用须有运营及相关专业签认。',
    '', '## 电梯：更新人数后仍有不足工况','',
    '|总部梯数|假设往返秒|名义人/5分钟|假设需求|缺口|','|---:|---:|---:|---:|---:|']
    for c in lifts['cases']:out.append(f"|{c['cars']}|{c['rttSecondsAssumed']}|{c['nominalHandling5min']:g}|{c['officeDemand5min']}|{c['shortfall']:g}|")
    out += ['', '需求为ceil(498×15%)=75人/5分钟；有效12人/梯、90/120/150秒往返均为敏感性假设。名义能力不含酒店、货运及实际等候/停站影响，不能当作运力认证。保留三总部＋两酒店权限；不擅自把酒店梯认定为货梯。错峰/预约限流只是待实测控制措施，不能抵消服务运输缺口。',
    '', '## 后勤运输与洁污整改方案','',
    '维持SV1撤回，不恢复旧蓝色贯通货梯。六类任务分别记录食品、脏餐具、洁净布草、污布草、垃圾和设备的起点/暂存/终点及车辆要求。下列路线为功能任务图，尚无获批电梯及已验证世界坐标路线。',
    '', '1. 地下验收→冷藏/干货储存→2F厨房/4F备餐：食品密闭配送与温控。',
    '2. 餐厅回收→污碟暂存→洗消/垃圾交接：不与洁净食物同批运输。',
    '3. 洁净布草→洁净储存→26—29F工作间；污布草另车、另批次返回。',
    '4. 各层分类垃圾→密闭暂存→地下交接；设备收货→暂存→办公/硬件层，核对重量和转弯。',
    '', '替代方案比选：优先论证不侵占客房和结构的专用服务运输位置；若考虑利用既有梯分时服务，须确认梯种、门宽、载荷、权限、酒店峰值、卫生清消与消防条件。没有这些输入，不选择井道坐标，也不把密闭车/分时建议写成已实现独立后勤。2F原两个出餐/回收门保留，外侧共享空间及垂直运输仍待闭环。',
    '', '## 桥廊、消防与缺失楼层','',
    '22F/25F约30m桥廊沿用现有概念桁架。提交结构专业的关键问题：竖向支座反力与承载、两端滑动时的水平约束体系、防落梁、风/地震/温度差异位移、锚固、楼板接口、防火/防水。10mm是历史示意缝，不能当计算值；不凭经验改成另一数值。其他桥廊不借用这两处检查结果。',
    '', '消防：按每层最大同时使用人数核算楼梯/出口能力、疏散距离、分区、避难、桥廊两端分隔/闭合与排烟；固定工位与局部通道检查不替代该计算。当前桥廊不计必要疏散出口。',
    '', 'A2 22F、23F、24F逐层保持UNASSESSED。需补墙柱/门窗/家具/核心筒/机电及用途人数、标高与世界坐标，资料齐备后做冲突、通行和专业核对。B2/B1/30F部分核心筒资料不标为完整平面；A1未纳入活动平面的楼层也不默认已检查。',
    '', '## 卫生间、机电与室内性能','',
    '公厕待核表逐层列实际已有模型配置与已知固定岗位；设计峰值人数、所需洁具及无障碍数量留空待核。1F本轮之前新建的独立无障碍厕所保留，其余预留不算已完成配置，不把59间总数当逐层合规依据。先专业核定人数和标准，再决定是否扩建，避免无依据复制厕所。',
    '', '机电/室内提资包括厨房排油烟与补风隔油、厕所排水/防水/排风、办公新风冷负荷与配电、灯具光度及眩光、混响/隔声、隔墙顶部封堵、吊顶喷淋协调。艺术品需提供实物重量、锚固与柜体防倾倒节点。当前没有相应计算结论。',
    '', '## 问题状态（不以登记代替解决）','',
    '|编号|问题|优先级|当前状态|本轮动作|','|---|---|---|---|---|']
    for i in report['issues']:out.append('|'+ '|'.join(i[k] for k in ['id','title','priority','status','action'])+'|')
    out += ['', '## 专业输入与关闭条件','', '|编号|责任专业|范围|必须取得的关闭证据|','|---|---|---|---|']
    for r in report['professionalRequests']:out.append('|'+ '|'.join(r[k] for k in ['id','discipline','scope','acceptance'])+'|')
    out += ['', '## 验证与复建','',
    '`npm run build:local` → `npm run validate:local` → `npm run integrate` → `npm run draw` → `npm run build:coordination` → `npm run build:web` → `npm run build:offline`。纯界面改动只build:web/offline。',
    '', '本轮几何检查：局部144项、发布147项；实际运行及浏览器结果以验证/R8214对应JSON为准。历史报告与本轮新运行结果分别记录。',
    '', f"当前整模SHA-256：`{report['modelSHA']}`。sourceHashes保存在数据/R8214/coordination.json。",
    '', '交付：源码/数据/平面/查看器/本轮检查记录置于R8214独立分支；Drive以独立R8.2.14文件夹保存更新报告及交付包，保留目标目录原内容与权限。GitHub、CI、Vercel和Drive状态分别读回；未核验的状态不写已完成。',
    '', '**本版完成餐厅座位模型改进及工程协调资料，仍有专业和缺失源资料依赖；不宣称整栋问题全部解决或已具备施工/运营条件。**','']
    md='\n'.join(out);(ROOT/'R8.2.14_修改与问题处理记录.md').write_text(md)
    # A standalone readable artifact; all data is embedded, including the current metric plan.
    parts=[]
    for line in out:
        if line.startswith('# '):parts.append('<h1>'+escape(line[2:])+'</h1>')
        elif line.startswith('## '):parts.append('<h2>'+escape(line[3:])+'</h2>')
        elif line.startswith('|---'):continue
        elif line.startswith('|'):
            if not parts or not parts[-1].endswith('</table>'):parts.append('<table>')
            row='<tr>'+''.join('<td>'+escape(c)+'</td>' for c in line.strip('|').split('|'))+'</tr>'
            if parts[-1].endswith('</table>'):parts[-1]=parts[-1][:-8]+row+'</table>'
            else:parts[-1]+=row+'</table>'
        elif line.strip():parts.append('<p>'+escape(line)+'</p>')
    svg=(ROOT/'图纸/R8214/a2f4.svg').read_text()
    html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>海序 R8.2.14 更新与问题处理记录</title><style>body{max-width:1200px;margin:40px auto;padding:0 24px;font-family:"Noto Sans CJK SC",Arial,sans-serif;color:#263c33;background:#faf9f5;line-height:1.85}h1{font-size:30px}h2{margin-top:42px;font-size:22px}table{border-collapse:collapse;width:100%;font-size:13px;display:block;overflow:auto}td{border:1px solid #ccd5cc;padding:9px;min-width:65px}tr:first-child{background:#e7eee5;font-weight:bold}svg{max-width:100%;height:auto}p{overflow-wrap:anywhere}@media print{body{margin:0;max-width:none;font-size:10pt}h2{break-after:avoid}tr{break-inside:avoid}table{font-size:8pt;display:table}svg{break-inside:avoid}@page{size:A4 landscape;margin:14mm}</style><body>'+''.join(parts)+'<h2>最终米制平面</h2>'+svg+'</body></html>'
    (ROOT/'发布/coordination-r8214.html').write_text(html)
    (ROOT/'图纸/R8214/更新与问题处理记录.html').write_text(html)
    print(json.dumps(dict(report='R8.2.14_修改与问题处理记录.md',html='发布/coordination-r8214.html',allIssuesResolved=False)))
if __name__=='__main__':main()
