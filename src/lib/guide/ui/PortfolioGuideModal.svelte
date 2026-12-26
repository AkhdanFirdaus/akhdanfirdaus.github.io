<script lang="ts">
	import type { Locale } from '$lib/shared/i18n';
	import { SUGGESTED_QUESTIONS, type AudienceId } from '../entities/guide';
	import { getAudiencePaths, queryPortfolioGuide } from '../use-cases/query-guide';

	let { lang, open, onClose }: { lang: Locale; open: boolean; onClose: () => void } = $props();

	let query = $state('');
	let selectedAudience = $state<AudienceId | null>('client');
	let inputEl = $state<HTMLInputElement | null>(null);

	const copy = $derived(
		lang === 'id'
			? {
					badge: 'Berbasis data portofolio publik · Pencarian lokal',
					title: 'Panduan Portofolio',
					subtitle:
						'Pilih peran Anda untuk jalur cepat, atau tanyakan tentang dampak, proyek, riset, dan simulasi.',
					closeLabel: 'Tutup panduan',
					audienceHeading: 'Pilih sudut pandang',
					searchLabel: 'Cari atau tanyakan sesuatu',
					searchPlaceholder: 'Contoh: metrik BTEKLabs, keamanan IoT, riset DPoS…',
					clearLabel: 'Hapus',
					suggestedHeading: 'Pertanyaan cepat',
					answerHeading: 'Jawaban berbasis sumber',
					noMatchBadge: 'Di luar cakupan publik',
					matchedBadge: 'Terverifikasi dari data publik'
				}
			: {
					badge: 'Grounded in public portfolio · Local search',
					title: 'Portfolio Guide',
					subtitle:
						'Pick your perspective for a tailored path, or ask about impact, systems, research, and labs.',
					closeLabel: 'Close guide',
					audienceHeading: 'Choose your path',
					searchLabel: 'Search or ask a question',
					searchPlaceholder: 'e.g. BTEKLabs metrics, IoT security, DPoS research…',
					clearLabel: 'Clear',
					suggestedHeading: 'Quick prompts',
					answerHeading: 'Grounded answer',
					noMatchBadge: 'Outside public scope',
					matchedBadge: 'Grounded in public data'
				}
	);

	const audiencePaths = $derived(getAudiencePaths(lang));
	const activeAudience = $derived(
		audiencePaths.find((item) => item.id === selectedAudience) ?? null
	);
	const suggestedPrompts = $derived(SUGGESTED_QUESTIONS[lang]);
	const hasQuery = $derived(query.trim().length > 0);
	const answer = $derived(hasQuery ? queryPortfolioGuide(lang, query) : null);

	$effect(() => {
		if (!open) return;

		const timer = setTimeout(() => {
			inputEl?.focus();
		}, 10);

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				onClose();
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		return () => {
			clearTimeout(timer);
			window.removeEventListener('keydown', handleKeyDown);
			document.body.style.overflow = prevOverflow;
		};
	});

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			onClose();
		}
	}

	function selectPrompt(prompt: string) {
		query = prompt;
		inputEl?.focus();
	}

	function clearQuery() {
		query = '';
		inputEl?.focus();
	}
</script>

{#if open}
	<div
		class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(8,18,16,0.72)] p-3 backdrop-blur-sm sm:items-center sm:p-6"
		role="presentation"
		onclick={handleBackdropClick}
	>
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="portfolio-guide-title"
			class="relative w-full max-w-2xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark-strong)] bg-[var(--bg-forest)] text-[var(--ink-on-dark)] shadow-2xl"
		>
			<!-- Header -->
			<div
				class="flex items-start justify-between gap-4 border-b border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] px-5 py-4 sm:px-6"
			>
				<div class="min-w-0 space-y-2">
					<span
						class="inline-flex items-center gap-2 rounded-full border border-[var(--border-on-dark)] bg-[var(--accent-mint-soft)] px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-[var(--accent-mint)]"
					>
						<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-mint)]"></span>
						{copy.badge}
					</span>
					<div>
						<h2 id="portfolio-guide-title" class="text-xl font-semibold tracking-tight text-white">
							{copy.title}
						</h2>
						<p class="mt-1 text-sm text-[var(--ink-on-dark-muted)]">{copy.subtitle}</p>
					</div>
				</div>
				<button
					type="button"
					aria-label={copy.closeLabel}
					onclick={onClose}
					class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest)] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--border-on-dark-strong)] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mint)]"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						class="h-4 w-4"
						aria-hidden="true"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
					</svg>
				</button>
			</div>

			<!-- Body -->
			<div class="max-h-[72vh] space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
				<!-- Search Input -->
				<div class="space-y-2.5">
					<label
						for="portfolio-guide-input"
						class="block font-mono text-[11px] tracking-wider text-[var(--ink-on-dark-muted)] uppercase"
					>
						{copy.searchLabel}
					</label>
					<div class="relative flex items-center">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							class="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--accent-mint)]"
							aria-hidden="true"
						>
							<circle cx="11" cy="11" r="7" />
							<path stroke-linecap="round" d="M20 20l-3.5-3.5" />
						</svg>
						<input
							id="portfolio-guide-input"
							data-guide-input
							bind:this={inputEl}
							bind:value={query}
							type="search"
							placeholder={copy.searchPlaceholder}
							autocomplete="off"
							class="w-full rounded-[var(--radius-md)] border border-[var(--border-on-dark-strong)] bg-[var(--bg-forest-deep)] py-2.5 pr-16 pl-10 text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-muted)]/70 focus:border-[var(--accent-mint)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mint)]/40"
						/>
						{#if hasQuery}
							<button
								type="button"
								onclick={clearQuery}
								class="absolute right-2.5 rounded px-2 py-1 font-mono text-[11px] text-[var(--ink-on-dark-muted)] transition hover:bg-[var(--accent-mint-soft)] hover:text-white"
							>
								{copy.clearLabel}
							</button>
						{/if}
					</div>

					<!-- Quick prompt chips -->
					<div class="flex flex-wrap gap-2">
						{#each suggestedPrompts as prompt (prompt)}
							<button
								type="button"
								data-guide-chip
								onclick={() => selectPrompt(prompt)}
								class="rounded-full border border-[var(--border-on-dark)] bg-[var(--bg-forest-elevated)] px-3 py-1.5 text-left text-xs text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-mint)]/60 hover:text-white"
							>
								{prompt}
							</button>
						{/each}
					</div>
				</div>

				<!-- Answer panel -->
				{#if answer}
					<section
						data-guide-answer
						data-guide-matched={answer.matched}
						aria-live="polite"
						class="rounded-[var(--radius-md)] border p-4 {answer.matched
							? 'border-[var(--border-on-dark-strong)] bg-[var(--bg-forest-elevated)]'
							: 'border-[var(--accent-copper)]/40 bg-[var(--accent-copper-soft)]'}"
					>
						<div class="mb-2 flex items-center justify-between gap-2">
							<h3
								class="font-mono text-[11px] font-medium tracking-wider uppercase {answer.matched
									? 'text-[var(--accent-mint)]'
									: 'text-[var(--accent-copper)]'}"
							>
								{copy.answerHeading}
							</h3>
							<span
								class="rounded-full px-2.5 py-0.5 font-mono text-[10px] {answer.matched
									? 'bg-[var(--accent-mint-soft)] text-[var(--accent-mint)]'
									: 'bg-[var(--bg-forest-deep)]/60 text-[var(--accent-copper)]'}"
							>
								{answer.matched ? copy.matchedBadge : copy.noMatchBadge}
							</span>
						</div>

						<p class="text-sm leading-relaxed text-[var(--ink-on-dark)]">{answer.summary}</p>

						{#if answer.citations.length > 0}
							<div class="mt-3 grid gap-2.5">
								{#each answer.citations as citation (citation.href)}
									<a
										href={citation.href}
										onclick={onClose}
										class="group block rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/80 p-3 transition hover:border-[var(--accent-mint)]/60 hover:bg-[var(--bg-forest-deep)]"
									>
										<div class="flex items-start justify-between gap-3">
											<div class="min-w-0">
												<span
													class="block font-mono text-[10px] tracking-wider text-[var(--accent-mint)] uppercase"
												>
													{citation.category}
												</span>
												<span
													class="mt-0.5 block text-sm font-medium text-white group-hover:underline"
												>
													{citation.title}
												</span>
											</div>
											<span
												class="shrink-0 text-sm text-[var(--ink-on-dark-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent-mint)]"
												aria-hidden="true"
											>
												→
											</span>
										</div>
										<p class="mt-1 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
											{citation.snippet}
										</p>
									</a>
								{/each}
							</div>
						{/if}

						{#if answer.suggestedAction}
							<div class="mt-3">
								<a
									href={answer.suggestedAction.href}
									onclick={onClose}
									class="inline-flex items-center gap-2 rounded-full border border-[var(--accent-copper)]/60 bg-[var(--bg-forest-deep)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-copper)] transition hover:border-[var(--accent-copper)] hover:text-white"
								>
									<span>{answer.suggestedAction.label}</span>
									<span aria-hidden="true">→</span>
								</a>
							</div>
						{/if}
					</section>
				{/if}

				<!-- Guided Audience Chooser -->
				<div class="space-y-3 border-t border-[var(--border-on-dark)] pt-4">
					<div
						class="font-mono text-[11px] tracking-wider text-[var(--ink-on-dark-muted)] uppercase"
					>
						{copy.audienceHeading}
					</div>
					<div class="flex flex-wrap gap-2">
						{#each audiencePaths as path (path.id)}
							<button
								type="button"
								data-guide-audience={path.id}
								aria-pressed={selectedAudience === path.id}
								onclick={() => (selectedAudience = path.id)}
								class="rounded-full border px-3.5 py-1.5 text-xs font-medium transition {selectedAudience ===
								path.id
									? 'border-[var(--accent-mint)] bg-[var(--accent-mint-soft)] text-white'
									: 'border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)] text-[var(--ink-on-dark-muted)] hover:border-[var(--border-on-dark-strong)] hover:text-white'}"
							>
								{path.label}
							</button>
						{/each}
					</div>

					{#if activeAudience}
						<div
							class="rounded-[var(--radius-md)] border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/65 p-4"
						>
							<p class="text-sm font-medium text-white">{activeAudience.tagline}</p>
							<p class="mt-1 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
								{activeAudience.rationale}
							</p>
							<div class="mt-3 grid gap-2 sm:grid-cols-3">
								{#each activeAudience.links as link (link.href)}
									<a
										href={link.href}
										onclick={onClose}
										class="group flex flex-col justify-between rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] bg-[var(--bg-forest)] p-3 transition hover:border-[var(--accent-mint)]/60 hover:bg-[var(--bg-forest-elevated)]"
									>
										<div>
											<span
												class="block text-xs font-semibold text-white group-hover:text-[var(--accent-mint)]"
											>
												{link.label}
											</span>
											<span
												class="mt-1 block text-[11px] leading-snug text-[var(--ink-on-dark-muted)]"
											>
												{link.detail}
											</span>
										</div>
										<span
											class="mt-2 font-mono text-[10px] text-[var(--accent-mint)]"
											aria-hidden="true"
										>
											→
										</span>
									</a>
								{/each}
							</div>
						</div>
					{/if}
				</div>
			</div>
		</div>
	</div>
{/if}
