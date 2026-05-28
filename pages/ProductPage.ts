import { Page, Locator } from '@playwright/test';

export class ProductPage {
  private searchInput: Locator;
  private searchBtn: Locator;

  constructor(private page: Page) {
    this.searchInput = page.locator('#search_product');
    this.searchBtn   = page.locator('#submit_search');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async searchProduct(term: string) {
    await this.searchInput.fill(term);
    await this.searchBtn.click();
  }

  async getResultCount(): Promise<number> {
    return await this.page.locator('.productinfo').count();
  }

  async addFirstProductToCart() {
    const firstProduct = this.page.locator('.productinfo').first();
    await firstProduct.hover();
    await this.page.getByText('Add to cart').first().click();
  }
}
