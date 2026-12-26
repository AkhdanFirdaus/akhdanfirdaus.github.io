<script lang="ts">
	import { getArticleComponent, type ArticleLocalized } from '$lib/journal';
	import { ContactSection } from '$lib/profile';
	import { getDictionary, localizePath, SeoHead, type Locale } from '$lib/shared';

	let { data }: { data: { lang: Locale; post: ArticleLocalized } } = $props();

	let lang = $derived(data.lang);
	let post = $derived(data.post);
	let dict = $derived(getDictionary(lang));
	let Content = $derived(getArticleComponent(lang, post.slug));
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
					{post.readingTimeMinutes}
					{dict.journal.readingTimeSuffix}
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

		{#if Content}
			<div class="journal-prose">
				<Content />
			</div>
		{/if}

		<footer
			class="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6"
		>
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
