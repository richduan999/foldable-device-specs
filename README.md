# foldable-device-specs

Open-source JSON + TypeScript database of **13 foldable phone profiles × 4 postures (52 simulated CSS viewports)** — including crease axis positions, DPR, and ready-to-use Playwright device presets.

Maintained by **[FoldCheck](https://foldcheck.com/)**.

## Install

```bash
npm install -D github:richduan999/foldable-device-specs
```

## Usage with Playwright

```js
import { defineConfig } from '@playwright/test';
import { toPlaywrightDevices } from 'foldable-device-specs';

const foldables = toPlaywrightDevices(['iphone-duo', 'z-fold-7', 'mate-xt']);

export default defineConfig({
  projects: Object.entries(foldables).map(([name, descriptor]) => ({
    name,
    use: descriptor
  }))
});
```

## Direct JSON Import

```js
import { DEVICES } from 'foldable-device-specs';

console.log(DEVICES['z-fold-8'].states.inner);
// { width: 924, height: 698, foldAxis: 'vertical', creases: [0.5] }
```

## Note on Values

All CSS viewport dimensions are calculated from published hardware pixel specs and DPR (`simulated: true`). They are intended for responsive development and automated browser testing, not as a substitute for final QA on physical hardware.

Want to inspect live URLs interactively in a browser simulator? Try the **[Samsung Galaxy Z Fold 8 simulator](https://foldcheck.com/galaxy-z-fold-8-simulator)**, the **[Samsung Galaxy Z TriFold simulator](https://foldcheck.com/galaxy-z-trifold-simulator)**, the **[12-point foldable QA checklist](https://foldcheck.com/iphone-duo-website-checklist)**, or compare all 13 profiles at **[FoldCheck](https://foldcheck.com/)**.

## License

MIT
