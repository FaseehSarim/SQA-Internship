export class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.pdp-mod-product-badge-title');
    this.price = page.locator('.pdp-price').first();
    
    this.freeShipping = page
    .getByText(/free (shipping|delivery)/i)
    .filter({ visible: true })
    .first();
  }

  async hasFreeShipping() {
    try {
      await this.freeShipping.waitFor({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
  
}