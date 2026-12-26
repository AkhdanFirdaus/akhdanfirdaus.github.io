import { error } from '@sveltejs/kit';
import { getAllJournalSlugs, getJournalPost } from '$lib/content/registry';
import { isLocale, LOCALES, type Locale } from '$lib/i18n';

export const prerender = true;

export function entries() {
	const slugs = getAllJournalSlugs();
	return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export function load({ params }: { params: { lang: string; slug: string } }) {
	if (!isLocale(params.lang)) {
		error(404, 'Language not supported');
	}
	const lang: Locale = params.lang;
	const post = getJournalPost(lang, params.slug);
	if (!post) {
		error(404, 'Journal post not found');
	}
	return { lang, post };
}
