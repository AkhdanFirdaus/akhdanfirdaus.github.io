import { describe, expect, it } from 'vitest';
import { StaticCaseRepository, staticCaseStudies } from '../adapters/static-case-repository';
import {
	FORBIDDEN_CLIENT_TERMS,
	validateCaseStudies,
	type CaseStudy
} from '../entities/case-study';
import type { CaseStudyRepository } from '../repositories/case-study-repository';
import { getCaseStudyWithRepo } from './get-case-study';
import { listCaseSlugsWithRepo, listCaseStudiesWithRepo } from './list-case-studies';

class InMemoryCaseRepository implements CaseStudyRepository {
	constructor(private readonly items: readonly CaseStudy[]) {}

	list(): readonly CaseStudy[] {
		return this.items;
	}

	findBySlug(slug: string): CaseStudy | undefined {
		return this.items.find((item) => item.slug === slug);
	}
}

describe('work bounded context', () => {
	const staticRepo = new StaticCaseRepository();

	it('passes schema, EN/ID parity, diagram integrity, and privacy validation', () => {
		const result = validateCaseStudies(staticRepo.list());
		expect(result.issues).toEqual([]);
		expect(result.valid).toBe(true);
	});

	it('exposes the 3 anonymized bilingual case studies sorted by order', () => {
		const expectedSlugs = [
			'real-time-iot-monitoring',
			'automated-software-delivery',
			'grassroots-competition-automation'
		];
		expect(listCaseSlugsWithRepo(staticRepo)).toEqual(expectedSlugs);

		const enStudies = listCaseStudiesWithRepo(staticRepo, 'en');
		const idStudies = listCaseStudiesWithRepo(staticRepo, 'id');
		expect(enStudies).toHaveLength(3);
		expect(idStudies).toHaveLength(3);

		for (const slug of expectedSlugs) {
			const en = getCaseStudyWithRepo(staticRepo, 'en', slug);
			const id = getCaseStudyWithRepo(staticRepo, 'id', slug);
			expect(en).toBeDefined();
			expect(id).toBeDefined();
			expect(en?.labScenarioId).toBe(id?.labScenarioId);
			expect(en?.architecture.nodes.length).toBeGreaterThanOrEqual(3);
		}
	});

	it('supports dependency injection with an in-memory repository', () => {
		const sample: CaseStudy = {
			...staticCaseStudies[0],
			slug: 'fake-case-b',
			order: 2
		};
		const first: CaseStudy = {
			...staticCaseStudies[1],
			slug: 'fake-case-a',
			order: 1
		};
		const fakeRepo = new InMemoryCaseRepository([sample, first]);

		const listed = listCaseStudiesWithRepo(fakeRepo, 'en');
		expect(listed.map((c) => c.slug)).toEqual(['fake-case-a', 'fake-case-b']);
		expect(getCaseStudyWithRepo(fakeRepo, 'id', 'fake-case-a')?.slug).toBe('fake-case-a');
		expect(getCaseStudyWithRepo(fakeRepo, 'en', 'missing-slug')).toBeUndefined();
	});

	it('flags forbidden client terms in entity validation', () => {
		const tainted: CaseStudy = {
			...staticCaseStudies[0],
			summary: {
				en: `Built for ${FORBIDDEN_CLIENT_TERMS[0]} internal ops`,
				id: `Dibangun untuk ${FORBIDDEN_CLIENT_TERMS[0]} internal`
			}
		};
		const result = validateCaseStudies([tainted]);
		expect(result.valid).toBe(false);
		expect(result.issues.some((issue) => issue.code === 'FORBIDDEN_CLIENT_NAME')).toBe(true);
	});
});
