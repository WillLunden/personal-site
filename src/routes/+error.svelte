<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | Will Lunden</title></svelte:head>

<div class="band">
	<h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
	<p class="lede mt-5"><a href="/">Go to the homepage</a></p>
</div>
