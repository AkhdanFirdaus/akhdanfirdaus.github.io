<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import ArchitectureDiagram from '$lib/components/work/ArchitectureDiagram.svelte';
	import type { CaseStudyLocalized, Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale; study: CaseStudyLocalized } } = $props();

	let lang = $derived(data.lang);
	let study = $derived(data.study);
	let dict = $derived(getDictionary(lang));
</script>

<SeoHead {lang} title={study.title} description={study.tagline} type="article" />

<article class="surface-reading py-12 md:py-18">
	<div class="container-page max-w-4xl space-y-10">
		<div class="space-y-6">
			<a
				href={localizePath(lang, 'work')}
				class="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-reading)]"
			>
				<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path
						d="M12.5 8H3.5M7.5 4L3.5 8L7.5 12"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				<span>{dict.work.backToWork}</span>
			</a>

			<div class="flex flex-wrap items-center gap-2.5">
				<span
					class="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
				>
					{dict.work.anonymizedBadge}
				</span>
				<span class="font-mono text-xs text-[var(--accent-reading)]">{study.category}</span>
				<span class="font-mono text-xs text-[var(--ink-muted)]">{study.year}</span>
			</div>

			<header class="space-y-3">
				<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-5xl">
					{study.title}
				</h1>
				<p class="text-lg leading-relaxed text-[var(--ink-secondary)]">
					{study.tagline}
				</p>
			</header>

			<div class="flex flex-wrap items-center gap-3">
				<a
					href={localizePath(lang, `lab?scenario=${study.labScenarioId}`)}
					class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
				>
					<span>{study.labCtaLabel}</span>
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
			</div>
		</div>

		<section class="min-w-0 space-y-3" aria-labelledby="diagram-heading">
			<h2 id="diagram-heading" class="font-mono-label text-[var(--ink-muted)]">
				{dict.work.sections.diagram}
			</h2>
			<div class="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 md:p-6">
				<ArchitectureDiagram
					nodes={study.architecture.nodes}
					edges={study.architecture.edges}
					title={study.title}
				/>
			</div>
			<p class="text-xs text-[var(--ink-muted)]">{study.architecture.caption}</p>
		</section>

		<div class="grid gap-6 md:grid-cols-2">
			<section class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 space-y-2.5">
				<h2 class="font-mono-label text-[var(--accent-reading)]">
					{dict.work.sections.challenge}
				</h2>
				<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
					{study.challenge}
				</p>
			</section>

			<section class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 space-y-2.5">
				<h2 class="font-mono-label text-[var(--accent-reading)]">
					{dict.work.sections.role}
				</h2>
				<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
					{study.role}
				</p>
			</section>
		</div>

		<section class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 md:p-8 space-y-4">
			<h2 class="font-mono-label text-[var(--accent-reading)]">
				{dict.work.sections.approach}
			</h2>
			<ul class="space-y-3">
				{#each study.approach as step, i (i)}
					<li class="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
						<span class="font-mono text-xs font-semibold text-[var(--accent-reading)] pt-0.5">
							0{i + 1}
						</span>
						<span>{step}</span>
					</li>
				{/each}
			</ul>
		</section>

		<section class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 md:p-8 space-y-3">
			<h2 class="font-mono-label text-[var(--accent-reading)]">
				{dict.work.sections.outcome}
			</h2>
			<p class="text-base leading-relaxed text-[var(--ink-primary)]">
				{study.outcome}
			</p>
			<p class="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/75 p-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
				{study.metricsNote}
			</p>
		</section>

		<section class="space-y-3">
			<h2 class="font-mono-label text-[var(--ink-muted)]">
				{dict.work.sections.stack}
			</h2>
			<div class="flex flex-wrap gap-2">
				{#each study.stack as tech (tech)}
					<span
						class="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)]"
					>
						{tech}
					</span>
				{/each}
			</div>
		</section>
	</div>
</article>

<ContactSection {lang} />
