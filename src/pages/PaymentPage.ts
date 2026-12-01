import { Download, Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';
import { PaymentTestData } from '../types/test.types';

/**
 * PaymentPage covers /payment and /payment_done.
 * Note: Automation Exercise uses a sandboxed dummy payment form (no real transactions).
 * Verify data-qa attributes on a live checkout session before enabling E2E payment tests.
 */
export class PaymentPage extends BasePage {
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payAndConfirmButton: Locator;
  readonly orderPlacedHeading: Locator;
  readonly orderConfirmedMessage: Locator;
  readonly downloadInvoiceLink: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('[data-qa="pay-button"]');
    this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
    this.orderConfirmedMessage = page.getByText(/congratulations! your order has been confirmed!/i);
    this.downloadInvoiceLink = page.getByRole('link', { name: /download invoice/i });
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.PAYMENT);
  }

  async submitPayment(payment: PaymentTestData): Promise<void> {
    await this.fill(this.nameOnCardInput, payment.nameOnCard);
    await this.fill(this.cardNumberInput, payment.cardNumber);
    await this.fill(this.cvcInput, payment.cvc);
    await this.fill(this.expiryMonthInput, payment.expiryMonth);
    await this.fill(this.expiryYearInput, payment.expiryYear);
    await this.click(this.payAndConfirmButton);
  }

  async downloadInvoice(): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.click(this.downloadInvoiceLink),
    ]);
    return download;
  }
}
