<script lang="ts">
	import { onDestroy } from 'svelte';
	import { getDictionary, type Locale } from '$lib/shared';
	import { getPublicProfile } from '$lib/profile';

	let { lang }: { lang: Locale } = $props();

	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | null = null;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.contact.email);
			copied = true;
		} catch {
			// Fallback for restricted clipboard contexts
			const textarea = document.createElement('textarea');
			textarea.value = profile.contact.email;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'fixed';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand('copy');
			document.body.removeChild(textarea);
			copied = true;
		}

		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			copied = false;
		}, 2400);
	}

	onDestroy(() => {
		if (timer) clearTimeout(timer);
	});
</script>

<section
	id="contact"
	class="surface-scene border-t border-[var(--border-on-dark)] py-16 md:py-22"
	aria-labelledby="contact-heading"
>
	<div class="container-page">
		<div
			class="rounded-2xl border border-[var(--border-on-dark)] bg-[var(--bg-forest-deep)]/65 p-6 md:p-10"
		>
			<div class="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
				<div class="space-y-4">
					<p class="font-mono-label text-[var(--accent-mint)]">{dict.contact.eyebrow}</p>
					<h2
						id="contact-heading"
						class="text-2xl font-semibold tracking-tight text-[var(--ink-on-dark)] md:text-4xl"
					>
						{dict.contact.title}
					</h2>
					<p class="max-w-xl text-sm leading-relaxed text-[var(--ink-on-dark-muted)] md:text-base">
						{dict.contact.subtitle}
					</p>
					<p class="font-mono text-xs text-[var(--ink-on-dark-muted)]">
						{dict.contact.locationLabel}
					</p>
				</div>

				<div
					class="space-y-4 rounded-xl border border-[var(--border-on-dark)] bg-[var(--bg-forest)] p-5"
				>
					<div class="space-y-1.5">
						<p class="font-mono-label text-[var(--ink-on-dark-muted)]">
							{dict.contact.emailLabel}
						</p>
						<a
							href={`mailto:${profile.contact.email}`}
							class="block font-mono text-sm font-medium break-all text-[var(--accent-mint)] transition-opacity hover:opacity-80 md:text-base"
						>
							{profile.contact.email}
						</a>
					</div>

					<div class="flex flex-wrap gap-2.5 pt-1">
						<a
							href={`mailto:${profile.contact.email}`}
							class="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
						>
							<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<rect
									x="2"
									y="3.5"
									width="12"
									height="9"
									rx="1.5"
									stroke="currentColor"
									stroke-width="1.4"
								/>
								<path
									d="M2.5 4.2L8 8.4L13.5 4.2"
									stroke="currentColor"
									stroke-width="1.4"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
							<span>{dict.contact.sendEmail}</span>
						</a>

						<button
							type="button"
							onclick={copyEmail}
							aria-live="polite"
							class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-on-dark-strong)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
						>
							{#if copied}
								<svg
									class="h-4 w-4 text-[var(--accent-mint)]"
									viewBox="0 0 16 16"
									fill="none"
									aria-hidden="true"
								>
									<path
										d="M3.5 8.5L6.5 11.5L12.5 4.8"
										stroke="currentColor"
										stroke-width="1.6"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
								<span class="text-[var(--accent-mint)]">{dict.contact.copiedEmail}</span>
							{:else}
								<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
									<rect
										x="5.5"
										y="5.5"
										width="7.5"
										height="7.5"
										rx="1.2"
										stroke="currentColor"
										stroke-width="1.4"
									/>
									<path
										d="M3 10.5V4C3 3.45 3.45 3 4 3H10.5"
										stroke="currentColor"
										stroke-width="1.4"
										stroke-linecap="round"
									/>
								</svg>
								<span>{dict.contact.copyEmail}</span>
							{/if}
						</button>
					</div>

					<div class="flex flex-wrap gap-4 border-t border-[var(--border-on-dark)] pt-4 text-sm">
						<a
							href={profile.contact.linkedin}
							target="_blank"
							rel="noreferrer"
							class="inline-flex items-center gap-1.5 text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--accent-mint)]"
						>
							<span>{dict.contact.linkedinLabel}</span>
							<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M5 11L11 5M6.5 5H11V9.5"
									stroke="currentColor"
									stroke-width="1.4"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</a>
						<a
							href={profile.contact.github}
							target="_blank"
							rel="noreferrer"
							class="inline-flex items-center gap-1.5 text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--accent-mint)]"
						>
							<span>{dict.contact.githubLabel}</span>
							<svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M5 11L11 5M6.5 5H11V9.5"
									stroke="currentColor"
									stroke-width="1.4"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
