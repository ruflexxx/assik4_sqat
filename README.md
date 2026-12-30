# radmir_selenium_assik4

Assignment 4 - Page Object Model (JavaScript + Mocha)

The flight booking test from Assignment 2 (blazedemo.com), rewritten with POM.

- `pages/BasePage.js` - common actions (waits, click, type, screenshot)
- `pages/HomePage.js` - choose the cities
- `pages/ReservePage.js` - choose a flight
- `pages/PurchasePage.js` - fill the form and buy
- `pages/ConfirmationPage.js` - result and booking id
- `test/booking.test.js` - test steps and checks

Run:
```
npm install
npm test
```
`npm run report` runs the test and creates an HTML report in `report/test_report.html`.

To run without a browser window: `HEADLESS=1 npm test`

Screenshots are saved in `screenshots/`.
