const { By } = require('selenium-webdriver');
const BasePage = require('./BasePage');

// page after buying the ticket
class ConfirmationPage extends BasePage {
  header = By.css('.container h1');
  bookingId = By.xpath("//td[text()='Id']/following-sibling::td");

  async waitForPage() {
    await this.waitForTitle('BlazeDemo Confirmation');
  }

  async getHeader() {
    return this.getText(this.header);
  }

  async getBookingId() {
    return this.getText(this.bookingId);
  }
}

module.exports = ConfirmationPage;
