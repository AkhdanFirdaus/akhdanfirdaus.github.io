<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import {
		CylinderGeometry,
		EdgesGeometry,
		type Group,
		type LineBasicMaterial,
		type Mesh,
		type MeshBasicMaterial,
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
	import type { LabTopologyNode } from '../../entities/topology';

	interface Props {
		node: LabTopologyNode;
		activeScenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		registerHitGroup?: (scenarioId: LabScenarioId, group: Group | undefined) => void;
	}

	let { node, activeScenarioId, status, activeStageIndex, registerHitGroup }: Props = $props();

	const { invalidate } = useThrelte();
	const isActive = $derived(activeScenarioId === node.scenarioId);

	const baseGeo = new CylinderGeometry(1.08, 1.28, 0.34, 6);
	const capGeo = new CylinderGeometry(0.92, 1.0, 0.12, 6);
	const baseEdgesGeo = new EdgesGeometry(baseGeo);
	const capEdgesGeo = new EdgesGeometry(capGeo);

	let rootRef = $state<Group | undefined>(undefined);
	let sculptureRef = $state<Group | undefined>(undefined);
	let pulseRingRef = $state<Mesh | undefined>(undefined);
	let pulseMatRef = $state<MeshBasicMaterial | undefined>(undefined);
	let baseMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let capMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let beaconMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let edgeMatRef = $state<LineBasicMaterial | undefined>(undefined);

	const motion = createLabMotionScope();

	const stateAccent = $derived.by(() => {
		if (!isActive) return node.glowHex;
		if (status === 'passed') return '#8CE1BC';
		if (status === 'blocked') return '#CD955C';
		return node.glowHex;
	});

	$effect(() => {
		registerHitGroup?.(node.scenarioId, rootRef);
		return () => {
			registerHitGroup?.(node.scenarioId, undefined);
		};
	});

	$effect(() => {
		const group = rootRef;
		const baseMat = baseMatRef;
		const capMat = capMatRef;
		const beaconMat = beaconMatRef;
		const edgeMat = edgeMatRef;
		const active = isActive;
		const currentStatus = status;
		const stageIdx = activeStageIndex;
		const baseY = node.position3D[1];

		if (!group) return;

		const lift = active ? (currentStatus === 'running' ? 0.28 : 0.2) : 0;
		const targetScale = active ? 1.08 : 0.94;
		const baseEmissive = !active
			? 0.14
			: currentStatus === 'passed'
				? 0.72
				: currentStatus === 'running'
					? 0.56 + Math.max(0, stageIdx) * 0.06
					: currentStatus === 'blocked'
						? 0.42
						: 0.48;

		motion.add(() => {
			tweenLabTarget(
				group.position,
				{
					y: baseY + lift,
					duration: LAB_SCENE_DURATION.nodeLift,
					ease: LAB_SCENE_EASE.camera
				},
				invalidate
			);
			tweenLabTarget(
				group.scale,
				{
					x: targetScale,
					y: targetScale,
					z: targetScale,
					duration: LAB_SCENE_DURATION.nodeLift,
					ease: LAB_SCENE_EASE.camera
				},
				invalidate
			);
			if (baseMat) {
				tweenLabTarget(
					baseMat,
					{
						emissiveIntensity: baseEmissive,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}
			if (capMat) {
				tweenLabTarget(
					capMat,
					{
						emissiveIntensity: active ? baseEmissive + 0.16 : 0.16,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}
			if (beaconMat) {
				tweenLabTarget(
					beaconMat,
					{
						emissiveIntensity: active ? (currentStatus === 'passed' ? 1.75 : 1.2) : 0.25,
						opacity: active ? 0.95 : 0.32,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}
			if (edgeMat) {
				tweenLabTarget(
					edgeMat,
					{
						opacity: active ? 1 : 0.42,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}
		});

		invalidate();
	});

	$effect(() => {
		const active = isActive;
		const currentStatus = status;
		const stageIdx = activeStageIndex;
		const ring = pulseRingRef;
		const ringMat = pulseMatRef;
		const centerpiece = sculptureRef;

		if (!active || !ring || !ringMat) return;
		if (currentStatus !== 'running' && currentStatus !== 'passed' && currentStatus !== 'blocked') {
			return;
		}

		// Trigger an expanding beacon pulse when stage advances or completes
		void stageIdx;

		motion.add(() => {
			tweenLabFromTo(
				ring.scale,
				{ x: 0.72, y: 0.72, z: 0.72 },
				{
					x: currentStatus === 'passed' ? 2.2 : 1.85,
					y: currentStatus === 'passed' ? 2.2 : 1.85,
					z: currentStatus === 'passed' ? 2.2 : 1.85,
					duration: LAB_SCENE_DURATION.pulseRing,
					ease: LAB_SCENE_EASE.pulse
				},
				invalidate
			);
			tweenLabFromTo(
				ringMat,
				{ opacity: 0.88 },
				{
					opacity: 0,
					duration: LAB_SCENE_DURATION.pulseRing,
					ease: LAB_SCENE_EASE.pulse
				},
				invalidate
			);
			if (centerpiece && currentStatus === 'running') {
				tweenLabTarget(
					centerpiece.rotation,
					{
						y: (Math.max(0, stageIdx) + 1) * 0.42,
						duration: LAB_SCENE_DURATION.signal,
						ease: LAB_SCENE_EASE.camera
					},
					invalidate
				);
			}
		});

		invalidate();
	});

	onDestroy(() => {
		motion.revert();
		baseGeo.dispose();
		capGeo.dispose();
		baseEdgesGeo.dispose();
		capEdgesGeo.dispose();
	});
</script>

<T.Group
	bind:ref={rootRef}
	position={[node.position3D[0], node.position3D[1], node.position3D[2]]}
	userData={{ scenarioId: node.scenarioId }}
>
	<!-- Low-poly hexagonal island base -->
	<T.Mesh
		geometry={baseGeo}
		rotation={[0, Math.PI / 6, 0]}
		userData={{ scenarioId: node.scenarioId }}
	>
		<T.MeshStandardMaterial
			bind:ref={baseMatRef}
			color={node.baseHex}
			emissive={node.emissiveHex}
			emissiveIntensity={isActive ? 0.48 : 0.14}
			roughness={0.46}
			metalness={0.24}
		/>
	</T.Mesh>

	<!-- Top platform terrace -->
	<T.Mesh
		geometry={capGeo}
		position={[0, 0.22, 0]}
		rotation={[0, Math.PI / 6, 0]}
		userData={{ scenarioId: node.scenarioId }}
	>
		<T.MeshStandardMaterial
			bind:ref={capMatRef}
			color="#183630"
			emissive={node.emissiveHex}
			emissiveIntensity={isActive ? 0.64 : 0.16}
			roughness={0.34}
			metalness={0.3}
		/>
	</T.Mesh>

	<!-- Crisp perimeter wireframes -->
	<T.LineSegments geometry={baseEdgesGeo} rotation={[0, Math.PI / 6, 0]}>
		<T.LineBasicMaterial
			bind:ref={edgeMatRef}
			color={node.edgeHex}
			transparent
			opacity={isActive ? 1 : 0.42}
		/>
	</T.LineSegments>
	<T.LineSegments geometry={capEdgesGeo} position={[0, 0.22, 0]} rotation={[0, Math.PI / 6, 0]}>
		<T.LineBasicMaterial color={stateAccent} transparent opacity={isActive ? 0.94 : 0.36} />
	</T.LineSegments>

	<!-- Pedestal beacon ring -->
	<T.Mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
		<T.TorusGeometry args={[0.78, 0.02, 10, 48]} />
		<T.MeshStandardMaterial
			bind:ref={beaconMatRef}
			color={stateAccent}
			emissive={stateAccent}
			emissiveIntensity={isActive ? 1.2 : 0.25}
			transparent
			opacity={isActive ? 0.95 : 0.32}
		/>
	</T.Mesh>

	<!-- Expanding status pulse ring -->
	<T.Mesh bind:ref={pulseRingRef} position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
		<T.RingGeometry args={[0.58, 0.72, 36]} />
		<T.MeshBasicMaterial
			bind:ref={pulseMatRef}
			color={stateAccent}
			transparent
			opacity={0}
			depthWrite={false}
			side={2}
		/>
	</T.Mesh>

	<!-- Scenario-specific architectural centerpiece -->
	<T.Group bind:ref={sculptureRef} position={[0, 0.28, 0]}>
		{#if node.scenarioId === 'release'}
			<!-- Delivery Hub: CI/CD container cube + deployment arch pair -->
			<T.Mesh
				position={[0, 0.34, 0]}
				rotation={[0, Math.PI / 4, 0]}
				userData={{ scenarioId: node.scenarioId }}
			>
				<T.BoxGeometry args={[0.42, 0.42, 0.42]} />
				<T.MeshStandardMaterial
					color="#00685B"
					emissive="#35B49F"
					emissiveIntensity={isActive ? 0.95 : 0.36}
					roughness={0.28}
					metalness={0.35}
				/>
			</T.Mesh>
			<T.Mesh position={[-0.4, 0.26, 0]} rotation={[0, Math.PI / 2, 0]}>
				<T.TorusGeometry args={[0.24, 0.03, 8, 24, Math.PI]} />
				<T.MeshStandardMaterial color="#35B49F" emissive="#00685B" emissiveIntensity={0.8} />
			</T.Mesh>
			<T.Mesh position={[0.4, 0.26, 0]} rotation={[0, Math.PI / 2, 0]}>
				<T.TorusGeometry args={[0.24, 0.03, 8, 24, Math.PI]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#00685B" emissiveIntensity={0.75} />
			</T.Mesh>
			<T.Mesh position={[0, 0.72, 0]} userData={{ scenarioId: node.scenarioId }}>
				<T.CylinderGeometry args={[0.13, 0.13, 0.08, 6]} />
				<T.MeshStandardMaterial
					color={stateAccent}
					emissive={stateAccent}
					emissiveIntensity={isActive ? 1.25 : 0.5}
				/>
			</T.Mesh>
		{:else if node.scenarioId === 'iot'}
			<!-- Field Monitoring: Sensor mast + telemetry cluster -->
			<T.Mesh position={[0, 0.46, 0]} userData={{ scenarioId: node.scenarioId }}>
				<T.CylinderGeometry args={[0.045, 0.088, 0.92, 8]} />
				<T.MeshStandardMaterial color="#1f4c43" emissive="#0b4b3f" emissiveIntensity={0.45} />
			</T.Mesh>
			<T.Mesh position={[0, 0.95, 0]} userData={{ scenarioId: node.scenarioId }}>
				<T.OctahedronGeometry args={[0.16, 0]} />
				<T.MeshStandardMaterial
					color={stateAccent}
					emissive={stateAccent}
					emissiveIntensity={isActive ? 1.4 : 0.55}
				/>
			</T.Mesh>
			<T.Mesh position={[-0.42, 0.18, 0.22]} userData={{ scenarioId: node.scenarioId }}>
				<T.SphereGeometry args={[0.11, 14, 14]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#59B997" emissiveIntensity={0.9} />
			</T.Mesh>
			<T.Mesh position={[0.4, 0.16, 0.24]} userData={{ scenarioId: node.scenarioId }}>
				<T.SphereGeometry args={[0.09, 14, 14]} />
				<T.MeshStandardMaterial color="#8CE1BC" emissive="#59B997" emissiveIntensity={0.78} />
			</T.Mesh>
			<T.Mesh position={[0.08, 0.17, -0.42]} userData={{ scenarioId: node.scenarioId }}>
				<T.SphereGeometry args={[0.095, 14, 14]} />
				<T.MeshStandardMaterial color="#59B997" emissive="#0B4B3F" emissiveIntensity={0.82} />
			</T.Mesh>
		{:else}
			<!-- Community Automation: Tiered copper podium + verification beacon -->
			<T.Mesh position={[-0.26, 0.15, 0.14]} userData={{ scenarioId: node.scenarioId }}>
				<T.BoxGeometry args={[0.28, 0.3, 0.28]} />
				<T.MeshStandardMaterial color="#CD955C" emissive="#5E4020" emissiveIntensity={0.65} />
			</T.Mesh>
			<T.Mesh position={[0, 0.27, -0.05]} userData={{ scenarioId: node.scenarioId }}>
				<T.BoxGeometry args={[0.3, 0.54, 0.3]} />
				<T.MeshStandardMaterial
					color="#E0A96E"
					emissive="#CD955C"
					emissiveIntensity={isActive ? 0.98 : 0.44}
				/>
			</T.Mesh>
			<T.Mesh position={[0.28, 0.12, 0.16]} userData={{ scenarioId: node.scenarioId }}>
				<T.BoxGeometry args={[0.26, 0.24, 0.26]} />
				<T.MeshStandardMaterial color="#B57F47" emissive="#5E4020" emissiveIntensity={0.55} />
			</T.Mesh>
			<T.Mesh position={[0, 0.7, -0.05]} userData={{ scenarioId: node.scenarioId }}>
				<T.SphereGeometry args={[0.12, 16, 16]} />
				<T.MeshStandardMaterial
					color={stateAccent}
					emissive={stateAccent}
					emissiveIntensity={isActive ? 1.25 : 0.6}
				/>
			</T.Mesh>
		{/if}
	</T.Group>
</T.Group>
