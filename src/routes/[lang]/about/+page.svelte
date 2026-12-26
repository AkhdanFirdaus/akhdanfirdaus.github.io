<script lang="ts">
	import SeoHead from '$lib/components/common/SeoHead.svelte';
	import ContactSection from '$lib/components/sections/ContactSection.svelte';
	import { getPublicProfile } from '$lib/content/registry';
	import type { Locale } from '$lib/content/schema';
	import { getDictionary, localizePath } from '$lib/i18n';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();
</script>

<SeoHead
	{lang}
	title={dict.about.eyebrow}
	description={profile.shortBio[lang]}
/>

<article class="surface-reading py-14 md:py-20">
	<div class="container-page max-w-5xl space-y-14">
		<header class="space-y-5">
			<p class="font-mono-label text-[var(--accent-reading)]">{dict.about.eyebrow}</p>
			<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-5xl">
				{profile.fullName}
			</h1>
			<p class="font-mono text-sm text-[var(--accent-reading)]">
				{profile.roleHeadline[lang]}
			</p>
			<p class="max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">
				{profile.shortBio[lang]}
			</p>

			<div class="flex flex-wrap items-center gap-3 pt-1">
				<a
					href={localizePath(lang, 'cv')}
					class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
				>
					<span>{dict.about.viewCv}</span>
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
					href={localizePath(lang, 'work')}
					class="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-reading)] hover:text-[var(--accent-reading)]"
				>
					<span>{dict.work.viewAll}</span>
				</a>
			</div>
		</header>

		<section class="space-y-5" aria-labelledby="about-career">
			<h2 id="about-career" class="font-mono-label text-[var(--accent-reading)]">
				{dict.about.sections.career}
			</h2>
			<div class="space-y-4">
				{#each profile.experience as role (role.id)}
					<div
						class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 space-y-3"
					>
						<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
							<h3 class="text-lg font-semibold text-[var(--ink-primary)]">
								{role.role[lang]}
							</h3>
							<span class="font-mono text-xs text-[var(--accent-reading)]">
								{role.period[lang]}
							</span>
						</div>
						<p class="text-sm font-medium text-[var(--ink-secondary)]">
							{role.organization[lang]} · {role.location[lang]}
						</p>
						<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
							{role.summary[lang]}
						</p>
						<ul class="space-y-1.5 pt-1">
							{#each role.highlights[lang] as bullet, i (i)}
								<li class="flex gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
									<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-reading)]" aria-hidden="true"></span>
									<span>{bullet}</span>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</section>

		<section class="space-y-5" aria-labelledby="about-research">
			<h2 id="about-research" class="font-mono-label text-[var(--accent-reading)]">
				{dict.about.sections.research}
			</h2>
			<div class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 md:p-8 space-y-4">
				<div class="flex flex-wrap items-center gap-2.5">
					<span
						class="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--accent-reading-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-reading)]"
					>
						{dict.about.researchBadge}
					</span>
					<span class="font-mono text-xs text-[var(--ink-muted)]">
						{profile.researchSummary.period[lang]}
					</span>
				</div>
				<h3 class="text-xl font-semibold text-[var(--ink-primary)]">
					{profile.researchSummary.title[lang]}
				</h3>
				<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
					{profile.researchSummary.overview[lang]}
				</p>
				<ul class="space-y-1.5">
					{#each profile.researchSummary.focusAreas[lang] as area, i (i)}
						<li class="flex gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
							<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-reading)]" aria-hidden="true"></span>
							<span>{area}</span>
						</li>
					{/each}
				</ul>
				<p class="text-xs text-[var(--ink-muted)]">{profile.researchSummary.status[lang]}</p>
			</div>
		</section>

		<section class="space-y-5" aria-labelledby="about-education">
			<h2 id="about-education" class="font-mono-label text-[var(--accent-reading)]">
				{dict.about.sections.education}
			</h2>
			<div class="grid gap-4 md:grid-cols-3">
				{#each profile.education as edu (edu.id)}
					<div class="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 space-y-3">
						<div class="space-y-2">
							<p class="font-mono text-[11px] text-[var(--accent-reading)]">
								{edu.period[lang]}
							</p>
							<h3 class="text-base font-semibold text-[var(--ink-primary)]">
								{edu.degree[lang]}
							</h3>
							<p class="text-sm font-medium text-[var(--ink-secondary)]">{edu.institution}</p>
							<p class="text-xs leading-relaxed text-[var(--ink-muted)]">
								{edu.details[lang]}
							</p>
						</div>
						{#if edu.gpa}
							<p class="border-t border-[var(--border-subtle)] pt-3 font-mono text-xs text-[var(--ink-secondary)]">
								GPA: {edu.gpa}
							</p>
						{/if}
					</div>
				{/each}
			</div>
		</section>

		<section class="space-y-5" aria-labelledby="about-leadership">
			<h2 id="about-leadership" class="font-mono-label text-[var(--accent-reading)]">
				{dict.about.sections.leadership}
			</h2>
			<div class="grid gap-4 md:grid-cols-2">
				{#each profile.organizations as org (org.id)}
					<div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 space-y-1.5">
						<div class="flex items-baseline justify-between gap-2">
							<h3 class="text-sm font-semibold text-[var(--ink-primary)]">
								{org.role[lang]}
							</h3>
							<span class="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
								{org.period[lang]}
							</span>
						</div>
						<p class="font-mono text-xs text-[var(--accent-reading)]">{org.organization}</p>
						<p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
							{org.summary[lang]}
						</p>
					</div>
				{/each}
			</div>
		</section>
	</div>
</article>

<ContactSection {lang} />
