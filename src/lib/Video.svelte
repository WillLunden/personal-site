<script lang="ts">
	let { id, title }: { id: string; title: string } = $props();
	let playing = $state(false);
</script>

<figure>
	{#if playing}
		<iframe
			src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1"
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			allowfullscreen
		></iframe>
	{:else}
		<button onclick={() => (playing = true)} aria-label="Play {title}">
			<img src="https://i.ytimg.com/vi/{id}/hqdefault.jpg" alt="" loading="lazy" />
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
		</button>
	{/if}
	<figcaption>{title}</figcaption>
</figure>

<style>
	button,
	iframe {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		border: 0;
		border-radius: 6px;
		overflow: hidden;
		background: var(--panel);
		cursor: pointer;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: scale 0.4s;
	}
	button:hover img {
		scale: 1.04;
	}
	svg {
		position: absolute;
		left: 1rem;
		bottom: 1rem;
		width: 3rem;
		padding: 0.7rem;
		border-radius: 50%;
		background: var(--ink);
		fill: var(--bg);
	}
	figcaption {
		margin-top: 0.7rem;
	}
</style>
