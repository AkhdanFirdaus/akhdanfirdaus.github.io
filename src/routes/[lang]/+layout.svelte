<script lang="ts">
	import Header from '$lib/components/common/Header.svelte';
	import Footer from '$lib/components/common/Footer.svelte';
	import { getDictionary, type Locale } from '$lib/i18n';

	let { data, children }: { data: { lang: Locale }; children: import('svelte').Snippet } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.lang = lang;
		}
	});
</script>

<a href="#main-content" class="skip-link">
	{dict.a11y.skipToContent}
</a>

<div class="flex min-h-screen flex-col">
	<Header {lang} />
	<main id="main-content" class="flex-1">
		{@render children()}
	</main>
	<Footer {lang} />
</div>
