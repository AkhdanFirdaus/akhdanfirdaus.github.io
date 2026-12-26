import type { Locale } from '$lib/shared/i18n';
import { localizeCaseStudy, type CaseStudyLocalized } from '../entities/case-study';
import type { CaseStudyRepository } from '../repositories/case-study-repository';

export function listCaseStudiesWithRepo(
	repo: CaseStudyRepository,
	lang: Locale
): CaseStudyLocalized[] {
	return [...repo.list()]
		.sort((a, b) => a.order - b.order)
		.map((item) => localizeCaseStudy(item, lang));
}

export function listCaseSlugsWithRepo(repo: CaseStudyRepository): string[] {
	return repo.list().map((item) => item.slug);
}
