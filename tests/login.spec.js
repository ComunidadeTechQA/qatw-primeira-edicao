import { test, expect } from '@playwright/test';

test('Não deve logar quando o código de autenticação é inválido', async ({ page }) => {
  await page.goto('http://paybank-mf-auth:3000/');
  await page.getByRole('textbox', { name: 'Digite seu CPF' }).fill('00000014141');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: '0' }).click();
  await page.getByRole('button', { name: '7' }).click();
  await page.getByRole('button', { name: '9' }).click();
  await page.getByRole('button', { name: '1' }).click();
  await page.getByRole('button', { name: '3' }).click();
  await page.getByRole('button', { name: '5' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.locator('span')).toContainText('Acesso negado. Por favor, tente novamente.');
});