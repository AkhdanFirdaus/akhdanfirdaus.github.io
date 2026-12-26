<script lang="ts">
	import '@fontsource/instrument-sans/400.css';
	import '@fontsource/instrument-sans/500.css';
	import '@fontsource/instrument-sans/600.css';
	import '@fontsource/instrument-sans/700.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '@fontsource/ibm-plex-mono/600.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { readingTheme } from '$lib/shared';

	let { children } = $props();

	onMount(() => {
		readingTheme.init();
	});
</script>

{@render children()}
