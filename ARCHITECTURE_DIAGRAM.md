# WDIO-Mocha Framework Architecture Diagram

## Overview
This is an enterprise-grade WebdriverIO (WDIO) test automation framework using the Mocha testing framework and Page Object Model (POM) pattern for testing the SauceDemo e-commerce application.

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           WDIO-Mocha Framework Architecture                      │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              CONFIGURATION LAYER                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │   wdio.conf.js  │────│  Environment.js │────│     .env        │            │
│  │                 │    │                 │    │                 │            │
│  │ - Runner: local │    │ - Loads ENV var │    │ - ENV=qa        │            │
│  │ - Framework:    │    │ - Reads config/ │    │                 │            │
│  │   Mocha         │    │   {env}.env     │    │                 │            │
│  │ - Specs:        │    │ - Exports:      │    │                 │            │
│  │   test/specs/   │    │   BASE_URL      │    │                 │            │
│  │ - Capabilities: │    │   BROWSER       │    │                 │            │
│  │   Chrome        │    │                 │    │                 │            │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘            │
│                                  │                                                │
│                                  ▼                                                │
│  ┌─────────────────────────────────────────────────────────────────────────┐      │
│  │                         config/ (Environment Files)                     │      │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐                    │      │
│  │  │ dev.env │  │ qa.env  │  │ uat.env │  │prod.env │                    │      │
│  │  │         │  │         │  │         │  │         │                    │      │
│  │  │ BASE_URL│  │ BASE_URL│  │ BASE_URL│  │ BASE_URL│                    │      │
│  │  │ BROWSER │  │ BROWSER │  │ BROWSER │  │ BROWSER │                    │      │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘                    │      │
│  └─────────────────────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                PAGE OBJECT LAYER                                │
│                              (test/pages/)                                      │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           BasePage.page.js                               │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │ - open(url)           → Navigate to URL & maximize window        │   │   │
│  │  │ - click(element)      → Wait for clickable & click               │   │   │
│  │  │ - setValue(element, text) → Wait for displayed & set value       │   │   │
│  │  │ - getText(element)     → Get element text                        │   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                      │                                          │
│              ┌───────────────────────┼───────────────────────┐                 │
│              ▼                       ▼                       ▼                 │
│  ┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐         │
│  │  LoginPage.page   │   │ InventoryPage.page│   │   CartPage.page   │         │
│  │                   │   │                   │   │                   │         │
│  │ - usernameTextBox │   │ - inventoryItems  │   │ - cartItemsName   │         │
│  │ - passwordTextBox │   │ - cartPage        │   │ - checkOutClick   │         │
│  │ - loginButton     │   │                   │   │                   │         │
│  │ - login(user,pass)│   │ - addProductsToCart│   │ - getCartProducts │         │
│  │                   │   │ - addMultipleToCart│   │ - checkOutClickBtn│         │
│  └───────────────────┘   └───────────────────┘   └───────────────────┘         │
│                                                                  │               │
│                                                                  ▼               │
│  ┌───────────────────┐   ┌───────────────────────────────────────────────┐     │
│  │ CheckOutPage.page │   │         CheckOutOverview.page.js              │     │
│  │                   │   │                                               │     │
│  │ - firstName       │   │ - productsLocator                            │     │
│  │ - lastName        │   │ - productsPrizeLocator                        │     │
│  │ - postalCode      │   │ - itemTotal                                  │     │
│  │ - clickContinue   │   │ - clickFinish                                │     │
│  │ - fillInformation │   │ - productsList() → Log products & prices      │     │
│  │   (fn, ln, pc)    │   │ - getProductPrize() → Calculate total         │     │
│  └───────────────────┘   │ - disPlayedPrize() → Get displayed total      │     │
│                          │ - clickFinishButton()                         │     │
│                          └───────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                 TEST DATA LAYER                                 │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                              testData/                                  │   │
│  │  ┌──────────────────────┐  ┌──────────────────────┐                    │   │
│  │  │  login-data.json     │  │  products-data.json  │                    │   │
│  │  │                      │  │                      │                    │   │
│  │  │ {                   │  │  {                   │                    │   │
│  │  │   "validUser1": {    │  │    "productsToAdd1": │                    │   │
│  │  │     "username": ..., │  │      ["Sauce Labs    │                    │   │
│  │  │     "password": ...  │  │       Backpack",     │                    │   │
│  │  │   },                 │  │       "Sauce Labs    │                    │   │
│  │  │   "validUser2": {...}│  │       Bike Light",    │                    │   │
│  │  │   ...                │  │       "Sauce Labs     │                    │   │
│  │  │ }                    │  │       Bolt T-Shirt"]  │                    │   │
│  │  │                      │  │    }                 │                    │   │
│  │  └──────────────────────┘  └──────────────────────┘                    │   │
│  │  ┌──────────────────────────────────────────────┐                       │   │
│  │  │  checkout-information.json                   │                       │   │
│  │  │  {                                          │                       │   │
│  │  │    "FirstName": "Kannan",                   │                       │   │
│  │  │    "LastName": "Sebastian",                 │                       │   │
│  │  │    "PostalCode": "641062"                  │                       │   │
│  │  │  }                                          │                       │   │
│  │  └──────────────────────────────────────────────┘                       │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                      │                                          │
│                                      ▼                                          │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                              fixtures/                                  │   │
│  │  ┌──────────────────────┐  ┌──────────────────────┐                    │   │
│  │  │   userFixture.js     │  │  productFixture.js   │                    │   │
│  │  │                      │  │                      │                    │   │
│  │  │ Uses JsonReader to   │  │  Uses JsonReader to  │                    │   │
│  │  │ load login-data.json │  │  load products-data  │                    │   │
│  │  └──────────────────────┘  └──────────────────────┘                    │   │
│  │  ┌──────────────────────────────────────────────┐                       │   │
│  │  │  checkoutInformationFixture.js              │                       │   │
│  │  │  Uses JsonReader to load checkout-info.json │                       │   │
│  │  └──────────────────────────────────────────────┘                       │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                  UTILITY LAYER                                  │
│                                   (utils/)                                      │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           JsonReader.js                                    │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │  static readJson(filepath)                                      │   │   │
│  │  │    → Reads file synchronously using fs.readFileSync              │   │   │
│  │  │    → Parses JSON and returns object                              │   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                 │
│  │  BrowserUtils   │  │   WaitUtils     │  │ ScreenshotUtils │                 │
│  │  (placeholder)  │  │  (placeholder)  │  │  (placeholder)  │                 │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                 │
│  │   DateUtils     │  │    Logger       │  │   VideoUtils    │                 │
│  │  (placeholder)  │  │  (placeholder)  │  │  (placeholder)  │                 │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                   TEST LAYER                                    │
│                                (test/specs/e2e/)                                │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                          login.spec.js                                    │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │  describe('SauceDemo E2E Testing')                               │   │   │
│  │  │    it('Verify user can login with Valid credentials')           │   │   │
│  │  │                                                                 │   │   │
│  │  │  1. LoginPage.open()                                           │   │   │
│  │  │     → Opens https://www.saucedemo.com/                         │   │   │
│  │  │                                                                 │   │   │
│  │  │  2. LoginPage.login(user, pass)                                 │   │   │
│  │  │     → Enters credentials from userFixture                       │   │   │
│  │  │     → Asserts URL: /inventory.html                              │   │   │
│  │  │                                                                 │   │   │
│  │  │  3. InventoryPage.addMultipleProductsToCart(products)           │   │   │
│  │  │     → Adds 3 products from productFixture                       │   │   │
│  │  │     → Asserts cart badge shows '3'                              │   │   │
│  │  │                                                                 │   │   │
│  │  │  4. InventoryPage.clickCartPage()                               │   │   │
│  │  │     → Navigates to cart                                          │   │   │
│  │  │     → Asserts URL: /cart.html                                   │   │   │
│  │  │                                                                 │   │   │
│  │  │  5. CartPage.getCartProducts()                                  │   │   │
│  │  │     → Gets actual products in cart                              │   │   │
│  │  │     → Asserts equals expected products                           │   │   │
│  │  │                                                                 │   │   │
│  │  │  6. CartPage.checkOutClickButton()                              │   │   │
│  │  │     → Navigates to checkout step 1                               │   │   │
│  │  │     → Asserts URL: /checkout-step-one.html                      │   │   │
│  │  │                                                                 │   │   │
│  │  │  7. CheckOutPage.fillInformation(fn, ln, pc)                     │   │   │
│  │  │     → Fills checkout info from checkoutInformationFixture       │   │   │
│  │  │     → Asserts URL: /checkout-step-two.html                       │   │   │
│  │  │                                                                 │   │   │
│  │  │  8. CheckoutValidation.productsList()                           │   │   │
│  │  │     → Logs products and prices                                   │   │   │
│  │  │                                                                 │   │   │
│  │  │  9. CheckoutValidation.getProductPrize()                        │   │   │
│  │  │     → Calculates total from prices                               │   │   │
│  │  │                                                                 │   │   │
│  │  │  10. CheckoutValidation.disPlayedPrize()                         │   │   │
│  │  │      → Gets displayed item total                                 │   │   │
│  │  │      → Asserts calculated == displayed                           │   │   │
│  │  │                                                                 │   │   │
│  │  │  11. CheckoutValidation.clickFinishButton()                      │   │   │
│  │  │      → Completes order                                           │   │   │
│  │  │      → Asserts URL: /checkout-complete.html                       │   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                 │
│  │ addToCart.spec  │  │  checkout.spec  │  │  purchase.spec  │                 │
│  │   (empty)       │  │   (empty)       │  │   (empty)       │                 │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                    HOOKS LAYER                                   │
│                                    (hooks/)                                      │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                 │
│  │  BeforeSuite.js │  │  BeforeTest.js  │  │  AfterTest.js   │                 │
│  │  (placeholder)  │  │  (placeholder)  │  │  (placeholder)  │                 │
│  │                 │  │                 │  │                 │                 │
│  │ - Setup before  │  │ - Setup before  │  │ - Cleanup after │                 │
│  │   test suite    │  │   each test     │  │   each test     │                 │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘                 │
│                                                                                 │
│  ┌─────────────────┐                                                            │
│  │  AfterSuite.js  │                                                            │
│  │  (placeholder)  │                                                            │
│  │                 │                                                            │
│  │ - Cleanup after │                                                            │
│  │   test suite    │                                                            │
│  └─────────────────┘                                                            │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              DATA FLOW DIAGRAM                                  │
└─────────────────────────────────────────────────────────────────────────────────┘

Test Execution Flow:
┌──────────────┐
│   .env       │ → Sets ENV=qa
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Environment.js   │ → Loads config/qa.env (BASE_URL, BROWSER)
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  wdio.conf.js    │ → Uses Environment constants for configuration
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Test Spec       │ → login.spec.js
└──────┬───────────┘
       │
       ├─────────────────────────────────────────────────────────────┐
       │                                                             │
       ▼                                                             ▼
┌──────────────────┐                                      ┌──────────────────┐
│  Page Objects    │                                      │  Fixtures        │
│  - LoginPage     │                                      │  - userFixture   │
│  - InventoryPage │                                      │  - productFixture│
│  - CartPage      │                                      │  - checkoutInfo  │
│  - CheckOutPage  │                                      └────────┬─────────┘
│  - CheckOutOverview│                                        │
└──────────────────┘                                        ▼
                                                            ┌──────────────────┐
                                                            │  JsonReader      │
                                                            │  - Reads JSON    │
                                                            │  - Returns data  │
                                                            └────────┬─────────┘
                                                                     │
                                                                     ▼
                                                            ┌──────────────────┐
                                                            │  testData/       │
                                                            │  - login-data    │
                                                            │  - products-data │
                                                            │  - checkout-info │
                                                            └──────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              KEY DESIGN PATTERNS                                │
└─────────────────────────────────────────────────────────────────────────────────┘

1. **Page Object Model (POM)**
   - Each page has its own class extending BasePage
   - Locators defined as getters
   - Business logic encapsulated in methods
   - Single responsibility principle

2. **Environment Configuration**
   - Multi-environment support (dev, qa, uat, prod)
   - Environment variables externalized
   - Centralized configuration management

3. **Test Data Separation**
   - Test data in JSON files
   - Fixtures as data access layer
   - Reusable across tests

4. **Utility Layer**
   - Common functionality in utility classes
   - JsonReader for data loading
   - Placeholder utilities for future expansion

5. **Test Organization**
   - E2E tests in test/specs/e2e/
   - Descriptive test names
   - Clear test steps with comments

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              TECHNOLOGY STACK                                   │
└─────────────────────────────────────────────────────────────────────────────────┘

- **Test Framework**: WebdriverIO v9.27.2
- **Test Runner**: Mocha Framework
- **Language**: JavaScript (CommonJS)
- **Environment Management**: dotenv v17.4.2
- **Target Application**: SauceDemo (https://www.saucedemo.com)
- **Browser**: Chrome (configurable via environment)
- **Reporting**: Spec Reporter

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              FILE STRUCTURE SUMMARY                             │
└─────────────────────────────────────────────────────────────────────────────────┘

```
WDIO-Mocha-Framework/
├── .env                          # Active environment selector
├── wdio.conf.js                  # WDIO configuration
├── package.json                  # Dependencies and scripts
├── README.md                     # Documentation
│
├── config/                       # Environment configurations
│   ├── dev.env
│   ├── qa.env
│   ├── uat.env
│   └── prod.env
│
├── constants/                    # Constants and environment management
│   └── Environment.js
│
├── test/                         # Test implementation
│   ├── pages/                    # Page objects (POM)
│   │   ├── BasePage.page.js
│   │   ├── LoginPage.page.js
│   │   ├── InventoryPage.page.js
│   │   ├── CartPage.page.js
│   │   ├── CheckOutPage.page.js
│   │   └── CheckOutOverview.page.js
│   └── specs/                    # Test specifications
│       └── e2e/
│           ├── login.spec.js
│           ├── addToCart.spec.js
│           ├── checkout.spec.js
│           └── purchase.spec.js
│
├── testData/                     # Test data (JSON)
│   ├── login-data.json
│   ├── products-data.json
│   └── checkout-information.json
│
├── fixtures/                     # Data access layer
│   ├── userFixture.js
│   ├── productFixture.js
│   └── checkoutInformationFixture.js
│
├── utils/                        # Utility classes
│   ├── JsonReader.js
│   ├── BrowserUtils.js
│   ├── DateUtils.js
│   ├── Logger.js
│   ├── ScreenshotUtils.js
│   ├── VideoUtils.js
│   └── WaitUtils.js
│
├── hooks/                        # Test lifecycle hooks
│   ├── BeforeSuite.js
│   ├── BeforeTest.js
│   ├── AfterTest.js
│   └── AfterSuite.js
│
└── logs/                         # Execution logs
    └── execution.log
```

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              TEST EXECUTION COMMAND                              │
└─────────────────────────────────────────────────────────────────────────────────┘

```bash
npm run wdio
# or
wdio run ./wdio.conf.js
```

This command:
1. Reads .env to determine active environment
2. Loads environment-specific configuration from config/{env}.env
3. Initializes WebdriverIO with wdio.conf.js settings
4. Executes all test specs in test/specs/**/*.js
5. Generates test reports using spec reporter
