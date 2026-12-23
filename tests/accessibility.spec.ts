import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Automated accessibility sweep of the rendered page in its loaded state.
// API and tiles are mocked locally like the other specs: no credits spent,
// no network timing in the result.
test('page has no axe accessibility violations', async ({ page }) => {
  await page.route('**geo.ipify.org**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ip: '192.212.174.101',
        location: {
          city: 'Brooklyn',
          region: 'NY',
          postalCode: '10001',
          timezone: '-05:00',
          lat: 40.6782,
          lng: -73.9442,
        },
        isp: 'SpaceX Starlink',
      }),
    }),
  );
  await page.route('**tile.openstreetmap.org**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'image/png',
      body: Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=',
        'base64',
      ),
    }),
  );

  await page.goto('/');
  await expect(page.locator('#search')).toBeEnabled();
  await expect(page.getByText('192.212.174.101')).toBeVisible();

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
