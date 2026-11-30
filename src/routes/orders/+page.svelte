<script lang="ts">
	import { asset } from '$app/paths';
	import EmptyState from '#lib/components/layout/EmptyState.svelte';
	import OrderCard from '#lib/components/orders/OrderCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Orders</title>
</svelte:head>

<div class="px-5 py-12 xs:p-12 xs:py-20">
	<h4 class="mb-12 text-2xl font-semibold">Your Orders</h4>
	{#if data.orders.length > 0}
		<div class="flex w-full flex-col gap-8 lg:grid lg:grid-cols-2 xl:grid-cols-3">
			{#each data.orders as order (order.id)}
				<OrderCard {order} />
			{/each}
		</div>
	{:else}
		<EmptyState
			image={asset('images/emptyCart.svg')}
			title="No orders yet."
			description="When you place an order it will show up here, so you can keep track of everything you've bought."
			action="Start Shopping"
		/>
	{/if}
</div>
