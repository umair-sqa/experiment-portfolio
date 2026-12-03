const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('homepage communicates the portfolio owner and positioning', async ({ page }) => {
  await expect(page).toHaveTitle(/Umair Haider/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('confidence');
  await expect(page.getByText(/5\+ years of experience/i)).toBeVisible();
});

test('primary navigation reaches the main portfolio sections', async ({ page }) => {
  if ((page.viewportSize()?.width ?? 1024) <= 700) await page.locator('.menu-toggle').click();
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
  await expect(nav.getByRole('link', { name: 'Capabilities' })).toHaveAttribute('href', '#capabilities');
  await expect(nav.getByRole('link', { name: 'Selected work' })).toHaveAttribute('href', '#work');
  await expect(nav.getByRole('link', { name: 'Approach' })).toHaveAttribute('href', '#approach');
});

test('project filters show only matching project categories', async ({ page }) => {
  const cards = page.locator('.project-card');
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: /Development/ }).click();
  await expect(page.locator('.project-card:visible')).toHaveCount(2);
  await page.getByRole('button', { name: /Automation/ }).click();
  await expect(page.locator('.project-card:visible')).toHaveCount(4);
  await page.getByRole('button', { name: /All/ }).click();
  await expect(page.locator('.project-card:visible')).toHaveCount(6);
});

test('theme control toggles between light and dark', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('portfolio-theme', 'light'));
  await page.reload();
  const toggle = page.getByRole('button', { name: /Switch to .* theme/ });
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('external project links use safe new-tab attributes', async ({ page }) => {
  const projectLinks = page.locator('.project-card a.project-link');
  await expect(projectLinks).toHaveCount(6);
  for (const link of await projectLinks.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('href', /^https:\/\/github\.com\/umair-sqa\//);
  }
});

test('contact action uses a real mail link rather than a fake form submission', async ({ page }) => {
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(4);
  await expect(page.locator('form')).toHaveCount(0);
});

test('page has no horizontal overflow at the current viewport', async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test('mobile menu opens and closes accessibly', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1024) > 700, 'Mobile navigation is only applicable to the mobile project');
  const menu = page.locator('.menu-toggle');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About' }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('Toptal credential is visible and links safely to the verified profile', async ({ page }) => {
  const credential = page.getByRole('link', { name: /Top 3% Talent, vetted by Toptal/i });
  await expect(credential).toBeVisible();
  await expect(credential).toHaveAttribute('href', 'https://www.toptal.com/developers/resume/umair-haider1#nOzOVb');
  await expect(credential).toHaveAttribute('target', '_blank');
  await expect(credential).toHaveAttribute('rel', /noopener/);
  await expect(credential).toContainText('Hire me');
});
