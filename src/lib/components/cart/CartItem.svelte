<script lang="ts">
	import { resolve } from '$app/paths';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import Trash2Icon from '@lucide/svelte/icons/trash-2';
	import { scale } from 'svelte/transition';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { Pricing } from '#lib/domain/Pricing.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import type { Product } from '#lib/types/domain/product.js';

	let { item }: { item: Product } = $props();

	const href = $derived(resolve('/product/[id]', { id: String(item.id) }));
</script>

<div in:scale={{ start: 0.8, duration: 200 }} out:scale={{ start: 0.8, duration: 150 }}>
	<Card.Root
		class="flex-row gap-0 overflow-hidden py-0 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-lg"
	>
		<a {href} class="flex w-1/3 max-w-40 shrink-0 items-center bg-white p-3 sm:p-4">
			<img src={item.image} alt={item.title} class="aspect-square w-full object-contain" />
		</a>
		<div class="flex w-full flex-col p-3 sm:p-4">
			<a {href} class="line-clamp-2 hover:underline">{item.title}</a>
			<div class="mt-auto flex items-baseline pt-2">
				<div class="flex flex-col">
					<b class="mr-1">${(item.price * item.quantity).toFixed(2)}</b>
					{#if item.discount}
						<del class="text-sm text-destructive">
							${Pricing.listPrice(item.price * item.quantity)}
						</del>
					{/if}
				</div>
				<div class="ml-auto flex items-center overflow-hidden rounded-md bg-background shadow-md">
					<Button
						variant="ghost"
						size="icon-xs"
						aria-label="Decrease quantity"
						onclick={() => cart.remove(item.id)}
					>
						<MinusIcon />
					</Button>
					<span class="px-2 text-sm">{item.quantity}</span>
					<Button
						variant="ghost"
						size="icon-xs"
						aria-label="Increase quantity"
						onclick={() => cart.add(item)}
					>
						<PlusIcon />
					</Button>
				</div>
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button
								{...props}
								size="icon-xs"
								aria-label="Remove from cart"
								class="ml-2 bg-destructive text-white hover:bg-destructive/90"
								onclick={() => cart.removeAll(item.id)}
							>
								<Trash2Icon />
							</Button>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content side="right">Remove from Cart</Tooltip.Content>
				</Tooltip.Root>
			</div>
		</div>
	</Card.Root>
</div>
