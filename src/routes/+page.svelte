<script lang="ts">
	import HeroCarousel from '#lib/components/layout/HeroCarousel.svelte';
	import ProductGrid from '#lib/components/product/ProductGrid.svelte';
	import { categories } from '#lib/data.js';
	import { cn } from '#lib/utils.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let activeCategory = $state(categories[0]);

	const products = $derived(
		activeCategory === 'all departments'
			? data.products
			: data.products.filter((product) => product.category === activeCategory)
	);
</script>

<svelte:head>
	<title>Amazon Clone</title>
</svelte:head>

<HeroCarousel />

<div
	class="relative m-6 scrollbar-hide flex overflow-x-auto whitespace-nowrap sm:mx-12 sm:mt-4 sm:-mb-4"
>
	{#each categories as category (category)}
		<button
			type="button"
			onclick={() => (activeCategory = category)}
			aria-pressed={activeCategory === category}
			class={cn(
				'relative flex-none cursor-pointer p-4 text-lg capitalize opacity-50 transition-opacity duration-200 hover:opacity-100 sm:ml-4',
				'before:absolute before:bottom-2 before:left-4 before:h-px before:w-0 before:bg-navy before:transition-all before:duration-200 hover:before:w-1/3',
				activeCategory === category &&
					'font-bold opacity-100 before:left-8 before:w-[calc(100%-4rem)]'
			)}
		>
			{category}
		</button>
	{/each}
	<div class="absolute top-0 right-0 h-10 w-1/12 bg-linear-to-l from-background"></div>
</div>

{#if data.catalogueError}
	<p role="alert" class="m-8 rounded-lg bg-destructive/5 px-4 py-3 text-destructive">
		{data.catalogueError} Please try again later.
	</p>
{:else}
	<ProductGrid {products} class="m-8" />
{/if}
