<script lang="ts">
	import { Footer, getDictionary, Header, type Locale } from '$lib/shared';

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
