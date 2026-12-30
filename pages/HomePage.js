const { By, Select } = require('selenium-webdriver');
const BasePage = require('./BasePage');

// https://blazedemo.com/ - choose the cities
class HomePage extends BasePage {
  fromSelect = By.name('fromPort');
  toSelect = By.name('toPort');
  findButton = By.css("input[type='submit']");

  async open() {
    await this.driver.get('https://blazedemo.com/');
    await this.waitForTitle('BlazeDemo');
  }

  async searchFlights(from, to) {
    await new Select(await this.find(this.fromSelect)).selectByVisibleText(from);
    await new Select(await this.find(this.toSelect)).selectByVisibleText(to);
    await this.click(this.findButton);
  }
}

module.exports = HomePage;
