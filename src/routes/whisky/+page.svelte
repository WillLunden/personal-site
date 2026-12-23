<script lang="ts">
	import { photos } from '$lib/media';
	const shots = photos.filter((p) => p.tags.includes('whisky')).slice(0, 9);
</script>

<svelte:head>
	<title>Whisky | Will Lunden</title>
	<meta name="description" content="Whisky photography by Will Lunden, with notes to come" />
</svelte:head>

<div class="band">
	<h1>Whisky</h1>
	<p class="lede mt-5">
		This section is still under construction. Until then, here are some bottles, stills and warehouses.
		<a href="/photo-video">See the full gallery.</a>
	</p>
</div>
<div class="wall">
	{#each shots as p}
		<img src="/thumb/{p.id}.webp" alt={p.alt} width={p.w} height={p.h} style:--r={p.w / p.h} loading="lazy" />
	{/each}
</div>
