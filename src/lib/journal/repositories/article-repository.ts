import type { Component } from 'svelte';
import type { Locale } from '$lib/shared/i18n';
import type { Article } from '../entities/article';

export interface ArticleRepository {
	list(): readonly Article[];
	findBySlug(slug: string): Article | undefined;
	findComponent?(lang: Locale, slug: string): Component | undefined;
}
