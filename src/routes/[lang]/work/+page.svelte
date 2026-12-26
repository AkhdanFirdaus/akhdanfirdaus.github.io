<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import { getCaseStudies } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	let studies = $derived(getCaseStudies(lang));
</script>

<SeoHead
	{lang}
	title={dict.work.eyebrow}
	description={dict.work.subtitle}
/>

<section class="surface-reading py-14 md:py-20">
	<div class="container-page space-y-10">
		<header class="max-w-3xl space-y-3">
			<p class="font-mono-label text-[var(--accent-reading)]">{dict.work.eyebrow}</p>
			<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-5xl">
				{dict.work.title}
			</h1>
			<p class="text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">
				{dict.work.subtitle}
			</p>
		</header>

		<div class="grid gap-6 lg:grid-cols-3">
			{#each studies as study, idx (study.slug)}
				<article
					class="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
				>
					<div class="space-y-4">
						<div class="flex items-center justify-between gap-2">
							<span class="font-mono text-[11px] font-medium text-[var(--accent-reading)]">
								0{idx + 1} · {study.category}
							</span>
							<span class="font-mono text-[11px] text-[var(--ink-muted)]">{study.year}</span>
						</div>

						<div class="space-y-2">
							<h2 class="text-xl font-semibold tracking-tight text-[var(--ink-primary)]">
								{study.title}
							</h2>
							<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
								{study.summary}
							</p>
						</div>

						<div class="flex flex-wrap gap-1.5">
							{#each study.tags as tag (tag)}
								<span
									class="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
								>
									{tag}
								</span>
							{/each}
						</div>
					</div>

					<div class="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
						<a
							href={localizePath(lang, `work/${study.slug}`)}
							class="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-reading)] transition-opacity hover:opacity-80"
						>
							<span>{dict.work.readCaseStudy}</span>
							<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
									stroke="currentColor"
									stroke-width="1.5"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</a>

						<a
							href={localizePath(lang, `lab?scenario=${study.labScenarioId}`)}
							class="ml-auto font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
						>
							{dict.work.openInLab}
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<ContactSection {lang} />
