<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { readingTheme } from '$lib/state/readingTheme.svelte';

	let { children } = $props();

	onMount(() => {
		readingTheme.init();
	});
</script>

{@render children()}
