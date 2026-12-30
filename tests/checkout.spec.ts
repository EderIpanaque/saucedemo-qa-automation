import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ShoppingPage } from '../pages/ShoppingPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const product = 'Sauce Labs Backpack';
const customer = { firstName: 'Ana', lastName: 'Prueba', postalCode: '15001' };

test.beforeEach(async ({ page }) => {
  await test.step('Iniciar sesión con el perfil estándar', async () => {
    await new LoginPage(page).signIn();
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });

  await test.step('Verificar la mochila en el carrito y abrir el checkout', async () => {
    const shop = new ShoppingPage(page);
    await shop.addProduct(product);
    await expect(shop.badge).toHaveText('1');
    await shop.openCart();
    await expect(shop.cartItems).toHaveCount(1);
    await expect(shop.cartItems.getByTestId('inventory-item-name')).toHaveText(product);
    await expect(shop.cartItems.getByTestId('item-quantity')).toHaveText('1');
    await shop.startCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  });
});

test('CP-01 | Completar la compra con el producto y los importes esperados', async ({ page }) => {
  const checkout = new CheckoutPage(page);

  await test.step('Validar el detalle y los importes antes de confirmar', async () => {
    await checkout.submitInformation(customer);
    const summary = checkout.summary;
    await expect(summary).toBeVisible();
    await expect(summary.getByTestId('inventory-item-name')).toHaveText(product);
    await expect(summary.getByTestId('item-quantity')).toHaveText('1');
    await expect(summary.getByTestId('subtotal-label')).toHaveText('Item total: $29.99');
    await expect(summary.getByTestId('tax-label')).toHaveText('Tax: $2.40');
    await expect(summary.getByTestId('total-label')).toHaveText('Total: $32.39');
  });

  await test.step('Finalizar y verificar la confirmación del pedido', async () => {
    await checkout.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkout.confirmation).toHaveText('Thank you for your order!');
  });
});

test('CP-02 | Impedir el avance cuando falta el código postal', async ({ page }) => {
  const checkout = new CheckoutPage(page);

  await test.step('Omitir solo el código postal y comprobar el bloqueo', async () => {
    await checkout.submitInformation({ ...customer, postalCode: '' });
    await expect(checkout.error).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkout.postalCode).toBeEditable();
    await expect(checkout.summary).not.toBeVisible();
  });
});
