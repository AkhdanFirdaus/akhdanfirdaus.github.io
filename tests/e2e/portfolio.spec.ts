import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR =
	'/home/bteklabs/.gemini/antigravity/brain/f8847163-7f02-4bd4-99eb-786257181985';

const CORE_ROUTES = ['', '/work', '/lab', '/about', '/cv', '/journal'] as const;

const SCENARIO_EXPECTATIONS = [
	{
		id: 'release',
		passCondition: 'all-checks-pass',
		blockedCondition: 'security-issue-found'
	},
	{
		id: 'iot',
		passCondition: 'valid-payload',
		blockedCondition: 'invalid-payload'
	},
	{
		id: 'competition',
		passCondition: 'records-ready',
		blockedCondition: 'missing-participant-data'
	}
] as const;

test.describe('Portfolio E2E Verification', () => {
	test('root "/" redirects to locale route and EN <-> ID switcher works across all main routes', async ({
		page
	}) => {
		await page.goto('/');
		await expect(page).toHaveURL(/\/(en|id)\/?$/);

		for (const route of CORE_ROUTES) {
			await page.goto(`/en${route}`);
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');

			// Switch EN -> ID
			const idLink = page.locator('header a[hreflang="id"]');
			await expect(idLink).toBeVisible();
			await idLink.click();
			await expect(page).toHaveURL(new RegExp(`/id${route === '' ? '/?$' : `${route}/?$`}`));
			await expect(page.locator('html')).toHaveAttribute('lang', 'id');

			// Switch ID -> EN
			const enLink = page.locator('header a[hreflang="en"]');
			await expect(enLink).toBeVisible();
			await enLink.click();
			await expect(page).toHaveURL(new RegExp(`/en${route === '' ? '/?$' : `${route}/?$`}`));
			await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		}
	});

	test('reading theme toggle switches light <-> dark on reading sections while Dark Forest scenes stay dark', async ({
		page
	}) => {
		await page.goto('/en');

		const html = page.locator('html');
		const initialTheme = (await html.getAttribute('data-reading-theme')) ?? 'light';
		const expectedNext = initialTheme === 'dark' ? 'light' : 'dark';

		const heroBgBefore = await page
			.locator('section.surface-scene')
			.first()
			.evaluate((el) => getComputedStyle(el).backgroundColor);
		const readingBgBefore = await page
			.locator('section.surface-reading')
			.first()
			.evaluate((el) => getComputedStyle(el).backgroundColor);

		// Toggle reading theme
		const themeToggle = page.locator('header button[aria-label*="reading sections"]');
		await expect(themeToggle).toBeVisible();
		await themeToggle.click();

		await expect(html).toHaveAttribute('data-reading-theme', expectedNext);

		const heroBgAfter = await page
			.locator('section.surface-scene')
			.first()
			.evaluate((el) => getComputedStyle(el).backgroundColor);
		const readingBgAfter = await page
			.locator('section.surface-reading')
			.first()
			.evaluate((el) => getComputedStyle(el).backgroundColor);

		// Dark Forest hero remains dark and unchanged; reading surface switches theme
		expect(heroBgAfter).toBe(heroBgBefore);
		expect(readingBgAfter).not.toBe(readingBgBefore);

		// Verify Contact section also stays Dark Forest
		const contactBg = await page
			.locator('#contact')
			.evaluate((el) => getComputedStyle(el).backgroundColor);
		expect(contactBg).toBe(heroBgBefore);

		// Toggle back
		await themeToggle.click();
		await expect(html).toHaveAttribute('data-reading-theme', initialTheme);
	});

	test('Hero Living Architecture supports layer selection, Assemble/Expand, and reduced-motion fallback', async ({
		page
	}) => {
		await page.goto('/en');

		const experience = page.locator('.system-experience');
		await expect(experience).toBeVisible();
		await expect(experience).toHaveAttribute('data-layer', 'security');
		await expect(experience).toHaveAttribute('data-expanded', 'true');

		for (const layerId of ['platform', 'workflow', 'security'] as const) {
			const btn = page.locator(`#arch-layer-btn-${layerId}`);
			await btn.click();
			await expect(btn).toHaveAttribute('aria-pressed', 'true');
			await expect(experience).toHaveAttribute('data-layer', layerId);
		}

		const toggleBtn = experience.locator('button.toggle-btn');
		await expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
		await toggleBtn.click();
		await expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');
		await expect(experience).toHaveAttribute('data-expanded', 'false');

		await toggleBtn.click();
		await expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
		await expect(experience).toHaveAttribute('data-expanded', 'true');

		// Test prefers-reduced-motion: reduce fallback
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.reload();

		const reducedExperience = page.locator('.system-experience');
		await expect(reducedExperience).toBeVisible();
		await expect(reducedExperience.locator('.canvas-layer')).toHaveCount(0);
		await expect(reducedExperience.locator('.iso-fallback')).not.toHaveClass(/iso-hidden/);
		await expect(reducedExperience.locator('.mode-badge')).toContainText(
			'Interactive 2.5D schematic mode'
		);
	});

	test('Interactive Engineering Lab runs all 3 scenarios for pass and blocked conditions + deep-link handoff', async ({
		page
	}) => {
		// Deep-link check (?scenario=iot)
		await page.goto('/en/lab?scenario=iot');
		await expect(page.locator('button[data-scenario-tab="iot"]')).toHaveAttribute(
			'aria-selected',
			'true'
		);

		for (const scenario of SCENARIO_EXPECTATIONS) {
			const tab = page.locator(`button[data-scenario-tab="${scenario.id}"]`);
			await tab.click();
			await expect(tab).toHaveAttribute('aria-selected', 'true');

			// Pass condition
			const passLabel = page
				.locator(`label:has(input[type="radio"][value="${scenario.passCondition}"])`)
				.first();
			await passLabel.click();
			await page.getByRole('button', { name: /^(Run simulation|Rerun)$/ }).click();
			await expect(page.locator('[data-simulation-status]')).toHaveAttribute(
				'data-simulation-status',
				'passed',
				{ timeout: 10000 }
			);

			// Blocked condition
			const blockedLabel = page
				.locator(`label:has(input[type="radio"][value="${scenario.blockedCondition}"])`)
				.first();
			await blockedLabel.click();
			await page.getByRole('button', { name: /^(Run simulation|Rerun)$/ }).click();
			await expect(page.locator('[data-simulation-status]')).toHaveAttribute(
				'data-simulation-status',
				'blocked',
				{ timeout: 10000 }
			);
		}
	});

	test('Printable CV pages (/en/cv, /id/cv) and Contact Copy Email button work properly', async ({
		page
	}) => {
		// EN CV
		await page.goto('/en/cv');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Akhdan');
		await expect(page.getByRole('button', { name: /Print \/ Save as PDF/i })).toBeVisible();
		await expect(page.locator('article')).toContainText('ITB');

		// ID CV
		await page.goto('/id/cv');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('Akhdan');
		await expect(page.getByRole('button', { name: /Cetak|Simpan/i })).toBeVisible();

		// Contact section Copy Email button
		await page.goto('/en#contact');
		const contactSection = page.locator('#contact');
		await expect(contactSection).toBeVisible();
		const copyBtn = contactSection.getByRole('button', { name: /Copy email/i });
		await expect(copyBtn).toBeVisible();
		await copyBtn.click();
		await expect(contactSection.getByRole('button', { name: /Copied!/i })).toBeVisible();
	});

	test('Desktop (1440x900) and Mobile (390x844) viewports have zero horizontal overflow', async ({
		page
	}) => {
		const viewports = [
			{ name: 'desktop', width: 1440, height: 900 },
			{ name: 'mobile', width: 390, height: 844 }
		];

		const routesToCheck = [
			'/en',
			'/en/work',
			'/en/work/real-time-iot-monitoring',
			'/en/lab',
			'/en/about',
			'/en/cv',
			'/en/journal'
		];

		for (const vp of viewports) {
			await page.setViewportSize({ width: vp.width, height: vp.height });
			for (const route of routesToCheck) {
				await page.goto(route);
				await page.waitForLoadState('networkidle');
				const overflow = await page.evaluate(() => ({
					scrollWidth: document.documentElement.scrollWidth,
					innerWidth: window.innerWidth
				}));
				expect(
					overflow.scrollWidth,
					`Horizontal overflow on ${route} at ${vp.name} (${vp.width}x${vp.height})`
				).toBeLessThanOrEqual(overflow.innerWidth + 1);
			}
		}
	});

	test('Capture 3 desktop (1440x900) verification screenshots', async ({ page }, testInfo) => {
		test.skip(testInfo.project.name !== 'chromium', 'Desktop screenshots captured on chromium only');

		await page.setViewportSize({ width: 1440, height: 900 });

		// 1. Hero + Living Architecture (/en)
		await page.goto('/en');
		await page.waitForLoadState('networkidle');
		await page.waitForTimeout(600);
		await page.screenshot({
			path: `${SCREENSHOT_DIR}/hero-living-architecture.png`,
			fullPage: false
		});

		// 2. Interactive Engineering Lab (/en/lab)
		await page.goto('/en/lab');
		await page.waitForLoadState('networkidle');
		await page.getByRole('button', { name: /^(Run simulation|Rerun)$/ }).click();
		await expect(page.locator('[data-simulation-status]')).toHaveAttribute(
			'data-simulation-status',
			'passed',
			{ timeout: 10000 }
		);
		await page.screenshot({
			path: `${SCREENSHOT_DIR}/engineering-lab.png`,
			fullPage: false
		});

		// 3. Work Case Study (/en/work/real-time-iot-monitoring)
		await page.goto('/en/work/real-time-iot-monitoring');
		await page.waitForLoadState('networkidle');
		await page.waitForTimeout(300);
		await page.screenshot({
			path: `${SCREENSHOT_DIR}/work-case-study-iot.png`,
			fullPage: false
		});
	});
});
