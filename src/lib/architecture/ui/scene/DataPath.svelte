<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import type { Group, Mesh } from 'three';
	import {
		createMotionScope,
		MOTION_DURATION,
		MOTION_EASE,
		tweenTarget,
		tweenTargetFromTo
	} from '../../adapters/gsap-motion';
	import {
		CONDUIT_ANCHORS,
		DEFAULT_ACTIVE_LAYER,
		DEFAULT_EXPANDED,
		getConduitSpan,
		getLayerTargetY,
		type LayerId
	} from '../../entities/system-layer';

	interface Props {
		activeLayer: LayerId;
		expanded: boolean;
	}

	let { activeLayer, expanded }: Props = $props();

	const { invalidate } = useThrelte();

	// Segment refs: lower connects platform -> security, upper connects security -> workflow
	let lowerRefs = $state<Array<Group | undefined>>([]);
	let upperRefs = $state<Array<Group | undefined>>([]);
	let pulseRefs = $state<Array<Mesh | undefined>>([]);

	const motion = createMotionScope();

	const initPlatformY = getLayerTargetY('platform', DEFAULT_EXPANDED, DEFAULT_ACTIVE_LAYER);
	const initSecurityY = getLayerTargetY('security', DEFAULT_EXPANDED, DEFAULT_ACTIVE_LAYER);
	const initWorkflowY = getLayerTargetY('workflow', DEFAULT_EXPANDED, DEFAULT_ACTIVE_LAYER);
	const lowerInit = getConduitSpan(initPlatformY, initSecurityY);
	const upperInit = getConduitSpan(initSecurityY, initWorkflowY);

	function animateSegment(group: Group | undefined, center: number, length: number) {
		if (!group) return;
		tweenTarget(
			group.position,
			{ y: center, duration: MOTION_DURATION.layer, ease: MOTION_EASE.standard },
			invalidate
		);
		tweenTarget(
			group.scale,
			{ y: length, duration: MOTION_DURATION.layer, ease: MOTION_EASE.standard },
			invalidate
		);
	}

	function animatePulse(pulse: Mesh | undefined, startY: number, endY: number, index: number) {
		if (!pulse) return;
		tweenTargetFromTo(
			pulse.position,
			{ y: startY },
			{
				y: endY,
				duration: MOTION_DURATION.pulseBase + index * MOTION_DURATION.pulseStagger,
				ease: MOTION_EASE.pulse
			},
			invalidate
		);
	}

	$effect(() => {
		const yP = getLayerTargetY('platform', expanded, activeLayer);
		const yS = getLayerTargetY('security', expanded, activeLayer);
		const yW = getLayerTargetY('workflow', expanded, activeLayer);
		const lower = getConduitSpan(yP, yS);
		const upper = getConduitSpan(yS, yW);

		motion.add(() => {
			for (let i = 0; i < CONDUIT_ANCHORS.length; i++) {
				animateSegment(lowerRefs[i], lower.center, lower.length);
				animateSegment(upperRefs[i], upper.center, upper.length);
				// One-shot pulse travels from platform to workflow on interaction — zero idle loop
				animatePulse(pulseRefs[i], yP, yW, i);
			}
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
	});
</script>

{#each CONDUIT_ANCHORS as anchor, idx (anchor.id)}
	<!-- Platform -> Security vertical conduit -->
	<T.Group
		bind:ref={lowerRefs[idx]}
		position={[anchor.x, lowerInit.center, anchor.z]}
		scale={[1, lowerInit.length, 1]}
	>
		<T.Mesh>
			<T.CylinderGeometry args={[0.012, 0.012, 1, 8]} />
			<T.MeshBasicMaterial
				color={anchor.color}
				transparent
				opacity={activeLayer === 'platform' || activeLayer === 'security' ? 0.56 : 0.24}
			/>
		</T.Mesh>
	</T.Group>

	<!-- Security -> Workflow vertical conduit -->
	<T.Group
		bind:ref={upperRefs[idx]}
		position={[anchor.x, upperInit.center, anchor.z]}
		scale={[1, upperInit.length, 1]}
	>
		<T.Mesh>
			<T.CylinderGeometry args={[0.012, 0.012, 1, 8]} />
			<T.MeshBasicMaterial
				color={anchor.color}
				transparent
				opacity={activeLayer === 'security' || activeLayer === 'workflow' ? 0.56 : 0.24}
			/>
		</T.Mesh>
	</T.Group>

	<!-- Transition packet pulse (moves strictly during active state changes) -->
	<T.Mesh bind:ref={pulseRefs[idx]} position={[anchor.x, initSecurityY, anchor.z]}>
		<T.SphereGeometry args={[0.048, 14, 14]} />
		<T.MeshStandardMaterial
			color={anchor.color}
			emissive={anchor.color}
			emissiveIntensity={1.25}
		/>
	</T.Mesh>
{/each}
