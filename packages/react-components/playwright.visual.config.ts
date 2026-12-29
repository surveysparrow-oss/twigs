import { defineConfig } from '@playwright/test';

const port = Number(process.env.VISUAL_PORT || 6007);
const mode = process.env.VISUAL_MODE || 'light';

export default defineConfig({
  testDir: './visual',
  testMatch: '*.visual.ts',
  outputDir: './visual/test-results',
  snapshotPathTemplate: `{testDir}/__screenshots__/${mode}/{arg}{ext}`,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  timeout: 120_000,
  reporter: [['list'], ['html', { outputFolder: 'visual/report', open: 'never' }]],
  expect: {
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
      threshold: 0.01,
      maxDiffPixels: 10
    }
  },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC'
  },
  webServer: {
    command: 'node visual/serve.js',
    url: `http://127.0.0.1:${port}/index.json`,
    reuseExistingServer: !process.env.CI
  }
});
