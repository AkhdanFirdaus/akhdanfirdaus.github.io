<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import type { PerspectiveCamera } from 'three';
	import {
		createMotionScope,
		MOTION_DURATION,
		MOTION_EASE,
		tweenTarget
	} from '../../adapters/gsap-motion';
	import {
		DEFAULT_ACTIVE_LAYER,
		DEFAULT_EXPANDED,
		getCameraPose,
		type LayerId,
		type PointerOffset
	} from '../../entities/system-layer';

	interface Props {
		activeLayer: LayerId;
		expanded: boolean;
		pointerOffset: PointerOffset;
	}

	let { activeLayer, expanded, pointerOffset }: Props = $props();

	const { invalidate } = useThrelte();

	let cameraRef = $state<PerspectiveCamera | undefined>(undefined);
	const initialPose = getCameraPose(DEFAULT_ACTIVE_LAYER, DEFAULT_EXPANDED);
	const targetState = {
		x: initialPose.target[0],
		y: initialPose.target[1],
		z: initialPose.target[2]
	};

	const motion = createMotionScope();

	function syncLookAt() {
		if (!cameraRef) return;
		cameraRef.lookAt(targetState.x, targetState.y, targetState.z);
	}

	$effect(() => {
		const cam = cameraRef;
		const pose = getCameraPose(activeLayer, expanded, pointerOffset);

		if (!cam) return;

		motion.add(() => {
			tweenTarget(
				cam.position,
				{
					x: pose.position[0],
					y: pose.position[1],
					z: pose.position[2],
					duration: MOTION_DURATION.camera,
					ease: MOTION_EASE.standard,
					onUpdate: syncLookAt
				},
				invalidate
			);

			tweenTarget(
				targetState,
				{
					x: pose.target[0],
					y: pose.target[1],
					z: pose.target[2],
					duration: MOTION_DURATION.camera,
					ease: MOTION_EASE.standard,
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
	fov={34}
	near={0.1}
	far={80}
	position={initialPose.position}
	oncreate={(ref) => {
		ref.lookAt(targetState.x, targetState.y, targetState.z);
		invalidate();
	}}
/>
