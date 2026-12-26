import assert from 'node:assert/strict';
import { DEVICES, DEVICE_LIST, toPlaywrightDevices } from '../index.mjs';

assert.equal(DEVICE_LIST.length, 13, 'Expected 13 foldable devices');
const pw = toPlaywrightDevices();
assert.equal(Object.keys(pw).length, 52, 'Expected 52 Playwright posture presets');
assert.deepEqual(DEVICES['iphone-duo'].states.cover, { width: 382, height: 580, foldAxis: null, creases: [] });
assert.deepEqual(DEVICES['iphone-duo'].states.inner, { width: 951, height: 585, foldAxis: 'vertical', creases: [0.5] });
assert.equal(pw['Apple iPhone Duo (inner)'].defaultBrowserType, 'webkit');
assert.equal(pw['Samsung Galaxy Z Fold 7 (inner)'].defaultBrowserType, 'chromium');

console.log(`PASS: ${DEVICE_LIST.length} devices / ${Object.keys(pw).length} Playwright presets verified.`);
