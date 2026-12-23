<script lang="ts">
	let { data } = $props();
	// data.post contains { slug, title, date, content }
</script>

<svelte:head><title>{data.post.title} | Will Lunden</title></svelte:head>

<article class="band">
	<h1>{data.post.title}</h1>
	<p class="lede mt-4">{data.post.date}</p>
	<div class="mt-8 max-w-2xl space-y-4">
		{@html data.post.content}
	</div>
</article>
