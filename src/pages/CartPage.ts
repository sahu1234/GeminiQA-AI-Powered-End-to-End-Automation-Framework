import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';
import { CartItemDetails } from '../types/test.types';

export class CartPage extends BasePage {
  readonly emptyCartBanner: Locator;
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emptyCartBanner = page.locator('#empty_cart');
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('.check_out');
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.CART);
  }

  async getCartItemCount(): Promise<number> {
    return this.cartRows.count();
  }

  getItemRowByName(productName: string): Locator {
    return this.cartRows.filter({ hasText: productName });
  }

  async getItemDetails(productName: string): Promise<CartItemDetails> {
    const row = this.getItemRowByName(productName);
    await this.waitForVisible(row);

    const cells = row.locator('td');
    const name = await this.getText(cells.nth(1).getByRole('link'));
    const rawUnitPrice = await this.getText(cells.nth(2));
    const rawQuantity = await this.getText(cells.nth(3));
    const rawTotalPrice = await this.getText(cells.nth(4));

    return {
      name,
      unitPrice: this.parseNumericValue(rawUnitPrice),
      quantity: this.parseNumericValue(rawQuantity),
      totalPrice: this.parseNumericValue(rawTotalPrice),
    };
  }

  async removeItemByName(productName: string): Promise<void> {
    const row = this.getItemRowByName(productName);
    const deleteButton = row.locator('.cart_quantity_delete');
    await this.click(deleteButton);
    await row.waitFor({ state: 'detached' });
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);
  }

  private parseNumericValue(rawText: string): number {
    const match = rawText.match(/\d[\d,]*(?:\.\d+)?/);
    if (!match) {
      return 0;
    }
    const numeric = Number(match[0].replace(/,/g, ''));
    return Number.isNaN(numeric) ? 0 : numeric;
  }
}
