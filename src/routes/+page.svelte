<script lang="ts">
	import Strings from '$lib/Strings.svelte';
	import Sim from '$lib/Sim.svelte';
	import PaperCard from '$lib/PaperCard.svelte';
	import { papers } from '$lib/papers';
	import { photos } from '$lib/media';
</script>

<svelte:head>
	<title>Will Lunden</title>
	<meta
		name="description"
		content="Will Lunden, PhD: physicist, software and machine learning developer, guitarist and photographer."
	/>
</svelte:head>

<div class="hero">
	<div class="strings"><Strings /></div>
	<div class="intro">
		<h1>Will Lunden, PhD</h1>
		<div>
			<p class="lede">
				I'm a technical professional with over 15 years in physics research, machine learning and software development. I'm
				also a musician, frequent traveler, whisky collector and hobbyist photographer.
			</p>
			<p class="hint">
				The lines above are the laser colors from some of my papers on atoms and clocks.
			</p>
			<a class="button" href="/about-me">More about me</a>
		</div>
	</div>
</div>

<section class="band">
	<div class="head">
		<h2>Some science I've worked on</h2>
	</div>
	<div class="cards">
		{#each papers.slice(0, 3) as paper}<PaperCard {paper} heading="h3" />{/each}
		<a class="more" href="/publications">
			<span class="big">See more</span>
			<span>All {papers.length} papers →</span>
		</a>
	</div>
</section>

<section class="shred">
	<div class="wave"><Sim kind="string" color="#0d0c10" /></div>
	<div class="copy">
		<h2>Physics of Shred</h2>
		<p>
			Interactive simulations of how electric guitars work, from vibrating strings and pickups to fret
			placement, amplifiers and tonewoods. It grew out of nearly a decade of guest lectures for MIT's
			Heavy Metal 101 course.
		</p>
		<a class="button dark" href="https://www.physicsofshred.com" target="_blank" rel="noopener">
			Visit physicsofshred.com ↗
		</a>
	</div>
</section>

<section class="photos">
	<div class="head">
		<h2>Photography</h2>
		<a href="/photo-video">All photos and videos</a>
	</div>
	<div class="wall">
		{#each photos.slice(0, 8) as p}
			<img src="/thumb/{p.id}.webp" alt={p.alt} width={p.w} height={p.h} style:--r={p.w / p.h} loading="lazy" />
		{/each}
	</div>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		min-height: calc(100svh - 4rem);
	}
	.strings {
		position: relative;
		flex: 1;
		min-height: 18rem;
	}
	.strings > :global(canvas) {
		position: absolute;
		inset: 0;
	}
	.intro {
		display: grid;
		gap: 1.5rem 4rem;
		padding: 2.5rem var(--gutter) 3rem;
	}
	.intro .lede {
		color: var(--ink);
	}
	.hint {
		max-width: 42rem;
		margin: 1rem 0 1.6rem;
		color: var(--dim);
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 2rem;
		margin-bottom: 1.8rem;
	}
	.cards {
		display: grid;
		gap: 1.25rem;
	}
	.more {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.6rem;
		min-height: 12rem;
		padding: 1.6rem 1.5rem;
		border-radius: 6px;
		background: var(--ink);
		color: var(--bg);
		font-weight: 600;
		transition: background 0.2s;
	}
	.more:hover {
		background: white;
	}
	.big {
		font-size: clamp(2.2rem, 2.8vw, 3.2rem);
		font-stretch: 118%;
		letter-spacing: -0.015em;
		line-height: 1;
	}
	@media (min-width: 700px) {
		.cards {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 1200px) {
		.cards {
			grid-template-columns: repeat(4, 1fr);
		}
	}
	.photos {
		padding-top: clamp(2.5rem, 6vw, 5.5rem);
	}
	.photos .head {
		padding: 0 var(--gutter);
	}
	.shred {
		display: grid;
		background: #ff7a35;
		color: #0d0c10;
	}
	.wave {
		position: relative;
		height: 16rem;
	}
	.wave > :global(canvas) {
		position: absolute;
		inset: 0;
	}
	.copy {
		display: grid;
		gap: 1.2rem;
		justify-items: start;
		padding: 2.5rem var(--gutter) 3rem;
	}
	.copy p {
		max-width: 36rem;
	}
	.dark {
		background: #0d0c10;
		color: #f3f0ea;
	}
	.dark:hover {
		background: #000;
	}
	@media (min-width: 900px) {
		.intro {
			grid-template-columns: 1fr 1fr;
		}
		.shred {
			grid-template-columns: 1.2fr 1fr;
		}
		.wave {
			height: auto;
			min-height: 26rem;
		}
		.copy {
			align-content: center;
		}
	}
</style>
