<script lang="ts">
	import Video from '$lib/Video.svelte';

	const nod = 'https://thebeastofnod.bandcamp.com/album/';
	const mimesis = 'https://mimesisprog.bandcamp.com/album/';
	const spotify = 'https://open.spotify.com/';
	const releases = [
		{ year: 2022, title: 'Trilogy', by: 'Mimesis, EP', href: mimesis + 'trilogy' },
		{ year: 2021, title: 'Multiversal', by: 'The Beast of Nod, LP, featuring Joe Satriani and Michael Angelo Batio', href: nod + 'multiversal' },
		{ year: 2020, title: 'Episode 1', by: 'Pariahblaster, single', href: 'https://pariahblaster.bandcamp.com/track/episode-1-a-wizard-departs' },
		{ year: 2019, title: 'Mimesis', by: 'Mimesis, EP', href: mimesis + 'mimesis' },
		{ year: 2018, title: 'Vampira: Disciple of Chaos', by: 'The Beast of Nod, LP', href: nod + 'vampira-disciple-of-chaos' },
		{ year: 2015, title: 'Arrival', by: 'The Beast of Nod, EP', href: nod + 'cephalopod-of-doom-2' },
		{ year: 2014, title: 'Enter the Land of Nod', by: 'The Beast of Nod, EP' }
	];
	const guest = [
		{ year: 2023, title: 'Riftwalker', by: 'Archaeologist, Elements', href: spotify + 'track/3064UeTDC0w5kHVuKzhN2s' },
		{ year: 2021, title: 'Gomorrah', by: 'The Last King, Chaos Theory', href: spotify + 'track/01NIQVCIQItZN5KZ0NSFaa' },
		{ year: 2021, title: 'Tormented Sanity', by: 'Mortem Obscuram, Eradication of the Human Endeavor', href: spotify + 'track/5a9cyYixFgs7bO3kGUvWD2' },
		{ year: 2021, title: 'A Fallen Kingdom', by: 'Mortem Obscuram, Eradication of the Human Endeavor', href: spotify + 'track/2WaYY3igdyjZZIpIlpPWfa' },
		{ year: 2019, title: 'Majesteon', by: 'Eddie Shifflet, single', href: spotify + 'album/379jEP3o7PX4kiLMdVzc6O' }
	];
	const videos = [
		{ id: 'bR1KBHGUt9Y', title: 'Mimesis: The Captain (music video)' },
		{ id: '22wQFXOskJw', title: 'Mimesis: CTRL ALT DEL, featuring Haydee Irizarry (music video)' },
		{ id: '7frXnOl8TKA', title: 'Contemporary Calamity (guitar playthrough)' },
		{ id: '1pHPo1kcxGY', title: 'The Beast of Nod: Multiversal (full album stream)' }
	];
</script>

{#snippet list(items: { year: number; title: string; by: string; href?: string }[])}
	<ul>
		{#each items as r}
			<li>
				<span class="dim">{r.year}</span>
				<h3>{#if r.href}<a href={r.href} target="_blank" rel="noopener">{r.title}</a>{:else}{r.title}{/if}</h3>
				<span class="dim">{r.by}</span>
			</li>
		{/each}
	</ul>
{/snippet}

<svelte:head>
	<title>Music | Will Lunden</title>
	<meta name="description" content="Albums, guest solos and videos by guitarist Will Lunden" />
</svelte:head>

<div class="top">
	<div class="copy">
		<h1>Music</h1>
		<p class="lede">
			I've been playing guitar for over 25 years and have written several albums of original music,
			primarily with The Beast of Nod and Mimesis. I also teach the science behind the instrument at
			<a href="https://www.physicsofshred.com" target="_blank" rel="noopener">Physics of Shred</a>.
		</p>
	</div>
	<img src="/small/IMG_9634.jpg" alt="Fractal Audio Axe-Fx III guitar processor in the dark" width="2048" height="1152" />
</div>

<section class="band">
	<h2>Releases</h2>
	{@render list(releases)}
</section>

<section class="band guest">
	<h2>Guest solos</h2>
	{@render list(guest)}
</section>

<section class="band">
	<h2>Videos</h2>
	<div class="grid3">
		{#each videos as v}<Video {...v} />{/each}
	</div>
</section>

<style>
	.top {
		display: grid;
		background: #000;
	}
	.top img {
		width: 100%;
		height: 100%;
		max-height: 38rem;
		object-fit: cover;
	}
	.copy {
		display: grid;
		gap: 1.2rem;
		align-content: center;
		padding: 2.5rem var(--gutter);
	}
	h2 {
		margin-bottom: 1.5rem;
	}
	.guest {
		background: var(--panel);
	}
	li {
		display: grid;
		gap: 0.1rem 2rem;
		padding: 1.1rem 0;
		border-bottom: 1px solid #ffffff1f;
	}
	h3 {
		font-size: clamp(1.3rem, 2.6vw, 2rem);
	}
	.dim {
		color: var(--dim);
	}
	@media (min-width: 900px) {
		.top {
			grid-template-columns: 1fr 1.3fr;
		}
		li {
			grid-template-columns: 5rem 1.2fr 1fr;
			align-items: baseline;
		}
	}
</style>
