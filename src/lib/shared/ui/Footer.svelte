<script lang="ts">
	import { getDictionary, localizePath, type Locale } from '$lib/shared/i18n';
	import { readingTheme } from '$lib/shared/theme/readingTheme.svelte';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
	const year = new Date().getFullYear();
</script>

<footer
	class="site-footer border-t border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] text-[var(--ink-on-dark)]"
>
	<div class="container-page py-12">
		<div class="grid gap-10 md:grid-cols-12">
			<!-- Brand Column -->
			<div class="md:col-span-5">
				<a
					href={localizePath(lang)}
					class="inline-flex items-center gap-2.5 text-[var(--ink-on-dark)] no-underline"
				>
					<span class="h-2.5 w-2.5 rounded-full bg-[var(--accent-mint)]" aria-hidden="true"></span>
					<span class="text-base font-semibold tracking-tight">{dict.meta.brandName}</span>
				</a>
				<p class="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
					{dict.footer.tagline}
				</p>

				<!-- Reading Surface Toggle in Footer -->
				<div class="mt-5 flex items-center gap-3">
					<span
						class="font-mono text-[0.7rem] tracking-wider text-[var(--ink-on-dark-muted)] uppercase"
					>
						{dict.footer.readingThemeLabel}
					</span>
					<div
						class="inline-flex rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest)] p-0.5 font-mono text-[0.7rem]"
					>
						<button
							type="button"
							onclick={() => readingTheme.set('light')}
							class="cursor-pointer rounded-full px-2.5 py-1 transition-colors {!readingTheme.isDark
								? 'bg-[var(--accent-mint)] font-medium text-[var(--bg-graphite)]'
								: 'text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]'}"
						>
							{dict.footer.lightMode}
						</button>
						<button
							type="button"
							onclick={() => readingTheme.set('dark')}
							class="cursor-pointer rounded-full px-2.5 py-1 transition-colors {readingTheme.isDark
								? 'bg-[var(--accent-mint)] font-medium text-[var(--bg-graphite)]'
								: 'text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]'}"
						>
							{dict.footer.darkMode}
						</button>
					</div>
				</div>
			</div>

			<!-- Explore Column -->
			<div class="md:col-span-3">
				<h2 class="font-mono text-xs tracking-wider text-[var(--accent-mint)] uppercase">
					{dict.footer.navigationHeading}
				</h2>
				<ul class="mt-3 space-y-2 text-sm text-[var(--ink-on-dark-muted)]">
					<li>
						<a href={localizePath(lang, 'work')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.work}
						</a>
					</li>
					<li>
						<a href={localizePath(lang, 'lab')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.lab}
						</a>
					</li>
					<li>
						<a href={localizePath(lang, 'explore')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.explore}
						</a>
					</li>
					<li>
						<a href={localizePath(lang, 'about')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.about}
						</a>
					</li>
					<li>
						<a href={localizePath(lang, 'cv')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.cv}
						</a>
					</li>
					<li>
						<a href={localizePath(lang, 'journal')} class="hover:text-[var(--ink-on-dark)]">
							{dict.nav.journal}
						</a>
					</li>
				</ul>
			</div>

			<!-- Connect Column -->
			<div class="md:col-span-4">
				<h2 class="font-mono text-xs tracking-wider text-[var(--accent-mint)] uppercase">
					{dict.footer.connectHeading}
				</h2>
				<ul class="mt-3 space-y-2 text-sm text-[var(--ink-on-dark-muted)]">
					<li>
						<a
							href="mailto:akhdan.musyaffa.firdaus@gmail.com"
							class="hover:text-[var(--ink-on-dark)]"
						>
							akhdan.musyaffa.firdaus@gmail.com
						</a>
					</li>
					<li>
						<a
							href="https://www.linkedin.com/in/akhdanfirdaus"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[var(--ink-on-dark)]"
						>
							LinkedIn · /in/akhdanfirdaus
						</a>
					</li>
					<li>
						<a
							href="https://github.com/AkhdanFirdaus"
							target="_blank"
							rel="noreferrer"
							class="hover:text-[var(--ink-on-dark)]"
						>
							GitHub · AkhdanFirdaus
						</a>
					</li>
					<li>
						<a href="/rss.xml" data-sveltekit-reload class="hover:text-[var(--ink-on-dark)]">
							{dict.journal.rssLabel}
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col gap-2 border-t border-[var(--border-on-dark)] pt-6 text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between"
		>
			<p>&copy; {year} {dict.footer.copyright}</p>
			<p>{dict.footer.privacyNote}</p>
		</div>
	</div>
</footer>
