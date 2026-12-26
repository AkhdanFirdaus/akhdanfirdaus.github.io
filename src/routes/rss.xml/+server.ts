import { getJournalPosts } from '$lib/content/registry';

export const prerender = true;

const SITE_URL = 'https://akhdanfirdaus.github.io';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export function GET() {
	const posts = getJournalPosts('en');

	const items = posts
		.map((post) => {
			const link = `${SITE_URL}/en/journal/${post.slug}`;
			const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
			return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.topic)}</category>
    </item>`;
		})
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nodes &amp; Narratives — Akhdan Firdaus</title>
    <link>${SITE_URL}/en/journal</link>
    <description>Writing on reliable systems, cybersecurity, workflow automation, and consensus research.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8'
		}
	});
}
