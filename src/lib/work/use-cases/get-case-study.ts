import type { Locale } from '$lib/shared/i18n';
import { localizeCaseStudy, type CaseStudyLocalized } from '../entities/case-study';
import type { CaseStudyRepository } from '../repositories/case-study-repository';

export function getCaseStudyWithRepo(
	repo: CaseStudyRepository,
	lang: Locale,
	slug: string
): CaseStudyLocalized | undefined {
	const found = repo.findBySlug(slug);
	return found ? localizeCaseStudy(found, lang) : undefined;
}
