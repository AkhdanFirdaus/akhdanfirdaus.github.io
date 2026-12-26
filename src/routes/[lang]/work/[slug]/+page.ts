import { error } from '@sveltejs/kit';
import { getAllCaseSlugs, getCaseStudy } from '$lib/content/registry';
import { isLocale, LOCALES, type Locale } from '$lib/i18n';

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
