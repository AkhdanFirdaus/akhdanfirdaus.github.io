<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import { getJournalPosts } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	let posts = $derived(getJournalPosts(lang));
</script>

<SeoHead
	{lang}
	title={dict.journal.eyebrow}
	description={dict.journal.subtitle}
/>

<section class="surface-reading py-14 md:py-20">
	<div class="container-page max-w-4xl space-y-10">
		<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div class="max-w-2xl space-y-3">
				<p class="font-mono-label text-[var(--accent-reading)]">{dict.journal.eyebrow}</p>
				<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-5xl">
					{dict.journal.title}
				</h1>
				<p class="text-base leading-relaxed text-[var(--ink-secondary)]">
					{dict.journal.subtitle}
				</p>
			</div>

			<a
				href="/rss.xml"
				class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-reading)] hover:text-[var(--accent-reading)]"
			>
				<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<circle cx="4" cy="12" r="1.2" fill="currentColor" />
					<path
						d="M3 8C6.3 8 9 10.7 9 14M3 4C8.5 4 13 8.5 13 14"
						stroke="currentColor"
						stroke-width="1.4"
						stroke-linecap="round"
					/>
				</svg>
				<span>{dict.journal.rssLabel}</span>
			</a>
		</header>

		<div class="space-y-5">
			{#each posts as post (post.slug)}
				<article
					class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 transition-colors hover:border-[var(--border-strong)] md:p-8"
				>
					<div class="flex flex-wrap items-center gap-3 text-xs">
						<span class="font-mono font-medium text-[var(--accent-reading)]">{post.topic}</span>
						<span class="text-[var(--ink-muted)]" aria-hidden="true">·</span>
						<time datetime={post.publishedAt} class="font-mono text-[var(--ink-muted)]">
							{post.publishedAt}
						</time>
						<span class="text-[var(--ink-muted)]" aria-hidden="true">·</span>
						<span class="font-mono text-[var(--ink-muted)]">
							{post.readingTimeMinutes} {dict.journal.readingTimeSuffix}
						</span>
					</div>

					<h2 class="mt-3 text-xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-2xl">
						<a
							href={localizePath(lang, `journal/${post.slug}`)}
							class="transition-colors hover:text-[var(--accent-reading)]"
						>
							{post.title}
						</a>
					</h2>

					<p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
						{post.excerpt}
					</p>

					<div class="mt-5 flex flex-wrap items-center justify-between gap-3">
						<div class="flex flex-wrap gap-1.5">
							{#each post.tags as tag (tag)}
								<span
									class="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-paper)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
								>
									{tag}
								</span>
							{/each}
						</div>

						<a
							href={localizePath(lang, `journal/${post.slug}`)}
							class="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-reading)] transition-opacity hover:opacity-80"
						>
							<span>{dict.journal.readArticle}</span>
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
				</article>
			{/each}
		</div>
	</div>
</section>

<ContactSection {lang} />
