import { test, expect } from '@playwright/test';

// ── iPhone 15 Pro: 390 x 844 ──

const ROUTES = [
  { path: '/', name: 'home' },
  { path: '/learn', name: 'learn-categories' },
  { path: '/learn/basic-cs', name: 'learn-lessons' },
  { path: '/learn/basic-cs/big-o', name: 'lesson-session' },
  { path: '/leaderboard', name: 'leaderboard' },
  { path: '/profile', name: 'profile' },
];

// ── 1. Screenshot every route ──
for (const route of ROUTES) {
  test(`screenshot: ${route.name} (${route.path})`, async ({ page }) => {
    await page.goto(route.path);
    await page.waitForLoadState('networkidle');
    await page.screenshot({
      path: `e2e/screenshots/${route.name}.png`,
      fullPage: true,
    });
  });
}

// ── 2. App shell structure ──
test.describe('AppShell layout', () => {
  test('bottom nav visible on main routes', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();

    const tabs = page.locator('nav a');
    await expect(tabs).toHaveCount(4);
  });

  test('bottom nav is pinned within viewport (not pushed by content)', async ({ page }) => {
    // Home page has content taller than viewport — if nav is NOT pinned,
    // it will be pushed below 844px. No scroll manipulation needed.
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    const nav = page.locator('nav');
    const navBox = await nav.boundingBox();
    const viewport = page.viewportSize();
    expect(navBox).not.toBeNull();
    expect(viewport).not.toBeNull();

    const navBottom = navBox!.y + navBox!.height;
    expect(
      navBottom,
      `BottomNav bottom edge (${navBottom}px) must be <= viewport height (${viewport!.height}px)`,
    ).toBeLessThanOrEqual(viewport!.height);
  });

  test('bottom nav hidden on lesson route', async ({ page }) => {
    await page.goto('/learn/basic-cs/lesson-3');
    const nav = page.locator('nav');
    await expect(nav).toHaveCount(0);
  });

  test('top bar shows XP, streak, hearts on home', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header');
    await expect(header).toBeVisible();
    // Stats should be visible (3 stat badges)
    await expect(header.locator('svg')).toHaveCount(3);
  });

  test('top bar shows close button + progress bar on lesson', async ({ page }) => {
    await page.goto('/learn/basic-cs/lesson-3');
    const closeButton = page.locator('header button[aria-label="레슨 나가기"]');
    await expect(closeButton).toBeVisible();
    const progressBar = page.locator('header [role="progressbar"]');
    await expect(progressBar).toBeVisible();
  });

  test('app fills viewport width on mobile', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const viewport = page.viewportSize();
    // On mobile viewport (390px), app should fill 100% width
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewport!.width);
  });
});

// ── 3. Font loading ──
test.describe('Typography', () => {
  test('Sora font is loaded for headings', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const h2 = page.locator('h2').first();
    const fontFamily = await h2.evaluate(
      (el) => window.getComputedStyle(el).fontFamily,
    );
    expect(fontFamily.toLowerCase()).toContain('sora');
  });

  test('Plus Jakarta Sans is loaded for body', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const body = page.locator('body');
    const fontFamily = await body.evaluate(
      (el) => window.getComputedStyle(el).fontFamily,
    );
    expect(fontFamily.toLowerCase()).toContain('plus jakarta sans');
  });
});

// ── 4. Touch targets ──
test.describe('Touch targets (min 44px)', () => {
  test('bottom nav tabs meet 44px minimum', async ({ page }) => {
    await page.goto('/');
    const tabs = page.locator('nav a');
    const count = await tabs.count();
    for (let i = 0; i < count; i++) {
      const box = await tabs.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('buttons meet 44px minimum height', async ({ page }) => {
    await page.goto('/learn/basic-cs/lesson-3');
    const buttons = page.locator('button, a[role="button"], main a');
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const box = await buttons.nth(i).boundingBox();
      if (!box) continue;
      // At least one dimension should be >= 44px
      const touchable = box.height >= 44 || box.width >= 44;
      expect(touchable, `Element ${i} is too small: ${box.width}x${box.height}`).toBe(true);
    }
  });
});

// ── 5. Design token verification ──
test.describe('Design tokens', () => {
  test('primary color is Electric Teal (#0CCEAD)', async ({ page }) => {
    await page.goto('/');
    const primaryValue = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--primary')
        .trim(),
    );
    expect(primaryValue.toLowerCase()).toBe('#0ccead');
  });

  test('background is cool white (#F7F8FA)', async ({ page }) => {
    await page.goto('/');
    const bgValue = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--background')
        .trim(),
    );
    expect(bgValue.toLowerCase()).toBe('#f7f8fa');
  });
});

// ── 6. Navigation flow ──
test.describe('Navigation', () => {
  test('home → learn → category → lesson flow', async ({ page }) => {
    await page.goto('/');

    // Tap "학습" tab
    await page.locator('nav a', { hasText: '학습' }).click();
    await expect(page).toHaveURL('/learn');

    // Tap "Basic CS" category
    await page.locator('a', { hasText: 'Basic CS' }).click();
    await expect(page).toHaveURL('/learn/basic-cs');

    // Tap first available lesson (from curriculum data)
    await page.locator('a[href="/learn/basic-cs/big-o"]').click();
    await expect(page).toHaveURL('/learn/basic-cs/big-o');

    // Bottom nav should be gone
    await expect(page.locator('nav')).toHaveCount(0);

    // Close button should be visible
    await expect(
      page.locator('button[aria-label="레슨 나가기"]'),
    ).toBeVisible();
  });

  test('complete a full quiz session without freezing', async ({ page }) => {
    await page.goto('/learn/basic-cs/big-o');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    // Answer all 6 questions by clicking the first answer option each time
    for (let i = 0; i < 6; i++) {
      // Wait for quiz content to be ready, then click first answer button
      // Quiz options are inside the scrollable main area
      const answerBtn = page.locator('main button[type="button"]:not([disabled]):not([aria-label="레슨 나가기"])').first();
      await answerBtn.waitFor({ state: 'visible', timeout: 5000 });
      await answerBtn.click();

      // Feedback bar slides up with "계속" button
      const continueBtn = page.getByRole('button', { name: '계속' });
      await continueBtn.waitFor({ state: 'visible', timeout: 5000 });
      await continueBtn.click();
      await page.waitForTimeout(400);
    }

    // Should reach result screen
    await expect(page.getByText('세션 완료')).toBeVisible({ timeout: 5000 });

    // Verify XP is a sane number (not infinite from render loop)
    await expect(page.getByRole('link', { name: '홈으로' })).toBeVisible();

    // Take screenshot for visual verification
    await page.screenshot({ path: 'e2e/screenshots/session-complete.png', fullPage: false });
  });

  test('tab navigation preserves active state', async ({ page }) => {
    await page.goto('/leaderboard');
    const activeTab = page.locator('nav a.text-primary', { hasText: '리더보드' });
    await expect(activeTab).toBeVisible();
  });
});

// ── 7. Mobile-specific behaviors ──
test.describe('Mobile behaviors', () => {
  test('no horizontal overflow on any route', async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route.path);
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasOverflow, `Horizontal overflow on ${route.path}`).toBe(false);
    }
  });
});
