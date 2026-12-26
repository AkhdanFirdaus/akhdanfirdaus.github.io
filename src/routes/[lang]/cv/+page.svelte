<script lang="ts">
	import { getPublicProfile } from '$lib/profile';
	import { getDictionary, localizePath, SeoHead, type Locale } from '$lib/shared';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);
	let dict = $derived(getDictionary(lang));
	const profile = getPublicProfile();

	function handlePrint() {
		window.print();
	}
</script>

<SeoHead {lang} title={dict.cv.title} description={dict.cv.subtitle} />

<section class="surface-reading py-10 md:py-16">
	<div class="container-page max-w-4xl space-y-6">
		<!-- Toolbar (hidden when printing) -->
		<div
			class="no-print flex flex-col gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="space-y-1">
				<a
					href={localizePath(lang, 'about')}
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
					<span>{dict.cv.backToAbout}</span>
				</a>
				<p class="text-xs text-[var(--ink-muted)]">{dict.cv.printNote}</p>
			</div>

			<div class="flex flex-wrap items-center gap-2.5">
				{#if profile.cvPdfPath}
					<a
						href={profile.cvPdfPath}
						download
						class="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-reading)] hover:text-[var(--accent-reading)]"
					>
						<span>{lang === 'id' ? 'Unduh PDF' : 'Download PDF'}</span>
					</a>
				{/if}

				<button
					type="button"
					onclick={handlePrint}
					class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-teal-hover)]"
				>
					<svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
						<path
							d="M4 6V2.5H12V6M4 11.5H2.5V6.5H13.5V11.5H12M4 9.5H12V13.5H4V9.5Z"
							stroke="currentColor"
							stroke-width="1.4"
							stroke-linejoin="round"
						/>
					</svg>
					<span>{dict.cv.printButton}</span>
				</button>
			</div>
		</div>

		<!-- Printable A4 Sheet -->
		<article
			class="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-sm md:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
		>
			<header class="print-avoid-break border-b border-[var(--border-subtle)] pb-5">
				<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
					<div class="space-y-1">
						<h1 class="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl">
							{profile.fullName}
						</h1>
						<p class="font-mono text-xs font-medium text-[var(--accent-reading)] md:text-sm">
							{profile.roleHeadline[lang]}
						</p>
					</div>

					<div class="space-y-0.5 text-xs text-[var(--ink-secondary)] sm:text-right">
						<p>{profile.contact.location[lang]}</p>
						<p>
							<a
								href={`mailto:${profile.contact.email}`}
								class="underline-offset-2 hover:underline"
							>
								{profile.contact.email}
							</a>
						</p>
						<p>linkedin.com/in/akhdanfirdaus · github.com/AkhdanFirdaus</p>
					</div>
				</div>
			</header>

			<div class="mt-6 space-y-6">
				<section class="print-avoid-break space-y-2">
					<h2 class="font-mono-label text-[var(--accent-reading)]">{dict.cv.sections.summary}</h2>
					<p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
						{profile.shortBio[lang]}
					</p>
				</section>

				<section class="print-avoid-break space-y-3">
					<h2 class="font-mono-label text-[var(--accent-reading)]">{dict.cv.sections.impact}</h2>
					<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
						{#each profile.impactMetrics as metric (metric.id)}
							<div
								class="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-paper)] p-3"
							>
								<p class="font-mono text-lg font-semibold text-[var(--accent-reading)]">
									{metric.value}
								</p>
								<p class="text-xs font-medium text-[var(--ink-primary)]">{metric.label[lang]}</p>
								<p class="mt-0.5 text-[10px] text-[var(--ink-muted)]">{metric.scope[lang]}</p>
							</div>
						{/each}
					</div>
				</section>

				<section class="space-y-4">
					<h2 class="font-mono-label text-[var(--accent-reading)]">
						{dict.cv.sections.experience}
					</h2>
					<div class="space-y-4">
						{#each profile.experience as role (role.id)}
							<div
								class="print-avoid-break space-y-1 border-b border-[var(--border-subtle)] pb-4 last:border-b-0 last:pb-0"
							>
								<div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
									<h3 class="text-sm font-semibold text-[var(--ink-primary)]">
										{role.role[lang]}
									</h3>
									<span class="font-mono text-xs text-[var(--ink-muted)]">{role.period[lang]}</span>
								</div>
								<p class="text-xs font-medium text-[var(--ink-secondary)]">
									{role.organization[lang]} · {role.location[lang]}
								</p>
								<ul
									class="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--ink-secondary)]"
								>
									{#each role.highlights[lang] as bullet, i (i)}
										<li>{bullet}</li>
									{/each}
								</ul>
							</div>
						{/each}
					</div>
				</section>

				<section class="print-avoid-break space-y-3">
					<h2 class="font-mono-label text-[var(--accent-reading)]">{dict.cv.sections.education}</h2>
					<div class="space-y-3">
						{#each profile.education as edu (edu.id)}
							<div class="space-y-0.5">
								<div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
									<h3 class="text-sm font-semibold text-[var(--ink-primary)]">
										{edu.degree[lang]} — {edu.institution}
									</h3>
									<span class="font-mono text-xs text-[var(--ink-muted)]">{edu.period[lang]}</span>
								</div>
								<p class="text-xs text-[var(--ink-secondary)]">
									{edu.focus[lang]}{#if edu.gpa}
										· GPA {edu.gpa}{/if}
								</p>
							</div>
						{/each}
					</div>
				</section>

				<section class="print-avoid-break space-y-3">
					<h2 class="font-mono-label text-[var(--accent-reading)]">
						{dict.about.sections.leadership}
					</h2>
					<div class="grid gap-3 sm:grid-cols-2">
						{#each profile.organizations as org (org.id)}
							<div
								class="space-y-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-paper)] p-3"
							>
								<div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
									<h3 class="text-xs font-semibold text-[var(--ink-primary)]">
										{org.role[lang]}
									</h3>
									<span class="shrink-0 font-mono text-[10px] text-[var(--ink-muted)]">
										{org.period[lang]}
									</span>
								</div>
								<p class="text-[11px] font-medium text-[var(--accent-reading)]">
									{org.organization}
								</p>
								<p class="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
									{org.summary[lang]}
								</p>
							</div>
						{/each}
					</div>
				</section>

				<section class="print-avoid-break space-y-3">
					<h2 class="font-mono-label text-[var(--accent-reading)]">
						{lang === 'id' ? 'Penghargaan & Pencapaian' : 'Achievements & Honors'}
					</h2>
					<ul class="grid gap-2 sm:grid-cols-2">
						{#each profile.achievements as achievement (achievement.id)}
							<li class="space-y-0.5 text-xs">
								<p class="font-semibold text-[var(--ink-primary)]">
									{achievement.title[lang]}
									<span class="font-mono text-[10px] font-normal text-[var(--ink-muted)]">
										({achievement.year})
									</span>
								</p>
								<p class="text-[11px] text-[var(--ink-secondary)]">{achievement.detail[lang]}</p>
							</li>
						{/each}
					</ul>
				</section>

				<section class="print-avoid-break space-y-2">
					<h2 class="font-mono-label text-[var(--accent-reading)]">{dict.cv.sections.research}</h2>
					<p class="text-sm font-semibold text-[var(--ink-primary)]">
						{profile.researchSummary.title[lang]} ({profile.researchSummary.institution})
					</p>
					<p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
						{profile.researchSummary.overview[lang]}
					</p>
				</section>

				<section class="print-avoid-break space-y-3">
					<h2 class="font-mono-label text-[var(--accent-reading)]">{dict.cv.sections.skills}</h2>
					<div class="grid gap-3 sm:grid-cols-2">
						{#each profile.skillGroups as group (group.id)}
							<div class="space-y-1">
								<p class="text-xs font-semibold text-[var(--ink-primary)]">{group.label[lang]}</p>
								<p class="text-xs leading-relaxed text-[var(--ink-secondary)]">
									{group.items.join(' · ')}
								</p>
							</div>
						{/each}
					</div>
				</section>

				<section class="print-avoid-break space-y-2 border-t border-[var(--border-subtle)] pt-4">
					<p class="text-[11px] text-[var(--ink-muted)]">
						{dict.footer.privacyNote}
					</p>
				</section>
			</div>
		</article>
	</div>
</section>
