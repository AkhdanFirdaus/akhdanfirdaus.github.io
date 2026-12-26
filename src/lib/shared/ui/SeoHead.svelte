<script lang="ts">
	import { page } from '$app/state';
	import { getDictionary, switchLocalePath, type Locale } from '$lib/shared/i18n';

	const SITE_URL = 'https://akhdanfirdaus.github.io';

	let {
		lang,
		title,
		description,
		type = 'website'
	}: {
		lang: Locale;
		title?: string;
		description?: string;
		type?: 'website' | 'article';
	} = $props();

	let dict = $derived(getDictionary(lang));
	let pageTitle = $derived(title ? `${title} · ${dict.meta.brandName}` : dict.meta.siteTitle);
	let pageDescription = $derived(description ?? dict.meta.siteDescription);

	let pathname = $derived(page.url.pathname || `/${lang}`);
	let canonicalUrl = $derived(`${SITE_URL}${pathname}`);
	let ogImageUrl = `${SITE_URL}/og-image.png`;
	let enUrl = $derived(`${SITE_URL}${switchLocalePath(pathname, 'en')}`);
	let idUrl = $derived(`${SITE_URL}${switchLocalePath(pathname, 'id')}`);
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<link rel="canonical" href={canonicalUrl} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="id" href={idUrl} />
	<link rel="alternate" hreflang="x-default" href={enUrl} />
	<link rel="alternate" type="application/rss+xml" title={dict.meta.journalName} href="/rss.xml" />

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={dict.meta.brandName} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content={dict.meta.ogLocale} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={pageTitle} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={ogImageUrl} />
</svelte:head>
