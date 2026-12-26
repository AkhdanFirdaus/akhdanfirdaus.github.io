<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { ACESFilmicToneMapping, WebGLRenderer } from 'three';
	import { getAdaptiveDpr } from '../../adapters/world-motion';
	import type { ZoneId } from '../../entities/world-zone';
	import WorldScene from './WorldScene.svelte';

	export interface WorldPointerOffset {
		readonly x: number;
		readonly y: number;
	}

	interface Props {
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
		pointerOffset: WorldPointerOffset;
		onSelectZone?: (zoneId: ZoneId) => void;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let {
		activeZoneId,
		pulseZoneId,
		pulseToken,
		pointerOffset,
		onSelectZone,
		onContextLost,
		onReady
	}: Props = $props();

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

<div class="world-canvas-root" aria-hidden="true">
	<Canvas
		renderMode="on-demand"
		{dpr}
		shadows={false}
		toneMapping={ACESFilmicToneMapping}
		{createRenderer}
	>
		<WorldScene
			{activeZoneId}
			{pulseZoneId}
			{pulseToken}
			{pointerOffset}
			{onSelectZone}
			{onContextLost}
			{onReady}
		/>
	</Canvas>
</div>

<style>
	.world-canvas-root {
		width: 100%;
		height: 100%;
	}

	.world-canvas-root :global(canvas) {
		display: block;
		width: 100% !important;
		height: 100% !important;
		cursor: pointer;
	}
</style>
