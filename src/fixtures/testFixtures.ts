import { test as base } from '@playwright/test';
import {
  HomePage,
  LoginPage,
  SecureAreaPage,
  CheckboxesPage,
  DropdownPage,
  DynamicLoadingPage,
  DynamicLoadingExamplePage,
  AlertsPage,
  DragAndDropPage,
  FileUploadPage,
} from '../pages';

/**
 * Custom test fixtures that provide page objects to tests
 * This allows for cleaner test code and better reusability
 */
type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  secureAreaPage: SecureAreaPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  dynamicLoadingPage: DynamicLoadingPage;
  dynamicLoadingExamplePage: DynamicLoadingExamplePage;
  alertsPage: AlertsPage;
  dragAndDropPage: DragAndDropPage;
  fileUploadPage: FileUploadPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  secureAreaPage: async ({ page }, use) => {
    const secureAreaPage = new SecureAreaPage(page);
    await use(secureAreaPage);
  },

  checkboxesPage: async ({ page }, use) => {
    const checkboxesPage = new CheckboxesPage(page);
    await use(checkboxesPage);
  },

  dropdownPage: async ({ page }, use) => {
    const dropdownPage = new DropdownPage(page);
    await use(dropdownPage);
  },

  dynamicLoadingPage: async ({ page }, use) => {
    const dynamicLoadingPage = new DynamicLoadingPage(page);
    await use(dynamicLoadingPage);
  },

  dynamicLoadingExamplePage: async ({ page }, use) => {
    const dynamicLoadingExamplePage = new DynamicLoadingExamplePage(page);
    await use(dynamicLoadingExamplePage);
  },

  alertsPage: async ({ page }, use) => {
    const alertsPage = new AlertsPage(page);
    await use(alertsPage);
  },

  dragAndDropPage: async ({ page }, use) => {
    const dragAndDropPage = new DragAndDropPage(page);
    await use(dragAndDropPage);
  },

  fileUploadPage: async ({ page }, use) => {
    const fileUploadPage = new FileUploadPage(page);
    await use(fileUploadPage);
  },
});

export { expect } from '@playwright/test';

