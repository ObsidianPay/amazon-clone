<script lang="ts">
	import type { Product } from '#lib/types/domain/product.js';
	import { cn } from '#lib/utils.js';
	import ProductCard from './ProductCard.svelte';

	let { products, class: className }: { products: Product[]; class?: string } = $props();
</script>

<div
	class={cn(
		'flex flex-col items-center gap-8 sm:grid sm:grid-cols-2 sm:items-stretch lg:grid-cols-3',
		className
	)}
>
	{#each products as product (product.id)}
		<ProductCard {product} />
	{/each}
</div>
