<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { afterNavigate, onNavigate } from '$app/navigation';
	let { children } = $props();
	let open = $state(false);

	const nav = [
		['/about-me', 'About'],
		['/publications', 'Papers'],
		['/photo-video', 'Photo & video'],
		['/music', 'Music'],
		['/whisky', 'Whisky'],
		['/blog', 'Blog']
	];

	afterNavigate(() => {
		open = false;
	});
	// Cross-fade between pages where the browser supports it.
	onNavigate((n) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await n.complete;
			});
		});
	});
</script>

<header>
	<a class="name" href="/">Will Lunden</a>
	<button aria-expanded={open} aria-controls="nav" onclick={() => (open = !open)}>
		{open ? 'Close' : 'Menu'}
	</button>
	<nav id="nav" class:open>
		{#each nav as [href, label]}
			<a class="link" {href} aria-current={page.url.pathname.startsWith(href) ? 'page' : undefined}>{label}</a>
		{/each}
		<a class="link" href="https://www.physicsofshred.com" target="_blank" rel="noopener">Physics of Shred ↗</a>
	</nav>
</header>

<main>{@render children()}</main>

<footer>
	<p>Will Lunden, PhD</p>
	<ul>
		<li><a href="mailto:lundenwill@gmail.com">Email</a></li>
		<li><a href="https://github.com/WillLunden" target="_blank" rel="noopener">GitHub</a></li>
		<li><a href="https://linkedin.com/in/will-lunden" target="_blank" rel="noopener">LinkedIn</a></li>
		<li><a href="https://www.physicsofshred.com" target="_blank" rel="noopener">Physics of Shred</a></li>
	</ul>
</footer>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem var(--gutter);
		background: var(--bg);
	}
	.name {
		font-weight: 640;
		font-stretch: 118%;
		padding: 0.5rem 0;
	}
	nav {
		display: flex;
		gap: 1.7rem;
	}
	.link {
		padding: 0.5rem 0;
		color: var(--dim);
	}
	.link:hover,
	.link[aria-current] {
		color: var(--ink);
	}
	.link[aria-current] {
		box-shadow: inset 0 -2px var(--ink);
	}
	button {
		display: none;
		min-height: 2.75rem;
		padding: 0 0.25rem;
		font-weight: 600;
	}
	main {
		min-height: 75vh;
	}
	footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem 2rem;
		padding: 2.5rem var(--gutter);
		background: var(--panel);
	}
	footer ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.7rem;
	}
	@media (max-width: 900px) {
		button {
			display: block;
		}
		nav {
			display: none;
			width: 100%;
			flex-direction: column;
			gap: 0;
			padding: 0.5rem 0 1rem;
		}
		nav.open {
			display: flex;
		}
		.link {
			padding: 0.65rem 0;
			font-size: 1.25rem;
		}
		.link[aria-current] {
			box-shadow: none;
		}
	}
</style>
