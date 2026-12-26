<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import {
		BufferGeometry,
		QuadraticBezierCurve3,
		Vector3,
		type Mesh,
		type MeshStandardMaterial
	} from 'three';
	import {
		createWorldMotionScope,
		tweenWorldFromTo,
		WORLD_MOTION_DURATION,
		WORLD_MOTION_EASE
	} from '../../adapters/world-motion';
	import { WORLD_CONNECTIONS, type WorldConnection, type ZoneId } from '../../entities/world-zone';
	import { getWorldZone } from '../../use-cases/explore-world';

	interface Props {
		activeZoneId: ZoneId;
		pulseZoneId: ZoneId | null;
		pulseToken: number;
	}

	let { activeZoneId, pulseZoneId, pulseToken }: Props = $props();

	const { invalidate } = useThrelte();
	const motion = createWorldMotionScope();

	interface PreparedEdge {
		readonly edge: WorldConnection;
		readonly curve: QuadraticBezierCurve3;
		readonly geometry: BufferGeometry;
		readonly midpoint: [number, number, number];
	}

	const edges: PreparedEdge[] = WORLD_CONNECTIONS.map((edge) => {
		const fromZone = getWorldZone(edge.from)!;
		const toZone = getWorldZone(edge.to)!;
		const start = new Vector3(
			fromZone.position3D[0],
			fromZone.position3D[1] + 0.34,
			fromZone.position3D[2]
		);
		const end = new Vector3(
			toZone.position3D[0],
			toZone.position3D[1] + 0.34,
			toZone.position3D[2]
		);
		const mid = new Vector3(
			(start.x + end.x) / 2,
			Math.max(start.y, end.y) + 0.42,
			(start.z + end.z) / 2
		);
		const curve = new QuadraticBezierCurve3(start, mid, end);
		const geometry = new BufferGeometry().setFromPoints(curve.getPoints(36));
		return {
			edge,
			curve,
			geometry,
			midpoint: [mid.x, mid.y, mid.z]
		};
	});

	let packetRefs = $state<Array<Mesh | undefined>>([]);
	let packetMatRefs = $state<Array<MeshStandardMaterial | undefined>>([]);
	let lastHandledPulse = 0;

	$effect(() => {
		const token = pulseToken;
		const origin = pulseZoneId;
		if (token <= 0 || !origin || token === lastHandledPulse) return;
		lastHandledPulse = token;

		motion.add(() => {
			edges.forEach((item, index) => {
				const isOutgoing = item.edge.from === origin;
				const isIncoming = item.edge.to === origin;
				if (!isOutgoing && !isIncoming) return;

				const mesh = packetRefs[index];
				const mat = packetMatRefs[index];
				if (!mesh) return;

				const progress = { t: isOutgoing ? 0 : 1 };
				const targetT = isOutgoing ? 1 : 0;

				tweenWorldFromTo(
					progress,
					{ t: progress.t },
					{
						t: targetT,
						duration: WORLD_MOTION_DURATION.packet + (index % 3) * 0.08,
						ease: WORLD_MOTION_EASE.packet,
						onUpdate: () => {
							const pt = item.curve.getPoint(progress.t);
							mesh.position.set(pt.x, pt.y, pt.z);
						}
					},
					invalidate
				);

				if (mat) {
					tweenWorldFromTo(
						mat,
						{ opacity: 1 },
						{
							opacity: 0,
							delay: WORLD_MOTION_DURATION.packet * 0.55,
							duration: WORLD_MOTION_DURATION.packet * 0.5,
							ease: WORLD_MOTION_EASE.node
						},
						invalidate
					);
				}
			});
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
		for (const item of edges) {
			item.geometry.dispose();
		}
	});
	const renderedEdges = $derived(
		edges.map((item) => ({
			...item,
			highlighted: item.edge.from === activeZoneId || item.edge.to === activeZoneId
		}))
	);
</script>

{#each renderedEdges as item, idx (item.edge.id)}
	<T.Line geometry={item.geometry}>
		<T.LineBasicMaterial
			color={item.highlighted ? item.edge.colorHex : '#32635a'}
			transparent
			opacity={item.highlighted ? 0.92 : 0.36}
		/>
	</T.Line>

	<T.Mesh bind:ref={packetRefs[idx]} position={item.midpoint}>
		<T.SphereGeometry args={[0.075, 12, 12]} />
		<T.MeshStandardMaterial
			bind:ref={packetMatRefs[idx]}
			color={item.edge.colorHex}
			emissive={item.edge.colorHex}
			emissiveIntensity={1.45}
			transparent
			opacity={0}
		/>
	</T.Mesh>
{/each}
