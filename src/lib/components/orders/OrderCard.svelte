<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import type { Order } from '#lib/types/domain/order.js';

	let { order }: { order: Order } = $props();

	const placed = $derived(
		new Date(order.created * 1000).toLocaleDateString(undefined, { dateStyle: 'medium' })
	);
</script>

<Card.Root class="self-stretch shadow-lg">
	<Card.Header>
		<Card.Title class="truncate text-xl font-semibold">Order ID: {order.id}</Card.Title>
		<Card.Description>
			Placed {placed} · Payment Method: {order.type === 'cash' ? 'Cash' : 'Card'}
		</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-1 flex-col">
		<div class="my-4 scrollbar-hide flex flex-1 snap-x snap-mandatory gap-2 overflow-x-auto">
			{#each order.items as item (item.id)}
				<div
					class="relative flex min-w-30 flex-[40%] snap-start flex-col overflow-hidden rounded-lg bg-black/1 p-4 shadow-inner"
				>
					<img
						src={item.image}
						alt={item.title}
						loading="lazy"
						class="aspect-4/3 w-full object-contain p-2 lg:aspect-square"
					/>
					<span class="w-full truncate">{item.title}</span>
					<Badge variant="secondary" class="absolute top-2 right-2 bg-navy/5 font-bold text-navy">
						x{item.quantity}
					</Badge>
				</div>
			{/each}
		</div>
		<span class="flex items-center justify-between rounded-2xl bg-navy/5 px-2 py-1">
			<span class="truncate">Amount</span>
			<strong class="text-xl font-black text-navy">
				<small>$</small>{order.amount.toFixed(2)}
			</strong>
		</span>
	</Card.Content>
</Card.Root>
