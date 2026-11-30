<script lang="ts">
	import BookmarkIcon from '@lucide/svelte/icons/bookmark';
	import ShoppingCartIcon from '@lucide/svelte/icons/shopping-cart';
	import TagIcon from '@lucide/svelte/icons/tag';
	import ProductGrid from '#lib/components/product/ProductGrid.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { Pricing } from '#lib/domain/Pricing.js';
	import { bookmarks } from '#lib/stores/bookmarks.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { cn } from '#lib/utils.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const product = $derived(data.product);
	const inCart = $derived(cart.has(product.id));
	const bookmarked = $derived(bookmarks.has(product.id));
</script>

<svelte:head>
	<title>{product.title}</title>
</svelte:head>

<div class="p-6 pt-20 sm:p-12">
	<div class="flex flex-col md:flex-row">
		<div
			class="relative overflow-hidden rounded-2xl bg-white pb-[100%] shadow-lg md:flex-[0_0_40%] md:pb-[50%]"
		>
			<img
				src={product.image}
				alt={product.title}
				class="absolute inset-0 size-full object-contain p-4"
			/>
		</div>

		<div class="flex flex-col py-8 md:p-12 md:pr-4">
			<h1 class="line-clamp-3 text-xl font-bold">{product.title}</h1>
			<p class="relative my-4 text-justify text-base leading-7">{product.description}</p>

			<div class="mt-auto">
				<div class="m-1 flex items-baseline space-x-1">
					<h4 class="text-2xl font-black">${product.price}</h4>
					<del class="text-sm text-destructive">${Pricing.listPrice(product.price)}</del>
				</div>
				{#if product.price > Pricing.FREE_DELIVERY_THRESHOLD}
					<p class="mb-6 flex items-center gap-1 text-success">
						<TagIcon class="size-5" />
						Free Delivery Available
					</p>
				{/if}

				<div class="mt-6 flex space-x-4">
					<Button
						size="lg"
						class="px-6 font-bold shadow-[0_0.5rem_1rem_rgba(255,153,0,0.25)] hover:scale-105"
						onclick={() => (inCart ? cart.remove(product.id) : cart.add(product))}
					>
						<ShoppingCartIcon />
						{inCart ? 'Added' : 'Add To Cart'}
					</Button>
					<Tooltip.Root>
						<Tooltip.Trigger>
							{#snippet child({ props })}
								<Button
									{...props}
									size="icon-lg"
									variant="secondary"
									aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
									aria-pressed={bookmarked}
									onclick={() => bookmarks.toggle(product)}
									class="shadow-[0_0.5rem_1rem_rgba(26,26,44,0.25)] hover:bg-navy/90"
								>
									<BookmarkIcon class={cn(bookmarked && 'fill-white')} />
								</Button>
							{/snippet}
						</Tooltip.Trigger>
						<Tooltip.Content side="right">{bookmarked ? 'Remove' : 'Bookmark'}</Tooltip.Content>
					</Tooltip.Root>
				</div>
			</div>
		</div>
	</div>

	<h5 class="mt-12 mb-8 text-xl font-bold">You might also like</h5>
	<ProductGrid products={data.suggestions} />
</div>
