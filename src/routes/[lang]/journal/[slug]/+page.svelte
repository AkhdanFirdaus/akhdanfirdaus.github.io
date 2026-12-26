<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import type { JournalPostLocalized, Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale; post: JournalPostLocalized } } = $props();

	let lang = $derived(data.lang);
	let post = $derived(data.post);
	let dict = $derived(getDictionary(lang));
</script>

<SeoHead {lang} title={post.title} description={post.excerpt} type="article" />

<article class="surface-reading py-12 md:py-18">
	<div class="container-page max-w-3xl space-y-10">
		<div class="space-y-5">
			<a
				href={localizePath(lang, 'journal')}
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
				<span>{dict.journal.backToJournal}</span>
			</a>

			<div class="flex flex-wrap items-center gap-3 text-xs">
				<span class="font-mono font-medium text-[var(--accent-reading)]">{post.topic}</span>
				<span class="text-[var(--ink-muted)]" aria-hidden="true">·</span>
				<time datetime={post.publishedAt} class="font-mono text-[var(--ink-muted)]">
					{dict.journal.publishedLabel}: {post.publishedAt}
				</time>
				<span class="text-[var(--ink-muted)]" aria-hidden="true">·</span>
				<span class="font-mono text-[var(--ink-muted)]">
					{post.readingTimeMinutes} {dict.journal.readingTimeSuffix}
				</span>
			</div>

			<header class="space-y-3 border-b border-[var(--border-subtle)] pb-6">
				<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-4xl">
					{post.title}
				</h1>
				<p class="text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">
					{post.excerpt}
				</p>
			</header>
		</div>

		<div class="space-y-8">
			{#each post.sections as section, idx (idx)}
				<section class="space-y-4">
					<h2 class="text-xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-2xl">
						{section.heading}
					</h2>

					{#each section.paragraphs as paragraph, pIdx (pIdx)}
						<p class="text-base leading-relaxed text-[var(--ink-secondary)]">
							{paragraph}
						</p>
					{/each}

					{#if section.bullets && section.bullets.length > 0}
						<ul class="space-y-2.5 pl-1">
							{#each section.bullets as item, bIdx (bIdx)}
								<li class="flex gap-3 text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
									<span
										class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-reading)]"
										aria-hidden="true"
									></span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					{/if}

					{#if section.callout}
						<blockquote
							class="rounded-r-xl border-l-3 border-[var(--accent-reading)] bg-[var(--surface-card)] px-5 py-4 text-sm leading-relaxed font-medium text-[var(--ink-primary)] md:text-base"
						>
							{section.callout}
						</blockquote>
					{/if}
				</section>
			{/each}
		</div>

		<footer class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
			<div class="flex flex-wrap gap-1.5">
				{#each post.tags as tag (tag)}
					<span
						class="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
					>
						{tag}
					</span>
				{/each}
			</div>

			{#if post.relatedCaseSlug}
				<a
					href={localizePath(lang, `work/${post.relatedCaseSlug}`)}
					class="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-reading)] transition-opacity hover:opacity-80"
				>
					<span>{dict.lab.relatedCase}</span>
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
			{/if}
		</footer>
	</div>
</article>

<ContactSection {lang} />
