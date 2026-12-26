<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import type { PerspectiveCamera } from 'three';
	import {
		createLabMotionScope,
		LAB_SCENE_DURATION,
		LAB_SCENE_EASE,
		tweenLabTarget
	} from '../../adapters/lab-scene-motion';
	import type { LabScenarioId, SimulationStatus } from '../../entities/simulation';
	import { getTopologyNode, LAB_DEFAULT_SCENARIO_ID } from '../../entities/topology';

	interface Props {
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		pointerOffset: { readonly x: number; readonly y: number };
	}

	let { scenarioId, status, pointerOffset }: Props = $props();

	const { invalidate } = useThrelte();
	const defaultNode = getTopologyNode(LAB_DEFAULT_SCENARIO_ID);
	let cameraRef = $state<PerspectiveCamera | undefined>(undefined);

	const targetState = {
		x: defaultNode.cameraTarget[0],
		y: defaultNode.cameraTarget[1],
		z: defaultNode.cameraTarget[2]
	};

	const motion = createLabMotionScope();

	function syncLookAt() {
		if (!cameraRef) return;
		cameraRef.lookAt(targetState.x, targetState.y, targetState.z);
	}

	$effect(() => {
		const cam = cameraRef;
		const node = getTopologyNode(scenarioId);
		const px = pointerOffset.x;
		const py = pointerOffset.y;
		// Pull slightly closer toward the central gate when inspecting or blocked
		const gateZoom = status === 'blocked' ? 0.55 : status === 'running' ? 0.3 : 0;

		if (!cam) return;

		motion.add(() => {
			tweenLabTarget(
				cam.position,
				{
					x: node.cameraPosition[0] * (1 - gateZoom * 0.25) + px * 0.45,
					y: node.cameraPosition[1] - gateZoom * 0.35 - py * 0.25,
					z: node.cameraPosition[2] - gateZoom * 0.65 + px * 0.14,
					duration: LAB_SCENE_DURATION.camera,
					ease: LAB_SCENE_EASE.camera,
					onUpdate: syncLookAt
				},
				invalidate
			);

			tweenLabTarget(
				targetState,
				{
					x: node.cameraTarget[0] * (1 - gateZoom * 0.6),
					y: node.cameraTarget[1] + (status === 'blocked' ? 0.12 : 0),
					z: node.cameraTarget[2] * (1 - gateZoom * 0.6),
					duration: LAB_SCENE_DURATION.camera,
					ease: LAB_SCENE_EASE.camera,
					onUpdate: syncLookAt
				},
				invalidate
			);
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
	});
</script>

<T.PerspectiveCamera
	bind:ref={cameraRef}
	makeDefault
	fov={38}
	near={0.1}
	far={80}
	position={[...defaultNode.cameraPosition]}
	oncreate={(ref) => {
		ref.lookAt(targetState.x, targetState.y, targetState.z);
		invalidate();
	}}
/>
