# Test Automation Framework

A comprehensive, production-ready test automation framework built with **Playwright** and **TypeScript** for automated quality checks of web applications.

## 🎯 Target Application

**The Internet** - https://the-internet.herokuapp.com/

A purpose-built web application offering various UI elements and scenarios for practicing test automation, including:
- Form Authentication
- Dynamic Loading
- Checkboxes & Dropdowns
- JavaScript Alerts
- Drag and Drop
- File Upload
- And more...

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running Tests](#running-tests)
- [Test Coverage](#test-coverage)
- [CI/CD Integration](#cicd-integration)
- [Design Decisions](#design-decisions)
- [Best Practices](#best-practices)
- [Scalability & Maintainability](#scalability--maintainability)

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Test Layer                                │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│  │  E2E Tests  │ │  API Tests  │ │ Smoke Tests │               │
│  └──────┬──────┘ └──────┬──────┘ └──────┬──────┘               │
│         │               │               │                        │
│  ┌──────▼───────────────▼───────────────▼──────┐               │
│  │              Test Fixtures                    │               │
│  │         (Page Object Injection)               │               │
│  └──────────────────┬───────────────────────────┘               │
│                     │                                            │
│  ┌──────────────────▼───────────────────────────┐               │
│  │           Page Object Model (POM)             │               │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐        │               │
│  │  │HomePage │ │LoginPage│ │AlertPage│  ...   │               │
│  │  └────┬────┘ └────┬────┘ └────┬────┘        │               │
│  │       └───────────┴───────────┘              │               │
│  │                   │                           │               │
│  │           ┌───────▼───────┐                  │               │
│  │           │   BasePage    │                  │               │
│  │           └───────────────┘                  │               │
│  └──────────────────────────────────────────────┘               │
│                                                                  │
│  ┌──────────────────────────────────────────────┐               │
│  │              Utilities Layer                  │               │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐        │               │
│  │  │ Helpers │ │TestData │ │ Config  │        │               │
│  │  └─────────┘ └─────────┘ └─────────┘        │               │
│  └──────────────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Playwright Test Runner                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐               │
│  │  Chromium   │ │   Firefox   │ │   WebKit    │               │
│  └─────────────┘ └─────────────┘ └─────────────┘               │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
numeo-test-automation/
├── .github/
│   └── workflows/
│       ├── playwright.yml          # Main CI pipeline
│       └── scheduled-tests.yml     # Scheduled regression tests
├── src/
│   ├── pages/                      # Page Object Model
│   │   ├── BasePage.ts             # Base page with common methods
│   │   ├── HomePage.ts             # Home page object
│   │   ├── LoginPage.ts            # Login page object
│   │   ├── SecureAreaPage.ts       # Secure area page object
│   │   ├── CheckboxesPage.ts       # Checkboxes page object
│   │   ├── DropdownPage.ts         # Dropdown page object
│   │   ├── DynamicLoadingPage.ts   # Dynamic loading page object
│   │   ├── AlertsPage.ts           # JavaScript alerts page object
│   │   ├── DragAndDropPage.ts      # Drag and drop page object
│   │   ├── FileUploadPage.ts       # File upload page object
│   │   └── index.ts                # Page exports
│   ├── fixtures/
│   │   └── testFixtures.ts         # Custom Playwright fixtures
│   ├── data/
│   │   └── testData.ts             # Centralized test data
│   └── utils/
│       └── helpers.ts              # Utility functions
├── tests/
│   ├── e2e/                        # End-to-end tests
│   │   ├── home.spec.ts
│   │   ├── login.spec.ts
│   │   ├── checkboxes.spec.ts
│   │   ├── dropdown.spec.ts
│   │   ├── dynamic-loading.spec.ts
│   │   ├── alerts.spec.ts
│   │   ├── drag-and-drop.spec.ts
│   │   └── file-upload.spec.ts
│   └── api/                        # API tests
│       └── api.spec.ts
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd numeo-test-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install --with-deps
   ```

### Verify Installation

```bash
npx playwright test --project=chromium tests/e2e/home.spec.ts
```

## 🧪 Running Tests

### Basic Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with browser visible |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Run tests in debug mode |
| `npm run report` | Open HTML test report |

### Browser-Specific Tests

```bash
npm run test:chrome    # Run on Chromium
npm run test:firefox   # Run on Firefox
npm run test:webkit    # Run on WebKit (Safari)
```

### Test Categories

```bash
npm run test:smoke      # Run smoke tests (@smoke tag)
npm run test:regression # Run regression tests (@regression tag)
npm run test:api        # Run API tests (@api tag)
```

### Running Specific Tests

```bash
# Run a specific test file
npx playwright test tests/e2e/login.spec.ts

# Run tests matching a pattern
npx playwright test --grep "login"

# Run tests in a specific directory
npx playwright test tests/api/
```

## 📊 Test Coverage

### E2E Test Coverage

| Feature | Tests | Priority |
|---------|-------|----------|
| **Home Page** | 8 tests | Smoke |
| **Login/Authentication** | 9 tests | Critical |
| **Checkboxes** | 9 tests | Regression |
| **Dropdown** | 10 tests | Regression |
| **Dynamic Loading** | 8 tests | Critical |
| **JavaScript Alerts** | 8 tests | Regression |
| **Drag and Drop** | 5 tests | Regression |
| **File Upload** | 3 tests | Regression |

### API Test Coverage

| Endpoint | Methods Tested |
|----------|----------------|
| `/posts` | GET, POST, PUT, PATCH, DELETE |
| `/users` | GET |
| `/comments` | GET, POST |

### Test Tags

- `@smoke` - Critical path tests for quick validation
- `@regression` - Full regression suite
- `@critical` - High-priority business-critical tests
- `@api` - API/backend tests

## 🔄 CI/CD Integration

### GitHub Actions Workflows

#### 1. Main Pipeline (`playwright.yml`)

Triggered on:
- Push to `main`, `master`, `develop`
- Pull requests to these branches
- Manual dispatch

Features:
- Parallel execution across Chrome, Firefox, and Safari
- Separate smoke test job for quick feedback
- API test job
- Artifact upload for reports and screenshots
- Test result merging

#### 2. Scheduled Regression (`scheduled-tests.yml`)

Triggered:
- Daily at 2:00 AM UTC
- Manual dispatch

Features:
- Full regression suite
- All browsers
- Extended artifact retention

### Pipeline Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    GitHub Actions                            │
├─────────────────────────────────────────────────────────────┤
│  On Push/PR:                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │  Smoke   │  │   API    │  │  Matrix  │                  │
│  │  Tests   │  │  Tests   │  │  Tests   │                  │
│  │(Chromium)│  │(Chromium)│  │ (All 3)  │                  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘                  │
│       │             │             │                          │
│       └─────────────┴─────────────┘                          │
│                     │                                        │
│              ┌──────▼──────┐                                │
│              │   Merge     │                                │
│              │  Reports    │                                │
│              └─────────────┘                                │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Decisions

### 1. Page Object Model (POM)

**Why:** Separates test logic from page interactions, making tests more readable and maintainable.

```typescript
// Instead of:
await page.locator('#username').fill('user');
await page.locator('#password').fill('pass');
await page.locator('button[type="submit"]').click();

// We use:
await loginPage.login('user', 'pass');
```

### 2. Custom Fixtures

**Why:** Provides dependency injection for page objects, reducing boilerplate in tests.

```typescript
// Fixtures automatically provide initialized page objects
test('should login', async ({ loginPage, secureAreaPage }) => {
  await loginPage.navigate();
  await loginPage.login(credentials.username, credentials.password);
  expect(await secureAreaPage.isLoaded()).toBe(true);
});
```

### 3. Centralized Test Data

**Why:** Single source of truth for test data, easy to update and maintain.

```typescript
// src/data/testData.ts
export const LoginCredentials = {
  valid: { username: 'tomsmith', password: 'SuperSecretPassword!' },
  invalid: { username: 'wrong', password: 'wrong' }
};
```

### 4. TypeScript

**Why:** Type safety catches errors at compile time, better IDE support, improved code documentation.

### 5. Tag-Based Test Organization

**Why:** Flexible test execution based on context (smoke vs regression, CI vs local).

## ✅ Best Practices Implemented

### Test Design
- ✅ Independent tests (no test dependencies)
- ✅ Descriptive test names
- ✅ Single assertion focus per test
- ✅ Proper setup/teardown with hooks
- ✅ Meaningful error messages

### Code Quality
- ✅ TypeScript for type safety
- ✅ ESLint for code consistency
- ✅ Consistent naming conventions
- ✅ Comprehensive JSDoc comments
- ✅ DRY principle (Don't Repeat Yourself)

### Reliability
- ✅ Auto-retry on CI
- ✅ Proper wait strategies (no arbitrary sleeps)
- ✅ Screenshot on failure
- ✅ Video recording on failure
- ✅ Trace collection for debugging

### CI/CD
- ✅ Parallel test execution
- ✅ Cross-browser testing
- ✅ Artifact preservation
- ✅ Scheduled regression runs
- ✅ Fast feedback with smoke tests

## 📈 Scalability & Maintainability

### Adding New Tests

1. **Create Page Object** (if new page):
   ```typescript
   // src/pages/NewPage.ts
   export class NewPage extends BasePage {
     protected readonly pageUrl = '/new-page';
     // Add locators and methods
   }
   ```

2. **Register in Fixtures**:
   ```typescript
   // src/fixtures/testFixtures.ts
   newPage: async ({ page }, use) => {
     await use(new NewPage(page));
   }
   ```

3. **Write Tests**:
   ```typescript
   // tests/e2e/new-page.spec.ts
   test('should do something', async ({ newPage }) => {
     await newPage.navigate();
     // Test logic
   });
   ```

### Scaling Recommendations

1. **Parallel Execution**: Already configured, scales with CI runners
2. **Sharding**: Use `--shard` flag for large test suites
3. **Visual Testing**: Add `@playwright/test` visual comparisons
4. **API Mocking**: Use `page.route()` for isolated testing
5. **Database Fixtures**: Implement data seeding for complex scenarios

### Team Onboarding

1. Clone repo and run `npm install`
2. Run `npx playwright install --with-deps`
3. Explore `tests/e2e/login.spec.ts` as a reference
4. Read Page Object files in `src/pages/`
5. Run `npm run test:ui` to explore tests visually

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `CI` | CI environment flag | `false` |
| `BASE_URL` | Application base URL | `https://the-internet.herokuapp.com` |

### Playwright Config Highlights

```typescript
// playwright.config.ts
{
  retries: process.env.CI ? 2 : 0,    // Retry only in CI
  workers: process.env.CI ? 1 : undefined, // Sequential in CI
  trace: 'on-first-retry',             // Trace on retry
  screenshot: 'only-on-failure',       // Screenshot on fail
  video: 'retain-on-failure'           // Video on fail
}
```

## 📝 Future Improvements

1. **Visual Regression Testing** - Add screenshot comparison tests
2. **Performance Testing** - Integrate Lighthouse CI
3. **Accessibility Testing** - Add axe-core integration
4. **Test Data Management** - Implement data factories
5. **Custom Reporters** - Add Slack/Teams notifications
6. **Docker Support** - Containerized test execution
7. **BDD Integration** - Add Cucumber for behavior-driven tests

## 📄 License

MIT License - feel free to use and modify for your projects.

---

**Author:** Numeo Assessment  
**Framework:** Playwright + TypeScript  
**Target Application:** https://the-internet.herokuapp.com/

