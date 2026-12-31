export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"]');
  }

    brandCheckbox(brand) {
    return this.page
      .locator('label.ant-checkbox-wrapper')
      .filter({ hasText: brand })
      .first();
  }

    async filterByPrice(min, max) {
    await this.page.getByPlaceholder('Min', { exact: true }).fill(String(min));
    const maxBox = this.page.getByPlaceholder('Max', { exact: true });
    await maxBox.fill(String(max));
    await maxBox.locator('xpath=following-sibling::button').click();
  }

  async getPrices() {
    const cards = await this.productCards.allInnerTexts();
    return cards.map((text) => {
      const match = text.match(/Rs\.\s*([\d,]+)/);
      return match ? Number(match[1].replace(/,/g, '')) : NaN;
    });
  }

    async getProductCount() {
    await this.productCards.first().waitFor();
    return this.productCards.count();
  }

    async openFirstProduct() {
    await this.productCards.first().locator('a').first().click();
  }
}