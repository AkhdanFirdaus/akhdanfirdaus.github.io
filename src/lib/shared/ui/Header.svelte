<script lang="ts">
	import { page } from '$app/state';
	import { getDictionary, localizePath, switchLocalePath, type Locale } from '$lib/shared/i18n';
	import { readingTheme } from '$lib/shared/theme/readingTheme.svelte';

	let { lang, onOpenGuide }: { lang: Locale; onOpenGuide?: () => void } = $props();

	let dict = $derived(getDictionary(lang));
	let mobileOpen = $state(false);
	let currentPath = $derived(
		typeof window !== 'undefined'
			? page.url.pathname + page.url.search + page.url.hash
			: page.url.pathname
	);
	let enHref = $derived(switchLocalePath(currentPath, 'en'));
	let idHref = $derived(switchLocalePath(currentPath, 'id'));

	let navLinks = $derived([
		{ label: dict.nav.work, href: localizePath(lang, 'work') },
		{ label: dict.nav.lab, href: localizePath(lang, 'lab') },
		{ label: dict.nav.explore, href: localizePath(lang, 'explore') },
		{ label: dict.nav.about, href: localizePath(lang, 'about') },
		{ label: dict.nav.journal, href: localizePath(lang, 'journal') }
	]);

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		return path === href || path.startsWith(`${href}/`);
	}

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header
	class="site-header sticky top-0 z-50 border-b border-[var(--border-on-dark)] bg-[#142c28]/92 text-[var(--ink-on-dark)] backdrop-blur-md"
>
	<div class="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
		<!-- Brand Wordmark -->
		<a
			href={localizePath(lang)}
			aria-label={dict.nav.homeAria}
			class="group inline-flex shrink-0 items-center gap-2.5 text-[var(--ink-on-dark)] no-underline"
		>
			<span
				class="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-mint)] transition-transform duration-200 group-hover:scale-125"
				aria-hidden="true"
			></span>
			<span class="text-[0.95rem] font-semibold tracking-tight whitespace-nowrap">
				{dict.meta.brandName}
			</span>
		</a>

		<!-- Desktop Navigation -->
		<nav aria-label={dict.a11y.mainNav} class="hidden items-center gap-1 md:flex">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					aria-current={isActive(link.href) ? 'page' : undefined}
					class="rounded-[var(--radius-sm)] px-3 py-1.5 text-sm font-medium transition-colors {isActive(
						link.href
					)
						? 'bg-[var(--accent-mint-soft)] text-[var(--accent-mint)]'
						: 'text-[var(--ink-on-dark-muted)] hover:bg-white/5 hover:text-[var(--ink-on-dark)]'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- Right Controls -->
		<div class="flex items-center gap-1.5 sm:gap-2">
			<!-- Portfolio Guide Button -->
			<button
				type="button"
				data-open-guide
				onclick={() => onOpenGuide?.()}
				aria-label={dict.a11y.openGuide}
				title={dict.a11y.openGuide}
				class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] text-[var(--ink-on-dark)] transition-colors hover:border-[var(--border-on-dark-strong)] hover:text-[var(--accent-mint)] lg:w-auto lg:gap-1.5 lg:px-2.5"
			>
				<svg
					class="h-3.5 w-3.5 shrink-0"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					<circle cx="11" cy="11" r="7" />
					<path d="m21 21-4.35-4.35" />
				</svg>
				<span class="hidden text-xs font-medium lg:inline">{dict.nav.guide}</span>
				<kbd
					class="hidden rounded border border-[var(--border-on-dark)] bg-white/5 px-1 py-0.5 font-mono text-[0.625rem] leading-none text-[var(--ink-on-dark-muted)] lg:inline"
				>
					⌘K
				</kbd>
			</button>

			<!-- EN | ID Language Switcher -->
			<div
				class="inline-flex items-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] p-0.5 font-mono text-[0.7rem]"
				role="group"
				aria-label={dict.a11y.languageSwitcher}
			>
				<a
					href={enHref}
					hreflang="en"
					aria-current={lang === 'en' ? 'true' : undefined}
					class="rounded-full px-2 py-1 font-medium transition-colors {lang === 'en'
						? 'bg-[var(--accent-mint)] text-[var(--bg-graphite)]'
						: 'text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]'}"
				>
					EN
				</a>
				<a
					href={idHref}
					hreflang="id"
					aria-current={lang === 'id' ? 'true' : undefined}
					class="rounded-full px-2 py-1 font-medium transition-colors {lang === 'id'
						? 'bg-[var(--accent-mint)] text-[var(--bg-graphite)]'
						: 'text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]'}"
				>
					ID
				</a>
			</div>

			<!-- Reading Theme Toggle (Light/Dark for reading sections) -->
			<button
				type="button"
				onclick={() => readingTheme.toggle()}
				aria-label={readingTheme.isDark
					? dict.a11y.readingThemeToggleDark
					: dict.a11y.readingThemeToggleLight}
				title={readingTheme.isDark
					? dict.a11y.readingThemeToggleDark
					: dict.a11y.readingThemeToggleLight}
				class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] text-[var(--ink-on-dark)] transition-colors hover:border-[var(--border-on-dark-strong)] hover:text-[var(--accent-mint)]"
			>
				{#if readingTheme.isDark}
					<!-- Sun icon: switch to light reading mode -->
					<svg
						class="h-4 w-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
						/>
					</svg>
				{:else}
					<!-- Moon icon: switch to dark reading mode -->
					<svg
						class="h-4 w-4"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
					</svg>
				{/if}
			</button>

			<!-- Contact CTA -->
			<a
				href={`/${lang}#contact`}
				class="hidden items-center rounded-full bg-[var(--accent-teal)] px-3.5 py-1.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-[var(--accent-teal-hover)] sm:inline-flex"
			>
				{dict.nav.contact}
			</a>

			<!-- Mobile menu button -->
			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-expanded={mobileOpen}
				aria-label={dict.a11y.mobileNavToggle}
				class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] text-[var(--ink-on-dark)] md:hidden"
			>
				{#if mobileOpen}
					<svg
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M18 6L6 18M6 6l12 12" />
					</svg>
				{:else}
					<svg
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M4 7h16M4 12h16M4 17h16" />
					</svg>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Navigation Drawer -->
	{#if mobileOpen}
		<nav
			aria-label={dict.a11y.mainNav}
			class="border-t border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] md:hidden"
		>
			<div class="container-page flex flex-col gap-1 py-4">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						onclick={closeMobile}
						aria-current={isActive(link.href) ? 'page' : undefined}
						class="rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium transition-colors {isActive(
							link.href
						)
							? 'bg-[var(--accent-mint-soft)] text-[var(--accent-mint)]'
							: 'text-[var(--ink-on-dark)] hover:bg-white/5'}"
					>
						{link.label}
					</a>
				{/each}
				<button
					type="button"
					onclick={() => {
						closeMobile();
						onOpenGuide?.();
					}}
					class="flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-white/5"
				>
					<span>{dict.nav.guide}</span>
					<kbd
						class="rounded border border-[var(--border-on-dark)] bg-white/5 px-1.5 py-0.5 font-mono text-[0.68rem] text-[var(--ink-on-dark-muted)]"
					>
						Ctrl+K
					</kbd>
				</button>
				<a
					href={`/${lang}#contact`}
					onclick={closeMobile}
					class="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-medium text-[var(--ink-on-dark)]"
				>
					{dict.nav.contact}
				</a>
			</div>
		</nav>
	{/if}
</header>
