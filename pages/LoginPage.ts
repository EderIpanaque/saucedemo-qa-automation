import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async signIn() {
    const { SAUCE_USER, SAUCE_PASSWORD } = process.env;
    if (!SAUCE_USER || !SAUCE_PASSWORD) {
      throw new Error('Completa SAUCE_USER y SAUCE_PASSWORD en .env. Consulta el README.');
    }
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page.getByTestId('username').fill(SAUCE_USER);
    await this.page.getByTestId('password').fill(SAUCE_PASSWORD);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }
}
