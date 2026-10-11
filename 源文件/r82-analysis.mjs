// Concept geometry and arithmetic only. Unknown engineering inputs remain null.
export const round = n => Math.round(n * 10000) / 10000;
export const overlap = (a,b,t=1e-5) => Math.min(a[2],b[2])-Math.max(a[0],b[0])>t && Math.min(a[3],b[3])-Math.max(a[1],b[1])>t;
export const itemRect = i => i.rect || [i.min[0],i.min[2],i.max[0],i.max[2]];
export const polygonArea = p => Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2);
export function segments(route,width=route.width){
 if(!Number.isFinite(width)||width<=0)throw Error('Explicit positive route width required');
 return route.points.slice(1).map((b,i)=>{const a=route.points[i];if(Math.abs(a[0]-b[0])>1e-5&&Math.abs(a[1]-b[1])>1e-5)throw Error('Only orthogonal clearance routes supported');return Math.abs(a[0]-b[0])<1e-5?[a[0]-width/2,Math.min(a[1],b[1]),a[0]+width/2,Math.max(a[1],b[1])]:[Math.min(a[0],b[0]),a[1]-width/2,Math.max(a[0],b[0]),a[1]+width/2]});
}
export function routeCollisions(route,obstacles){return obstacles.filter(o=>segments(route).some(r=>overlap(r,o.rect))).map(o=>o.id);}
export function lunchScenario(population,participation,seats=48,slotMinutes=24,windowMinutes=120){
 if(population<0||participation<0||participation>1||seats<=0||slotMinutes<=0)throw Error('Invalid scenario');
 const demand=Math.ceil(population*participation),slots=Math.floor(windowMinutes/slotMinutes),capacity=slots*seats,needed=Math.ceil(demand/seats);
 const allocations=slots?Array.from({length:slots},(_,i)=>Math.floor(demand/slots)+(i<demand%slots?1:0)):[];
 return {population,participation,demand,seats,slotMinutes,windowMinutes,slots,capacity,neededSlots:needed,requiredWindowMinutes:needed*slotMinutes,unserved:Math.max(0,demand-capacity),fits:demand<=capacity,allocations,assumptionOnly:true,kitchenThroughputVerified:false};
}
export function liftCases(population=520){return [3,2].flatMap(cars=>[90,120,150].map(rtt=>({cars,condition:cars===3?'three HQ cars':'one HQ car unavailable',assumedEffectivePersons:12,assumedRTTSeconds:rtt,handling5min:round(cars*12*300/rtt),idealDepartureIntervalSeconds:round(rtt/cars),assumedDemand5min:population*.15,arithmeticDemandCovered:cars*12*300/rtt>=population*.15,actualWaitingTimeSeconds:null,certified:false})));}
export function ringAudit(plan){
 const ring=plan.ring||[54,-10,74,10],core=[56,-8,72,8],widths=[core[0]-ring[0],core[1]-ring[1],ring[2]-core[2],ring[3]-core[3]];
 const route={id:'R82_RING_CHECK',width:1.8,points:[[55,-9],[73,-9],[73,9],[55,9],[55,-9]]};
 const obstacles=plan.items.map(i=>({id:i.id,rect:itemRect(i)}));
 for(const [i,c]of(plan.columns||[]).entries())obstacles.push({id:'column-'+i,rect:c.rect||[c[0]-.4,c[1]-.4,c[0]+.4,c[1]+.4]});
 return {floor:plan.id,designRingWidths:widths,checkedRouteWidth:1.8,collisions:routeCollisions(route,obstacles),route,scope:'plan furniture and column rectangles; excludes door force, smoke, fire ratings, exit capacity and measured dimensions'};
}
