<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import {
		BufferGeometry,
		QuadraticBezierCurve3,
		Vector3,
		type LineBasicMaterial,
		type Mesh,
		type MeshStandardMaterial
	} from 'three';
	import {
		createLabMotionScope,
		LAB_SCENE_DURATION,
		LAB_SCENE_EASE,
		tweenLabFromTo,
		tweenLabTarget
	} from '../../adapters/lab-scene-motion';
	import type { LabScenarioId, SimulationStatus } from '../../entities/simulation';
	import { LAB_GATE_SPEC, LAB_TOPOLOGY_NODES, type LabTopologyNode } from '../../entities/topology';

	interface Props {
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
	}

	let { scenarioId, status, activeStageIndex }: Props = $props();

	const { invalidate } = useThrelte();
	const motion = createLabMotionScope();

	interface PreparedSignal {
		readonly node: LabTopologyNode;
		readonly curve: QuadraticBezierCurve3;
		readonly geometry: BufferGeometry;
		readonly midpoint: readonly [number, number, number];
	}

	const gateAnchor = new Vector3(
		LAB_GATE_SPEC.position3D[0],
		LAB_GATE_SPEC.position3D[1] + 0.42,
		LAB_GATE_SPEC.position3D[2]
	);

	// Downstream "Verified Output" beacon curve behind the central gate
	const outflowEnd = new Vector3(0, 0.56, -2.55);
	const outflowMid = new Vector3(0, 0.92, -1.45);
	const outflowCurve = new QuadraticBezierCurve3(gateAnchor, outflowMid, outflowEnd);
	const outflowGeo = new BufferGeometry().setFromPoints(outflowCurve.getPoints(32));

	const signals: PreparedSignal[] = LAB_TOPOLOGY_NODES.map((node) => {
		const start = new Vector3(node.position3D[0], node.position3D[1] + 0.36, node.position3D[2]);
		const mid = new Vector3(
			(start.x + gateAnchor.x) / 2,
			Math.max(start.y, gateAnchor.y) + 0.56,
			(start.z + gateAnchor.z) / 2
		);
		const curve = new QuadraticBezierCurve3(start, mid, gateAnchor);
		const geometry = new BufferGeometry().setFromPoints(curve.getPoints(40));
		return {
			node,
			curve,
			geometry,
			midpoint: [mid.x, mid.y, mid.z]
		};
	});

	let packetRefs = $state<Array<Mesh | undefined>>([]);
	let packetMatRefs = $state<Array<MeshStandardMaterial | undefined>>([]);
	let lineMatRefs = $state<Array<LineBasicMaterial | undefined>>([]);
	let outflowPacketRef = $state<Mesh | undefined>(undefined);
	let outflowPacketMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let outflowLineMatRef = $state<LineBasicMaterial | undefined>(undefined);
	let outflowOrbMatRef = $state<MeshStandardMaterial | undefined>(undefined);

	const packetProgress = { t: 0 };
	const outflowProgress = { t: 0 };

	function getLineColor(isActiveNode: boolean, node: LabTopologyNode): string {
		if (!isActiveNode) return '#2B554E';
		if (status === 'passed') return '#8CE1BC';
		if (status === 'blocked') return '#F87171';
		if (status === 'running') return '#8CE1BC';
		return node.glowHex;
	}

	$effect(() => {
		const activeId = scenarioId;
		const currentStatus = status;
		const stageIdx = activeStageIndex;

		const activeIndex = signals.findIndex((item) => item.node.scenarioId === activeId);
		const activeSignal = signals[activeIndex];
		const activePacket = packetRefs[activeIndex];
		const activePacketMat = packetMatRefs[activeIndex];

		motion.add(() => {
			signals.forEach((item, idx) => {
				const isCurrent = idx === activeIndex;
				const lineMat = lineMatRefs[idx];
				const pMat = packetMatRefs[idx];

				if (lineMat) {
					tweenLabTarget(
						lineMat,
						{
							opacity: isCurrent ? (currentStatus === 'idle' ? 0.85 : 1) : 0.28,
							duration: LAB_SCENE_DURATION.material,
							ease: LAB_SCENE_EASE.node
						},
						invalidate
					);
				}

				if (!isCurrent && pMat) {
					tweenLabTarget(pMat, { opacity: 0, duration: 0.25 }, invalidate);
				}
			});

			if (activeSignal && activePacket && activePacketMat) {
				if (currentStatus === 'idle') {
					tweenLabTarget(activePacketMat, { opacity: 0.35, duration: 0.3 }, invalidate);
					const restPt = activeSignal.curve.getPoint(0.28);
					activePacket.position.set(restPt.x, restPt.y, restPt.z);
				} else if (currentStatus === 'running') {
					// Progressively push packet toward the central gate as stages advance (0..2..4)
					const targetT = stageIdx <= 0 ? 0.3 : stageIdx === 1 ? 0.65 : 0.96;
					const startT = Math.max(0, targetT - 0.32);
					tweenLabFromTo(
						packetProgress,
						{ t: startT },
						{
							t: targetT,
							duration: LAB_SCENE_DURATION.signal,
							ease: LAB_SCENE_EASE.signal,
							onUpdate: () => {
								const pt = activeSignal.curve.getPoint(packetProgress.t);
								activePacket.position.set(pt.x, pt.y, pt.z);
							}
						},
						invalidate
					);
					tweenLabTarget(activePacketMat, { opacity: 1, duration: 0.2 }, invalidate);
				} else if (currentStatus === 'blocked') {
					// Halt packet just outside the central gate with red/amber glow
					const haltPt = activeSignal.curve.getPoint(0.82);
					tweenLabTarget(
						activePacket.position,
						{
							x: haltPt.x,
							y: haltPt.y,
							z: haltPt.z,
							duration: 0.35,
							ease: LAB_SCENE_EASE.camera
						},
						invalidate
					);
					tweenLabTarget(activePacketMat, { opacity: 1, duration: 0.2 }, invalidate);
				} else if (currentStatus === 'passed') {
					tweenLabFromTo(
						packetProgress,
						{ t: 0.08 },
						{
							t: 1,
							duration: 0.72,
							ease: LAB_SCENE_EASE.signal,
							onUpdate: () => {
								const pt = activeSignal.curve.getPoint(packetProgress.t);
								activePacket.position.set(pt.x, pt.y, pt.z);
							}
						},
						invalidate
					);
					tweenLabTarget(activePacketMat, { opacity: 0.95, duration: 0.25 }, invalidate);
				}
			}

			// Outflow downstream verified path reacts to gate outcome
			if (outflowLineMatRef) {
				tweenLabTarget(
					outflowLineMatRef,
					{
						opacity:
							currentStatus === 'passed'
								? 1
								: currentStatus === 'running' && stageIdx >= 3
									? 0.92
									: currentStatus === 'blocked'
										? 0.14
										: 0.32,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (outflowOrbMatRef) {
				tweenLabTarget(
					outflowOrbMatRef,
					{
						emissiveIntensity:
							currentStatus === 'passed'
								? 1.65
								: currentStatus === 'running' && stageIdx >= 3
									? 1.1
									: 0.18,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (outflowPacketRef && outflowPacketMatRef) {
				if (currentStatus === 'passed' || (currentStatus === 'running' && stageIdx >= 3)) {
					tweenLabFromTo(
						outflowProgress,
						{ t: 0 },
						{
							t: currentStatus === 'passed' ? 1 : 0.65,
							duration: 0.68,
							ease: LAB_SCENE_EASE.signal,
							onUpdate: () => {
								const pt = outflowCurve.getPoint(outflowProgress.t);
								outflowPacketRef!.position.set(pt.x, pt.y, pt.z);
							}
						},
						invalidate
					);
					tweenLabTarget(outflowPacketMatRef, { opacity: 1, duration: 0.2 }, invalidate);
				} else {
					tweenLabTarget(outflowPacketMatRef, { opacity: 0, duration: 0.2 }, invalidate);
				}
			}
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
		outflowGeo.dispose();
		for (const item of signals) {
			item.geometry.dispose();
		}
	});
	const renderedSignals = $derived(
		signals.map((item) => {
			const isActiveNode = item.node.scenarioId === scenarioId;
			return {
				...item,
				isActiveNode,
				lineColor: getLineColor(isActiveNode, item.node),
				packetColor:
					isActiveNode && status === 'blocked'
						? '#F87171'
						: isActiveNode && status === 'passed'
							? '#8CE1BC'
							: item.node.glowHex
			};
		})
	);
</script>

<!-- Incoming paths from each of the 3 system islands to the central Security & Validation Gate -->
{#each renderedSignals as item, idx (item.node.scenarioId)}
	<T.Line geometry={item.geometry}>
		<T.LineBasicMaterial
			bind:ref={lineMatRefs[idx]}
			color={item.lineColor}
			transparent
			opacity={item.isActiveNode ? 0.85 : 0.28}
		/>
	</T.Line>

	<T.Mesh bind:ref={packetRefs[idx]} position={[...item.midpoint]}>
		<T.SphereGeometry args={[0.1, 14, 14]} />
		<T.MeshStandardMaterial
			bind:ref={packetMatRefs[idx]}
			color={item.packetColor}
			emissive={item.packetColor}
			emissiveIntensity={1.65}
			transparent
			opacity={item.isActiveNode ? 0.35 : 0}
		/>
	</T.Mesh>
{/each}

<!-- Downstream path beyond the central gate (lights up mint on pass, dims when blocked) -->
<T.Line geometry={outflowGeo}>
	<T.LineBasicMaterial
		bind:ref={outflowLineMatRef}
		color={status === 'passed' ? '#8CE1BC' : status === 'blocked' ? '#4F2B2B' : '#356E64'}
		transparent
		opacity={0.32}
	/>
</T.Line>

<T.Mesh bind:ref={outflowPacketRef} position={[outflowMid.x, outflowMid.y, outflowMid.z]}>
	<T.SphereGeometry args={[0.095, 14, 14]} />
	<T.MeshStandardMaterial
		bind:ref={outflowPacketMatRef}
		color="#8CE1BC"
		emissive="#8CE1BC"
		emissiveIntensity={1.7}
		transparent
		opacity={0}
	/>
</T.Mesh>

<!-- Downstream verified target node -->
<T.Group position={[outflowEnd.x, outflowEnd.y - 0.14, outflowEnd.z]}>
	<T.Mesh rotation={[0, Math.PI / 6, 0]}>
		<T.CylinderGeometry args={[0.38, 0.44, 0.16, 6]} />
		<T.MeshStandardMaterial
			color={status === 'passed' ? '#124238' : '#132724'}
			emissive={status === 'passed' ? '#00685B' : '#0F211E'}
			emissiveIntensity={status === 'passed' ? 0.85 : 0.2}
			roughness={0.38}
			metalness={0.28}
		/>
	</T.Mesh>
	<T.Mesh position={[0, 0.22, 0]}>
		<T.OctahedronGeometry args={[0.14, 0]} />
		<T.MeshStandardMaterial
			bind:ref={outflowOrbMatRef}
			color={status === 'passed' ? '#8CE1BC' : status === 'blocked' ? '#6D5454' : '#3D786D'}
			emissive={status === 'passed' ? '#8CE1BC' : '#00685B'}
			emissiveIntensity={0.2}
		/>
	</T.Mesh>
</T.Group>
