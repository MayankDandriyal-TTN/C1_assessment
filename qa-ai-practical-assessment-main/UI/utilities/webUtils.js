/* Thin wrapper over common Playwright locator actions so page objects stay readable.
 * Auto-waiting is native to Playwright locators - this exists for consistency/logging,
 * not to reintroduce manual waits. */
const logger = require('../../commonUtils/loggerUtil');

class WebUtils {
  constructor(page) {
    this.page = page;
  }

  async goto(path, options = {}) {
    const maxAttempts = 3;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        logger.step(`Navigate ${path}`);
        await this.page.goto(path, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
          ...options,
        });
        return;
      } catch (error) {
        if (attempt === maxAttempts) throw error;
        await this.page.waitForTimeout(1000 * attempt);
      }
    }
  }

  async fill(locator, value, label) {
    logger.step(`Fill ${label ?? ''}`);
    await locator.fill(value);
  }

  async click(locator, label) {
    logger.step(`Click ${label ?? ''}`);
    await locator.click();
  }

  async waitForVisible(locator) {
    await locator.waitFor({ state: 'visible' });
  }
}

module.exports = { WebUtils };
