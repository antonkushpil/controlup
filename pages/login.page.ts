import { BasePage } from './base.page';
import { Page, Locator } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly loginField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loginField = page.locator('input[placeholder="Username"]');
    this.passwordField = page.locator('input[placeholder="Password"]');
    this.loginButton = page.locator('input[type="submit"]');
  }

  async login(username: string = 'standard_user', password: string = 'secret_sauce') {
    await this.loginField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}