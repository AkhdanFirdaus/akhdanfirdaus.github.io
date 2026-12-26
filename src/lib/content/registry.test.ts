import { describe, expect, it } from 'vitest';
import {
	FORBIDDEN_PUBLIC_TERMS,
	getAllCaseSlugs,
	getAllJournalSlugs,
	getCaseStudies,
	getCaseStudy,
	getJournalPost,
	getJournalPosts,
	getPublicProfile,
	validateRegistry
} from './registry';

describe('content registry', () => {
	it('passes full schema, EN/ID parity, and privacy validation', () => {
		const result = validateRegistry();
		expect(result.issues).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('exposes the 3 anonymized bilingual case studies', () => {
		const expectedSlugs = [
			'real-time-iot-monitoring',
			'automated-software-delivery',
			'grassroots-competition-automation'
		];
		expect(getAllCaseSlugs()).toEqual(expectedSlugs);

		const enStudies = getCaseStudies('en');
		const idStudies = getCaseStudies('id');
		expect(enStudies).toHaveLength(3);
		expect(idStudies).toHaveLength(3);

		for (const slug of expectedSlugs) {
			const en = getCaseStudy('en', slug);
			const id = getCaseStudy('id', slug);
			expect(en).toBeDefined();
			expect(id).toBeDefined();
			expect(en?.title).not.toEqual('');
			expect(id?.title).not.toEqual('');
			expect(en?.labScenarioId).toBe(id?.labScenarioId);
			expect(en?.architecture.nodes.length).toBeGreaterThanOrEqual(3);
		}
	});

	it('exposes the 2 fresh bilingual journal posts', () => {
		const slugs = getAllJournalSlugs();
		expect(slugs).toContain('from-complex-systems-to-simple-outcomes');
		expect(slugs).toContain('detecting-collusion-patterns-in-dpos-consensus');
		expect(getJournalPosts('en')).toHaveLength(2);
		expect(getJournalPosts('id')).toHaveLength(2);

		for (const slug of slugs) {
			expect(getJournalPost('en', slug)?.sections.length).toBeGreaterThan(0);
			expect(getJournalPost('id', slug)?.sections.length).toBeGreaterThan(0);
		}
	});

	it('keeps public profile verified facts and explicit BTEKLabs aggregate scope', () => {
		const profile = getPublicProfile();
		expect(profile.contact.email).toBe('akhdan.musyaffa.firdaus@gmail.com');
		expect(profile.contact.linkedin).toBe('https://www.linkedin.com/in/akhdanfirdaus');
		expect(profile.contact.github).toBe('https://github.com/AkhdanFirdaus');
		expect(profile.careerStartYear).toBe(2019);
		expect(profile.leadershipSinceYear).toBe(2024);
		expect(profile.impactMetrics).toHaveLength(4);
		for (const metric of profile.impactMetrics) {
			expect(metric.scope.en.toLowerCase()).toContain('bteklabs');
			expect(metric.scope.id.toLowerCase()).toContain('bteklabs');
		}
	});

	it('contains zero forbidden internal or client project names', () => {
		const combined = JSON.stringify({
			profile: getPublicProfile(),
			enCases: getCaseStudies('en'),
			idCases: getCaseStudies('id'),
			enJournal: getJournalPosts('en'),
			idJournal: getJournalPosts('id')
		});

		for (const term of FORBIDDEN_PUBLIC_TERMS) {
			const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			expect(new RegExp(`\\b${escaped}\\b`, 'i').test(combined)).toBe(false);
		}
	});
});
