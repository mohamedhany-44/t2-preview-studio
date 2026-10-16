import { expect, test } from '@playwright/test';

test('owner-supplied jacket has three photos, linked colors and correct bag totals', async ({ page }) => {
  await page.goto('/product/black-leather-jacket');
  await expect(page.getByRole('heading', { name: 'جاكيت جلد أسود', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(page.locator('.detail-price')).toContainText('950');
  await expect(page.getByRole('button', { name: 'Copy piece details', exact: true })).toHaveCount(0);
  await expect(page.locator('.detail-gallery .availability')).toHaveCount(0);
  await expect(page.locator('.detail-gallery .gallery-thumbs button')).toHaveCount(3);
  await expect(page.locator('.color-option')).toHaveCount(3);
  await expect(page.getByRole('link', { name: 'Black', exact: true })).toBeVisible();
  await expect(page.locator('.detail-copy')).toContainText('55–85 kg');
  await page.getByRole('button', { name: 'Close-up of the black leather texture, zipper and pocket', exact: true }).click();
  await expect(page.locator('.detail-gallery .product-photo img')).toHaveAttribute('src', /detail-1.jpg$/);
  expect(await page.locator('.detail-gallery .product-photo img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.getByRole('button', { name: 'One size', exact: true }).click();
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await page.getByRole('link', { name: 'View bag', exact: true }).click();
  await expect(page.locator('.cart-line')).toContainText('Black leather jacket');
  await page.getByLabel('Delivery governorate', { exact: true }).selectOption('cairo');
  await expect(page.locator('.summary-total')).toContainText('1,050');
  await page.locator('input[name="payment"]').nth(1).check();
  await expect(page.locator('.summary')).toContainText('900');
  await expect(page.getByRole('button', { name: 'Checkout unavailable in preview' })).toBeDisabled();
  await page.getByRole('link', { name: 'Black leather jacket', exact: true }).click();
  await page.getByRole('link', { name: 'Olive', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Olive green leather jacket', exact: true })).toBeVisible();
  await expect(page.locator('.detail-gallery .gallery-thumbs button')).toHaveCount(2);
  await expect(page.locator('.detail-gallery .product-photo img')).toHaveAttribute('src', '/images/products/olive-leather-jacket/front.jpg');
  await expect(page.getByRole('button', { name: 'One size', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: 'Close-up of the olive green leather texture, zipper and pocket', exact: true }).click();
  await expect(page.locator('.detail-gallery .product-photo img')).toHaveAttribute('src', '/images/products/olive-leather-jacket/detail.jpg');
  await page.getByRole('button', { name: 'One size', exact: true }).click();
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await page.getByRole('link', { name: 'View bag', exact: true }).click();
  await expect(page.locator('.cart-line')).toHaveCount(2);
  await expect(page.locator('.cart-line').filter({ hasText: 'Olive green leather jacket' })).toContainText('Olive');
  await expect(page.locator('.summary-total')).toContainText('2,000');
  await page.getByRole('link', { name: 'Olive green leather jacket', exact: true }).click();
  await page.getByRole('link', { name: 'Brown', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Brown leather jacket', exact: true })).toBeVisible();
  await expect(page.locator('.detail-gallery .product-photo img')).toHaveAttribute('src', '/images/products/brown-leather-jacket/front.jpg');
  await page.getByRole('button', { name: 'Close-up of the brown leather texture, zipper and sleeve', exact: true }).click();
  await expect(page.locator('.detail-gallery .product-photo img')).toHaveAttribute('src', '/images/products/brown-leather-jacket/detail.jpg');
  await page.getByRole('button', { name: 'One size', exact: true }).click();
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await page.getByRole('link', { name: 'View bag', exact: true }).click();
  await expect(page.locator('.cart-line')).toHaveCount(3);
  await expect(page.locator('.cart-line').filter({ hasText: 'Brown leather jacket' })).toContainText('Brown');
  await expect(page.locator('.summary-total')).toContainText('2,950');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('independent preview loads the logo, searches real products and switches languages', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto('/');
  expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('.product-card')).toHaveCount(15);
  const logo = page.locator('.brand img');
  await expect(logo).toHaveAttribute('src', '/images/t2-logo.png');
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('.filter-panel, .category-nav, .availability, .demo-badge')).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Search pieces' }).fill('no-such-product');
  await expect(page.getByRole('heading', { name: 'No matching pieces' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear search', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(15);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('cart preserves variants and totals across languages with checkout disabled', async ({ page }) => {
  await page.goto('/product/black-leather-jacket');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveText('Please select a size first.');
  await page.getByRole('button', { name: 'One size', exact: true }).click();
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await page.getByRole('link', { name: 'View bag', exact: true }).click();
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByLabel('Delivery governorate', { exact: true }).selectOption('cairo');
  await expect(page.locator('#discount')).toHaveCount(0);
  await expect(page.locator('.summary-total')).toContainText('2,000');
  await page.getByLabel('Delivery governorate', { exact: true }).selectOption('giza');
  await expect(page.locator('.summary-total')).toContainText('2,050');
  await page.locator('input[name="payment"]').nth(1).check();
  await expect(page.locator('.summary')).toContainText('1,900');
  await expect(page.locator('.summary')).toContainText('InstaPay');
  await expect(page.locator('.summary')).toContainText('Vodafone Cash');
  await expect(page.getByRole('button', { name: 'Checkout unavailable in preview' })).toBeDisabled();
  await page.getByRole('button', { name: 'التبديل للعربية' }).click();
  await expect(page.locator('.quantity-control span')).toHaveText('2');
  await expect(page.getByLabel('محافظة التوصيل', { exact: true })).toHaveValue('giza');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'إزالة القطعة' }).click();
  await expect(page.getByRole('heading', { name: 'السلة لسه فاضية' })).toBeVisible();
});

test('information pages load directly with no backend configuration', async ({ page }) => {
  for (const path of ['/about', '/contact', '/shipping', '/returns', '/privacy', '/setup']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  }
});


test('sold-out Soiree suit stays visible with four photos and cannot be added', async ({ page }) => {
 await page.goto('/');
 await expect(page.locator('.product-card').filter({hasText:'بدلة سواريه نبيتي'})).toContainText('نفدت الكمية');
 await page.goto('/product/burgundy-soiree-suit');
 await expect(page.getByRole('status')).toHaveText('نفدت الكمية');
 await page.getByRole('button', {name:'Switch to English'}).click();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(4);
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Close-up of the burgundy Soiree suit fabric',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/burgundy-soiree-suit/fabric.jpg');
 await page.getByRole('link',{name:'Black',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Black Soiree suit',exact:true})).toBeVisible();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(4);
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/black-soiree-suit/front.jpg');
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Close-up of the black Soiree suit fabric',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/black-soiree-suit/fabric.jpg');
 await page.getByRole('link',{name:'White',exact:true}).click();
 await expect(page.getByRole('heading',{name:'White Soiree suit',exact:true})).toBeVisible();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(3);
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/white-soiree-suit/front.jpg');
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'White Soiree suit fit details',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/white-soiree-suit/detail.jpg');
 await page.getByRole('link',{name:'Mint + white',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Mint + white Soiree suit',exact:true})).toBeVisible();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(3);
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/mint-white-soiree-suit/front.jpg');
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Mint + white Soiree suit fit details',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/mint-white-soiree-suit/detail.jpg');
 await page.getByRole('link',{name:'Burgundy',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Burgundy Soiree suit',exact:true})).toBeVisible();
 await page.getByRole('link',{name:'Shopping bag',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Your bag is empty'})).toBeVisible();
});


test('sold-out jeans jacket shows supplied photos and cannot be added', async ({ page }) => {
 await page.goto('/product/jeans-jacket');
 await expect(page.getByRole('heading',{name:'جاكيت جينز',exact:true})).toBeVisible();
 await expect(page.getByRole('status')).toHaveText('نفدت الكمية');
 await page.getByRole('button',{name:'Switch to English'}).click();
 await expect(page.locator('.detail-price')).toContainText('750');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(3);
 await expect(page.locator('.detail-copy')).toContainText('regular fit');
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Jeans jacket fit and fabric details',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/jeans-jacket/detail.jpg');
 await page.getByRole('link',{name:'Shopping bag',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Your bag is empty'})).toBeVisible();
});


test('sold-out shimmer suit shows its own fabric and photos', async ({ page }) => {
 await page.goto('/product/red-shimmer-soiree-suit');
 await expect(page.getByRole('heading',{name:'بدلة سواريه شيمر حمراء',exact:true})).toBeVisible();
 await expect(page.getByRole('status')).toHaveText('نفدت الكمية');
 await page.getByRole('button',{name:'Switch to English'}).click();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(2);
 await expect(page.locator('.detail-copy')).toContainText('shimmer fabric');
 await expect(page.locator('.color-option')).toHaveCount(2);
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Red Shimmer Soirée Suit fabric and fit details',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/red-shimmer-soiree-suit/detail.jpg');
 await page.getByRole('link',{name:'Grey',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Grey Shimmer Soirée Suit',exact:true})).toBeVisible();
 await expect(page.locator('.detail-price')).toContainText('900');
 await expect(page.locator('.gallery-thumbs button')).toHaveCount(2);
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/grey-shimmer-soiree-suit/front.jpg');
 await page.getByRole('button',{name:'One size',exact:true}).click();
 await expect(page.getByRole('button',{name:'Out of stock',exact:true})).toBeDisabled();
 await page.getByRole('button',{name:'Grey Shimmer Soirée Suit fabric and fit details',exact:true}).click();
 await expect(page.locator('.product-photo img')).toHaveAttribute('src','/images/products/grey-shimmer-soiree-suit/detail.jpg');
 await page.getByRole('link',{name:'Red',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Red Shimmer Soirée Suit',exact:true})).toBeVisible();

 await page.getByRole('link',{name:'Shopping bag',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Your bag is empty'})).toBeVisible();
});
