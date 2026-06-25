import { test } from '@playwright/test';
import { config } from '../config/env';
import { LoginPage } from '../pages/LoginPage';

test('Login to SolarSquare', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();

  await loginPage.login(
    config.username,
    config.password
  );    
});
