const { WebUtils } = require('../utilities/webUtils');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.web = new WebUtils(page);
    this.productCard = page.locator('[data-test="product-name"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
    this.addToCompareButton = page.locator('[data-test="add-to-compare"]');
    this.increaseQuantityButton = page.locator('[data-test="increase-quantity"]');
    this.cartQuantity = page.locator('[data-test="cart-quantity"]');
    this.navHome = page.locator('[data-test="nav-home"]');
    this.navCategories = page.locator('[data-test="nav-categories"]');
  }

  /** Product cards on the listing that are not marked out of stock. */
  get inStockProductCards() {
    return this.page
      .locator('a[href*="/product/"]')
      .filter({ has: this.page.locator('[data-test="product-name"]') })
      .filter({ hasNotText: /Out of stock/i });
  }

  async goto() {
    await this.web.goto('/');
  }

  async waitForProductListing() {
    await this.productCard.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async openProductByIndex(index) {
    await this.productCard.nth(index).click();
  }

  async getCurrentProductName() {
    const heading = this.page.locator('h1').first();
    if (await heading.isVisible().catch(() => false)) {
      return (await heading.innerText()).trim();
    }
    return (await this.page.locator('[data-test="product-name"]').first().innerText()).trim();
  }

  async #openInStockCardByIndex(index) {
    await this.inStockProductCards.nth(index).locator('[data-test="product-name"]').click();
    return this.isAddToCartEnabled();
  }

  /**
   * Opens a product detail page where Add to cart is enabled.
   * Skips listing cards marked "Out of stock".
   * @returns {Promise<string>} opened product name
   */
  async openFirstInStockProduct() {
    const preferredNames = [
      'Bolt Cutters',
      'Slip Joint Pliers',
      'Claw Hammer',
      'Hammer',
      'Thor Hammer',
      'Pliers',
      'Screwdriver',
      'Combination Pliers',
    ];

    await this.goto();
    await this.waitForProductListing();

    for (const name of preferredNames) {
      const card = this.inStockProductCards
        .filter({ has: this.page.locator('[data-test="product-name"]', { hasText: new RegExp(`^${name}$`, 'i') }) })
        .first();
      if (!(await card.count())) continue;
      await card.locator('[data-test="product-name"]').click();
      if (await this.isAddToCartEnabled()) return this.getCurrentProductName();
      await this.goto();
      await this.waitForProductListing();
    }

    const count = await this.inStockProductCards.count();
    for (let i = 0; i < count; i += 1) {
      if (i > 0) {
        await this.goto();
        await this.waitForProductListing();
      }
      if (await this.#openInStockCardByIndex(i)) return this.getCurrentProductName();
    }

    throw new Error('No in-stock product found on the home page');
  }

  /**
   * Opens a different in-stock product than excludeName (exact match, case-insensitive).
   * @returns {Promise<string>} opened product name
   */
  async openAnotherInStockProduct(excludeName) {
    await this.goto();
    await this.waitForProductListing();

    const count = await this.inStockProductCards.count();
    const names = [];
    for (let i = 0; i < count; i += 1) {
      names.push((await this.inStockProductCards.nth(i).locator('[data-test="product-name"]').innerText()).trim());
    }

    for (let i = 0; i < names.length; i += 1) {
      if (excludeName && names[i].toLowerCase() === String(excludeName).toLowerCase()) continue;
      await this.goto();
      await this.waitForProductListing();
      await this.inStockProductCards.nth(i).locator('[data-test="product-name"]').click();
      if (await this.isAddToCartEnabled()) return this.getCurrentProductName();
    }

    throw new Error('No alternate in-stock product found on the home page');
  }

  async isAddToCartEnabled() {
    await this.addToCartButton.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    return this.addToCartButton.isEnabled().catch(() => false);
  }

  async openProductByName(name) {
    await this.goto();
    await this.waitForProductListing();
    await this.page.locator('[data-test="product-name"]', { hasText: new RegExp(`^${name}$`, 'i') }).first().click();
  }

  /**
   * Opens a product by name only if it is in stock on the listing.
   * Falls back to the first in-stock product when the named one is unavailable.
   * @returns {Promise<string>} opened product name
   */
  async openInStockProductByName(name) {
    await this.goto();
    await this.waitForProductListing();

    const card = this.inStockProductCards
      .filter({ has: this.page.locator('[data-test="product-name"]', { hasText: new RegExp(`^${name}$`, 'i') }) })
      .first();

    if (await card.count()) {
      await card.locator('[data-test="product-name"]').click();
      if (await this.isAddToCartEnabled()) return this.getCurrentProductName();
      await this.goto();
      await this.waitForProductListing();
    }

    await this.inStockProductCards.first().locator('[data-test="product-name"]').click();
    if (await this.isAddToCartEnabled()) return this.getCurrentProductName();

    throw new Error(`No in-stock product available (requested: ${name})`);
  }

  async addCurrentProductToCart() {
    await this.addToCartButton.waitFor({ state: 'visible' });
    await this.page.waitForFunction(
      () => {
        const btn = document.querySelector('[data-test="add-to-cart"]');
        return btn && !btn.disabled;
      },
      null,
      { timeout: 15000 },
    );

    const previousQty = Number.parseInt((await this.cartQuantity.textContent().catch(() => '0')) || '0', 10) || 0;
    await this.addToCartButton.click();

    await this.page.waitForFunction(
      (prev) => {
        const el = document.querySelector('[data-test="cart-quantity"]');
        if (!el) return false;
        const qty = Number.parseInt(el.textContent || '0', 10) || 0;
        return qty > prev;
      },
      previousQty,
      { timeout: 15000 },
    );
  }

  async addCurrentProductToFavorites() {
    await this.addToFavoritesButton.click();
  }

  async addCurrentProductToCompare() {
    await this.addToCompareButton.click();
  }

  async increaseQuantity(times = 1) {
    for (let i = 0; i < times; i += 1) {
      await this.increaseQuantityButton.click();
    }
  }
}

module.exports = { ProductsPage };
