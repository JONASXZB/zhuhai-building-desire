import fs from 'node:fs/promises';
import {drawingSummaryR828,renderInteriorPlanR828,retainBridgeDrawingR828} from './r828-plan-svg.mjs';

const root = import.meta.dirname + '/..';
const plans = JSON.parse(await fs.readFile(root + '/数据/R828/plans.json', 'utf8'));
const directories = [root + '/图纸/R828', root + '/发布/drawings/R828'];
for (const directory of directories) await fs.mkdir(directory, {recursive:true});
const records = [];
async function save(id, svg, summary) {
  if (!/^[a-z][a-z0-9-]*$/.test(id)) throw Error('Unsafe drawing ID: ' + id);
  for (const directory of directories) await fs.writeFile(directory + '/' + id + '.svg', svg);
  records.push({id, drawing:'图纸/R828/' + id + '.svg', ...summary});
}
for (const plan of plans) {
  if (plan.id.startsWith('link')) {
    const previous = await fs.readFile(root + '/发布/drawings/R827/' + plan.id + '.svg', 'utf8');
    await save(plan.id, retainBridgeDrawingR828(previous), {retainedFrom:'R8.2.7',bridgeGeometryChanged:false});
  } else {
    const summary = drawingSummaryR828(plan);
    await save(plan.id, renderInteriorPlanR828(plan), {updates:summary.updates.length,lightingGroups:summary.lighting.length,fixtureCount:summary.fixtureCount,drawnFixturePositions:summary.fixtures.length,routeCoverage:plan.interiorScope?.routeCoverage || (summary.hasDeclaredRoutes ? 'DECLARED_ROUTE_SEGMENTS_ONLY' : 'NO_DECLARED_ROUTE_DATA_GEOMETRY_ONLY'),fullBfsVerified:false});
  }
}
await save('p0-overview', retainBridgeDrawingR828(await fs.readFile(root + '/发布/drawings/R827/p0-overview.svg', 'utf8')), {retainedFrom:'R8.2.7',bridgeGeometryChanged:false});
const result = {version:'R8.2.8',plans:plans.length,drawings:records.length,officeFloorsUpdated:records.filter(record => record.updates > 0).length,furnitureUpdates:records.reduce((sum, record) => sum + (record.updates || 0), 0),lightingGroups:records.reduce((sum, record) => sum + (record.lightingGroups || 0), 0),fixtureCount:records.reduce((sum, record) => sum + (record.fixtureCount || 0), 0),shaftStatus:'WITHDRAWN',professionalApproval:false,records};
await fs.mkdir(root + '/验证/R828', {recursive:true});
await fs.writeFile(root + '/验证/R828/drawings.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({...result, records:undefined}));
