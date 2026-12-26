<script lang="ts">
	import { T } from '@threlte/core';
</script>

<!-- Clean low-cost architectural lighting rig (no shadow maps) -->
<T.AmbientLight intensity={0.62} color="#dcebe4" />
<T.HemisphereLight args={['#a9f0d1', '#0f211e', 0.85]} />
<T.DirectionalLight position={[6.5, 9.2, 5.5]} intensity={1.75} color="#eef8f3" />
<T.DirectionalLight position={[-6.0, 3.5, -5.0]} intensity={0.8} color="#2f9f8f" />
<T.PointLight position={[3.2, 2.4, 2.2]} intensity={3.2} distance={10} decay={2} color="#cd955c" />
<T.PointLight position={[-2.6, -1.6, 2.0]} intensity={2.4} distance={9} decay={2} color="#8ce1bc" />
