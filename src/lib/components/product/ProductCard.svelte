<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import StarIcon from '@lucide/svelte/icons/star';
	import { scale } from 'svelte/transition';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Pricing } from '#lib/domain/Pricing.js';
	import type { Product } from '#lib/types/domain/product.js';

	let { product }: { product: Product } = $props();
</script>

<a
	href={resolve('/product/[id]', { id: String(product.id) })}
	in:scale={{ start: 0.95, duration: 200 }}
	class="group w-3/4 transition-all duration-200 hover:scale-105 sm:w-auto"
>
	<Card.Root class="h-full gap-0 overflow-hidden py-0 shadow-md group-hover:shadow-lg">
		<div class="relative block w-full overflow-hidden rounded-t-lg bg-white pb-[75%]">
			{#if product.discount}
				<span
					class="absolute top-12 right-8 z-10 translate-x-1/2 -translate-y-full rotate-45 bg-brand px-12 py-1.5 text-sm font-bold text-white shadow-md"
				>
					Offer!
				</span>
			{/if}
			<img
				src={product.image || asset('images/default.jpg')}
				alt={product.title}
				loading="lazy"
				class="absolute inset-0 size-full object-contain p-4"
			/>
			<span
				class="absolute inset-0 z-2 bg-black/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
			></span>
			<span
				class="absolute top-1/2 left-1/2 z-3 -translate-x-1/2 -translate-y-1/4 rounded-lg bg-white px-4 py-2 whitespace-nowrap text-navy opacity-0 shadow-[0_1rem_1rem_-0.5rem_rgba(26,26,44,0.5)] transition-all duration-200 group-hover:-translate-y-1/2 group-hover:opacity-100"
			>
				View Product
			</span>
		</div>
		<Card.Content class="flex flex-1 flex-col justify-between p-4">
			<Badge
				variant="secondary"
				class="mb-3 w-fit bg-navy/5 text-[0.5rem] tracking-[2px] text-navy uppercase"
			>
				{product.category}
			</Badge>
			<h6 class="line-clamp-3 h-16 text-lg">{product.title}</h6>
			<div class="mt-auto flex items-center justify-between pt-4">
				<p>
					<b class="text-2xl font-black">${product.price}</b>
					{#if product.discount}
						<del class="text-destructive">${Pricing.listPrice(product.price)}</del>
					{/if}
				</p>
				<span class="flex items-center gap-0.5 text-base">
					<StarIcon class="size-5 fill-brand text-brand" />
					5
				</span>
			</div>
		</Card.Content>
	</Card.Root>
</a>
