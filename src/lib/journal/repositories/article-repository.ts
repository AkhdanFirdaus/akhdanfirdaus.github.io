import type { Article } from '../entities/article';

export interface ArticleRepository {
	list(): readonly Article[];
	findBySlug(slug: string): Article | undefined;
}
