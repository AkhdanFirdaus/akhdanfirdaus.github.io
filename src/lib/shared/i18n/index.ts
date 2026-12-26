import { en, type Dictionary } from './en';
import { id } from './id';

export type Locale = 'en' | 'id';
export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export const LOCALES: readonly Locale[] = ['en', 'id'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

const dictionaries: Record<Locale, Dictionary> = {
	en,
	id
};

export function isLocale(value: string | undefined | null): value is Locale {
	return value === 'en' || value === 'id';
}

export function normalizeLocale(value: string | undefined | null): Locale {
	return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

/**
 * Replaces the leading locale segment (`/en` or `/id`) in a pathname while
 * preserving the subpath, query string, and hash.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
	const safePath = pathname || '/';
	const match = safePath.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
	const pathOnly = match?.[1] ?? '/';
	const query = match?.[2] ?? '';
	const hash = match?.[3] ?? '';

	const segments = pathOnly.split('/').filter(Boolean);
	if (segments.length > 0 && isLocale(segments[0])) {
		segments[0] = targetLocale;
	} else {
		segments.unshift(targetLocale);
	}

	return `/${segments.join('/')}${query}${hash}`;
}

/**
 * Builds a localized path, e.g. `localizePath('en', 'work')` -> `'/en/work'`.
 */
export function localizePath(locale: Locale, subpath = ''): string {
	const clean = subpath.replace(/^\/+/, '');
	return clean ? `/${locale}/${clean}` : `/${locale}`;
}

export type { Dictionary };
