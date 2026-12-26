import { expect, test } from '@playwright/test';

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

	test('Architecture diagrams have clean node gaps and zero edge-label/node overlaps across all 3 case studies', async ({
		page
	}) => {
		const caseStudyRoutes = [
			'/id/work/real-time-iot-monitoring',
			'/id/work/automated-software-delivery',
			'/id/work/grassroots-competition-automation'
		];

		await page.setViewportSize({ width: 1440, height: 900 });

		for (const route of caseStudyRoutes) {
			await page.goto(route);
			await page.waitForLoadState('networkidle');

			const svg = page.locator('svg.arch-svg').first();
			await expect(svg).toBeVisible();

			const metrics = await svg.evaluate((svgEl) => {
				const nodeRects = Array.from(svgEl.querySelectorAll('.arch-node > rect:first-of-type'))
					.map((el) => {
						const r = el.getBoundingClientRect();
						return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
					})
					.sort((a, b) => a.left - b.left);

				const gaps: number[] = [];
				for (let i = 1; i < nodeRects.length; i += 1) {
					gaps.push(nodeRects[i].left - nodeRects[i - 1].right);
				}

				const pills = Array.from(svgEl.querySelectorAll('.arch-edge-label-pill')).map((el) => {
					const r = el.getBoundingClientRect();
					return {
						label: (el.textContent ?? '').trim(),
						left: r.left,
						right: r.right,
						top: r.top,
						bottom: r.bottom
					};
				});

				const overlaps: Array<{ pill: string; nodeIndex: number }> = [];
				for (const pill of pills) {
					nodeRects.forEach((node, nodeIndex) => {
						const intersects =
							pill.left < node.right &&
							pill.right > node.left &&
							pill.top < node.bottom &&
							pill.bottom > node.top;
						if (intersects) {
							overlaps.push({ pill: pill.label, nodeIndex });
						}
					});
				}

				return { nodeCount: nodeRects.length, gaps, overlaps };
			});

			expect(metrics.nodeCount, `Expected >= 3 nodes on ${route}`).toBeGreaterThanOrEqual(3);
			for (const gap of metrics.gaps) {
				expect(
					gap,
					`Expected adjacent node gap >= 24px on ${route}, got ${gap.toFixed(1)}px`
				).toBeGreaterThanOrEqual(24);
			}
			expect(metrics.overlaps, `Expected zero edge-label/node overlaps on ${route}`).toEqual([]);
		}
	});

	test('Lab pipeline connectors sit strictly inside the gap between adjacent stage cards on desktop', async ({
		page
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		await page.goto('/id/lab');
		await page.waitForLoadState('networkidle');

		const metrics = await page.evaluate(() => {
			const cards = Array.from(document.querySelectorAll('[data-stage-id]')).map((el) => {
				const r = el.getBoundingClientRect();
				return {
					id: el.getAttribute('data-stage-id') ?? '',
					left: r.left,
					right: r.right
				};
			});

			const connectors = Array.from(document.querySelectorAll('[data-pipeline-connector]')).map(
				(el) => {
					const r = el.getBoundingClientRect();
					return {
						left: r.left,
						right: r.right
					};
				}
			);

			return { cards, connectors };
		});

		expect(metrics.cards.length).toBe(5);
		expect(metrics.connectors.length).toBe(metrics.cards.length - 1);

		for (let i = 0; i < metrics.connectors.length; i += 1) {
			const connector = metrics.connectors[i];
			const prevCard = metrics.cards[i];
			const nextCard = metrics.cards[i + 1];

			expect(
				connector.left,
				`Connector ${i} (${prevCard.id} -> ${nextCard.id}) left edge overlaps previous card border`
			).toBeGreaterThanOrEqual(prevCard.right + 1);
			expect(
				connector.right,
				`Connector ${i} (${prevCard.id} -> ${nextCard.id}) right edge overlaps next card border`
			).toBeLessThanOrEqual(nextCard.left - 1);
		}
	});

	test('Hero SystemExperience has zero right-edge clipping on iPhone SE (375x667)', async ({
		page
	}) => {
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/id');
		await page.waitForLoadState('networkidle');

		const checks = await page.evaluate(() => {
			const heroExp = document.querySelector('section.surface-scene .system-experience');
			if (!heroExp) return [];

			const targets: Array<{ name: string; left: number; right: number }> = [];
			const add = (name: string, el: Element | null) => {
				if (!el) return;
				const r = el.getBoundingClientRect();
				targets.push({ name, left: r.left, right: r.right });
			};

			add('.stage', heroExp.querySelector('.stage'));
			add('.mode-badge', heroExp.querySelector('.mode-badge'));
			heroExp.querySelectorAll('.layer-btn').forEach((btn, idx) => {
				add(`.layer-btn[${idx}]`, btn);
			});
			add('.detail-panel', heroExp.querySelector('.detail-panel'));

			return targets;
		});

		expect(checks.length).toBeGreaterThanOrEqual(6);
		for (const item of checks) {
			expect(
				item.left,
				`${item.name} left edge clipped on iPhone SE (got ${item.left.toFixed(1)}px)`
			).toBeGreaterThanOrEqual(0);
			expect(
				item.right,
				`${item.name} right edge clipped on iPhone SE (got ${item.right.toFixed(1)}px)`
			).toBeLessThanOrEqual(375);
		}
	});

	test('Custom 404 page renders localized UI with status 404 and working navigation links', async ({
		page
	}) => {
		const cases = [
			{
				path: '/en/this-page-does-not-exist',
				lang: 'en',
				heading: 'This route is not in the system.',
				navLabel: 'Quick navigation',
				links: [
					{ name: /Home/i, expectedPath: '/en' },
					{ name: /Work/i, expectedPath: '/en/work' },
					{ name: /Lab/i, expectedPath: '/en/lab' },
					{ name: /Journal/i, expectedPath: '/en/journal' }
				]
			},
			{
				path: '/id/halaman-tidak-ada',
				lang: 'id',
				heading: 'Rute ini tidak ada dalam sistem.',
				navLabel: 'Navigasi cepat',
				links: [
					{ name: /Beranda/i, expectedPath: '/id' },
					{ name: /Karya/i, expectedPath: '/id/work' },
					{ name: /Lab/i, expectedPath: '/id/lab' },
					{ name: /Jurnal/i, expectedPath: '/id/journal' }
				]
			}
		] as const;

		for (const c of cases) {
			const response = await page.goto(c.path);
			expect(response?.status(), `Expected HTTP 404 for ${c.path}`).toBe(404);
			await expect(page.locator('main')).toContainText('404');
			await expect(page.getByRole('heading', { level: 1 })).toContainText(c.heading);

			const nav = page.getByRole('navigation', { name: c.navLabel });
			await expect(nav).toBeVisible();

			for (const link of c.links) {
				const a = nav.getByRole('link', { name: link.name });
				await expect(a).toBeVisible();
				await expect(a).toHaveAttribute('href', link.expectedPath);
			}

			// Verify clicking one quick nav link (Home) works
			await nav.getByRole('link', { name: c.links[0].name }).click();
			await expect(page).toHaveURL(new RegExp(`${c.links[0].expectedPath}/?$`));
		}
	});

	test('Brand/SEO assets return 200 and zero external Google Fonts requests are made', async ({
		page,
		request
	}) => {
		const googleFontRequests: string[] = [];
		page.on('request', (req) => {
			const url = req.url();
			if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
				googleFontRequests.push(url);
			}
		});

		await page.goto('/en');
		await page.waitForLoadState('networkidle');

		const headLinks = await page.evaluate(() => ({
			favicons: Array.from(document.querySelectorAll('head link[rel="icon"]')).map((el) => ({
				rel: el.getAttribute('rel'),
				type: el.getAttribute('type'),
				href: el.getAttribute('href')
			})),
			ogImage: document.querySelector('head meta[property="og:image"]')?.getAttribute('content')
		}));
		expect(
			headLinks.favicons.some((l) => l.href === '/favicon.svg' || l.href?.endsWith('/favicon.svg')),
			`Expected /favicon.svg icon link, got: ${JSON.stringify(headLinks.favicons)}`
		).toBe(true);
		expect(headLinks.ogImage).toMatch(/\/og-image\.png$/);

		const assetPaths = [
			'/favicon.svg',
			'/favicon-32x32.png',
			'/apple-touch-icon.png',
			'/og-image.png'
		];
		for (const assetPath of assetPaths) {
			const res = await request.get(assetPath);
			expect(res.status(), `Expected HTTP 200 for ${assetPath}`).toBe(200);
		}

		expect(
			googleFontRequests,
			`Unexpected Google Fonts requests: ${googleFontRequests.join(', ')}`
		).toEqual([]);
	});

	test('Unified Interactive Lab (/en/lab & /id/lab) syncs 3D/2D topology with pipeline simulator, keyboard shortcuts, and reduced-motion fallback', async ({
		page
	}) => {
		// Homepage stays lightweight without the Lab topology stage
		await page.goto('/en');
		await page.waitForLoadState('networkidle');
		await expect(page.locator('[data-lab-topology]')).toHaveCount(0);

		for (const lang of ['en', 'id'] as const) {
			await page.goto(`/${lang}/lab`);
			const topology = page.locator('[data-lab-topology]');
			await expect(topology).toBeVisible();

			// Two-way sync: Topology node -> Scenario tab
			const iotNode = topology.locator('[data-topology-node="iot"]');
			await expect(iotNode).toBeVisible();
			await iotNode.click();
			await expect(iotNode).toHaveAttribute('aria-pressed', 'true');
			await expect(topology).toHaveAttribute('data-topology-scenario', 'iot');
			await expect(page.locator('button[data-scenario-tab="iot"]')).toHaveAttribute(
				'aria-selected',
				'true'
			);

			// Two-way sync: Scenario tab -> Topology stage
			const competitionTab = page.locator('button[data-scenario-tab="competition"]');
			await competitionTab.click();
			await expect(competitionTab).toHaveAttribute('aria-selected', 'true');
			await expect(topology).toHaveAttribute('data-topology-scenario', 'competition');
			await expect(topology.locator('[data-topology-node="competition"]')).toHaveAttribute(
				'aria-pressed',
				'true'
			);

			// Keyboard shortcuts: Digit1 -> release, ArrowRight -> iot
			await page.keyboard.press('Digit1');
			await expect(topology).toHaveAttribute('data-topology-scenario', 'release');
			await expect(page.locator('button[data-scenario-tab="release"]')).toHaveAttribute(
				'aria-selected',
				'true'
			);
			await page.keyboard.press('ArrowRight');
			await expect(topology).toHaveAttribute('data-topology-scenario', 'iot');
			await expect(page.locator('button[data-scenario-tab="iot"]')).toHaveAttribute(
				'aria-selected',
				'true'
			);

			// Live simulation status sync (passed & blocked) on iot scenario
			const passLabel = page
				.locator('label:has(input[type="radio"][value="valid-payload"])')
				.first();
			await passLabel.click();
			await page
				.getByRole('button', { name: /^(Run simulation|Rerun|Jalankan simulasi|Ulangi)$/ })
				.click();
			await expect(topology).toHaveAttribute('data-topology-status', 'passed', { timeout: 10000 });

			const blockedLabel = page
				.locator('label:has(input[type="radio"][value="invalid-payload"])')
				.first();
			await blockedLabel.click();
			await page
				.getByRole('button', { name: /^(Run simulation|Rerun|Jalankan simulasi|Ulangi)$/ })
				.click();
			await expect(topology).toHaveAttribute('data-topology-status', 'blocked', { timeout: 10000 });
		}

		// prefers-reduced-motion: reduce renders 2D SVG topology fallback cleanly without WebGL canvas
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/en/lab');
		await page.waitForLoadState('networkidle');
		const reducedTopology = page.locator('[data-lab-topology]');
		await expect(reducedTopology).toBeVisible();
		await expect(reducedTopology).toHaveAttribute('data-topology-mode', '2d');
		await expect(reducedTopology.locator('canvas')).toHaveCount(0);
		await expect(reducedTopology.locator('svg').first()).toBeVisible();
	});

	test('Portfolio Guide opens via Header & Ctrl+K, switches audience pills, answers grounded queries with citations, and falls back honestly', async ({
		page
	}) => {
		await page.goto('/en');

		const openBtn = page.locator('header [data-open-guide]');
		await expect(openBtn).toBeVisible();
		await openBtn.click();

		const dialog = page.getByRole('dialog');
		await expect(dialog).toBeVisible();

		// Switch Audience Chooser pills
		for (const audience of ['client', 'recruiter', 'engineer'] as const) {
			const pill = dialog.locator(`[data-guide-audience="${audience}"]`);
			await expect(pill).toBeVisible();
			await pill.click();
			await expect(pill).toHaveAttribute('aria-pressed', 'true');
		}

		const input = dialog.locator('[data-guide-input]');
		await expect(input).toBeVisible();

		// Grounded query: downtime / IoT
		await input.fill('downtime IoT');
		const answer = dialog.locator('[data-guide-answer]');
		await expect(answer).toBeVisible();
		await expect(answer).toHaveAttribute('data-guide-matched', 'true');
		const citationLinks = answer.locator('a[href]');
		expect(await citationLinks.count()).toBeGreaterThan(0);

		// Honest fallback for out-of-scope query
		await input.fill('favorite banana pancake recipe');
		await expect(answer).toHaveAttribute('data-guide-matched', 'false');

		// Escape closes dialog
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();

		// Control+k reopens dialog
		await page.keyboard.press('Control+k');
		await expect(dialog).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(dialog).toBeHidden();
	});

	test('Capture Unified Interactive Lab desktop (1440x900) screenshot', async ({
		page
	}, testInfo) => {
		test.skip(
			testInfo.project.name !== 'chromium',
			'Desktop screenshots captured on chromium only'
		);

		const artifactDir =
			'/home/bteklabs/.gemini/antigravity/brain/8d424dfb-342b-43ba-a064-ec0f17e4bd1e';
		await page.setViewportSize({ width: 1440, height: 900 });

		await page.goto('/en/lab');
		await page.waitForLoadState('networkidle');
		await page.getByRole('button', { name: /^(Run simulation|Rerun)$/ }).click();
		await expect(page.locator('[data-lab-topology]')).toHaveAttribute(
			'data-topology-status',
			'passed',
			{ timeout: 10000 }
		);
		await page.waitForTimeout(600);
		await page.screenshot({
			path: `${artifactDir}/unified-interactive-lab.png`,
			fullPage: false
		});
	});

	test('Capture 3 desktop (1440x900) verification screenshots', async ({ page }, testInfo) => {
		test.skip(
			testInfo.project.name !== 'chromium',
			'Desktop screenshots captured on chromium only'
		);

		await page.setViewportSize({ width: 1440, height: 900 });

		// 1. Hero + Living Architecture (/en)
		await page.goto('/en');
		await page.waitForLoadState('networkidle');
		await page.waitForTimeout(600);
		await page.screenshot({
			path: testInfo.outputPath('hero-living-architecture.png'),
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
			path: testInfo.outputPath('engineering-lab.png'),
			fullPage: false
		});

		// 3. Work Case Study (/en/work/real-time-iot-monitoring)
		await page.goto('/en/work/real-time-iot-monitoring');
		await page.waitForLoadState('networkidle');
		await page.waitForTimeout(300);
		await page.screenshot({
			path: testInfo.outputPath('work-case-study-iot.png'),
			fullPage: false
		});

		// 4. Custom 404 Page (/en/this-page-does-not-exist)
		await page.goto('/en/this-page-does-not-exist');
		await page.waitForLoadState('networkidle');
		await page.waitForTimeout(300);
		await page.screenshot({
			path: testInfo.outputPath('custom-404.png'),
			fullPage: false
		});
	});
});
