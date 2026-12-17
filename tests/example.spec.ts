// Copyright © 2026  Chistyakov Aleksander (github.com/redcoyote1-beep)
//
// Copyright (c) 2026 redcoyote1-beep
// Contact  Chistyakov Aleksander for any enquiries.

import { test, expect } from '@playwright/test';
import { baseurl } from './baseurl'
test.describe('Ai AudioGuide - страницы', () => {
  test.beforeEach(async ({ context, page }) => {
    await context.grantPermissions(['geolocation'], {
      origin: baseurl,
    });
    await context.setGeolocation({ latitude: 59.9398, longitude: 30.3146 });

    await page.route('**/wikipedia.org/w/api.php**', async (route) => {
      const url = route.request().url();
      if (url.includes('list=geosearch')) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            query: {
              geosearch: [
                { pageid: 1, title: 'Hermitage Museum', lat: 59.9398, lon: 30.3146, dist: 50 },
                { pageid: 2, title: 'Palace Square', lat: 59.939, lon: 30.315, dist: 100 },
              ],
            },
          }),
        });
      }
      if (url.includes('prop=extracts')) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            query: {
              pages: {
                1: { pageid: 1, extract: 'The Hermitage Museum is a museum of art and culture in Saint Petersburg.' },
                2: { pageid: 2, extract: 'Palace Square is the central city square of Saint Petersburg.' },
              },
            },
          }),
        });
      }
      route.continue();
    });
  });

  test('discover page loads with attractions', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto(baseurl);

    await expect(page.getByTestId('sheet-title'))
      .toBeVisible({ timeout: 20000 });

    await expect(page.locator('[data-testid^="attraction-card-"]').first())
      .toBeVisible({ timeout: 30000 });
  });

  test('visited page loads', async ({ page }) => {
    await page.goto(baseurl + '/visited');
    await expect(page).toHaveURL(/\/visited/);
  });

  test('favorites page loads', async ({ page }) => {
    await page.goto(baseurl + '/favorites');
    await expect(page).toHaveURL(/\/favorites/);
  });

  test('etiquette page loads', async ({ page }) => {
    await page.goto(baseurl + '/etiquette');
    await expect(page).toHaveURL(/\/etiquette/);
  });

  test('visited page shows empty state', async ({ page }) => {
    await page.goto(baseurl + '/visited');
    await expect(page).toHaveURL(/\/visited/);

    // Пока не знаем точный текст — проверяем, что карточек нет
    await expect(page.locator('[data-testid^="attraction-card-"]'))
      .toHaveCount(0);
  });
});