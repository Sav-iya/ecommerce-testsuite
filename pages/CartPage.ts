import { Page, Locator } from '@playwright/test';

export class CartPage {
  private cartItems: Locator;
  private proceedToCheckout: Locator;

  constructor(private page: Page) {
    this.cartItems         = page.locator('.cart_product');
    this.proceedToCheckout = page.getByText('Proceed To Checkout');
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  async getItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeFirstItem() {
    await this.page.locator('.cart_quantity_delete').first().click();
  }
}
