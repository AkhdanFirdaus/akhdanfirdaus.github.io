<script lang="ts">
	import { ConnectedWorld } from '$lib/explore';
	import { ContactSection } from '$lib/profile';
	import { SeoHead, type Locale } from '$lib/shared';

	let { data }: { data: { lang: Locale } } = $props();

	let lang = $derived(data.lang);

	let copy = $derived(
		lang === 'id'
			? {
					seoTitle: 'Jelajah Dunia Terhubung',
					eyebrow: 'Eksplorasi Spasial · 5 Zona',
					title: 'Peta interaktif bagaimana sistem, keamanan, dan komunitas saling terhubung.',
					subtitle:
						'Jelajahi lima zona rekayasa melalui kamera 3D isometrik on-demand atau peta 2D interaktif. Picu simulasi mini-aksi untuk melihat alur sinyal sebelum masuk ke studi kasus, Lab, atau jurnal.'
				}
			: {
					seoTitle: 'Explore Connected World',
					eyebrow: 'Spatial Explorer · 5 Zones',
					title: 'An interactive map of how systems, security, and community connect.',
					subtitle:
						'Navigate five engineering zones through an on-demand isometric 3D camera or interactive 2D map. Trigger synthetic mini-actions to pulse signal paths before diving into case studies, the Lab, or essays.'
				}
	);
</script>

<SeoHead {lang} title={copy.seoTitle} description={copy.subtitle} />

<section class="surface-scene py-12 md:py-16">
	<div class="container-page space-y-8 md:space-y-10">
		<header class="max-w-3xl space-y-3">
			<p class="font-mono-label text-[var(--accent-mint)]">{copy.eyebrow}</p>
			<h1 class="text-3xl font-semibold tracking-tight text-[var(--ink-on-dark)] md:text-5xl">
				{copy.title}
			</h1>
			<p class="text-base leading-relaxed text-[var(--ink-on-dark-muted)] md:text-lg">
				{copy.subtitle}
			</p>
		</header>

		<ConnectedWorld {lang} />
	</div>
</section>

<ContactSection {lang} />
