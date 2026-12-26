<script lang="ts">
	import { PortfolioGuideModal } from '$lib/guide';
	import { Footer, getDictionary, Header, type Locale } from '$lib/shared';

	let { data, children }: { data: { lang: Locale }; children: import('svelte').Snippet } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	let guideOpen = $state(false);

	function handleKeydown(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			guideOpen = !guideOpen;
		}
	}

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.lang = lang;
		}
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<a href="#main-content" class="skip-link">
	{dict.a11y.skipToContent}
</a>

<div class="flex min-h-screen flex-col">
	<Header {lang} onOpenGuide={() => (guideOpen = true)} />
	<main id="main-content" class="flex-1">
		{@render children()}
	</main>
	<Footer {lang} />
</div>

<PortfolioGuideModal {lang} open={guideOpen} onClose={() => (guideOpen = false)} />
