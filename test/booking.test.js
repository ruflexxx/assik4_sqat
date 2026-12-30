// Book a flight with title checkpoints (test case from Assignment 2), now with POM
// Locators and actions are in pages/, here are only the steps and checks

const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const assert = require('assert');

const HomePage = require('../pages/HomePage');
const ReservePage = require('../pages/ReservePage');
const PurchasePage = require('../pages/PurchasePage');
const ConfirmationPage = require('../pages/ConfirmationPage');

// test data
const passenger = {
  name: 'Radmir Test',
  address: 'Mangilik El 55',
  city: 'Astana',
  state: 'Astana',
  zipCode: '010000',
  cardType: 'Visa',
  cardNumber: '4111111111111111',
  nameOnCard: 'Radmir Test',
};

describe('Book a flight (blazedemo) - Page Object Model', function () {
  this.timeout(60000);
  let driver;

  before(async function () {
    const options = new chrome.Options();
    options.addArguments('--window-size=1280,800');
    if (process.env.HEADLESS) options.addArguments('--headless=new');
    driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  it('should book a flight from Paris to London', async function () {
    const homePage = new HomePage(driver);
    const reservePage = new ReservePage(driver);
    const purchasePage = new PurchasePage(driver);
    const confirmationPage = new ConfirmationPage(driver);

    // 1. home page
    await homePage.open();
    assert.strictEqual(await homePage.getTitle(), 'BlazeDemo');
    await homePage.saveScreenshot('1_home_page');
    await homePage.searchFlights('Paris', 'London');

    // 2. list of flights
    await reservePage.waitForPage();
    assert.strictEqual(await reservePage.getHeader(), 'Flights from Paris to London:');
    assert.ok(await reservePage.getFlightCount() > 0, 'no flights found');
    await reservePage.saveScreenshot('2_reserve_page');
    await reservePage.chooseFlight(1);

    // 3. purchase form
    await purchasePage.waitForPage();
    await purchasePage.fillForm(passenger);
    await purchasePage.saveScreenshot('3_purchase_form');
    await purchasePage.purchase();

    // 4. confirmation
    await confirmationPage.waitForPage();
    assert.strictEqual(await confirmationPage.getHeader(), 'Thank you for your purchase today!');
    const id = await confirmationPage.getBookingId();
    console.log('      booking id: ' + id);
    assert.ok(id.length > 0);
    await confirmationPage.saveScreenshot('4_confirmation');
  });
});
