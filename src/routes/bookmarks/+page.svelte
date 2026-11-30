<script lang="ts">
	import { asset } from '$app/paths';
	import EmptyState from '#lib/components/layout/EmptyState.svelte';
	import ProductGrid from '#lib/components/product/ProductGrid.svelte';
	import { bookmarks } from '#lib/stores/bookmarks.svelte.js';
</script>

<svelte:head>
	<title>Bookmarks</title>
</svelte:head>

<h4 class="mx-6 my-12 mt-20 text-2xl font-semibold sm:ml-12">Bookmarks</h4>
{#if bookmarks.total > 0}
	<ProductGrid products={bookmarks.items} class="m-8" />
{:else}
	<div class="p-6 sm:p-12">
		<EmptyState
			image={asset('images/emptyBookmarks.svg')}
			title="It's empty here."
			description="Something catching your eye? Add your favorite items to Bookmarks, and check them out anytime you wish."
			action="Go Shopping"
		/>
	</div>
{/if}
