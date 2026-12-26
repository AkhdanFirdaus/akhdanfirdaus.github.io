<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import gsap from 'gsap';
	import { onDestroy } from 'svelte';
	import { type Group, type Mesh } from 'three';
	import {
		CONDUIT_ANCHORS,
		getLayerTargetY,
		type ExperienceLayerId
	} from '../motion';

	interface Props {
		activeLayer: ExperienceLayerId;
		expanded: boolean;
	}

	let { activeLayer, expanded }: Props = $props();

	const { invalidate } = useThrelte();

	// Segment refs: lower connects platform -> security, upper connects security -> workflow
	let lowerRefs = $state<Array<Group | undefined>>([]);
	let upperRefs = $state<Array<Group | undefined>>([]);
	let pulseRefs = $state<Array<Mesh | undefined>>([]);

	const ctx = gsap.context(() => {});

	const initPlatformY = getLayerTargetY('platform', true, 'security');
	const initSecurityY = getLayerTargetY('security', true, 'security');
	const initWorkflowY = getLayerTargetY('workflow', true, 'security');
	const lowerInit = getSpan(initPlatformY, initSecurityY);
	const upperInit = getSpan(initSecurityY, initWorkflowY);

	function getSpan(yBottom: number, yTop: number) {
		const center = (yBottom + yTop) / 2;
		const length = Math.max(0.18, yTop - yBottom);
		return { center, length };
	}

	$effect(() => {
		const yP = getLayerTargetY('platform', expanded, activeLayer);
		const yS = getLayerTargetY('security', expanded, activeLayer);
		const yW = getLayerTargetY('workflow', expanded, activeLayer);
		const lower = getSpan(yP, yS);
		const upper = getSpan(yS, yW);

		ctx.add(() => {
			for (let i = 0; i < CONDUIT_ANCHORS.length; i++) {
				const lGroup = lowerRefs[i];
				if (lGroup) {
					gsap.killTweensOf(lGroup.position);
					gsap.killTweensOf(lGroup.scale);
					gsap.to(lGroup.position, {
						y: lower.center,
						duration: 0.78,
						ease: 'power3.out',
						onUpdate: () => invalidate()
					});
					gsap.to(lGroup.scale, {
						y: lower.length,
						duration: 0.78,
						ease: 'power3.out',
						onUpdate: () => invalidate()
					});
				}

				const uGroup = upperRefs[i];
				if (uGroup) {
					gsap.killTweensOf(uGroup.position);
					gsap.killTweensOf(uGroup.scale);
					gsap.to(uGroup.position, {
						y: upper.center,
						duration: 0.78,
						ease: 'power3.out',
						onUpdate: () => invalidate()
					});
					gsap.to(uGroup.scale, {
						y: upper.length,
						duration: 0.78,
						ease: 'power3.out',
						onUpdate: () => invalidate()
					});
				}

				// One-shot pulse travels from platform to workflow on interaction — zero idle loop
				const pulse = pulseRefs[i];
				if (pulse) {
					gsap.killTweensOf(pulse.position);
					gsap.fromTo(
						pulse.position,
						{ y: yP },
						{
							y: yW,
							duration: 0.7 + i * 0.08,
							ease: 'power2.inOut',
							onUpdate: () => invalidate()
						}
					);
				}
			}
		});

		invalidate();
	});

	onDestroy(() => {
		ctx.revert();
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
