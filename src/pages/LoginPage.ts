import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';

export class LoginPage extends BasePage {
  readonly loginSection: Locator;
  readonly loginHeading: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  readonly signupSection: Locator;
  readonly signupHeading: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.loginSection = page.locator('.login-form');
    this.loginHeading = this.loginSection.getByRole('heading', { name: 'Login to your account' });
    this.loginEmailInput = this.loginSection.locator('[data-qa="login-email"]');
    this.loginPasswordInput = this.loginSection.locator('[data-qa="login-password"]');
    this.loginButton = this.loginSection.locator('[data-qa="login-button"]');
    this.loginErrorMessage = this.loginSection.locator('p');

    this.signupSection = page.locator('.signup-form');
    this.signupHeading = this.signupSection.getByRole('heading', { name: 'New User Signup!' });
    this.signupNameInput = this.signupSection.locator('[data-qa="signup-name"]');
    this.signupEmailInput = this.signupSection.locator('[data-qa="signup-email"]');
    this.signupButton = this.signupSection.locator('[data-qa="signup-button"]');
    this.signupErrorMessage = this.signupSection.locator('p');
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.LOGIN);
  }

  async login(email: string, password: string): Promise<void> {
    await this.fill(this.loginEmailInput, email);
    await this.fill(this.loginPasswordInput, password);
    await this.click(this.loginButton);
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.fill(this.signupNameInput, name);
    await this.fill(this.signupEmailInput, email);
    await this.click(this.signupButton);
  }

  async getLoginErrorText(): Promise<string> {
    return this.getText(this.loginErrorMessage);
  }

  async getSignupErrorText(): Promise<string> {
    return this.getText(this.signupErrorMessage);
  }
}
