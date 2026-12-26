<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onMount } from 'svelte';
	import { LAYER_ORDER, type ExperienceLayerId, type PointerOffset } from '../motion';
	import CameraRig from './CameraRig.svelte';
	import DataPath from './DataPath.svelte';
	import SceneLighting from './SceneLighting.svelte';
	import SystemLayer from './SystemLayer.svelte';

	interface Props {
		activeLayer: ExperienceLayerId;
		expanded: boolean;
		pointerOffset: PointerOffset;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let { activeLayer, expanded, pointerOffset, onContextLost, onReady }: Props = $props();

	const { renderer, invalidate, size } = useThrelte();

	$effect(() => {
		// Re-render on demand whenever scene inputs or viewport dimensions change
		void activeLayer;
		void expanded;
		void pointerOffset.x;
		void pointerOffset.y;
		void size.current.width;
		void size.current.height;
		invalidate();
	});

	onMount(() => {
		const canvasEl = renderer.domElement;

		const handleContextLost = (event: Event) => {
			event.preventDefault();
			onContextLost?.();
		};

		canvasEl.addEventListener('webglcontextlost', handleContextLost, { passive: false });
		invalidate();

		const rafId = requestAnimationFrame(() => {
			onReady?.();
		});

		return () => {
			cancelAnimationFrame(rafId);
			canvasEl.removeEventListener('webglcontextlost', handleContextLost);
		};
	});
</script>

<SceneLighting />
<CameraRig {activeLayer} {expanded} {pointerOffset} />

<!-- Slight architectural yaw so the isometric layers present balanced depth -->
<T.Group rotation={[0, -0.18, 0]}>
	<DataPath {activeLayer} {expanded} />
	{#each LAYER_ORDER as layerId (layerId)}
		<SystemLayer id={layerId} {activeLayer} {expanded} />
	{/each}
</T.Group>
