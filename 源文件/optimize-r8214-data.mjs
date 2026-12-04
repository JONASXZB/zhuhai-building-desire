import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

/**
 * Strip dead shadowed historical globals (R826..R8213) and deduplicate
 * R824_DATA.plans against R8214_DATA.plans without changing any runtime
 * value on window.
 */
export function optimizeDataJsText(rawText, assetOverrides = null) {
  const ctx = {window: {}};
  vm.runInNewContext(rawText, ctx, {timeout: 15000});
  const w = ctx.window;

  const lines = [];
  const emit = (name, val) => {
    lines.push(`window.${name}=${JSON.stringify(val)};`);
  };

  // Emit active non-shadowed baseline datasets in original load order.
  const keepDirect = [
    'ASSETS',
    'PARKING_PLAN',
    'PARKING_PATHS',
    'INNOVATION_PLAN',
    'WELLNESS_PLAN',
    'CLIENT7_PLAN',
    'RESEARCH8_PLAN',
    'CONFERENCE_PLAN',
    'RESTAURANT_PLAN',
    'R6_PLAN',
    'OFFICE_PLANS',
    'PUBLIC_WC_PLANS',
    'CORE_R68_PLAN',
    'R7_DATA',
    'CAMPUS_PLAN',
    'CAMPUS_SPECIAL',
    'R72_DATA',
    'A2_PARKING_PLAN',
    'R75_DATA',
    'R76_DATA',
    'R77_DATA',
    'R78_DATA',
    'R79_DATA',
    'R80_DATA',
    'R81_DATA',
    'R82_DATA',
    'R821_DATA',
    'R822_DATA',
    'R823_DATA',
  ];

  // Apply optional compacted GLB asset overrides before serializing.
  if (assetOverrides) {
    if (assetOverrides.whole && w.ASSETS) {
      w.ASSETS['whole.glb'] = assetOverrides.whole;
    }
    if (w.R8214_DATA) {
      if (assetOverrides.whole) {
        w.R8214_DATA.whole = assetOverrides.whole;
        if (w.R8214_DATA.coordination) w.R8214_DATA.coordination.modelSHA = assetOverrides.wholeSHA;
      }
      if (assetOverrides.wholeSHA) w.R8214_DATA.wholeSHA = assetOverrides.wholeSHA;
      if (assetOverrides.a2f4 && w.R8214_DATA.assets) {
        const oldA2f4 = w.R8214_DATA.assets.a2f4;
        w.R8214_DATA.assets.a2f4 = assetOverrides.a2f4;
        if (oldA2f4 && oldA2f4 !== assetOverrides.a2f4 && w.R8214_DATA.coordination) {
          w.R8214_DATA.coordination = JSON.parse(
            JSON.stringify(w.R8214_DATA.coordination).replaceAll(oldA2f4, assetOverrides.a2f4)
          );
        }
      }
    }
  }

  for (const key of keepDirect) {
    if (key in w) emit(key, w[key]);
  }

  // Deduplicate R824_DATA.plans entries that are identical references to R8214_DATA.plans.
  if (w.R824_DATA && w.R8214_DATA?.plans) {
    const byId = new Map(w.R8214_DATA.plans.map(p => [p.id, p]));
    const planRefs = w.R824_DATA.plans.map(p => (byId.get(p.id) ? p.id : p));
    const stub = {...w.R824_DATA, plans: []};
    emit('R824_DATA', stub);
    emit('R8214_DATA', w.R8214_DATA);
    lines.push(
      `window.R824_DATA.plans=${JSON.stringify(planRefs)}.map(x=>typeof x==='string'?window.R8214_DATA.plans.find(q=>q.id===x):x);`
    );
  } else {
    if ('R824_DATA' in w) emit('R824_DATA', w.R824_DATA);
    if ('R8214_DATA' in w) emit('R8214_DATA', w.R8214_DATA);
  }

  // Preserve exact legacy null/metadata/alias bindings without re-parsing dead megabytes.
  lines.push('window.R826_DATA=null;');
  lines.push('window.R827_DATA=null;');
  if ('R829_DATA' in w) emit('R829_DATA', w.R829_DATA);
  if ('R8210_DATA' in w) emit('R8210_DATA', w.R8210_DATA);
  lines.push(
    'window.R8213_DATA=window.R8214_DATA;window.R8212_DATA=window.R8214_DATA;window.R8211_DATA=window.R8214_DATA;window.R828_DATA=window.R8214_DATA;'
  );

  const optimizedText = lines.join('\n') + '\n';
  return {optimizedText, originalWindow: w};
}

export function verifyWindowEquivalence(origText, optText, expectedDiffKeys = new Set()) {
  const c1 = {window: {}};
  const c2 = {window: {}};
  vm.runInNewContext(origText, c1, {timeout: 15000});
  vm.runInNewContext(optText, c2, {timeout: 15000});

  const k1 = Object.keys(c1.window).sort();
  const k2 = Object.keys(c2.window).sort();
  assert.deepEqual(k2, k1, 'Window global keys changed');

  for (const k of k1) {
    if (expectedDiffKeys.has(k)) continue;
    assert.deepEqual(structuredClone(c2.window[k]), structuredClone(c1.window[k]), `Mismatch in window.${k}`);
  }
  assert.equal(c2.window.R828_DATA, c2.window.R8214_DATA);
  assert.equal(c2.window.R8211_DATA, c2.window.R8214_DATA);
  assert.equal(c2.window.R8212_DATA, c2.window.R8214_DATA);
  assert.equal(c2.window.R8213_DATA, c2.window.R8214_DATA);
  assert.equal(c2.window.R826_DATA, null);
  assert.equal(c2.window.R827_DATA, null);
  return {keysVerified: k1.length, origBytes: Buffer.byteLength(origText), optBytes: Buffer.byteLength(optText)};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = path.resolve(import.meta.dirname, '..');
  const origArgIdx = process.argv.indexOf('--orig');
  const dataPath = path.join(root, '发布/data.js');
  const origPath = origArgIdx >= 0 && process.argv[origArgIdx + 1] ? path.resolve(process.argv[origArgIdx + 1]) : dataPath;
  const origText = await fs.readFile(origPath, 'utf8');

  // Step 1: Verify pure lossless equivalence before applying compacted GLB overrides.
  const {optimizedText: losslessText} = optimizeDataJsText(origText, null);
  const losslessAudit = verifyWindowEquivalence(origText, losslessText);

  // Step 2: Apply compacted GLB asset pointers from 数据/R8214/build.json if present.
  const build = JSON.parse(await fs.readFile(path.join(root, '数据/R8214/build.json'), 'utf8'));
  const {optimizedText: finalText} = optimizeDataJsText(origText, {
    whole: build.whole,
    wholeSHA: build.wholeSHA,
    a2f4: build.assetUpdates?.a2f4,
  });
  const finalAudit = verifyWindowEquivalence(origText, finalText, new Set(['ASSETS', 'R828_DATA', 'R8211_DATA', 'R8212_DATA', 'R8213_DATA', 'R8214_DATA']));
  await fs.writeFile(dataPath, finalText);

  // Also deduplicate/clean special-data aliases and update all a2f4/whole asset pointers.
  const spPath = path.join(root, '发布/special/r8214-special-data.js');
  const spCtx = {window: {}};
  vm.runInNewContext(await fs.readFile(spPath, 'utf8'), spCtx);
  const spData = spCtx.window.R8214_DATA;
  spData.whole = build.whole;
  spData.wholeSHA = build.wholeSHA;
  if (spData.coordination) spData.coordination.modelSHA = build.wholeSHA;
  const diningAsset = build.assetUpdates?.a2f4;
  if (diningAsset) {
    if (spData.assets) spData.assets.a2f4 = diningAsset;
    const diningFloor = spData.coordination?.floors?.find(row => row.master_view === 'a2f4');
    if (diningFloor) diningFloor.model_asset = diningAsset;
  }
  await fs.writeFile(
    spPath,
    `window.R8214_DATA=${JSON.stringify(spData)};window.R8213_DATA=window.R8214_DATA;window.R8212_DATA=window.R8214_DATA;window.R8211_DATA=window.R8214_DATA;window.R828_DATA=window.R8214_DATA;\n`
  );

  const report = {
    losslessEquivalence: {
      ...losslessAudit,
      reductionPct: Number(((1 - losslessAudit.optBytes / losslessAudit.origBytes) * 100).toFixed(2)),
    },
    finalPublished: {
      ...finalAudit,
      reductionPct: Number(((1 - finalAudit.optBytes / finalAudit.origBytes) * 100).toFixed(2)),
      wholeSHA: build.wholeSHA,
      a2f4Asset: build.assetUpdates?.a2f4,
    },
  };
  await fs.mkdir(path.join(root, '验证/R8214'), {recursive: true});
  await fs.writeFile(path.join(root, '验证/R8214/data-js-audit.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
}
