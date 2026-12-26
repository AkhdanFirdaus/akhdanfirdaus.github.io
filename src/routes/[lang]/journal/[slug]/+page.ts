import { error } from '@sveltejs/kit';
import { getAllArticleSlugs, getArticle } from '$lib/journal';
import { isLocale, LOCALES, type Locale } from '$lib/shared';

export const prerender = true;

export function entries() {
	const slugs = getAllArticleSlugs();
	return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export function load({ params }: { params: { lang: string; slug: string } }) {
	if (!isLocale(params.lang)) {
		error(404, 'Language not supported');
	}
	const lang: Locale = params.lang;
	const post = getArticle(lang, params.slug);
	if (!post) {
		error(404, 'Journal post not found');
	}
	return { lang, post };
}
