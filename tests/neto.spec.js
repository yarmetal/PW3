import { test, expect } from '@playwright/test';
import { email, password } from '../user';

test('invalidLogin', async ({ page }) => {
  await page.goto('https://netology.ru/');
  await page.screenshot({ path: '1.png' });
  await page.getByRole('link', { name: 'Войти' }).click();
  await page.screenshot({ path: '2.png' });
  await page.getByText('Войти по почте').click();
  await page.screenshot({ path: '3.png' });
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('dfgdfg');
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill('xbvxfbxfb');
  await page.screenshot({ path: '4.png' });
  await page.getByTestId('login-submit-btn').click();
  await page.getByTestId('cookies-submit-btn').click();
  await page.screenshot({ path: '5.png' });
  await expect(page.locator("[data-testid='advanced-iframe']').contentFrame().getByTestId('silhouette-container")).toBeVisible;
})

test('validLogin', async ({ page }) => {
  await page.goto('https://netology.ru/');
  await page.screenshot({ path: '6.png' });
  await page.getByRole('link', { name: 'Войти' }).click();
  await page.screenshot({ path: '7.png' });
  await page.getByText('Войти по почте').click();
  await page.screenshot({ path: '8.png' });
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill(password);
  await page.screenshot({ path: '9.png' });
  await page.getByTestId('login-submit-btn').click();
  await page.getByTestId('cookies-submit-btn').click();
  await page.screenshot({ path: '10.png' });
  await expect(page.locator("[data-testid='advanced-iframe']').contentFrame().getByTestId('silhouette-container")).toBeVisible;
})