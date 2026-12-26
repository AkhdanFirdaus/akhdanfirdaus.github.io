<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { ACESFilmicToneMapping, WebGLRenderer } from 'three';
	import { getAdaptiveDpr } from '../../adapters/gsap-motion';
	import type { LayerId, PointerOffset } from '../../entities/system-layer';
	import ArchitectureScene from './ArchitectureScene.svelte';

	interface Props {
		activeLayer: LayerId;
		expanded: boolean;
		pointerOffset: PointerOffset;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let { activeLayer, expanded, pointerOffset, onContextLost, onReady }: Props = $props();

	const dpr = getAdaptiveDpr();

	function createRenderer(canvas: HTMLCanvasElement) {
		return new WebGLRenderer({
			canvas,
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance',
			preserveDrawingBuffer: false
		});
	}
</script>

<div class="architecture-canvas-root" aria-hidden="true">
	<Canvas
		renderMode="on-demand"
		{dpr}
		shadows={false}
		toneMapping={ACESFilmicToneMapping}
		{createRenderer}
	>
		<ArchitectureScene {activeLayer} {expanded} {pointerOffset} {onContextLost} {onReady} />
	</Canvas>
</div>

<style>
	.architecture-canvas-root {
		width: 100%;
		height: 100%;
	}

	.architecture-canvas-root :global(canvas) {
		display: block;
		width: 100% !important;
		height: 100% !important;
	}
</style>
