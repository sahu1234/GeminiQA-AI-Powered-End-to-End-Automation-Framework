import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';

/**
 * CheckoutPage covers /checkout.
 * Note: /checkout requires an authenticated session with cart items.
 * Verify address container ids (#address_delivery, #address_invoice) in a live session before enabling E2E checkout tests.
 */
export class CheckoutPage extends BasePage {
  readonly deliveryAddressBox: Locator;
  readonly billingAddressBox: Locator;
  readonly orderCommentTextarea: Locator;
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddressBox = page.locator('#address_delivery');
    this.billingAddressBox = page.locator('#address_invoice');
    this.orderCommentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.CHECKOUT);
  }

  async placeOrderWithComment(comment: string): Promise<void> {
    await this.fill(this.orderCommentTextarea, comment);
    await this.click(this.placeOrderLink);
  }
}
