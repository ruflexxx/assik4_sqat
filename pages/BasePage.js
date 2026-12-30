const { until } = require('selenium-webdriver');
const fs = require('fs');

// common actions for all pages, every page class extends this one
class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.timeout = 10000;
  }

  // explicit wait for the element, then return it
  async find(locator) {
    const element = await this.driver.wait(until.elementLocated(locator), this.timeout);
    await this.driver.wait(until.elementIsVisible(element), this.timeout);
    return element;
  }

  async click(locator) {
    await (await this.find(locator)).click();
  }

  async type(locator, text) {
    const element = await this.find(locator);
    await element.clear();
    await element.sendKeys(text);
  }

  async getText(locator) {
    return (await this.find(locator)).getText();
  }

  async waitForTitle(title) {
    await this.driver.wait(until.titleIs(title), this.timeout);
  }

  async getTitle() {
    return this.driver.getTitle();
  }

  async saveScreenshot(name) {
    fs.mkdirSync('screenshots', { recursive: true });
    const image = await this.driver.takeScreenshot();
    fs.writeFileSync('screenshots/' + name + '.png', image, 'base64');
  }
}

module.exports = BasePage;
