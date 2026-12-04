import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {readGLB, compactGLB, writeGLB} from './glb-compact.mjs';

const root = import.meta.dirname + '/..';
const get = async p => JSON.parse(await fs.readFile(root + '/' + p, 'utf8'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const skipCompact = process.argv.includes('--no-compact');

const patch = await get('数据/R8214/patch.json');
const gate = await get('验证/R8214/local-geometry.json');
const rawBytes = await fs.readFile(root + '/模型/R8214/patch-preview.glb');
const previous = await get('数据/R8213/build.json');

if (!gate.passed || gate.validatedWholeSHA !== sha(rawBytes)) {
  throw Error('Exact accepted local model required');
}

const asset = async b => {
  const url = '/assets/' + sha(b) + '.glb';
  await fs.writeFile(root + '/发布' + url, b);
  return url;
};

const rawFloorBytes = await fs.readFile(root + '/模型/R8214/a2f4.glb');
let wholeBytes = rawBytes;
let floorBytes = rawFloorBytes;
let compactionStats = null;

if (!skipCompact) {
  const wholePart = await readGLB(root + '/模型/R8214/patch-preview.glb');
  const wholeCompact = compactGLB(wholePart, {deduplicate: true});
  wholeBytes = await writeGLB(root + '/模型/R8214/patch-preview-compacted.glb', wholeCompact.j, wholeCompact.bin);

  const floorPart = await readGLB(root + '/模型/R8214/a2f4.glb');
  const floorCompact = compactGLB(floorPart, {deduplicate: true});
  floorBytes = await writeGLB(root + '/模型/R8214/a2f4-compacted.glb', floorCompact.j, floorCompact.bin);
  compactionStats = {whole: wholeCompact.stats, a2f4: floorCompact.stats};
}

const whole = await asset(wholeBytes);
const floor = await asset(floorBytes);
const wholeCompressedSource = '数据/R8214/whole-source.glb.gz';
await fs.writeFile(root + '/' + wholeCompressedSource, gzipSync(wholeBytes, {level: 6}));

const build = {
  ...patch,
  whole,
  wholeSHA: sha(wholeBytes),
  modelVersion: 'R8.2.14',
  wholeCompressedSource,
  assetUpdates: {...previous.assetUpdates, a2f4: floor},
  updatedFloors: 1,
  overviewRootNames: previous.overviewRootNames,
  shaftStatus: 'WITHDRAWN',
  ...(compactionStats
    ? {
        previousUncompactedWholeSHA: sha(rawBytes),
        previousUncompactedA2f4SHA: sha(rawFloorBytes),
        compacted: {tool: '源文件/glb-compact.mjs', losslessActiveScene: true, deduplicated: true},
      }
    : {}),
};

await fs.writeFile(root + '/数据/R8214/build.json', JSON.stringify(build, null, 2) + '\n');
const line = '发布' + whole;
if (!(await fs.readFile(root + '/.gitignore', 'utf8')).includes(line)) {
  await fs.appendFile(root + '/.gitignore', '\n' + line + '\n');
}
console.log(JSON.stringify({version: build.version, whole, floor, compacted: !skipCompact, compactionStats}));
