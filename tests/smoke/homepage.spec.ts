import { test, expect } from '../../src/fixtures/testFixtures';
import { APP_TITLES, NAV_ITEMS } from '../../src/constants/appConstants';

test.describe('Homepage Smoke Suite', () => {
  test('should load homepage successfully with core sections', async ({ page, homePage }) => {
    await homePage.navigate();

    await expect(page).toHaveTitle(APP_TITLES.HOME);
    await expect(homePage.heroCarousel).toBeVisible();
    await expect(homePage.featuresItemsHeading).toBeVisible();
    await expect(homePage.categoryHeading).toBeVisible();
    await expect(homePage.brandsHeading).toBeVisible();
  });

  test('should display all primary navigation menu items', async ({ homePage }) => {
    await homePage.navigate();

    for (const item of NAV_ITEMS) {
      await expect(homePage.getNavLink(item)).toBeVisible();
    }
  });
});
