const { By, Select } = require('selenium-webdriver');
const BasePage = require('./BasePage');

// passenger and payment form
class PurchasePage extends BasePage {
  nameInput = By.id('inputName');
  addressInput = By.id('address');
  cityInput = By.id('city');
  stateInput = By.id('state');
  zipInput = By.id('zipCode');
  cardTypeSelect = By.id('cardType');
  cardNumberInput = By.id('creditCardNumber');
  nameOnCardInput = By.id('nameOnCard');
  purchaseButton = By.xpath("//input[@value='Purchase Flight']");

  async waitForPage() {
    await this.waitForTitle('BlazeDemo Purchase');
  }

  async fillForm(passenger) {
    await this.type(this.nameInput, passenger.name);
    await this.type(this.addressInput, passenger.address);
    await this.type(this.cityInput, passenger.city);
    await this.type(this.stateInput, passenger.state);
    await this.type(this.zipInput, passenger.zipCode);
    await new Select(await this.find(this.cardTypeSelect)).selectByVisibleText(passenger.cardType);
    await this.type(this.cardNumberInput, passenger.cardNumber);
    await this.type(this.nameOnCardInput, passenger.nameOnCard);
  }

  async purchase() {
    await this.click(this.purchaseButton);
  }
}

module.exports = PurchasePage;
