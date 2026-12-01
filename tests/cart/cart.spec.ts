import { test, expect } from '../../src/fixtures/testFixtures';
import { APP_MESSAGES, APP_TITLES } from '../../src/constants/appConstants';
import { logger } from '../../src/utils/logger';

test.describe('Shopping Cart Suite', () => {
  test('TEST 1: Add Multiple Products via hover and modal flow', async ({
    page,
    productsPage,
    cartPage,
  }) => {
    logger.info('Navigating to Products page to add two products', 'CartSuite');
    await productsPage.navigate();

    const firstProductName = await productsPage.getProductNameByIndex(0);
    const secondProductName = await productsPage.getProductNameByIndex(1);

    await productsPage.hoverAndAddProductToCart(0);
    await expect(productsPage.cartModal).toContainText(APP_MESSAGES.ADDED_TO_CART);
    await productsPage.continueShopping();

    await productsPage.hoverAndAddProductToCart(1);
    await expect(productsPage.cartModal).toContainText(APP_MESSAGES.ADDED_TO_CART);
    await productsPage.clickViewCart();

    await expect(page).toHaveTitle(APP_TITLES.CART);
    await expect(cartPage.cartTable).toBeVisible();
    expect(await cartPage.getCartItemCount()).toBe(2);
    await expect(cartPage.getItemRowByName(firstProductName)).toBeVisible();
    await expect(cartPage.getItemRowByName(secondProductName)).toBeVisible();
  });

  test('TEST 2: Verify Cart Calculations for unit price, quantity, and total', async ({
    productsPage,
    cartPage,
  }) => {
    logger.info('Adding two products and validating cart price math', 'CartSuite');
    await productsPage.navigate();

    const firstProduct = {
      name: await productsPage.getProductNameByIndex(0),
      price: await productsPage.getProductPriceByIndex(0),
    };
    const secondProduct = {
      name: await productsPage.getProductNameByIndex(1),
      price: await productsPage.getProductPriceByIndex(1),
    };

    await productsPage.hoverAndAddProductToCart(0);
    await productsPage.continueShopping();
    await productsPage.hoverAndAddProductToCart(1);
    await productsPage.clickViewCart();

    const firstRowDetails = await cartPage.getItemDetails(firstProduct.name);
    expect(firstRowDetails.name).toBe(firstProduct.name);
    expect(firstRowDetails.unitPrice).toBe(firstProduct.price);
    expect(firstRowDetails.quantity).toBe(1);
    expect(firstRowDetails.totalPrice).toBe(firstRowDetails.unitPrice * firstRowDetails.quantity);

    const secondRowDetails = await cartPage.getItemDetails(secondProduct.name);
    expect(secondRowDetails.name).toBe(secondProduct.name);
    expect(secondRowDetails.unitPrice).toBe(secondProduct.price);
    expect(secondRowDetails.quantity).toBe(1);
    expect(secondRowDetails.totalPrice).toBe(secondRowDetails.unitPrice * secondRowDetails.quantity);
  });

  test('TEST 3: Verify Product Quantity update to 4 from Product Details page', async ({
    productsPage,
    productDetailsPage,
    cartPage,
  }) => {
    const targetQuantity = 4;

    logger.info('Opening first product details to set quantity to 4', 'CartSuite');
    await productsPage.navigate();
    await productsPage.openFirstProductDetails();

    const productName = await productDetailsPage.getProductName();
    const unitPrice = await productDetailsPage.getProductPrice();

    await productDetailsPage.setQuantity(targetQuantity);
    await productDetailsPage.addToCartAndViewCart();

    const cartDetails = await cartPage.getItemDetails(productName);
    expect(cartDetails.name).toBe(productName);
    expect(cartDetails.quantity).toBe(targetQuantity);
    expect(cartDetails.unitPrice).toBe(unitPrice);
    expect(cartDetails.totalPrice).toBe(unitPrice * targetQuantity);
  });

  test('TEST 4: Remove Specific Product while keeping remaining item in cart', async ({
    productsPage,
    cartPage,
  }) => {
    logger.info('Adding two products and removing the first from cart', 'CartSuite');
    await productsPage.navigate();

    const firstProductName = await productsPage.getProductNameByIndex(0);
    const secondProductName = await productsPage.getProductNameByIndex(1);

    await productsPage.hoverAndAddProductToCart(0);
    await productsPage.continueShopping();
    await productsPage.hoverAndAddProductToCart(1);
    await productsPage.clickViewCart();

    await cartPage.removeItemByName(firstProductName);

    await expect(cartPage.getItemRowByName(firstProductName)).toHaveCount(0);
    await expect(cartPage.getItemRowByName(secondProductName)).toBeVisible();
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('TEST 5: Empty Cart Validation after removing the only product', async ({
    productsPage,
    cartPage,
  }) => {
    logger.info('Adding single product and removing it to verify empty cart state', 'CartSuite');
    await productsPage.navigate();

    const productName = await productsPage.getProductNameByIndex(0);
    await productsPage.hoverAndAddProductToCart(0);
    await productsPage.clickViewCart();

    await expect(cartPage.getItemRowByName(productName)).toBeVisible();
    await cartPage.removeItemByName(productName);

    await expect(cartPage.emptyCartBanner).toBeVisible();
    await expect(cartPage.emptyCartBanner).toContainText(APP_MESSAGES.EMPTY_CART);
  });
});
