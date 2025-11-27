import { BasePage } from './base.page';
import { Page, Locator } from '@playwright/test';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly addToCartButtons: Locator;
  readonly removeButton: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.addToCartButtons = page.locator('[data-test*="add-to-cart-sauce-labs"]');
    this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    this.removeButtons = page.locator('[data-test*="remove"]');
  }

  async getInventoryItemsCount() {
    return await this.inventoryItems.count();
  }

  async addItemsToCart(count: string) {
    for (let i = 0; i < Number(count); i++) {
      await this.addToCartButtons.first().click();
    }
  }

  async getCartBadgeText() {
    return await this.cartBadge.textContent() || '';
  }

  async removeAllItemsFromCart() {
    const cartBadgeVisible = await this.cartBadge.isVisible().catch(() => false);
    
    if (cartBadgeVisible) {
      const removeButtonCount = await this.removeButtons.count();
      
      for (let i = 0; i < removeButtonCount; i++) {
        await this.removeButtons.first().click();
      }
    }
  }
}