<script lang="ts">
	import type { CaseStudyLocalized } from '$lib/work/entities/case-study';
	import { getDictionary, localizePath, type Locale } from '$lib/shared';
	import ArchitectureDiagram from './ArchitectureDiagram.svelte';

	let {
		lang,
		studies
	}: {
		lang: Locale;
		studies: CaseStudyLocalized[];
	} = $props();

	let dict = $derived(getDictionary(lang));
	let activeSlug = $state('');

	let activeStudy = $derived(studies.find((item) => item.slug === activeSlug) ?? studies[0]);
</script>

{#if activeStudy}
	<div class="space-y-6">
		<div class="grid gap-3 md:grid-cols-3" role="tablist" aria-label={dict.work.eyebrow}>
			{#each studies as study, idx (study.slug)}
				<button
					type="button"
					role="tab"
					aria-selected={study.slug === activeStudy.slug}
					onclick={() => (activeSlug = study.slug)}
					class="cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 {study.slug ===
					activeStudy.slug
						? 'border-[var(--accent-reading)] bg-[var(--surface-card)] shadow-sm'
						: 'border-[var(--border-subtle)] bg-[var(--surface-subtle)]/55 hover:border-[var(--border-strong)] hover:bg-[var(--surface-card)]/70'}"
				>
					<div class="flex items-center justify-between gap-2">
						<span class="font-mono text-[11px] text-[var(--accent-reading)]">
							0{idx + 1} · {study.category}
						</span>
						<span class="font-mono text-[11px] text-[var(--ink-muted)]">{study.year}</span>
					</div>
					<p class="mt-2 text-base font-semibold text-[var(--ink-primary)]">
						{study.title}
					</p>
					<p class="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
						{study.tagline}
					</p>
				</button>
			{/each}
		</div>

		<article
			class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-sm md:p-8"
		>
			<div class="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start">
				<div class="min-w-0 space-y-5">
					<div class="flex flex-wrap items-center gap-2">
						<span
							class="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
						>
							{dict.work.anonymizedBadge}
						</span>
						<span class="font-mono text-[11px] text-[var(--ink-muted)]">
							{activeStudy.category}
						</span>
					</div>

					<div class="space-y-2">
						<h3 class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl">
							{activeStudy.title}
						</h3>
						<p class="text-base leading-relaxed text-[var(--ink-secondary)]">
							{activeStudy.summary}
						</p>
					</div>

					<div class="space-y-2 border-t border-[var(--border-subtle)] pt-4">
						<p class="font-mono-label text-[var(--ink-muted)]">{dict.work.sections.challenge}</p>
						<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
							{activeStudy.challenge}
						</p>
					</div>

					<div class="flex flex-wrap gap-2">
						{#each activeStudy.stack as tech (tech)}
							<span
								class="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
							>
								{tech}
							</span>
						{/each}
					</div>

					<div class="flex flex-wrap items-center gap-3 pt-2">
						<a
							href={localizePath(lang, `work/${activeStudy.slug}`)}
							class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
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
							href={localizePath(lang, `lab?scenario=${activeStudy.labScenarioId}`)}
							class="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-reading)] hover:text-[var(--accent-reading)]"
						>
							<span>{dict.work.openInLab}</span>
						</a>
					</div>
				</div>

				<div class="min-w-0 space-y-3">
					<div
						class="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-paper)] p-4"
					>
						<ArchitectureDiagram
							nodes={activeStudy.architecture.nodes}
							edges={activeStudy.architecture.edges}
							title={activeStudy.title}
						/>
					</div>
					<p class="text-xs leading-relaxed text-[var(--ink-muted)]">
						{activeStudy.architecture.caption}
					</p>
					<p
						class="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/70 p-3 text-xs leading-relaxed text-[var(--ink-secondary)]"
					>
						{activeStudy.metricsNote}
					</p>
				</div>
			</div>
		</article>
	</div>
{/if}
