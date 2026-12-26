import { error } from '@sveltejs/kit';
import { isLocale, LOCALES, type Locale } from '$lib/shared';
import { getAllCaseSlugs, getCaseStudy } from '$lib/work';

export const prerender = true;

export function entries() {
	const slugs = getAllCaseSlugs();
	return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export function load({ params }: { params: { lang: string; slug: string } }) {
	if (!isLocale(params.lang)) {
		error(404, 'Language not supported');
	}
	const lang: Locale = params.lang;
	const study = getCaseStudy(lang, params.slug);
	if (!study) {
		error(404, 'Case study not found');
	}
	return { lang, study };
}
