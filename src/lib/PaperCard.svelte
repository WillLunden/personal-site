<script lang="ts">
	import Sim from './Sim.svelte';
	import { atoms, type papers } from './papers';
	let { paper, lead = false, heading = 'h2' }: { paper: (typeof papers)[0]; lead?: boolean; heading?: 'h2' | 'h3' } = $props();
</script>

<article class:lead style:--c={atoms[paper.atom].color}>
	<div class="sim"><Sim kind={paper.sim} color={atoms[paper.atom].color} /></div>
	<div class="text">
		<p class="where"><strong>{paper.journal}</strong> {paper.ref}, {paper.year}</p>
		<svelte:element this={heading} class="title">
			<a href={paper.url} target="_blank" rel="noopener">{paper.title}</a>
		</svelte:element>
		<p>{paper.blurb}</p>
		<p class="authors">
			{#each paper.authors as a, i}{#if a.includes('Lunden')}<b>{a}</b>{:else}{a}{/if}{i < paper.authors.length - 1 ? ', ' : ''}{/each}
		</p>
	</div>
</article>

<style>
	article {
		position: relative;
		display: flex;
		flex-direction: column;
		background: var(--panel);
		border-radius: 6px;
		overflow: hidden;
		transition: background 0.2s;
	}
	article:hover {
		background: color-mix(in oklab, var(--c) 13%, var(--panel));
	}
	.sim {
		height: 210px;
		background: color-mix(in oklab, var(--c) 9%, var(--bg));
	}
	.text {
		padding: 1.4rem 1.5rem 1.6rem;
		display: grid;
		gap: 0.7rem;
	}
	.where {
		color: color-mix(in oklab, var(--c) 72%, white);
		font-size: 0.95rem;
	}
	.title {
		font-size: 1.3rem;
		line-height: 1.22;
	}
	.title a {
		text-decoration: none;
	}
	.title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	article:focus-within {
		outline: 2px solid var(--c);
		outline-offset: 3px;
	}
	.title a:focus-visible {
		outline: none;
	}
	.authors {
		color: var(--dim);
		font-size: 0.875rem;
		line-height: 1.5;
	}
	.authors b {
		color: var(--ink);
		font-weight: 600;
	}
	@media (min-width: 800px) {
		.lead {
			display: grid;
			grid-template-columns: 1.25fr 1fr;
			grid-column: 1 / -1;
		}
		.lead .sim {
			height: auto;
			min-height: 400px;
		}
		.lead .text {
			padding: 2.5rem;
			align-content: center;
		}
		.lead .title {
			font-size: 2.5rem;
			line-height: 1.05;
		}
	}
</style>
