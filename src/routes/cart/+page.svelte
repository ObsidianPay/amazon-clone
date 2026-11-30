<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import CheckCheckIcon from '@lucide/svelte/icons/check-check';
	import { scale } from 'svelte/transition';
	import CartItem from '#lib/components/cart/CartItem.svelte';
	import EmptyState from '#lib/components/layout/EmptyState.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Pricing } from '#lib/domain/Pricing.js';
	import { cart } from '#lib/stores/cart.svelte.js';
</script>

<svelte:head>
	<title>Cart</title>
</svelte:head>

<div class="px-6 py-12 sm:p-12 sm:pt-20">
	<h4 class="mb-12 text-2xl font-semibold">Your Cart</h4>
	{#if cart.totalItems > 0}
		<div class="flex flex-col-reverse gap-8 md:flex-row">
			<div class="flex flex-[50%] flex-col space-y-4">
				{#each cart.items as item (item.id)}
					<CartItem {item} />
				{/each}
			</div>

			<Card.Root class="flex-[50%] self-start shadow-md">
				<Card.Header>
					<Card.Title class="text-xl font-semibold">Checkout</Card.Title>
				</Card.Header>
				<Card.Content>
					{#if cart.total > Pricing.FREE_DELIVERY_THRESHOLD}
						<p
							in:scale={{ start: 0.8 }}
							class="my-4 flex items-center gap-2 rounded-md bg-success/15 px-2 py-1 text-success"
						>
							<CheckCheckIcon class="size-4" />
							Your order is eligible for Free Delivery
						</p>
					{/if}
					<p class="mt-8 mb-1 text-2xl font-black">Sub-Total: ${cart.total.toFixed(2)}</p>
					<p>Number of items: {cart.totalItems}</p>
					<p class="opacity-50">
						This price is exclusive of taxes. GST will be added during checkout.
					</p>
					<Button
						href={page.data.user ? resolve('/payment') : resolve('/auth/login?next=/payment')}
						size="lg"
						class="mt-4 px-6 font-bold hover:scale-105"
					>
						Proceed to Payment
					</Button>
				</Card.Content>
			</Card.Root>
		</div>
	{:else}
		<EmptyState
			image={asset('images/emptyCart.svg')}
			title="Your cart feels lonely."
			description="Your shopping cart lives to serve. Give it purpose - fill it with books, electronics, videos, etc. and make it happy."
			action="Continue Shopping"
		/>
	{/if}
</div>
