<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import gsap from 'gsap';
	import { onDestroy } from 'svelte';
	import {
		BoxGeometry,
		BufferGeometry,
		EdgesGeometry,
		Float32BufferAttribute,
		type Group,
		type LineBasicMaterial,
		type MeshStandardMaterial
	} from 'three';
	import {
		getLayerTargetY,
		LAYER_META,
		SLAB_DEPTH,
		SLAB_HEIGHT,
		SLAB_WIDTH,
		type ExperienceLayerId
	} from '../motion';

	interface Props {
		id: ExperienceLayerId;
		activeLayer: ExperienceLayerId;
		expanded: boolean;
	}

	let { id, activeLayer, expanded }: Props = $props();

	const { invalidate } = useThrelte();

	const meta = $derived(LAYER_META[id]);
	const isActive = $derived(activeLayer === id);

	// Build reusable procedural geometries once per layer instance and dispose on unmount
	const slabGeometry = new BoxGeometry(SLAB_WIDTH, SLAB_HEIGHT, SLAB_DEPTH);
	const slabEdgesGeometry = new EdgesGeometry(slabGeometry);

	function buildGridGeometry(width: number, depth: number, cols: number, rows: number): BufferGeometry {
		const positions: number[] = [];
		const halfW = width / 2;
		const halfD = depth / 2;
		const y = SLAB_HEIGHT / 2 + 0.008;

		for (let i = 0; i <= cols; i++) {
			const x = -halfW + (width * i) / cols;
			positions.push(x, y, -halfD, x, y, halfD);
		}
		for (let j = 0; j <= rows; j++) {
			const z = -halfD + (depth * j) / rows;
			positions.push(-halfW, y, z, halfW, y, z);
		}

		const geo = new BufferGeometry();
		geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
		return geo;
	}

	function buildTraceGeometry(): BufferGeometry {
		const y = SLAB_HEIGHT / 2 + 0.025;
		const pts =
			id === 'platform'
				? [
						-1.15, y, -0.62, -0.35, y, -0.62,
						-0.35, y, -0.62, 0, y, 0,
						-0.82, y, 0.68, 0, y, 0,
						0, y, 0, 1.12, y, 0.35,
						0.62, y, -0.58, 1.12, y, 0.35
					]
				: id === 'security'
					? [
							-1.15, y, -0.62, 0, y, 0,
							0, y, 0, 1.12, y, 0.35,
							-0.82, y, 0.68, 0, y, 0
						]
					: [
							-1.15, y, -0.62, -0.45, y, -0.2,
							-0.45, y, -0.2, 0.0, y, 0.0,
							0.0, y, 0.0, 0.58, y, -0.36,
							0.0, y, 0.0, 1.12, y, 0.35,
							-0.82, y, 0.68, 0.25, y, 0.68,
							0.25, y, 0.68, 1.12, y, 0.35
						];
		const geo = new BufferGeometry();
		geo.setAttribute('position', new Float32BufferAttribute(pts, 3));
		return geo;
	}

	const gridGeometry = buildGridGeometry(SLAB_WIDTH - 0.28, SLAB_DEPTH - 0.28, 7, 5);
	const traceGeometry = buildTraceGeometry();

	// Platform telemetry node positions
	const platformNodes: Array<[number, number, number]> = [
		[-1.15, SLAB_HEIGHT / 2 + 0.09, -0.62],
		[-0.35, SLAB_HEIGHT / 2 + 0.09, -0.62],
		[-0.82, SLAB_HEIGHT / 2 + 0.09, 0.68],
		[0.0, SLAB_HEIGHT / 2 + 0.11, 0.0],
		[0.62, SLAB_HEIGHT / 2 + 0.09, -0.58],
		[1.12, SLAB_HEIGHT / 2 + 0.09, 0.35]
	];

	// Workflow copper output tiles
	const workflowTiles: Array<[number, number, number]> = [
		[-0.45, SLAB_HEIGHT / 2 + 0.07, -0.2],
		[0.58, SLAB_HEIGHT / 2 + 0.07, -0.36],
		[0.25, SLAB_HEIGHT / 2 + 0.07, 0.68]
	];

	let groupRef = $state<Group | undefined>(undefined);
	let securityRingRef = $state<Group | undefined>(undefined);
	let slabMaterialRef = $state<MeshStandardMaterial | undefined>(undefined);
	let edgeMaterialRef = $state<LineBasicMaterial | undefined>(undefined);
	let gridMaterialRef = $state<LineBasicMaterial | undefined>(undefined);

	const ctx = gsap.context(() => {});

	$effect(() => {
		const group = groupRef;
		const slabMat = slabMaterialRef;
		const edgeMat = edgeMaterialRef;
		const gridMat = gridMaterialRef;
		const ringGroup = securityRingRef;
		const targetY = getLayerTargetY(id, expanded, activeLayer);
		const active = activeLayer === id;
		const targetScale = active ? 1.03 : 0.985;
		const targetOpacity = active ? 0.82 : 0.44;
		const targetEmissiveIntensity = active ? 0.52 : 0.16;
		const targetEdgeOpacity = active ? 0.96 : 0.38;
		const targetGridOpacity = active ? 0.34 : 0.14;

		if (!group) return;

		ctx.add(() => {
			gsap.killTweensOf(group.position);
			gsap.killTweensOf(group.scale);

			gsap.to(group.position, {
				y: targetY,
				duration: 0.78,
				ease: 'power3.out',
				onUpdate: () => invalidate()
			});

			gsap.to(group.scale, {
				x: targetScale,
				y: 1,
				z: targetScale,
				duration: 0.65,
				ease: 'power3.out',
				onUpdate: () => invalidate()
			});

			if (slabMat) {
				gsap.killTweensOf(slabMat);
				gsap.to(slabMat, {
					opacity: targetOpacity,
					emissiveIntensity: targetEmissiveIntensity,
					duration: 0.55,
					ease: 'power2.out',
					onUpdate: () => invalidate()
				});
			}

			if (edgeMat) {
				gsap.killTweensOf(edgeMat);
				gsap.to(edgeMat, {
					opacity: targetEdgeOpacity,
					duration: 0.5,
					ease: 'power2.out',
					onUpdate: () => invalidate()
				});
			}

			if (gridMat) {
				gsap.killTweensOf(gridMat);
				gsap.to(gridMat, {
					opacity: targetGridOpacity,
					duration: 0.5,
					ease: 'power2.out',
					onUpdate: () => invalidate()
				});
			}

			if (ringGroup) {
				gsap.killTweensOf(ringGroup.rotation);
				gsap.to(ringGroup.rotation, {
					y: active ? Math.PI * 0.25 : 0,
					duration: 0.9,
					ease: 'power3.out',
					onUpdate: () => invalidate()
				});
			}
		});

		invalidate();
	});

	onDestroy(() => {
		ctx.revert();
		slabGeometry.dispose();
		slabEdgesGeometry.dispose();
		gridGeometry.dispose();
		traceGeometry.dispose();
	});
</script>

<T.Group
	bind:ref={groupRef}
	oncreate={(group) => {
		group.position.y = getLayerTargetY(id, expanded, activeLayer);
		invalidate();
	}}
>
	<!-- Primary translucent architectural slab -->
	<T.Mesh geometry={slabGeometry}>
		<T.MeshStandardMaterial
			bind:ref={slabMaterialRef}
			color={meta.slabHex}
			emissive={meta.emissiveHex}
			emissiveIntensity={isActive ? 0.52 : 0.16}
			transparent
			opacity={isActive ? 0.82 : 0.44}
			roughness={0.35}
			metalness={0.25}
			depthWrite={false}
		/>
	</T.Mesh>

	<!-- Crisp perimeter edge wireframe -->
	<T.LineSegments geometry={slabEdgesGeometry}>
		<T.LineBasicMaterial
			bind:ref={edgeMaterialRef}
			color={meta.edgeHex}
			transparent
			opacity={isActive ? 0.96 : 0.38}
		/>
	</T.LineSegments>

	<!-- Subtle top-surface engineering grid -->
	<T.LineSegments geometry={gridGeometry}>
		<T.LineBasicMaterial
			bind:ref={gridMaterialRef}
			color={meta.accentHex}
			transparent
			opacity={isActive ? 0.34 : 0.14}
		/>
	</T.LineSegments>

	<!-- Internal signal trace lines -->
	<T.LineSegments geometry={traceGeometry}>
		<T.LineBasicMaterial
			color={meta.accentHex}
			transparent
			opacity={isActive ? 0.72 : 0.26}
		/>
	</T.LineSegments>

	{#if id === 'platform'}
		<!-- Glowing mint telemetry & service nodes -->
		{#each platformNodes as pos, idx (idx)}
			<T.Mesh position={pos}>
				<T.SphereGeometry args={[idx === 3 ? 0.12 : 0.085, 20, 20]} />
				<T.MeshStandardMaterial
					color="#8ce1bc"
					emissive="#8ce1bc"
					emissiveIntensity={isActive ? 1.15 : 0.45}
					roughness={0.2}
					metalness={0.1}
				/>
			</T.Mesh>
		{/each}

		<!-- Subtle buffer / time-series pillars -->
		<T.Mesh position={[-0.4, SLAB_HEIGHT / 2 + 0.14, 0.35]}>
			<T.BoxGeometry args={[0.32, 0.28, 0.22]} />
			<T.MeshStandardMaterial
				color="#00685b"
				emissive="#00685b"
				emissiveIntensity={isActive ? 0.6 : 0.2}
				roughness={0.4}
				metalness={0.3}
				transparent
				opacity={isActive ? 0.9 : 0.55}
			/>
		</T.Mesh>
		<T.Mesh position={[0.45, SLAB_HEIGHT / 2 + 0.18, 0.38]}>
			<T.BoxGeometry args={[0.26, 0.36, 0.26]} />
			<T.MeshStandardMaterial
				color="#1e6f61"
				emissive="#8ce1bc"
				emissiveIntensity={isActive ? 0.35 : 0.1}
				roughness={0.35}
				metalness={0.35}
				transparent
				opacity={isActive ? 0.9 : 0.5}
			/>
		</T.Mesh>
	{:else if id === 'security'}
		<!-- Concentric security boundary ring -->
		<T.Group bind:ref={securityRingRef} position={[0, SLAB_HEIGHT / 2 + 0.06, 0]}>
			<T.Mesh rotation={[-Math.PI / 2, 0, 0]}>
				<T.TorusGeometry args={[0.92, 0.022, 12, 64]} />
				<T.MeshStandardMaterial
					color="#8ce1bc"
					emissive="#8ce1bc"
					emissiveIntensity={isActive ? 1.1 : 0.38}
					transparent
					opacity={isActive ? 0.95 : 0.45}
				/>
			</T.Mesh>

			<T.Mesh rotation={[-Math.PI / 2, 0, Math.PI * 0.2]}>
				<T.TorusGeometry args={[1.18, 0.015, 10, 48, Math.PI * 1.45]} />
				<T.MeshStandardMaterial
					color="#00a691"
					emissive="#00a691"
					emissiveIntensity={isActive ? 0.85 : 0.28}
					transparent
					opacity={isActive ? 0.85 : 0.35}
				/>
			</T.Mesh>

			<!-- Four cardinal gate markers on the boundary ring -->
			{#each [[0.92, 0, 0], [-0.92, 0, 0], [0, 0, 0.92], [0, 0, -0.92]] as gatePos, idx (idx)}
				<T.Mesh position={gatePos as [number, number, number]}>
					<T.OctahedronGeometry args={[0.075, 0]} />
					<T.MeshStandardMaterial
						color="#8ce1bc"
						emissive="#8ce1bc"
						emissiveIntensity={isActive ? 1.2 : 0.4}
					/>
				</T.Mesh>
			{/each}
		</T.Group>

		<!-- Central security gate core -->
		<T.Mesh position={[0, SLAB_HEIGHT / 2 + 0.22, 0]} rotation={[0, Math.PI / 4, 0]}>
			<T.OctahedronGeometry args={[0.2, 0]} />
			<T.MeshStandardMaterial
				color="#8ce1bc"
				emissive="#00a691"
				emissiveIntensity={isActive ? 0.95 : 0.35}
				roughness={0.22}
				metalness={0.5}
				transparent
				opacity={isActive ? 0.92 : 0.55}
			/>
		</T.Mesh>
	{:else}
		<!-- Workflow layer: copper human-centered output accents -->
		{#each workflowTiles as pos, idx (idx)}
			<T.Mesh position={pos}>
				<T.BoxGeometry args={[0.42, 0.08, 0.3]} />
				<T.MeshStandardMaterial
					color="#cd955c"
					emissive="#cd955c"
					emissiveIntensity={isActive ? 0.48 : 0.16}
					roughness={0.32}
					metalness={0.4}
					transparent
					opacity={isActive ? 0.94 : 0.55}
				/>
			</T.Mesh>
		{/each}

		<!-- Primary workflow completion output beacon -->
		<T.Mesh position={[1.12, SLAB_HEIGHT / 2 + 0.18, 0.35]}>
			<T.CylinderGeometry args={[0.14, 0.18, 0.28, 24]} />
			<T.MeshStandardMaterial
				color="#e0a96e"
				emissive="#cd955c"
				emissiveIntensity={isActive ? 1.0 : 0.35}
				roughness={0.24}
				metalness={0.45}
			/>
		</T.Mesh>

		<!-- Output halo ring -->
		<T.Mesh position={[1.12, SLAB_HEIGHT / 2 + 0.03, 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
			<T.TorusGeometry args={[0.3, 0.016, 10, 36]} />
			<T.MeshStandardMaterial
				color="#cd955c"
				emissive="#cd955c"
				emissiveIntensity={isActive ? 1.0 : 0.32}
				transparent
				opacity={isActive ? 0.88 : 0.35}
			/>
		</T.Mesh>

		<!-- Intake anchor dot -->
		<T.Mesh position={[-1.15, SLAB_HEIGHT / 2 + 0.09, -0.62]}>
			<T.SphereGeometry args={[0.085, 20, 20]} />
			<T.MeshStandardMaterial
				color="#8ce1bc"
				emissive="#8ce1bc"
				emissiveIntensity={isActive ? 0.9 : 0.35}
			/>
		</T.Mesh>
	{/if}
</T.Group>
