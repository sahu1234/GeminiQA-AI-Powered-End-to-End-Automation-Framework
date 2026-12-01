import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';

export class ProductsPage extends BasePage {
  readonly allProductsHeading: Locator;
  readonly searchedProductsHeading: Locator;
  readonly searchInput: Locator;
  readonly searchSubmitButton: Locator;
  readonly productCards: Locator;
  readonly productTitles: Locator;
  readonly cartModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchSubmitButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productTitles = page.locator('.features_items .productinfo p');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = this.cartModal.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = this.cartModal.getByRole('link', { name: 'View Cart' });
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.PRODUCTS);
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.fill(this.searchInput, keyword);
    await this.click(this.searchSubmitButton);
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getProductNames(): Promise<string[]> {
    const names = await this.productTitles.allTextContents();
    return names.map((name) => name.trim()).filter((name) => name.length > 0);
  }

  async getProductNameByIndex(productIndex: number): Promise<string> {
    const title = this.productCards.nth(productIndex).locator('.productinfo p');
    return this.getText(title);
  }

  async getProductPriceByIndex(productIndex: number): Promise<number> {
    const priceLocator = this.productCards.nth(productIndex).locator('.productinfo h2');
    const rawPrice = await this.getText(priceLocator);
    const match = rawPrice.match(/\d[\d,]*(?:\.\d+)?/);
    if (!match) {
      return 0;
    }
    const numeric = Number(match[0].replace(/,/g, ''));
    return Number.isNaN(numeric) ? 0 : numeric;
  }

  async openFirstProductDetails(): Promise<void> {
    const firstViewProduct = this.productCards.first().getByRole('link', { name: /view product/i });
    await this.click(firstViewProduct);
  }

  async hoverAndAddProductToCart(productIndex: number = 0): Promise<void> {
    const card = this.productCards.nth(productIndex);
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    const overlayAddToCart = card.locator('.product-overlay a.add-to-cart');
    await this.click(overlayAddToCart);
    await this.waitForVisible(this.cartModal);
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
    await this.cartModal.waitFor({ state: 'hidden' });
  }

  async clickViewCart(): Promise<void> {
    await this.click(this.viewCartLink);
  }
}
