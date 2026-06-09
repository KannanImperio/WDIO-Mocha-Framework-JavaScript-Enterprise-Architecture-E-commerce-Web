 
# //NOTE - S1 Initialise Node project :

npm init -y          => pakage.json

# //NOTE - S2 Install WDIO latest version : 

npm init wdio@latest .   => 
It will creates 
* node modules
* wdio.config.js
* tests folder
* package-lock.json

# //NOTE - S3 Environment Management
* npm install dotenv
* dotenv is a Node.js package used to load environment variables from a .env file into process.env, allowing sensitive data and configuration values to be managed outside the source code.
* We use dotenv in automation frameworks to externalize environment-specific configurations such as URLs, credentials, API keys, and database details, making the framework secure, maintainable, and environment-independent.
# //NOTE - S4 JSON Schemas Validation : 
* npm install ajv => Another Json Validator 

# //NOTE - Framework Architecture : 

wdio-framework/

│
├── tests/
│   ├── smoke/
│   ├── regression/
│   ├── sanity/
│   └── e2e/
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   └── BasePage.js
│
├── testData/
│   ├── loginData.json
│   ├── users.json
│   └── products.json
│
├── fixtures/
│   ├── userFixture.js
│   └── productFixture.js
│
├── utils/
│   ├── JsonReader.js
│   ├── WaitUtils.js
│   ├── BrowserUtils.js
│   ├── ScreenshotUtils.js
│   ├── VideoUtils.js
│   ├── DateUtils.js
│   └── Logger.js
│
├── constants/
│   ├── Messages.js
│   ├── Urls.js
│   └── Environment.js
│
├── config/
│   ├── dev.env
│   ├── qa.env
│   ├── uat.env
│   └── prod.env
│
├── hooks/
│   ├── BeforeSuite.js
│   ├── BeforeTest.js
│   ├── AfterTest.js
│   └── AfterSuite.js
│
├── reports/
│   ├── allure-results/
│   ├── allure-report/
│   ├── screenshots/
│   └── videos/
│
├── logs/
│   └── execution.log
│
├── .env
│
├── wdio.conf.js
│
├── package.json
│
└── README.md

# //NOTE - Case Sensitive :
* Variables -> camelCase ✅
* Functions / Methods → camelCase ✅
* Class Names → PascalCase ✅
* Page Object Files → PascalCase ✅
* Spec Files → kebab-case ✅
* Folder Names → kebab-case or lowercase ✅
* Constants → UPPER_SNAKE_CASE ✅
* Environment Variables → UPPER_SNAKE_CASE ✅
* Locator Names → Meaningful camelCase ✅
* Test Names → Lower Case ✅
* Custom Commands → Verb-Based Names ✅
* Utility Files → PascalCase ✅
* Test Data Files → camelCase or kebab-case ✅
* loginData.json
checkoutData.json

or

login-data.json
checkout-data.json
  
  # //NOTE - S5 Create the framework Folders and files from the scratch.