import { describe, expect, it } from 'vitest';
import { buildPublicCorpus } from '../adapters/public-corpus-builder';
import { SUGGESTED_QUESTIONS } from '../entities/guide';
import { getAudiencePaths, queryPortfolioGuide } from './query-guide';

const FORBIDDEN_TERMS = [
	'GHM',
	'Chiyoda',
	'TOMATO',
	'Hairnerds',
	'Rooftop',
	'Daisho',
	'FASI',
	'Hellowork',
	'BTN',
	'SiMei',
	'PHE',
	'Hanoman',
	'SIIX',
	'Maha-job',
	'ILC Logistics',
	'NG WMS',
	'SMART WMS'
];

describe('portfolio guide engine', () => {
	it('builds a clean bilingual public corpus without forbidden internal terms', () => {
		for (const lang of ['en', 'id'] as const) {
			const corpus = buildPublicCorpus(lang);
			expect(corpus.length).toBeGreaterThanOrEqual(10);
			const serialized = JSON.stringify(corpus);

			for (const term of FORBIDDEN_TERMS) {
				expect(new RegExp(`\\b${term}\\b`, 'i').test(serialized)).toBe(false);
			}

			for (const doc of corpus) {
				expect(doc.href.startsWith(`/${lang}`)).toBe(true);
				expect(doc.title.length).toBeGreaterThan(0);
				expect(doc.snippet.length).toBeGreaterThan(0);
			}
		}
	});

	it('returns 3 audience paths with 3 valid localized links each', () => {
		for (const lang of ['en', 'id'] as const) {
			const paths = getAudiencePaths(lang);
			expect(paths.map((p) => p.id)).toEqual(['client', 'recruiter', 'engineer']);

			for (const path of paths) {
				expect(path.links).toHaveLength(3);
				expect(path.rationale.length).toBeGreaterThan(10);
				for (const link of path.links) {
					expect(link.href.startsWith(`/${lang}`)).toBe(true);
				}
			}
		}
	});

	it('provides 4 curated suggested questions per locale that all return matched results', () => {
		for (const lang of ['en', 'id'] as const) {
			expect(SUGGESTED_QUESTIONS[lang]).toHaveLength(4);
			for (const prompt of SUGGESTED_QUESTIONS[lang]) {
				const answer = queryPortfolioGuide(lang, prompt);
				expect(answer.matched).toBe(true);
				expect(answer.citations.length).toBeGreaterThanOrEqual(1);
				expect(answer.citations.length).toBeLessThanOrEqual(3);
				for (const citation of answer.citations) {
					expect(citation.href.startsWith(`/${lang}`)).toBe(true);
				}
			}
		}
	});

	it('matches English domain queries with grounded citations', () => {
		const impact = queryPortfolioGuide('en', 'BTEKLabs verified impact metrics');
		expect(impact.matched).toBe(true);
		expect(impact.citations.some((c) => c.href === '/en#impact')).toBe(true);

		const iot = queryPortfolioGuide('en', 'IoT MQTT telemetry security');
		expect(iot.matched).toBe(true);
		expect(iot.citations.some((c) => c.href.includes('/en/work/real-time-iot-monitoring'))).toBe(
			true
		);

		const dpos = queryPortfolioGuide('en', 'ITB DPoS consensus research');
		expect(dpos.matched).toBe(true);
		expect(
			dpos.citations.some((c) => c.href.includes('dpos') || c.href.includes('#research'))
		).toBe(true);

		const lab3d = queryPortfolioGuide('en', '3D interactive spatial topology simulator');
		expect(lab3d.matched).toBe(true);
		expect(lab3d.citations.some((c) => c.href === '/en/lab')).toBe(true);
	});

	it('matches Indonesian queries via bilingual synonyms', () => {
		const keamanan = queryPortfolioGuide('id', 'keamanan telemetri iot');
		expect(keamanan.matched).toBe(true);
		expect(keamanan.citations[0].href.startsWith('/id')).toBe(true);

		const lomba = queryPortfolioGuide('id', 'otomasi lomba komunitas');
		expect(lomba.matched).toBe(true);
		expect(
			lomba.citations.some(
				(c) =>
					c.href.includes('grassroots-competition-automation') || c.href.includes('competition')
			)
		).toBe(true);

		const pengalaman = queryPortfolioGuide('id', 'pengalaman kepemimpinan dan riset');
		expect(pengalaman.matched).toBe(true);
		expect(pengalaman.citations.some((c) => c.href.startsWith('/id/about'))).toBe(true);

		const resume = queryPortfolioGuide('id', 'resume cetak');
		expect(resume.matched).toBe(true);
		expect(resume.citations.some((c) => c.href === '/id/cv')).toBe(true);
	});

	it('returns an honest fallback for unknown or empty queries', () => {
		for (const lang of ['en', 'id'] as const) {
			const nonsense = queryPortfolioGuide(lang, 'favorite pizza recipe');
			expect(nonsense.matched).toBe(false);
			expect(nonsense.citations).toHaveLength(0);
			expect(nonsense.suggestedAction?.href).toBe(`/${lang}#contact`);

			const empty = queryPortfolioGuide(lang, '   ');
			expect(empty.matched).toBe(false);
			expect(empty.citations).toHaveLength(0);
			expect(empty.suggestedAction?.href).toBe(`/${lang}#contact`);
		}
	});
});
