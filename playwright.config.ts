import { defineConfig, devices } from '@playwright/test';

const python = process.platform === 'win32' ? 'python' : 'python3';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173/',
    // Bundled Chromium everywhere (CI installs it via
    // `playwright install --with-deps chromium`); no reliance on a
    // locally installed Chrome.
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 800 } },
    },
    {
      name: 'mobile',
      use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 828 } },
    },
  ],
  webServer: {
    // Build first so a fresh clone works without a manual build step.
    // The test build uses base-href=/ so the static server can serve the
    // bundle at the root; ng is invoked directly via node because pnpm is
    // not guaranteed on PATH under the shell Playwright spawns (Windows).
    command:
      `node scripts/ensure-test-environment.mjs && ` +
      `node node_modules/@angular/cli/bin/ng.js build --configuration development --base-href=/ && ` +
      `${python} -m http.server 4173 --directory dist/ip-address-tracker-angular/browser`,
    url: 'http://localhost:4173/',
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
