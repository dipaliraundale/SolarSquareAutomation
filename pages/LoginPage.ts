import { Page } from '@playwright/test';
import { config } from '../config/env';
import { BasePage } from './BasePage';
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.page.goto(config.baseUrl);
  }

  async login(username: string, password: string) {
    await this.page.getByRole('textbox', { name: 'Email ID' }).fill(username);

    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);

    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}