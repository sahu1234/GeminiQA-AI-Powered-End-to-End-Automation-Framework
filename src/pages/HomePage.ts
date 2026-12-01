import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';

export class HomePage extends BasePage {
  readonly headerNav: Locator;
  readonly heroCarousel: Locator;
  readonly featuresItemsHeading: Locator;
  readonly categoryHeading: Locator;
  readonly brandsHeading: Locator;
  readonly subscriptionEmailInput: Locator;
  readonly subscriptionSubmitButton: Locator;
  readonly subscriptionSuccessAlert: Locator;
  readonly loggedInUserText: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly accountDeletedHeading: Locator;
  readonly continueAfterDeleteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.headerNav = page.locator('#header');
    this.heroCarousel = page.locator('#slider-carousel');
    this.featuresItemsHeading = page.getByRole('heading', { name: 'Features Items' });
    this.categoryHeading = page.getByRole('heading', { name: 'Category' });
    this.brandsHeading = page.getByRole('heading', { name: 'Brands' });
    // Note: Target site DOM uses typo "susbscribe_email" on the input id
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscriptionSubmitButton = page.locator('#subscribe');
    this.subscriptionSuccessAlert = page.locator('#success-subscribe');
    this.loggedInUserText = this.headerNav.getByText(/logged in as/i);
    this.logoutLink = this.headerNav.getByRole('link', { name: /logout/i });
    this.deleteAccountLink = this.headerNav.getByRole('link', { name: /delete account/i });
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
    this.continueAfterDeleteButton = page.locator('[data-qa="continue-button"]');
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.HOME);
  }

  getNavLink(name: string): Locator {
    return this.headerNav.getByRole('link', { name, exact: false });
  }

  async clickNavLink(name: string): Promise<void> {
    await this.click(this.getNavLink(name));
  }

  async isNavLinkVisible(name: string): Promise<boolean> {
    return this.isVisible(this.getNavLink(name));
  }

  async subscribeWithEmail(email: string): Promise<void> {
    await this.fill(this.subscriptionEmailInput, email);
    await this.click(this.subscriptionSubmitButton);
  }

  async logout(): Promise<void> {
    await this.click(this.logoutLink);
  }

  async deleteAccount(): Promise<void> {
    await this.click(this.deleteAccountLink);
  }
}
