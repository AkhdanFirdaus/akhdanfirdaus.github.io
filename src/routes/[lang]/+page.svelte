<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import EngineeringLab from '$lib/components/lab/EngineeringLab.svelte';
	import AboutPreviewSection from '$lib/components/sections/AboutPreviewSection.svelte';
	import ApproachSection from '$lib/components/sections/ApproachSection.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import HeroSection from '$lib/components/sections/HeroSection.svelte';
	import ImpactSection from '$lib/components/sections/ImpactSection.svelte';
	import CaseViewer from '$lib/components/work/CaseViewer.svelte';
	import { getCaseStudies } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	let studies = $derived(getCaseStudies(lang));
</script>

<SeoHead {lang} />

<HeroSection {lang} />

<ImpactSection {lang} />

<section
	id="selected-work"
	class="surface-reading border-b border-[var(--border-subtle)] py-16 md:py-22"
	aria-labelledby="selected-work-heading"
>
	<div class="container-page space-y-8">
		<div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
			<div class="max-w-2xl space-y-2">
				<p class="font-mono-label text-[var(--accent-reading)]">{dict.work.eyebrow}</p>
				<h2
					id="selected-work-heading"
					class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl"
				>
					{dict.work.title}
				</h2>
				<p class="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
					{dict.work.subtitle}
				</p>
			</div>

			<a
				href={localizePath(lang, 'work')}
				class="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-reading)] transition-opacity hover:opacity-80"
			>
				<span>{dict.work.viewAll}</span>
				<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path
						d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</a>
		</div>

		<CaseViewer {lang} {studies} />
	</div>
</section>

<section
	id="lab-preview"
	class="surface-scene border-b border-[var(--border-on-dark)] py-16 md:py-22"
	aria-labelledby="lab-preview-heading"
>
	<div class="container-page space-y-8">
		<div class="max-w-2xl space-y-2">
			<p class="font-mono-label text-[var(--accent-mint)]">{dict.lab.eyebrow}</p>
			<h2
				id="lab-preview-heading"
				class="text-2xl font-semibold tracking-tight text-[var(--ink-on-dark)] md:text-3xl"
			>
				{dict.lab.title}
			</h2>
			<p class="text-sm leading-relaxed text-[var(--ink-on-dark-muted)] md:text-base">
				{dict.lab.subtitle}
			</p>
		</div>

		<EngineeringLab {lang} compact={true} />
	</div>
</section>

<ApproachSection {lang} />

<AboutPreviewSection {lang} />

<ContactSection {lang} />
