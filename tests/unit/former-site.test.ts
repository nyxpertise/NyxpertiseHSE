import { expect, it } from 'vitest';
import { pageRoutes } from '@/config/routes.config';
import { isFormerShop } from '@/config/former-site.config';

it.each([
  ['/shop/gruffly/predictional011444142052', ''],
  ['/list/012008932542', ''],
  ['/contents/reform', ''],
  ['/index.php', '?shop/gyall/bulldozed133229441399'],
  ['/index.php', '???list/041007308228'],
  ['/index.php', '?contents/reform/'],
  ['/', '?shop/gyall/bulldozed133229441399'],
])('recognises the former address %s%s', (pathname, search) => {
  expect(isFormerShop(pathname, search)).toBe(true);
});

it('leaves the pages of the site and their parameters alone', () => {
  for (const page of pageRoutes)
    expect(isFormerShop(page.path, '')).toBe(false);
  for (const search of ['', '?utm_source=shop', '?service=shop/audit', '?p=1'])
    expect(isFormerShop('/', search)).toBe(false);
  expect(isFormerShop('/contact', '?service=LEGANYX&source=/x')).toBe(false);
  expect(isFormerShop('/shopping', '')).toBe(false);
});
