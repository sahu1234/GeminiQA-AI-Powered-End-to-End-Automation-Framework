import { test, expect } from '../../src/fixtures/testFixtures';
import { APP_MESSAGES, APP_TITLES } from '../../src/constants/appConstants';

test.describe('Authentication Suite', () => {
  test('should render login and signup forms on login page', async ({ page, loginPage }) => {
    await loginPage.navigate();

    await expect(page).toHaveTitle(APP_TITLES.LOGIN);
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.loginEmailInput).toBeVisible();
    await expect(loginPage.loginPasswordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    await expect(loginPage.signupHeading).toBeVisible();
    await expect(loginPage.signupNameInput).toBeVisible();
    await expect(loginPage.signupEmailInput).toBeVisible();
    await expect(loginPage.signupButton).toBeVisible();
  });

  test('should show error message for invalid login credentials', async ({
    loginPage,
    testData,
  }) => {
    const invalidUser = testData.createInvalidCredentials();

    await loginPage.navigate();
    await loginPage.login(invalidUser.email, invalidUser.password);

    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.loginErrorMessage).toHaveText(APP_MESSAGES.INVALID_LOGIN);
  });
});
