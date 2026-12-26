<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { onDestroy, onMount } from 'svelte';
	import {
		BufferGeometry,
		CylinderGeometry,
		EdgesGeometry,
		Float32BufferAttribute,
		Raycaster,
		Vector2,
		type Group,
		type LineBasicMaterial,
		type Mesh,
		type MeshBasicMaterial,
		type MeshStandardMaterial,
		type Object3D,
		type PointLight
	} from 'three';
	import {
		createLabMotionScope,
		LAB_SCENE_DURATION,
		LAB_SCENE_EASE,
		tweenLabFromTo,
		tweenLabTarget
	} from '../../adapters/lab-scene-motion';
	import type { LabScenarioId, SimulationStatus } from '../../entities/simulation';
	import { LAB_GATE_SPEC, LAB_SCENARIO_IDS, LAB_TOPOLOGY_NODES } from '../../entities/topology';
	import LabCameraRig from './LabCameraRig.svelte';
	import LabSignalPaths from './LabSignalPaths.svelte';
	import LabSystemNode from './LabSystemNode.svelte';

	interface Props {
		scenarioId: LabScenarioId;
		status: SimulationStatus;
		activeStageIndex: number;
		pointerOffset: { readonly x: number; readonly y: number };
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

	const { renderer, camera, invalidate, size } = useThrelte();
	const motion = createLabMotionScope();

	// Subtle Dark Forest architectural ground grid
	const gridGeo = new BufferGeometry();
	const gridPoints: number[] = [];
	const halfExtent = 8.5;
	const step = 1.25;
	for (let p = -halfExtent; p <= halfExtent; p += step) {
		gridPoints.push(p, -0.34, -halfExtent, p, -0.34, halfExtent);
		gridPoints.push(-halfExtent, -0.34, p, halfExtent, -0.34, p);
	}
	gridGeo.setAttribute('position', new Float32BufferAttribute(gridPoints, 3));

	// Central Security & Validation Gate geometries
	const gateBaseGeo = new CylinderGeometry(0.95, 1.12, 0.36, 6);
	const gateBaseEdgesGeo = new EdgesGeometry(gateBaseGeo);

	let gateRingRef = $state<Mesh | undefined>(undefined);
	let gateOuterRingRef = $state<Mesh | undefined>(undefined);
	let gatePrismRef = $state<Mesh | undefined>(undefined);
	let gatePulseRingRef = $state<Mesh | undefined>(undefined);
	let gatePulseMatRef = $state<MeshBasicMaterial | undefined>(undefined);
	let gatePrismMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let gateRingMatRef = $state<MeshStandardMaterial | undefined>(undefined);
	let gateEdgeMatRef = $state<LineBasicMaterial | undefined>(undefined);
	let gateLightRef = $state<PointLight | undefined>(undefined);
	let barrierMatRef = $state<MeshStandardMaterial | undefined>(undefined);

	const hitGroups: Partial<Record<LabScenarioId, Group>> = {};
	const raycaster = new Raycaster();
	const ndc = new Vector2();

	const gateColors = $derived.by(() => {
		if (status === 'blocked') {
			return { core: '#F87171', emissive: '#DC2626', ring: '#CD955C', light: '#F87171' };
		}
		if (status === 'passed') {
			return { core: '#8CE1BC', emissive: '#00A691', ring: '#8CE1BC', light: '#8CE1BC' };
		}
		if (status === 'running') {
			return { core: '#8CE1BC', emissive: '#008A78', ring: '#35B49F', light: '#8CE1BC' };
		}
		return { core: '#59B997', emissive: '#00685B', ring: '#35B49F', light: '#35B49F' };
	});

	function registerHitGroup(id: LabScenarioId, group: Group | undefined) {
		if (group) {
			hitGroups[id] = group;
		} else {
			delete hitGroups[id];
		}
	}

	function resolveScenarioIdFromObject(obj: Object3D | null): LabScenarioId | null {
		let current: Object3D | null = obj;
		while (current) {
			const candidate = current.userData?.scenarioId;
			if (
				typeof candidate === 'string' &&
				(LAB_SCENARIO_IDS as readonly string[]).includes(candidate)
			) {
				return candidate as LabScenarioId;
			}
			current = current.parent;
		}
		return null;
	}

	$effect(() => {
		void scenarioId;
		void status;
		void activeStageIndex;
		void pointerOffset.x;
		void pointerOffset.y;
		void size.current.width;
		void size.current.height;
		invalidate();
	});

	$effect(() => {
		const currentStatus = status;
		const stageIdx = activeStageIndex;

		motion.add(() => {
			if (gatePrismRef) {
				tweenLabTarget(
					gatePrismRef.rotation,
					{
						y:
							currentStatus === 'running'
								? (Math.max(0, stageIdx) + 1) * Math.PI * 0.45
								: currentStatus === 'passed'
									? Math.PI * 2
									: currentStatus === 'blocked'
										? Math.PI * 0.25
										: 0,
						duration: LAB_SCENE_DURATION.signal + 0.16,
						ease: LAB_SCENE_EASE.camera
					},
					invalidate
				);
				tweenLabTarget(
					gatePrismRef.scale,
					{
						x: currentStatus === 'blocked' ? 1.2 : currentStatus === 'passed' ? 1.15 : 1,
						y: currentStatus === 'blocked' ? 1.2 : currentStatus === 'passed' ? 1.15 : 1,
						z: currentStatus === 'blocked' ? 1.2 : currentStatus === 'passed' ? 1.15 : 1,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.camera
					},
					invalidate
				);
			}

			if (gatePrismMatRef) {
				tweenLabTarget(
					gatePrismMatRef,
					{
						emissiveIntensity:
							currentStatus === 'blocked'
								? 1.95
								: currentStatus === 'passed'
									? 1.65
									: currentStatus === 'running'
										? 1.35
										: 0.6,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (gateRingMatRef) {
				tweenLabTarget(
					gateRingMatRef,
					{
						emissiveIntensity:
							currentStatus === 'blocked'
								? 1.7
								: currentStatus === 'passed'
									? 1.5
									: currentStatus === 'running'
										? 1.2
										: 0.55,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (gateEdgeMatRef) {
				tweenLabTarget(
					gateEdgeMatRef,
					{
						opacity: currentStatus === 'idle' ? 0.55 : 1,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (gateLightRef) {
				tweenLabTarget(
					gateLightRef,
					{
						intensity:
							currentStatus === 'blocked'
								? 6.5
								: currentStatus === 'passed'
									? 5.5
									: currentStatus === 'running'
										? 4.4
										: 2.2,
						duration: LAB_SCENE_DURATION.material,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (barrierMatRef) {
				tweenLabTarget(
					barrierMatRef,
					{
						opacity: currentStatus === 'blocked' ? 0.52 : 0,
						duration: 0.3,
						ease: LAB_SCENE_EASE.node
					},
					invalidate
				);
			}

			if (gateOuterRingRef) {
				tweenLabTarget(
					gateOuterRingRef.rotation,
					{
						z:
							currentStatus === 'running'
								? (Math.max(0, stageIdx) + 1) * 0.85
								: currentStatus === 'passed'
									? Math.PI * 1.5
									: 0,
						duration: LAB_SCENE_DURATION.signal + 0.25,
						ease: LAB_SCENE_EASE.camera
					},
					invalidate
				);
			}

			if (gateRingRef && currentStatus === 'running') {
				tweenLabTarget(
					gateRingRef.rotation,
					{
						y: (Math.max(0, stageIdx) + 1) * 0.65,
						duration: LAB_SCENE_DURATION.signal,
						ease: LAB_SCENE_EASE.signal
					},
					invalidate
				);
			}

			if (
				gatePulseRingRef &&
				gatePulseMatRef &&
				(currentStatus === 'passed' ||
					currentStatus === 'blocked' ||
					(currentStatus === 'running' && stageIdx === 2))
			) {
				tweenLabFromTo(
					gatePulseRingRef.scale,
					{ x: 0.72, y: 0.72, z: 0.72 },
					{
						x: currentStatus === 'blocked' ? 2.65 : 2.45,
						y: currentStatus === 'blocked' ? 2.65 : 2.45,
						z: currentStatus === 'blocked' ? 2.65 : 2.45,
						duration: LAB_SCENE_DURATION.pulseRing,
						ease: LAB_SCENE_EASE.pulse
					},
					invalidate
				);
				tweenLabFromTo(
					gatePulseMatRef,
					{ opacity: 0.92 },
					{
						opacity: 0,
						duration: LAB_SCENE_DURATION.pulseRing,
						ease: LAB_SCENE_EASE.pulse
					},
					invalidate
				);
			}
		});

		invalidate();
	});

	onMount(() => {
		const canvasEl = renderer.domElement;

		const handleContextLost = (event: Event) => {
			event.preventDefault();
			onContextLost?.();
		};

		const handlePointerDown = (event: PointerEvent) => {
			if (!onSelectScenario) return;
			const rect = canvasEl.getBoundingClientRect();
			if (rect.width <= 0 || rect.height <= 0) return;

			ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
			ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(ndc, camera.current);
			const targets = Object.values(hitGroups).filter((group): group is Group => Boolean(group));
			const intersections = raycaster.intersectObjects(targets, true);
			if (intersections.length === 0) return;

			const clickedId = resolveScenarioIdFromObject(intersections[0].object);
			if (clickedId) {
				onSelectScenario(clickedId);
			}
		};

		canvasEl.addEventListener('webglcontextlost', handleContextLost, { passive: false });
		canvasEl.addEventListener('pointerdown', handlePointerDown);
		invalidate();

		const rafId = requestAnimationFrame(() => {
			onReady?.();
		});

		return () => {
			cancelAnimationFrame(rafId);
			canvasEl.removeEventListener('webglcontextlost', handleContextLost);
			canvasEl.removeEventListener('pointerdown', handlePointerDown);
		};
	});

	onDestroy(() => {
		motion.revert();
		gridGeo.dispose();
		gateBaseGeo.dispose();
		gateBaseEdgesGeo.dispose();
		for (const key of Object.keys(hitGroups) as LabScenarioId[]) {
			delete hitGroups[key];
		}
	});
</script>

<!-- Dark Forest architectural lighting (no shadow maps for consistent mobile FPS) -->
<T.AmbientLight intensity={0.6} color="#dcebe4" />
<T.HemisphereLight args={['#a9f0d1', '#0f211e', 0.85]} />
<T.DirectionalLight position={[6, 10, 7]} intensity={1.65} color="#eef8f3" />
<T.DirectionalLight position={[-6, 4, -5]} intensity={0.8} color="#2f9f8f" />
<T.PointLight
	bind:ref={gateLightRef}
	position={[LAB_GATE_SPEC.position3D[0], 1.85, LAB_GATE_SPEC.position3D[2] + 0.5]}
	intensity={2.2}
	distance={11}
	decay={2}
	color={gateColors.light}
/>
<T.PointLight position={[4.2, 2.8, 1.8]} intensity={2.6} distance={13} decay={2} color="#cd955c" />

<LabCameraRig {scenarioId} {status} {pointerOffset} />

<!-- Ground coordinate grid -->
<T.LineSegments geometry={gridGeo}>
	<T.LineBasicMaterial color="#8ce1bc" transparent opacity={0.075} />
</T.LineSegments>

<!-- Signal curves & live status packets -->
<LabSignalPaths {scenarioId} {status} {activeStageIndex} />

<!-- Central Security & Validation Gate node -->
<T.Group
	position={[LAB_GATE_SPEC.position3D[0], LAB_GATE_SPEC.position3D[1], LAB_GATE_SPEC.position3D[2]]}
>
	<T.Mesh geometry={gateBaseGeo} rotation={[0, Math.PI / 6, 0]}>
		<T.MeshStandardMaterial
			color={status === 'blocked' ? '#2A1818' : '#13322D'}
			emissive={status === 'blocked' ? '#7F1D1D' : '#00685B'}
			emissiveIntensity={status === 'blocked' ? 0.85 : status === 'passed' ? 0.7 : 0.25}
			roughness={0.38}
			metalness={0.3}
		/>
	</T.Mesh>

	<T.LineSegments geometry={gateBaseEdgesGeo} rotation={[0, Math.PI / 6, 0]}>
		<T.LineBasicMaterial
			bind:ref={gateEdgeMatRef}
			color={gateColors.ring}
			transparent
			opacity={0.55}
		/>
	</T.LineSegments>

	<!-- Central rotating security prism -->
	<T.Mesh bind:ref={gatePrismRef} position={[0, 0.72, 0]}>
		<T.OctahedronGeometry args={[0.3, 0]} />
		<T.MeshStandardMaterial
			bind:ref={gatePrismMatRef}
			color={gateColors.core}
			emissive={gateColors.emissive}
			emissiveIntensity={0.6}
			roughness={0.2}
			metalness={0.5}
		/>
	</T.Mesh>

	<!-- Horizontal gate consensus ring -->
	<T.Mesh bind:ref={gateRingRef} position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
		<T.TorusGeometry args={[0.62, 0.032, 10, 44]} />
		<T.MeshStandardMaterial
			bind:ref={gateRingMatRef}
			color={gateColors.ring}
			emissive={gateColors.ring}
			emissiveIntensity={0.55}
		/>
	</T.Mesh>

	<!-- Outer tilted verification ring -->
	<T.Mesh bind:ref={gateOuterRingRef} position={[0, 0.68, 0]} rotation={[Math.PI / 3, 0, 0]}>
		<T.TorusGeometry args={[0.84, 0.018, 8, 48]} />
		<T.MeshStandardMaterial
			color={gateColors.core}
			emissive={gateColors.emissive}
			emissiveIntensity={status === 'idle' ? 0.3 : 1.0}
			transparent
			opacity={status === 'idle' ? 0.45 : 0.9}
		/>
	</T.Mesh>

	<!-- Red/Amber containment shield dome visible only when simulation is blocked -->
	<T.Mesh position={[0, 0.68, 0]}>
		<T.CylinderGeometry args={[0.92, 0.92, 0.95, 6, 1, true]} />
		<T.MeshStandardMaterial
			bind:ref={barrierMatRef}
			color="#F87171"
			emissive="#DC2626"
			emissiveIntensity={1.2}
			transparent
			opacity={0}
			depthWrite={false}
			side={2}
		/>
	</T.Mesh>

	<!-- Gate pulse ring triggered on inspection stage, pass, or block -->
	<T.Mesh bind:ref={gatePulseRingRef} position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
		<T.RingGeometry args={[0.68, 0.85, 36]} />
		<T.MeshBasicMaterial
			bind:ref={gatePulseMatRef}
			color={gateColors.core}
			transparent
			opacity={0}
			depthWrite={false}
			side={2}
		/>
	</T.Mesh>
</T.Group>

<!-- Three clickable system islands -->
{#each LAB_TOPOLOGY_NODES as node (node.scenarioId)}
	<LabSystemNode
		{node}
		activeScenarioId={scenarioId}
		{status}
		{activeStageIndex}
		{registerHitGroup}
	/>
{/each}
