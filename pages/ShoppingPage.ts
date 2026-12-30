import type { Page } from '@playwright/test';

export class ShoppingPage {
  constructor(private readonly page: Page) {}

  get badge() { return this.page.getByTestId('shopping-cart-badge'); }
  get cartItems() { return this.page.getByTestId('cart-list').getByTestId('inventory-item'); }

  async addProduct(name: string) {
    const product = this.page.getByTestId('inventory-item').filter({
      has: this.page.getByText(name, { exact: true }),
    });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async startCheckout() {
    await this.page.getByRole('button', { name: 'Checkout', exact: true }).click();
  }
}
