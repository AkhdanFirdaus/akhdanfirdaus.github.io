<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import EngineeringLab from '$lib/components/lab/EngineeringLab.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary } from '$lib/i18n';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
</script>

<SeoHead
	{lang}
	title={dict.lab.eyebrow}
	description={dict.lab.subtitle}
/>

<section class="surface-scene py-14 md:py-20">
	<div class="container-page space-y-10">
		<header class="max-w-3xl space-y-3">
			<p class="font-mono-label text-[var(--accent-mint)]">{dict.lab.eyebrow}</p>
			<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-on-dark)] md:text-5xl">
				{dict.lab.title}
			</h1>
			<p class="text-base leading-relaxed text-[var(--ink-on-dark-muted)] md:text-lg">
				{dict.lab.subtitle}
			</p>
		</header>

		<EngineeringLab {lang} compact={false} />
	</div>
</section>

<ContactSection {lang} />
