const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

// list of flights
class ReservePage extends BasePage {
  header = By.tagName('h3');
  chooseButtons = By.xpath("//input[@value='Choose This Flight']");

  async waitForPage() {
    await this.waitForTitle('BlazeDemo - reserve');
  }

  async getHeader() {
    return this.getText(this.header);
  }

  // number starts from 1
  async chooseFlight(number) {
    await this.click(By.xpath("(//input[@value='Choose This Flight'])[" + number + ']'));
  }

  async getFlightCount() {
    await this.find(this.chooseButtons);
    return (await this.driver.findElements(this.chooseButtons)).length;
  }
}

module.exports = ReservePage;
