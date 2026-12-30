import type { Page } from '@playwright/test';

type Customer = { firstName: string; lastName: string; postalCode: string };

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get postalCode() { return this.page.getByTestId('postalCode'); }
  get error() { return this.page.getByTestId('error'); }
  get summary() { return this.page.getByTestId('checkout-summary-container'); }
  get confirmation() { return this.page.getByTestId('complete-header'); }

  async submitInformation(customer: Customer) {
    await this.page.getByTestId('firstName').fill(customer.firstName);
    await this.page.getByTestId('lastName').fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish', exact: true }).click();
  }
}
