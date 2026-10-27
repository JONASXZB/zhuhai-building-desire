"""Source-bound coordination records. Missing professional inputs stay null/open."""
from pathlib import Path
import csv, hashlib, json, math
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'数据/R8214'
def read(p): return json.loads((ROOT/p).read_text())
def save(p,obj): (ROOT/p).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def table(p,rows):
    with (ROOT/p).open('w',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
def allocations(n,seats):
    slots=5
    return [n//slots+(i<n%slots) for i in range(slots)] if n<=seats*slots else None
def dining_case(population,seats):
    return dict(population=population,seats=seats,slots=5,slotMinutes=24,capacity=seats*5,
                unserved=max(0,population-seats*5),allocations=allocations(population,seats),
                fitsSeatsOnly=population<=seats*5,kitchenVerified=False,liftVerified=False)
def main():
    OUT.mkdir(exist_ok=True);(ROOT/'验证/R8214').mkdir(exist_ok=True)
    plans=read('数据/R8214/plans.json');build=read('数据/R8214/build.json')
    a2=sum(p.get('fixedWorkstations',0) for p in plans if p.get('tower')=='A2' and 5<=p.get('floor',0)<=20)
    hardware=sum(p.get('fixedWorkstations',0) for p in plans if p.get('tower')=='A1' and 13<=p.get('floor',0)<=15)
    if a2!=498: raise ValueError('Unexpected current A2 office inventory')
    # Fixed posts are a known baseline, never a fire-design maximum population.
    dining=dict(version='R8.2.14',status='SEATING_CAPACITY_IMPROVED_OPERATIONS_PENDING',
        populationSource='数据/R8214/plans.json#fixedWorkstations',a2OfficeFixedPosts=a2,
        a1HardwareFixedPosts=hardware,visitorsAndContractors=None,window='11:30–13:30',
        eatingMinutesAssumed=20,resetMinutesAssumed=4,physicalSeats=120,
        before=dining_case(a2,48),after=dining_case(a2,120),
        withHardware=dining_case(a2+hardware,120),
        mealsPerMinuteRequiredForHQ=round(a2/100,2),
        serviceBasis='Five assumed 20-minute eating periods; production/distribution must support about 5 meals/minute while serving, plus wash/reset. This is a requirement, not measured throughput.',
        bookingRule='120人/批为座位上限；默认按五批均衡分配；访客和A1员工按实际预约扣减，不重复计席。厨房/后勤/电梯通过运营试验前不得宣布全员午餐投用。',
        professionalApproval=False)
    save('数据/R8214/staff-dining.json',dining)
    demand=math.ceil(a2*.15)
    lifts=dict(version='R8.2.14',population=a2,demand5minAssumed=demand,demandRatioAssumed=.15,
        grouping=read('数据/R82/lift-traffic.json')['grouping'],manufacturer=read('数据/R82/lift-traffic.json')['manufacturer'],
        hotelPeakDemand=None,servicePeakDemand=None,actualWaitingTime=None,approved=False,cases=[])
    for cars in (3,2):
        for rtt in (90,120,150):
            capacity=cars*12*300/rtt
            lifts['cases'].append(dict(cars=cars,effectivePersonsAssumed=12,rttSecondsAssumed=rtt,
                nominalHandling5min=capacity,officeDemand5min=demand,shortfall=max(0,demand-capacity),
                arithmeticCovered=capacity>=demand,hotelAndServiceIncluded=False,waitingTimeVerified=False))
    lifts['controlProposal']='三总部/两酒店权限暂不变，不借调酒店梯作已批准货梯；预约分散出发，停一梯时重新限流。48人/5分钟仅是最慢假设下两梯名义能力，不是安全投用或实际排队承诺。'
    save('数据/R8214/lift-traffic.json',lifts)
    # Reconcile the original floor index against current active plans. No guessed missing rooms.
    original=list(csv.DictReader((ROOT/'docs/楼层索引_R8213历史.csv').open()))
    by_id={p['id']:p for p in plans};seen=set();coverage=[]
    for row in original:
        ident=row['master_view'];p=by_id.get(ident);seen.add(ident)
        coverage.append(coverage_row(ident,p,row,build))
    for ident,p in by_id.items():
        if ident not in seen: coverage.append(coverage_row(ident,p,{},build))
    table('数据/R8214/floor-coverage.csv',coverage)
    table('docs/楼层索引.csv',coverage)
    save('数据/R8214/floor-coverage.json',coverage)
    wc=[]
    for p in plans:
        if p.get('tower')!='A2': continue
        f=p['floor'];covered=bool(p.get('publicToilets'))
        wc.append(dict(floorId=p['id'],floor=f,knownFixedPosts=p.get('fixedWorkstations'),
            designPeakPopulation=None,maleWCModel=1 if covered else None,maleUrinalsModel=1 if covered else None,
            femaleWCModel=2 if covered else None,newIndependentAccessibleModel=1 if f==1 and covered else 0,
            requiredMaleWC=None,requiredFemaleWC=None,requiredAccessible=None,
            status='CAPACITY_AND_ACCESSIBILITY_REVIEW_REQUIRED' if covered else 'UNASSESSED',
            note='现有预留及简化资源不计为已完善配置；模型数量不是规范核定数量。'))
    save('数据/R8214/toilet-capacity.json',wc);table('数据/R8214/toilet-capacity.csv',wc)
    # Route tasks: endpoints express the operational requirement, not fabricated coordinates.
    tasks=[
        ('FOOD_CLEAN','地下收货/验收','冷藏干货储存','2F厨房/4F备餐','洁净密闭周转车','食品供应与温控、受控客货交叉、井道前室'),
        ('CROCKERY_DIRTY','2F/4F回收点','脏餐具暂存','洗消/垃圾外运','污物密闭车','不得与洁净出餐同批运输；核对回收门外共享空间'),
        ('LINEN_CLEAN','地下布草接收','洁净布草储存','26—29F工作间','洁净布草车','酒店服务梯/替代方案、每层工作间与门宽'),
        ('LINEN_DIRTY','26—29F回收','污布草暂存','地下外运','污布草密闭车','与洁净布草分车分时、清消与暂存'),
        ('WASTE','厨房/客房分类收集','各层密闭暂存','地下垃圾交接','垃圾密闭车','异味排风、消防分隔、外运时段'),
        ('EQUIPMENT','地下收货','设备暂存','办公/硬件实验室','设备搬运车','最大包装尺寸/重量、转弯、门净宽和楼板荷载')]
    logistics=[dict(id=i,origin=a,staging=b,destination=c,carrier=d,requiredCheck=e,
        selectedLift=None,verifiedWorldRoute=None,status='BLOCKED_SERVICE_TRANSPORT_NOT_SELECTED',
        shaftSV1='WITHDRAWN',approval=False) for i,a,b,c,d,e in tasks]
    save('数据/R8214/logistics-tasks.json',logistics);table('数据/R8214/logistics-tasks.csv',logistics)
    inputs=[
        ('STR-01','结构','22F/25F桥廊','恒载/活载、支座反力、锚固、水平约束、防落梁','结构计算书及支座选型'),
        ('STR-02','结构','两塔/全部桥廊','风/温度/地震下相对位移、缝宽、沉降、舒适度','位移包络及节点图；10mm示意值不得直接施工'),
        ('FIR-01','消防','全楼','逐层用途/峰值人数、出口能力、距离、防火分区、避难和排烟','完整逐层消防设计；桥廊不计必要出口'),
        ('ARC-01','建筑','A2 22F/23F/24F','完整墙/门/柱/家具/机电平面与世界坐标','三层逐层提供可核对的活动平面'),
        ('ARC-02','建筑/无障碍','全楼公厕','人数/性别比例/用途及逐层无障碍设施与到达路线','洁具与无障碍配置核算，不默认仅1F充分'),
        ('LFT-01','电梯/运营','A2五梯及后勤','厂商参数、办公/酒店/货运峰值和停梯工况','交通仿真、等候指标、服务梯替代方案与前室'),
        ('KIT-01','餐饮/机电','2F/4F','食品流程、约5餐/分钟配餐、洗消复位、排烟补风隔油','实际运营试验及洁污完整路线'),
        ('MEP-01','机电','办公/酒店/厨房/厕所','新风/冷负荷/竖向管线、排水坡度、防水、电力','机电系统图与综合吊顶协调'),
        ('INT-01','室内/声学','办公和20F','照度眩光、声学、隔墙顶部封堵、喷淋配合','性能计算及实际产品参数'),
        ('ART-01','结构/室内','20F艺术品','实物重量、锚固、柜体防倾倒、材料','安装节点与承载复核')]
    requests=[dict(id=i,discipline=d,scope=s,requiredInputs=r,acceptance=a,status='AWAITING_SPECIALIST',value=None,approvedBy=None,approvalReference=None) for i,d,s,r,a in inputs]
    save('数据/R8214/professional-requests.json',requests);table('数据/R8214/professional-requests.csv',requests)
    issues=[
        ('P0-01','后勤运输','P0','OPEN_PROFESSIONAL_DEPENDENCY','六类后勤任务已建立，SV1保持撤回，尚无获批运输替代','LFT-01/KIT-01'),
        ('P0-02','桥廊支承与位移','P0','OPEN_PROFESSIONAL_DEPENDENCY','沿用原几何，新增反力/水平约束/位移/防火提资，不伪造支座计算','STR-01/STR-02'),
        ('P0-03','全楼消防疏散','P0','OPEN_PROFESSIONAL_DEPENDENCY','逐层覆盖与待核要求可追溯；仅新增4F局部通道验证','FIR-01'),
        ('P0-04','22—24F缺完整平面','P0','OPEN_MISSING_SOURCE','逐层UNASSESSED并列出缺失字段，未捏造房间与疏散路径','ARC-01'),
        ('P1-01','卫生间容量与无障碍','P1','OPEN_PROFESSIONAL_DEPENDENCY','已建立各层人数/现有/应配对账表，应配值待专业核定','ARC-02'),
        ('P1-02','员工餐厅座位','P1','MODEL_FIX_VALIDATED_OPERATIONS_PENDING','48→120实际座位；498人五批座位可排入，厨房电梯投用条件未通过','KIT-01/LFT-01'),
        ('P1-03','电梯高峰','P1','OPEN_PROFESSIONAL_DEPENDENCY','改用498人基数重算6工况；三梯150秒不足3人/5分钟，停一梯最慢不足27人','LFT-01'),
        ('P1-04','餐饮洁污与室内性能','P1','OPEN_PROFESSIONAL_DEPENDENCY','厨房/机电/照明/声学及艺术锚固逐项提资，现有构件保留','KIT-01/MEP-01/INT-01/ART-01'),
        ('P2-01','版本与资料一致性','P2','IMPLEMENTED','R8214当前入口、逐层索引、源SHA、修改与验证记录，独立分支和独立Drive归档','RELEASE')]
    ledger=[dict(id=i,title=t,priority=p,status=s,action=a,acceptanceReference=r) for i,t,p,s,a,r in issues]
    save('数据/R8214/issue-ledger.json',ledger);table('数据/R8214/issue-ledger.csv',ledger)
    provenance={p:hashlib.sha256((ROOT/p).read_bytes()).hexdigest() for p in ['数据/R8213/plans.json','数据/R8213/build.json','数据/R8214/plans.json','数据/R8214/build.json','数据/R82/lift-traffic.json','数据/R82/staff-dining.json','数据/R8213/bridge-study.json']}
    report=dict(version='R8.2.14',modelSHA=build['wholeSHA'],a2FixedPosts=a2,a1HardwareFixedPosts=hardware,
        dining=dining,lifts=lifts,floors=coverage,issues=ledger,professionalRequests=requests,
        sourceHashes=provenance,engineeringApproved=False,allIssuesResolved=False)
    save('数据/R8214/coordination.json',report)
    print(json.dumps(dict(version=report['version'],fixedPosts=a2,hardware=hardware,floors=len(coverage),issues=len(issues),allIssuesResolved=False)))
def coverage_row(ident,p,old,build):
    missing=ident in ('a2f22','a2f23','a2f24');partial=ident in ('a2b1','a2b2','a2f30')
    status='UNASSESSED_MISSING_FULL_PLAN' if missing else 'PARTIAL_CORE_ONLY' if partial else 'PLAN_AVAILABLE_LOCAL_CHECKS_ONLY' if p and p.get('polygon') else 'LEGACY_NO_CURRENT_FULL_PLAN'
    name=p.get('name') if p else None
    return dict(id=ident,master_view=ident,source='R8214 active plans reconciled with retained legacy index',tower=p.get('tower') if p else old.get('tower'),floor=p.get('floor') if p else old.get('floor'),
        elevation_m=p.get('elevation') if p else old.get('elevation_m'),area_m2=p.get('area') if p else old.get('area_m2'),
        program=(name[0] if isinstance(name,list) else name) or old.get('program'),
        current_data='数据/R8214/plans.json' if p else old.get('current_data'),
        model_asset=build['assetUpdates'].get(ident),coverage=status,known_fixed_posts=p.get('fixedWorkstations') if p else None,
        fire_design_population=None,full_egress_verified=False,full_accessibility_verified=False,
        note='缺失字段不得以外框模型/历史专项或局部通过数替代')
if __name__=='__main__':main()
