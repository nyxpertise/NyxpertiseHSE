import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('header certification navigation works with keyboard and touch', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
  }
  const navigation = page.getByRole('navigation', {
    name: isMobile ? 'Navigation mobile' : 'Navigation principale',
    exact: true,
  });
  const certification = navigation
    .locator('summary')
    .filter({ hasText: /^Certifications/ });
  await certification.focus();
  await page.keyboard.press('Enter');
  const standard = navigation.getByRole('link', { name: /^ISO 9001/ });
  await expect(standard).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .include('header')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(standard).toBeHidden();
  await expect(certification).toBeFocused();
  await certification.click();
  await standard.click();
  await expect(page).toHaveURL(/\/certifications\/iso-9001$/);
  if (isMobile) {
    await expect(
      page.getByRole('button', { name: 'Ouvrir le menu' }),
    ).toHaveAttribute('aria-expanded', 'false');
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('button', { name: 'Ouvrir le menu' }),
    ).toBeFocused();
  } else {
    await certification.click();
    await page.getByRole('main').click({ position: { x: 12, y: 200 } });
    await expect(standard).toBeHidden();
  }
});

test('header fits desktop, tablet and narrow phones', async ({ page }) => {
  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${width}px`,
    ).toBe(true);
    await expect(
      page
        .getByRole('banner')
        .getByRole('link', { name: 'NYXPERTISE HSE — Accueil' }),
    ).toBeVisible();
  }
});
