import { test, expect } from '../../src/fixtures/testFixtures';
import { APP_TITLES, SEARCH_TERMS } from '../../src/constants/appConstants';

test.describe('Products Suite', () => {
  test('should display product listing on all products page', async ({ page, productsPage }) => {
    await productsPage.navigate();

    await expect(page).toHaveTitle(APP_TITLES.PRODUCTS);
    await expect(productsPage.allProductsHeading).toBeVisible();

    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    const productNames = await productsPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);
  });

  test('should filter products when searching by keyword', async ({ productsPage }) => {
    await productsPage.navigate();
    await productsPage.searchProduct(SEARCH_TERMS.VALID_PARTIAL);

    await expect(productsPage.searchedProductsHeading).toBeVisible();

    const productNames = await productsPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);
    for (const name of productNames) {
      expect(name.toLowerCase()).toContain(SEARCH_TERMS.VALID_PARTIAL.toLowerCase());
    }
  });
});
