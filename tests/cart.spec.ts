import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Tests', () => {

  test('cart is empty by default', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.goto();
    expect(await cartPage.getItemCount()).toBe(0);
  });

  test('add product to cart @smoke', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage    = new CartPage(page);
    await productPage.goto();
    await productPage.addFirstProductToCart();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await cartPage.goto();
    expect(await cartPage.getItemCount()).toBe(1);
  });

});
