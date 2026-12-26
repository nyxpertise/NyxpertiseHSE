import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { clientReviews, googleReviewsUrl } from '@/content/reviews';

async function openReviews(page: Page, reduced: boolean) {
  await page.emulateMedia({
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  await page.goto('/');
  const section = page.locator('#avis');
  await section.scrollIntoViewIfNeeded();
  return {
    section,
    cards: section.locator('article'),
    viewport: section.getByRole('region', {
      name: 'Avis clients, défilement horizontal',
    }),
  };
}

test('seven original reviews retain five-star ratings, French text and accessible dialogs', async ({
  page,
}) => {
  const { section, cards } = await openReviews(page, true);
  await expect(cards).toHaveCount(7);
  await expect(section.getByRole('article')).toHaveCount(1);
  await expect(
    section.getByRole('button', { name: /pause|reprendre/i }),
  ).toHaveCount(0);
  expect(await section.evaluate((el) => getComputedStyle(el).fontFamily)).toBe(
    await page
      .locator('body')
      .evaluate((el) => getComputedStyle(el).fontFamily),
  );
  for (const [index, review] of clientReviews.entries()) {
    const card = cards.nth(index);
    await expect(card).toContainText(review.date);
    await expect(card.locator('[role="img"]')).toHaveAttribute(
      'aria-label',
      '5 sur 5',
    );
    await expect(card.locator('[role="img"] svg')).toHaveCount(5);
    await expect(card.locator('a').last()).toHaveAttribute('href', review.href);
  }
  await section
    .getByRole('button', { name: 'Afficher l’avis de Khadija Ettoumi' })
    .click();
  await expect(cards.nth(4)).toHaveAttribute('data-active', 'true');
  const read = section.getByRole('button', {
    name: 'Lire l’avis de Khadija Ettoumi',
  });
  await read.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', {
    name: 'Khadija Ettoumi',
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('blockquote')).toHaveText(clientReviews[4]!.text);
  await expect(dialog).toContainText('un partenaire fiable et expérimenté');
  await expect(dialog).not.toContainText('Extrait tronqué');
  await expect(
    dialog.getByRole('button', { name: 'Fermer l’avis' }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(read).toBeFocused();
  await expect(
    section.getByRole('link', { name: 'Voir les avis sur Google' }),
  ).toHaveAttribute('href', googleReviewsUrl);
  for (const width of [320, 390, 768, 1440, 3840]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(
      section.locator('article[data-offset="-1"][data-visible="true"]'),
    ).toHaveCount(1);
    await expect(
      section.locator('article[data-offset="1"][data-visible="true"]'),
    ).toHaveCount(1);
  }
  expect(
    (
      await new AxeBuilder({ page })
        .include('#avis')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test('navigation wraps in both directions with no duplicate cards or empty neighbor positions', async ({
  page,
}) => {
  const { section, cards, viewport } = await openReviews(page, true);
  const next = section.getByRole('button', { name: 'Avis suivants' });
  const previous = section.getByRole('button', { name: 'Avis précédents' });
  await previous.click();
  await expect(cards.last()).toHaveAttribute('data-active', 'true');
  await expect(cards.first()).toHaveAttribute('data-offset', '1');
  await next.click();
  await expect(cards.first()).toHaveAttribute('data-active', 'true');
  await expect(cards.last()).toHaveAttribute('data-offset', '-1');
  for (let index = 1; index <= 7; index++) {
    await next.click();
    await expect(cards.nth(index % 7)).toHaveAttribute('data-active', 'true');
    await expect(section.locator('article[data-visible="true"]')).toHaveCount(
      3,
    );
  }
  await viewport.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(cards.last()).toHaveAttribute('data-active', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(cards.first()).toHaveAttribute('data-active', 'true');
  await expect(cards).toHaveCount(7);
  const names = await cards.evaluateAll((items) =>
    items.map((item) => item.getAttribute('aria-label')),
  );
  expect(new Set(names).size).toBe(7);
});

test('automatic animation loops from the last review to the first and respects reduced motion', async ({
  page,
}) => {
  const { section, cards } = await openReviews(page, false);
  await expect(cards.first()).toHaveAttribute('data-active', 'true');
  await expect(cards.nth(1)).toHaveAttribute('data-active', 'true', {
    timeout: 10000,
  });
  await section
    .getByRole('button', { name: 'Afficher l’avis de Said Elaboudy' })
    .click();
  await expect(cards.last()).toHaveAttribute('data-active', 'true');
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
  await expect(cards.first()).toHaveAttribute('data-active', 'true', {
    timeout: 10000,
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(4300);
  await expect(cards.first()).toHaveAttribute('data-active', 'true');
  await expect(cards).toHaveCount(7);
});

test('mobile swipe changes the featured card without opening an accidental dialog', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Touch swipe is checked on the mobile profile.');
  const { cards, viewport } = await openReviews(page, true);
  const box = (await viewport.boundingBox())!;
  const cdp = await page.context().newCDPSession(page);
  const x = box.x + box.width * 0.7,
    y = box.y + box.height / 2;
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y }],
  });
  for (let step = 1; step <= 12; step++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x - step * 18, y }],
    });
    await page.waitForTimeout(20);
  }
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });
  await expect(cards.nth(1)).toHaveAttribute('data-active', 'true');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await cdp.detach();
});
