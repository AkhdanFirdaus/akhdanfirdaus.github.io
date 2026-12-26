import { error } from '@sveltejs/kit';
import { isLocale, type Locale } from '$lib/shared';

export const prerender = true;

export function load({ params }: { params: { lang: string } }): { lang: Locale } {
	if (!isLocale(params.lang)) {
		error(404, 'Language not supported');
	}
	return { lang: params.lang };
}
