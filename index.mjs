import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'devices.json'), 'utf8'));

export const SCHEMA_VERSION = raw.schemaVersion;
export const UPDATED_AT = raw.updatedAt;
export const DEVICES = raw.devices;
export const DEVICE_LIST = Object.values(DEVICES);

export function getDevice(id) {
  return DEVICES[id] || null;
}

/**
 * Export Playwright-compatible device descriptors for all 13 devices x 4 postures (52 entries).
 */
export function toPlaywrightDevices(deviceIds = Object.keys(DEVICES)) {
  const out = {};
  for (const id of deviceIds) {
    const dev = DEVICES[id];
    if (!dev) continue;
    const isIos = dev.os === 'iOS';
    for (const [stateName, st] of Object.entries(dev.states)) {
      const key = `${dev.name} (${stateName})`;
      out[key] = {
        viewport: { width: st.width, height: st.height },
        deviceScaleFactor: dev.dpr || 3,
        isMobile: true,
        hasTouch: true,
        defaultBrowserType: isIos ? 'webkit' : 'chromium'
      };
    }
  }
  return out;
}
