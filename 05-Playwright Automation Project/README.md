# Daraz.pk UI Automation (Playwright)

End-to-end UI tests for Daraz.pk using Playwright, JavaScript and the Page Object Model.

## Setup
Install Node.js (LTS), then run:

```bash
npm install
npx playwright install chromium
```

## Run the tests
```bash
npx playwright test
npx playwright test --headed
npx playwright show-report
```

## Structure
- `pages/` - page objects (home, search results, product)
- `tests/daraz.spec.js` - test cases
- `playwright.config.js` - configuration

## Test coverage
1. Homepage loads
2. Search for "electronics"
3. Brand filter (DAN TECHNOLOGY)
4. Price filter (500-5000 PKR)
5. Product count is greater than zero
6. Product details page loads
7. Free Shipping check (result is shown in the report)

## Note
These tests run against the live site, so changes in its layout or stock can affect them.