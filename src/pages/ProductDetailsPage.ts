import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { ProductReviewData } from '../types/test.types';

export class ProductDetailsPage extends BasePage {
  readonly productInfoContainer: Locator;
  readonly productNameHeading: Locator;
  readonly productPriceLabel: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartModal: Locator;
  readonly viewCartLink: Locator;
  readonly reviewNameInput: Locator;
  readonly reviewEmailInput: Locator;
  readonly reviewBodyInput: Locator;
  readonly reviewSubmitButton: Locator;
  readonly reviewSuccessAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.productInfoContainer = page.locator('.product-information');
    this.productNameHeading = this.productInfoContainer.locator('h2');
    this.productPriceLabel = this.productInfoContainer.getByText(/Rs\.\s*\d+/);
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = this.productInfoContainer.locator('button.cart');
    this.cartModal = page.locator('#cartModal');
    this.viewCartLink = this.cartModal.getByRole('link', { name: 'View Cart' });
    this.reviewNameInput = page.locator('#name');
    this.reviewEmailInput = page.locator('#email');
    this.reviewBodyInput = page.locator('#review');
    this.reviewSubmitButton = page.locator('#button-review');
    this.reviewSuccessAlert = page.locator('#review-section');
  }

  async navigateToProduct(productId: number): Promise<void> {
    await this.navigateTo(`/product_details/${productId}`);
  }

  async getProductName(): Promise<string> {
    return this.getText(this.productNameHeading);
  }

  async getProductPrice(): Promise<number> {
    const rawPrice = await this.getText(this.productPriceLabel);
    const match = rawPrice.match(/\d[\d,]*(?:\.\d+)?/);
    if (!match) {
      return 0;
    }
    const numeric = Number(match[0].replace(/,/g, ''));
    return Number.isNaN(numeric) ? 0 : numeric;
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.fill(this.quantityInput, String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
    await this.waitForVisible(this.cartModal);
  }

  async addToCartAndViewCart(): Promise<void> {
    await this.addToCart();
    await this.click(this.viewCartLink);
  }

  async submitReview(review: ProductReviewData): Promise<void> {
    await this.fill(this.reviewNameInput, review.name);
    await this.fill(this.reviewEmailInput, review.email);
    await this.fill(this.reviewBodyInput, review.review);
    await this.click(this.reviewSubmitButton);
  }
}
