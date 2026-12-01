import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { testDataFactory, TestDataFactory } from '../data/testDataFactory';
import { logger } from '../utils/logger';

const BLOCKED_AD_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'fundingchoicesmessages.google.com',
] as const;

export interface GeminiQAFixtures {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  testData: TestDataFactory;
  diagnostics: void;
}

export const test = base.extend<GeminiQAFixtures>({
  diagnostics: [
    async ({ page }, use, testInfo) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      await page.route(
        (url) => BLOCKED_AD_HOSTS.some((host) => url.hostname.includes(host)),
        (route) => route.abort()
      );

      const onConsole = (msg: { type: () => string; text: () => string }): void => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      };

      const onPageError = (err: Error): void => {
        pageErrors.push(`${err.name}: ${err.message}`);
      };

      page.on('console', onConsole);
      page.on('pageerror', onPageError);

      logger.info(`Starting test: ${testInfo.title}`, testInfo.project.name);
      await use();

      page.off('console', onConsole);
      page.off('pageerror', onPageError);

      if (consoleErrors.length > 0 || pageErrors.length > 0) {
        const diagnosticReport = [
          `Test: ${testInfo.title}`,
          `Status: ${testInfo.status ?? 'unknown'}`,
          '',
          `Console Errors (${consoleErrors.length}):`,
          ...consoleErrors.map((e) => `  - ${e}`),
          '',
          `Page Errors (${pageErrors.length}):`,
          ...pageErrors.map((e) => `  - ${e}`),
        ].join('\n');

        await testInfo.attach('browser-diagnostics', {
          body: diagnosticReport,
          contentType: 'text/plain',
        });

        logger.warn(
          `Captured ${consoleErrors.length} console error(s) and ${pageErrors.length} page error(s)`,
          testInfo.project.name
        );
      }

      logger.info(
        `Finished test: ${testInfo.title} [${testInfo.status ?? 'unknown'}]`,
        testInfo.project.name
      );
    },
    { auto: true },
  ],

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  testData: async ({}, use) => {
    await use(testDataFactory);
  },
});

export { expect };
