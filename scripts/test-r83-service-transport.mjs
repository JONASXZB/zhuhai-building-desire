import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createServiceTransportReview, renderServiceTransportReview,
  renderServiceTransportIntakeCsv} from './build-r83-service-transport.mjs';

const root = path.resolve(import.meta.dirname, '..');

test('six source tasks remain unselected and each has four visible evidence gaps', async () => {
  const review = await createServiceTransportReview();
  assert.equal(review.shaftSV1, 'WITHDRAWN');
  assert.equal(review.selectedOption, null);
  assert.equal(review.tasks.length, 6);
  assert.equal(review.options.length, 2);
  assert.ok(review.options.every(item => item.status === 'CANDIDATE_UNASSESSED'));
  assert.ok(review.tasks.every(item => item.closure.status === 'BLOCKED' &&
    Object.entries(item.closure).filter(([key]) => key.endsWith('Verified') ||
      key === 'verticalCarrierChosen' || key === 'cleanDirtyControlsApproved').every(([,value]) => value === false)));
  const html = renderServiceTransportReview(review);
  assert.equal((html.match(/class="route-card"/g) || []).length, 6);
  assert.equal((html.match(/<strong>缺证据<\/strong>/g) || []).length, 24);
  assert.match(html, /href="\.\/service-transport-r83-intake\.csv"/);
  assert.equal(await fs.readFile(path.join(root, '发布/service-transport-r83.html'), 'utf8'), html);
});

test('intake CSV exposes known functions and leaves measurements and approvals blank', async () => {
  const review = await createServiceTransportReview();
  const csv = renderServiceTransportIntakeCsv(review);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 7);
  const fields = lines.map(line => line.replace(/^\ufeff/, '').split(','));
  assert.ok(fields.every(row => row.length === 21));
  assert.ok(fields.slice(1).every(row => row.slice(7, 20).every(value => value === '""')));
  assert.ok(fields.slice(1).every(row => row[20] === '"BLOCKED / 待提资"'));
  assert.equal(await fs.readFile(path.join(root, '发布/service-transport-r83-intake.csv'), 'utf8'), csv);
});
