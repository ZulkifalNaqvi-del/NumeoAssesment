import { test, expect } from '../../src/fixtures/testFixtures';
import { LoginCredentials, LoginMessages } from '../../src/data/testData';

/**
 * Login/Authentication Tests
 * Critical user flow: Form Authentication
 * 
 * @tags @smoke @regression @critical
 */
test.describe('Login Functionality @smoke @critical', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test('should display login page correctly', async ({ loginPage }) => {
    const isLoaded = await loginPage.isLoaded();
    expect(isLoaded).toBe(true);
    
    const heading = await loginPage.getPageHeading();
    expect(heading).toBe('Login Page');
  });

  test('should login successfully with valid credentials', async ({ loginPage, secureAreaPage }) => {
    await loginPage.login(
      LoginCredentials.valid.username,
      LoginCredentials.valid.password
    );

    const isSecureAreaLoaded = await secureAreaPage.isLoaded();
    expect(isSecureAreaLoaded).toBe(true);

    const isLoginSuccessful = await secureAreaPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBe(true);
  });

  test('should show error for invalid username', async ({ loginPage }) => {
    await loginPage.login(
      LoginCredentials.invalid.username,
      LoginCredentials.valid.password
    );

    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).toContain(LoginMessages.invalidUsername);
  });

  test('should show error for invalid password', async ({ loginPage }) => {
    await loginPage.login(
      LoginCredentials.valid.username,
      LoginCredentials.invalid.password
    );

    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).toContain(LoginMessages.invalidPassword);
  });

  test('should show error for empty username', async ({ loginPage }) => {
    await loginPage.login(
      LoginCredentials.emptyUsername.username,
      LoginCredentials.emptyUsername.password
    );

    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).toContain(LoginMessages.invalidUsername);
  });

  test('should show error for empty password', async ({ loginPage }) => {
    await loginPage.login(
      LoginCredentials.emptyPassword.username,
      LoginCredentials.emptyPassword.password
    );

    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).toContain(LoginMessages.invalidPassword);
  });
});

test.describe('Logout Functionality @regression', () => {
  test('should logout successfully after login', async ({ loginPage, secureAreaPage }) => {
    // Login first
    await loginPage.navigate();
    await loginPage.login(
      LoginCredentials.valid.username,
      LoginCredentials.valid.password
    );

    // Verify logged in
    const isSecureAreaLoaded = await secureAreaPage.isLoaded();
    expect(isSecureAreaLoaded).toBe(true);

    // Logout
    await secureAreaPage.logout();

    // Verify logged out
    const isLoginPageLoaded = await loginPage.isLoaded();
    expect(isLoginPageLoaded).toBe(true);

    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).toContain(LoginMessages.logoutSuccess);
  });
});

test.describe('Secure Area Access @regression', () => {
  test('should display secure area content after login', async ({ loginPage, secureAreaPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      LoginCredentials.valid.username,
      LoginCredentials.valid.password
    );

    const heading = await secureAreaPage.getPageHeading();
    expect(heading).toContain('Secure Area');

    const subHeading = await secureAreaPage.getSubHeading();
    expect(subHeading).toBeTruthy();
  });
});

