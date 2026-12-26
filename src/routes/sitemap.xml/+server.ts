import { getAllCaseSlugs, getAllJournalSlugs } from '$lib/content/registry';
import { LOCALES } from '$lib/i18n';

export const prerender = true;

const SITE_URL = 'https://akhdanfirdaus.github.io';

export function GET() {
	const staticRoutes = ['', 'work', 'lab', 'about', 'cv', 'journal'];
	const caseSlugs = getAllCaseSlugs();
	const journalSlugs = getAllJournalSlugs();

	const urls: string[] = [];

	for (const lang of LOCALES) {
		for (const route of staticRoutes) {
			urls.push(route ? `${SITE_URL}/${lang}/${route}` : `${SITE_URL}/${lang}`);
		}
		for (const slug of caseSlugs) {
			urls.push(`${SITE_URL}/${lang}/work/${slug}`);
		}
		for (const slug of journalSlugs) {
			urls.push(`${SITE_URL}/${lang}/journal/${slug}`);
		}
	}

	const lastmod = new Date().toISOString().split('T')[0];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
}
