<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { ACESFilmicToneMapping, WebGLRenderer } from 'three';
	import { getAdaptiveDpr } from '../../adapters/lab-scene-motion';
	import type { LabScenarioId, SimulationStatus } from '../../entities/simulation';
	import LabTopologyScene from './LabTopologyScene.svelte';

	export interface LabPointerOffset {
		readonly x: number;
		readonly y: number;
	}

	interface Props {
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		pointerOffset: LabPointerOffset;
		onSelectScenario?: (id: LabScenarioId) => void;
		onContextLost?: () => void;
		onReady?: () => void;
	}

	let {
		scenarioId,
		status,
		activeStageIndex,
		pointerOffset,
		onSelectScenario,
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

<div class="lab-topology-canvas-root" aria-hidden="true">
	<Canvas
		renderMode="on-demand"
		{dpr}
		shadows={false}
		toneMapping={ACESFilmicToneMapping}
		{createRenderer}
	>
		<LabTopologyScene
			{scenarioId}
			{status}
			{activeStageIndex}
			{pointerOffset}
			{onSelectScenario}
			{onContextLost}
			{onReady}
		/>
	</Canvas>
</div>

<style>
	.lab-topology-canvas-root {
		width: 100%;
		height: 100%;
	}

	.lab-topology-canvas-root :global(canvas) {
		display: block;
		width: 100% !important;
		height: 100% !important;
		cursor: pointer;
	}
</style>
