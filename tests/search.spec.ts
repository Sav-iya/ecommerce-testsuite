import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';

test.describe('Product Search Tests', () => {

  test('search returns results @smoke', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto();
    await productPage.searchProduct('T-Shirt');
    await expect(page.getByText('Searched Products')).toBeVisible();
    const count = await productPage.getResultCount();
    expect(count).toBeGreaterThan(0);
  });

});
