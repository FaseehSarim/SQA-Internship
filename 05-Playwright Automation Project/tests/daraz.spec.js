import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homepage';
import { SearchResultsPage } from '../pages/searchresultspage';
import { ProductPage } from '../pages/productpage';

test('homepage loads successfully', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  await expect(page).toHaveTitle(/Daraz/i);
  await expect(home.searchBox).toBeVisible();
});

test('search for electronics shows results', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.open();
  await home.search('electronics');

  await expect(page).toHaveURL(/q=electronics/i);
  await expect(results.productCards.first()).toBeVisible();
});

test('brand filter updates the results', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const brand = 'DAN TECHNOLOGY';

  await home.open();
  await home.search('electronics');
  await expect(results.productCards.first()).toBeVisible();
  const urlBefore = page.url();

  await results.brandCheckbox(brand).click();

  await expect(page).not.toHaveURL(urlBefore);
  await expect(results.brandCheckbox(brand)).toBeChecked();
  await expect(results.productCards.first()).toBeVisible();
});

test('price filter keeps products between 500 and 5000', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.open();
  await home.search('electronics');
  await expect(results.productCards.first()).toBeVisible();

  await results.filterByPrice(500, 5000);

  await expect(page).toHaveURL(/price=500-5000/);
  await expect.poll(async () => {
    const prices = await results.getPrices();
    return prices.length > 0 && prices.every((p) => p >= 500 && p <= 5000);
  }).toBe(true);
});

test('search results contain at least one product', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.open();
  await home.search('electronics');

  const count = await results.getProductCount();
  console.log(`Products displayed: ${count}`);
  expect(count).toBeGreaterThan(0);
});

test('product details page loads', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);

  await home.open();
  await home.search('electronics');
  await results.openFirstProduct();

  await expect(page).toHaveURL(/\/products\//);
  await expect(product.title).toBeVisible();
  await expect(product.price).toBeVisible();
});

test('free shipping indicator is checked on product page', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const product = new ProductPage(page);

  await home.open();
  await home.search('electronics');
  await results.openFirstProduct();
  await expect(product.title).toBeVisible();

  const available = await product.hasFreeShipping();
  test.info().annotations.push({
    type: 'Free Shipping',
    description: available ? 'Available' : 'Not available',
  });

  if (available) {
    await expect(product.freeShipping).toBeVisible();
  }
});