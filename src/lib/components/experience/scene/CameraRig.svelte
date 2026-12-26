<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import gsap from 'gsap';
	import { onDestroy } from 'svelte';
	import type { PerspectiveCamera } from 'three';
	import {
		getCameraPose,
		type ExperienceLayerId,
		type PointerOffset
	} from '../motion';

	interface Props {
		activeLayer: ExperienceLayerId;
		expanded: boolean;
		pointerOffset: PointerOffset;
	}

	let { activeLayer, expanded, pointerOffset }: Props = $props();

	const { invalidate } = useThrelte();

	let cameraRef = $state<PerspectiveCamera | undefined>(undefined);
	const initialPose = getCameraPose('security', true);
	const targetState = {
		x: initialPose.target[0],
		y: initialPose.target[1],
		z: initialPose.target[2]
	};

	const ctx = gsap.context(() => {});

	function syncLookAt() {
		if (!cameraRef) return;
		cameraRef.lookAt(targetState.x, targetState.y, targetState.z);
	}

	$effect(() => {
		const cam = cameraRef;
		const pose = getCameraPose(activeLayer, expanded, pointerOffset);

		if (!cam) return;

		ctx.add(() => {
			gsap.killTweensOf(cam.position);
			gsap.killTweensOf(targetState);

			gsap.to(cam.position, {
				x: pose.position[0],
				y: pose.position[1],
				z: pose.position[2],
				duration: 0.85,
				ease: 'power3.out',
				onUpdate: () => {
					syncLookAt();
					invalidate();
				}
			});

			gsap.to(targetState, {
				x: pose.target[0],
				y: pose.target[1],
				z: pose.target[2],
				duration: 0.85,
				ease: 'power3.out',
				onUpdate: () => {
					syncLookAt();
					invalidate();
				}
			});
		});

		invalidate();
	});

	onDestroy(() => {
		ctx.revert();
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
