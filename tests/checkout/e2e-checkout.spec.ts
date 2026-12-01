import { test, expect } from '../../src/fixtures/testFixtures';
import { APP_MESSAGES, APP_ROUTES } from '../../src/constants/appConstants';
import { readTextFile } from '../../src/utils/fileUtils';
import { logger } from '../../src/utils/logger';

test.describe('E2E Checkout & Account Lifecycle Suite', () => {
  test('E2E 1: Register, shop, checkout, simulated payment, download invoice, and delete account', async ({
    page,
    homePage,
    loginPage,
    signupPage,
    productsPage,
    cartPage,
    checkoutPage,
    paymentPage,
    testData,
  }, testInfo) => {
    test.slow();
    const user = testData.createTestUser();
    const payment = testData.createPaymentTestData();

    logger.info(`Registering new user: ${user.email}`, 'CheckoutE2E');
    await loginPage.navigate();
    await loginPage.startSignup(user.name, user.email);

    await expect(signupPage.accountInfoHeading).toBeVisible();
    await signupPage.completeRegistration(user);

    await expect(signupPage.accountCreatedHeading).toBeVisible();
    await expect(signupPage.accountCreatedHeading).toContainText(APP_MESSAGES.ACCOUNT_CREATED);
    await signupPage.continueButton.click();

    await expect(homePage.loggedInUserText).toContainText(user.name);

    logger.info('Adding product to cart and proceeding to checkout', 'CheckoutE2E');
    await productsPage.navigate();
    await productsPage.hoverAndAddProductToCart(0);
    await productsPage.clickViewCart();

    await expect(cartPage.cartTable).toBeVisible();
    await cartPage.proceedToCheckout();

    await expect(checkoutPage.deliveryAddressBox).toContainText(user.firstName);
    await expect(checkoutPage.deliveryAddressBox).toContainText(user.address1);
    await expect(checkoutPage.billingAddressBox).toContainText(user.city);

    logger.info('Placing order with simulated payment', 'CheckoutE2E');
    await checkoutPage.placeOrderWithComment('GeminiQA automated E2E verification order');
    await paymentPage.submitPayment(payment);

    await expect(paymentPage.orderPlacedHeading).toBeVisible();
    await expect(paymentPage.orderConfirmedMessage).toBeVisible();

    logger.info('Downloading and validating order invoice', 'CheckoutE2E');
    const download = await paymentPage.downloadInvoice();
    const savedInvoicePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(savedInvoicePath);

    const invoiceContent = readTextFile(savedInvoicePath);
    expect(invoiceContent.length).toBeGreaterThan(0);
    expect(invoiceContent).toContain(user.name);

    logger.info('Deleting test account to keep environment clean', 'CheckoutE2E');
    await homePage.deleteAccount();
    await expect(homePage.accountDeletedHeading).toBeVisible();
    await expect(homePage.accountDeletedHeading).toContainText(APP_MESSAGES.ACCOUNT_DELETED);
    await homePage.continueAfterDeleteButton.click();
    await expect(page).toHaveURL(new RegExp(`${APP_ROUTES.HOME}$`));
  });

  test('E2E 2: Logout ends session and allows re-login before account cleanup', async ({
    page,
    homePage,
    loginPage,
    signupPage,
    testData,
  }) => {
    const user = testData.createTestUser();

    logger.info(`Creating user for logout/re-login test: ${user.email}`, 'CheckoutE2E');
    await loginPage.navigate();
    await loginPage.startSignup(user.name, user.email);
    await signupPage.completeRegistration(user);
    await signupPage.continueButton.click();

    await expect(homePage.loggedInUserText).toContainText(user.name);

    await homePage.logout();
    await expect(page).toHaveURL(new RegExp(APP_ROUTES.LOGIN));
    await expect(homePage.loggedInUserText).toHaveCount(0);

    await loginPage.login(user.email, user.password);
    await expect(homePage.loggedInUserText).toContainText(user.name);

    await homePage.deleteAccount();
    await expect(homePage.accountDeletedHeading).toBeVisible();
    await expect(homePage.accountDeletedHeading).toContainText(APP_MESSAGES.ACCOUNT_DELETED);
  });
});
