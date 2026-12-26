import { expect, test } from '@playwright/test';

test('a service page fills in the contact form without creating another address', async ({
  page,
}) => {
  await page.goto('/services/audit-certification/audit-interne');
  const link = page.getByRole('link', { name: 'Contacter un expert' });
  await expect(link).toHaveAttribute('href', /^\/contact#service=/);
  await link.click();
  await expect(page).toHaveURL(/\/contact#service=/);
  const service = page.getByLabel('Votre besoin');
  await expect(service).toHaveValue('Audit interne des systèmes de management');
  await expect(page.locator('input[name=source]')).toHaveValue(
    '/services/audit-certification/audit-interne',
  );
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('former contact links still fill in the form', async ({ page }) => {
  await page.goto('/contact?service=LEGANYX&source=/solutions/leganyx');
  await expect(page.getByLabel('Votre besoin')).toHaveValue('LEGANYX');
  await expect(page.locator('input[name=source]')).toHaveValue(
    '/solutions/leganyx',
  );
});

test('the English contact form is filled in too', async ({ page }) => {
  await page.goto('/en/services/audit-certification/audit-interne');
  await page.locator('a[href^="/en/contact#service="]').click();
  await expect(page.locator('select[name=service]')).not.toHaveValue('');
  await expect(page.locator('input[name=source]')).toHaveValue(
    '/en/services/audit-certification/audit-interne',
  );
});

test('forms are readable without JavaScript and never put data in the address', async ({
  request,
}) => {
  const html = await (await request.get('/contact')).text();
  expect(html).toMatch(/<form[^>]*method="post"/);
  expect(html).toContain('name="email"');
});

test('addresses of the former shop are gone, without redirect', async ({
  request,
}) => {
  for (const path of [
    '/shop/gruffly/predictional011444142052',
    '/list/012008932542',
    '/contents/reform',
    '/index.php?shop/gyall/bulldozed133229441399',
    '/?shop/gyall/bulldozed133229441399',
  ])
    expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(410);
  for (const path of ['/index.php', '/n-existe-pas'])
    expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(404);
  for (const path of ['/', '/?utm_source=test', '/en'])
    expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(200);
});
