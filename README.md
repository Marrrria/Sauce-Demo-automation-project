## Setup
`npm install`
`npx playwright install`


## Run tests
Headless, all browsers: 
`npx playwright test` 

Run tests in headed mode (see browser): 
`npx playwright test --headed` 

Run tests in a specific browser: 
`npx playwright test --project=Chromium`

Run specific test file: 
`npx playwright test tests/login.spec.ts`

## Docker
`docker build -t playwright-tests .`
`docker run --rm playwright-tests`

## Docker with Report Volume
Mount volumes to save reports and screenshots locally:

Run tests with volume mounts:
docker run --rm \
  -v $(pwd)/playwright-report:/app/playwright-report \
  -v $(pwd)/test-results:/app/test-results \
  playwright-tests

## Reports
`npx playwright show-report`

## Project Structure
.
├── src/pom/                    # Page Object Model classes
│   ├── base-page.ts           # Base class for all pages
│   ├── login-page.ts          # Login page POM
│   ├── products-page.ts       # Products page POM
│   ├── cart-page.ts           # Cart page POM
│   ├── checkout-page.ts       # Checkout page POM
│   ├── common-enums.ts        # Shared enums
│   ├── utils/
│   │   ├── auth.ts            # Login helper
│   │   └── csv-reader.ts      # CSV data reader
│   └── index.ts               # POM exports
├── tests/                      # Test files
├── data/                       # Test data (users, checkout info)
├── fixtures/                   # Playwright fixtures
├── playwright.config.ts        # Playwright configuration
├── package.json               # Dependencies and scripts
└── README.md                  # This file
