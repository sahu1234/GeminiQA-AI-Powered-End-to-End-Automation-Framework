import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { APP_ROUTES } from '../constants/appConstants';
import { TestUser } from '../types/test.types';

/**
 * SignupPage covers the full registration form on /signup.
 * Note: /signup is only reachable after submitting New User Signup on /login.
 * Verify exact data-qa / id attributes against a live signup session before enabling E2E registration tests.
 */
export class SignupPage extends BasePage {
  readonly accountInfoHeading: Locator;
  readonly titleMrRadio: Locator;
  readonly titleMrsRadio: Locator;
  readonly passwordInput: Locator;
  readonly daysSelect: Locator;
  readonly monthsSelect: Locator;
  readonly yearsSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedHeading: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.accountInfoHeading = page.getByRole('heading', { name: /enter account information/i });
    this.titleMrRadio = page.getByRole('radio', { name: 'Mr.' });
    this.titleMrsRadio = page.getByRole('radio', { name: 'Mrs.' });
    this.passwordInput = page.locator('[data-qa="password"]');
    this.daysSelect = page.locator('[data-qa="days"]');
    this.monthsSelect = page.locator('[data-qa="months"]');
    this.yearsSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.getByLabel(/sign up for our newsletter/i);
    this.specialOffersCheckbox = page.getByLabel(/receive special offers/i);
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.address2Input = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async navigate(): Promise<void> {
    await this.navigateTo(APP_ROUTES.SIGNUP);
  }

  async completeRegistration(user: TestUser): Promise<void> {
    if (user.title === 'Mr') {
      await this.click(this.titleMrRadio);
    } else {
      await this.click(this.titleMrsRadio);
    }

    await this.fill(this.passwordInput, user.password);
    await this.selectDropdownByValue(this.daysSelect, user.birthDay);
    await this.selectDropdownByValue(this.monthsSelect, user.birthMonth);
    await this.selectDropdownByValue(this.yearsSelect, user.birthYear);
    await this.setCheckbox(this.newsletterCheckbox, true);
    await this.setCheckbox(this.specialOffersCheckbox, true);

    await this.fill(this.firstNameInput, user.firstName);
    await this.fill(this.lastNameInput, user.lastName);
    await this.fill(this.companyInput, user.company);
    await this.fill(this.address1Input, user.address1);
    await this.fill(this.address2Input, user.address2);
    await this.selectDropdownByValue(this.countrySelect, user.country);
    await this.fill(this.stateInput, user.state);
    await this.fill(this.cityInput, user.city);
    await this.fill(this.zipcodeInput, user.zipcode);
    await this.fill(this.mobileNumberInput, user.mobileNumber);
    await this.click(this.createAccountButton);
  }
}
