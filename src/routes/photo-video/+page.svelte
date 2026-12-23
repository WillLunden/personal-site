<script lang="ts">
	import { tick } from 'svelte';
	import Video from '$lib/Video.svelte';
	import { photos, videos } from '$lib/media';

	const tags = [
		['all', 'Everything'],
		['physics', 'Physics'],
		['portrait', 'Portraits'],
		['music', 'Music'],
		['whisky', 'Whisky']
	];
	let tag = $state('all');
	const shown = $derived(tag === 'all' ? photos : photos.filter((p) => p.tags.includes(tag)));

	let dialog: HTMLDialogElement;
	let at = $state<number | null>(null);
	let morph = $state<string | null>(null); // the thumbnail that grows into the viewer
	let touchX = 0;

	// Run a state change as a view transition where supported, or just run it.
	async function transition(change: () => void) {
		const run = async () => {
			change();
			await tick();
		};
		if (document.startViewTransition) await document.startViewTransition(run).finished;
		else await run();
	}
	async function show(i: number) {
		morph = shown[i].id;
		await tick();
		await transition(() => {
			morph = null;
			at = i;
			dialog.showModal();
		});
	}
	async function close() {
		if (at === null) return;
		const id = shown[at].id;
		document.getElementById(id)?.scrollIntoView({ block: 'nearest' });
		await transition(() => {
			at = null;
			morph = id;
			dialog.close();
		});
		morph = null;
	}
	const step = (d: number) => {
		if (at !== null) at = (at + d + shown.length) % shown.length;
	};
	function key(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') step(1);
		if (e.key === 'ArrowLeft') step(-1);
		if (e.key === 'Escape') {
			e.preventDefault();
			close();
		}
	}
</script>

<svelte:head>
	<title>Photos and videos | Will Lunden</title>
	<meta name="description" content="Photography and video by Will Lunden" />
</svelte:head>

<div class="top">
	<h1>Photos</h1>
	<p class="lede">
		I've shot for live bands, scientific journals and product features, but mostly for fun. I primarily use
		a Canon 6D. <a href="#videos">Videos are further down.</a>
	</p>
</div>

<div class="filters" role="group" aria-label="Filter photos">
	{#each tags as [id, label]}
		<button aria-pressed={tag === id} onclick={() => transition(() => (tag = id))}>{label}</button>
	{/each}
</div>

<div class="wall">
	{#each shown as p, i (p.id)}
		<button
			id={p.id}
			style:--r={p.w / p.h}
			style:view-transition-name={morph === p.id ? 'photo' : undefined}
			onclick={() => show(i)}
			aria-label="Enlarge: {p.alt}"
		>
			<img src="/thumb/{p.id}.webp" alt="" width={p.w} height={p.h} loading={i < 8 ? 'eager' : 'lazy'} />
		</button>
	{/each}
</div>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	aria-label="Photo viewer"
	onkeydown={key}
	oncancel={(e) => {
		e.preventDefault();
		close();
	}}
	ontouchstart={(e) => (touchX = e.touches[0].clientX)}
	ontouchend={(e) => {
		const d = e.changedTouches[0].clientX - touchX;
		if (Math.abs(d) > 50) step(d < 0 ? 1 : -1);
	}}
>
	{#if at !== null}
		{@const p = shown[at]}
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<div class="stage" onclick={(e) => e.target === e.currentTarget && close()}>
			<!-- The thumbnail sits behind as a placeholder while the full file loads. -->
			{#key p.id}
				<img
					src="/small/{p.id}.jpg"
					alt={p.alt}
					width={p.w}
					height={p.h}
					style:background-image="url(/thumb/{p.id}.webp)"
					style:--r={p.w / p.h}
				/>
			{/key}
		</div>
		<div class="bar">
			<p>{p.alt}</p>
			<span>{at + 1} of {shown.length}</span>
			<button onclick={() => step(-1)}>Previous</button>
			<button onclick={() => step(1)}>Next</button>
			<button onclick={close}>Close</button>
		</div>
	{/if}
</dialog>

<section class="band" id="videos">
	<h2>Videos</h2>
	<p class="lede">Guitar playthroughs, music videos and gear demos I've produced or performed in.</p>
	<div class="grid3">
		{#each videos as v}<Video {...v} />{/each}
	</div>
</section>

<style>
	.top {
		display: grid;
		gap: 1rem 4rem;
		padding: 2.5rem var(--gutter) 1.5rem;
	}
	.filters {
		position: sticky;
		top: 3.7rem;
		z-index: 5;
		display: flex;
		overflow-x: auto;
		gap: 1.6rem;
		padding: 0.4rem var(--gutter);
		background: var(--bg);
	}
	.filters button {
		flex: none;
		min-height: 2.75rem;
		color: var(--dim);
		cursor: pointer;
	}
	.filters button:hover,
	.filters button[aria-pressed='true'] {
		color: var(--ink);
	}
	.filters button[aria-pressed='true'] {
		box-shadow: inset 0 -2px var(--ink);
	}
	/* Keeps the last row from stretching. */
	.wall::after {
		content: '';
		flex: 1000 1 0;
	}
	.wall button {
		overflow: hidden;
		background: var(--panel);
		cursor: zoom-in;
		scroll-margin: 8rem 0 1rem;
	}
	.wall img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: scale 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	.wall button:hover img {
		scale: 1.05;
	}
	.wall button:focus-visible {
		outline-offset: -4px;
	}
	dialog {
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		background: #060508;
		color: var(--ink);
	}
	dialog[open] {
		display: flex;
		flex-direction: column;
	}
	.stage {
		flex: 1;
		min-height: 0;
		display: grid;
		place-items: center;
		cursor: zoom-out;
	}
	.stage img {
		width: min(100vw, calc((100dvh - 4.5rem) * var(--r)));
		height: auto;
		background-size: cover;
		view-transition-name: photo;
		cursor: default;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0 1.4rem;
		min-height: 4.5rem;
		padding: 0 var(--gutter);
	}
	.bar p {
		flex: 1;
		line-height: 1.3;
	}
	.bar span {
		color: var(--dim);
	}
	.bar button {
		min-height: 2.75rem;
		font-weight: 600;
		cursor: pointer;
	}
	#videos {
		scroll-margin-top: 6rem;
	}
	#videos .lede {
		margin: 0.8rem 0 2rem;
	}
	:global(::view-transition-group(photo)) {
		animation-duration: 0.35s;
		animation-timing-function: cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	@media (min-width: 900px) {
		.top {
			grid-template-columns: 1fr 1.4fr;
			align-items: end;
		}
	}
	@media (max-width: 900px) {
		.filters {
			top: 3.9rem;
		}
	}
	@media (max-width: 600px) {
		.bar {
			gap: 0 1rem;
		}
		.bar span {
			display: none;
		}
	}
</style>
