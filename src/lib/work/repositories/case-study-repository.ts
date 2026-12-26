import type { CaseStudy } from '../entities/case-study';

export interface CaseStudyRepository {
	list(): readonly CaseStudy[];
	findBySlug(slug: string): CaseStudy | undefined;
}
