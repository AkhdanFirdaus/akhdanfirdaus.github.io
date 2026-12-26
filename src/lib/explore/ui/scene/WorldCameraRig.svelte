<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import type { PerspectiveCamera } from 'three';
	import {
		createWorldMotionScope,
		tweenWorldTarget,
		WORLD_MOTION_DURATION,
		WORLD_MOTION_EASE
	} from '../../adapters/world-motion';
	import { DEFAULT_ACTIVE_ZONE, type ZoneId } from '../../entities/world-zone';
	import { getWorldZone } from '../../use-cases/explore-world';

	interface Props {
		activeZoneId: ZoneId;
		pointerOffset: { readonly x: number; readonly y: number };
	}

	let { activeZoneId, pointerOffset }: Props = $props();

	const { invalidate } = useThrelte();

	const defaultZone = getWorldZone(DEFAULT_ACTIVE_ZONE)!;
	let cameraRef = $state<PerspectiveCamera | undefined>(undefined);
	const targetState = {
		x: defaultZone.cameraTarget[0],
		y: defaultZone.cameraTarget[1],
		z: defaultZone.cameraTarget[2]
	};

	const motion = createWorldMotionScope();

	function syncLookAt() {
		if (!cameraRef) return;
		cameraRef.lookAt(targetState.x, targetState.y, targetState.z);
	}

	$effect(() => {
		const cam = cameraRef;
		const zone = getWorldZone(activeZoneId) ?? defaultZone;
		const px = pointerOffset.x;
		const py = pointerOffset.y;

		if (!cam) return;

		motion.add(() => {
			tweenWorldTarget(
				cam.position,
				{
					x: zone.cameraPosition[0] + px * 0.55,
					y: zone.cameraPosition[1] - py * 0.3,
					z: zone.cameraPosition[2] + px * 0.15,
					duration: WORLD_MOTION_DURATION.camera,
					ease: WORLD_MOTION_EASE.camera,
					onUpdate: syncLookAt
				},
				invalidate
			);

			tweenWorldTarget(
				targetState,
				{
					x: zone.cameraTarget[0],
					y: zone.cameraTarget[1],
					z: zone.cameraTarget[2],
					duration: WORLD_MOTION_DURATION.camera,
					ease: WORLD_MOTION_EASE.camera,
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
	far={90}
	position={[...defaultZone.cameraPosition]}
	oncreate={(ref) => {
		ref.lookAt(targetState.x, targetState.y, targetState.z);
		invalidate();
	}}
/>
