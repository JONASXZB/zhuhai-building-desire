import test from 'node:test';
import assert from 'node:assert/strict';
import {browserTestProfile} from '../源文件/browser-test-profile.mjs';

test('CI never generates preview screenshots, even in local-server mode', () => {
  const profile = browserTestProfile({CI: 'true'});
  assert.equal(profile.capturePreviews, false);
  assert.deepEqual(profile.viewport, {width: 960, height: 640});
  assert.equal(profile.pixelRatio, 0.75);
  assert.equal(profile.readyPolling, 250);
});
test('Local visual review keeps existing preview dimensions', () => {
  const profile = browserTestProfile({});
  assert.equal(profile.capturePreviews, true);
  assert.deepEqual(profile.viewport, {width: 1500, height: 1000});
  assert.equal(profile.pixelRatio, null);
});
test('Offline and online checks never generate local preview batches', () => {
  for (const mode of [{offline: true}, {online: true}]) {
    assert.equal(browserTestProfile({}, mode).capturePreviews, false);
    assert.equal(browserTestProfile({CI: 'true'}, mode).capturePreviews, false);
  }
});
test('A false CI flag does not change local rendering', () => {
  assert.equal(browserTestProfile({CI: 'false'}).capturePreviews, true);
  assert.equal(browserTestProfile({CI: '1'}).capturePreviews, false);
});
