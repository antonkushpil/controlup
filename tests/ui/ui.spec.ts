import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

test.describe('Verify Inventory Items', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login();
  });

  test('Scenario 1: Verify Inventory Items', async ({ page }, testInfo) => {
    const expectedItemsCount = 6;

    console.log('Getting inventory items count...');
    const itemsCount = await inventoryPage.getInventoryItemsCount();
    expect(itemsCount, `Inventory should display exactly ${expectedItemsCount} items`).toBe(expectedItemsCount);
  });

  test('Scenario 2: Add Item to Cart', async ({ page }, testInfo) => {
    const expectedCartCount = '1';

    console.log('Adding first inventory item to cart...');
    await inventoryPage.addItemsToCart(expectedCartCount);

    console.log('Verifying cart badge displays the correct count...');
    const cartBadgeText = await inventoryPage.getCartBadgeText();
    expect(cartBadgeText, `Cart badge should display ${expectedCartCount} item`).toBe(expectedCartCount);

    console.log('Cleaning up: Removing items from cart if present...');
    await inventoryPage.removeAllItemsFromCart();
  });
});
