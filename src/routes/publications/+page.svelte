<script lang="ts">
	import Strings from '$lib/Strings.svelte';
	import PaperCard from '$lib/PaperCard.svelte';
	import { atoms, papers, patents } from '$lib/papers';
	let lit = $state<string | null>(null);
	const shown = $derived(papers.filter((p) => !lit || p.atom === lit));
</script>

<svelte:head>
	<title>Papers and patents | Will Lunden</title>
	<meta name="description" content="Publications, conference proceedings, and patents of Will Lunden" />
</svelte:head>

<div class="top">
	<h1>Papers</h1>
	<p class="lede">
		{papers.length} papers on quantum gases, atomic clocks and ultrafast lasers. Each atom responds to its own
		colors of light, so the papers are colored to match. Pick an atom to see its work.
	</p>
</div>
<div class="spectrum"><Strings {lit} /></div>
<div class="filters" role="group" aria-label="Filter papers by atom">
	<button aria-pressed={!lit} onclick={() => (lit = null)}><b>Everything</b><span>{papers.length} papers</span></button>
	{#each Object.entries(atoms) as [key, a]}
		<button style:--c={a.color} aria-pressed={lit === key} onclick={() => (lit = lit === key ? null : key)}>
			<b>{a.name}</b><span>{a.note}</span>
		</button>
	{/each}
</div>

<section class="band papers">
	{#each shown as paper, i (paper.url)}<PaperCard {paper} lead={i === 0} />{/each}
</section>

<section class="band patents">
	<h2>Patents</h2>
	<ul>
		{#each patents as p}<li><span>{p.title}</span><span class="status">{p.status}, 2023</span></li>{/each}
	</ul>
</section>

<style>
	.top {
		display: grid;
		gap: 1rem 4rem;
		padding: 2.5rem var(--gutter);
	}
	.spectrum {
		height: clamp(11rem, 30vh, 20rem);
	}
	.filters {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
		gap: 2px;
		padding: 0 var(--gutter);
	}
	.filters button {
		--c: var(--ink);
		padding: 0.9rem 1rem;
		text-align: left;
		background: var(--panel);
		cursor: pointer;
		transition: background 0.2s;
	}
	.filters b {
		display: block;
		font-weight: 600;
		color: color-mix(in oklab, var(--c) 80%, white);
	}
	.filters span {
		font-size: 0.9rem;
		color: var(--dim);
	}
	.filters button:hover {
		background: color-mix(in oklab, var(--c) 18%, var(--panel));
	}
	.filters button[aria-pressed='true'] {
		background: var(--c);
	}
	.filters button[aria-pressed='true'] :is(b, span) {
		color: #0d0c10;
	}
	.papers {
		display: grid;
		gap: 1.25rem;
		padding-top: 1.25rem;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
	}
	.patents {
		display: grid;
		gap: 1.5rem 4rem;
		background: var(--panel);
	}
	li {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 2rem;
		padding: 0.9rem 0;
		border-bottom: 1px solid #ffffff1f;
	}
	.status {
		color: var(--dim);
	}
	@media (min-width: 900px) {
		.top {
			grid-template-columns: 1fr 1.4fr;
			align-items: end;
		}
		.patents {
			grid-template-columns: 1fr 2fr;
		}
	}
</style>
