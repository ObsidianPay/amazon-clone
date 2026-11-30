<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import { scale } from 'svelte/transition';
	import { superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import { CheckoutController } from '#lib/client/CheckoutController.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { Pricing } from '#lib/domain/Pricing.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import type { PaymentMethod } from '#lib/types/domain/order.js';
	import { PlaceCashOrderRequestSchema } from '#lib/types/requests/payment.js';
	import { cn } from '#lib/utils.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const checkout = new CheckoutController(data.details);

	// svelte-ignore state_referenced_locally
	const cashForm = superForm(data.cashForm, {
		dataType: 'json',
		validators: zod4Client(PlaceCashOrderRequestSchema),
		resetForm: false,
		onSubmit({ jsonData }) {
			jsonData({ items: cart.items });
		},
		onUpdated({ form }) {
			if (form.message?.type === 'success') checkout.complete(form.message.text);
			else if (form.message) checkout.error = form.message.text;
		}
	});
	const { submitting: cashSubmitting, enhance: cashEnhance } = cashForm;

	const firstName = $derived(data.user?.name.split(' ', 1)[0]);
	const summary: { label: string; detail?: string; amount: number }[] = $derived([
		...cart.items.map((item) => ({
			label: item.title,
			detail: `x${item.quantity}`,
			amount: item.price * item.quantity
		})),
		{ label: 'Delivery Charges', amount: Pricing.DELIVERY_CHARGE }
	]);

	onMount(() => {
		void checkout.preparePaymentIntent();
	});
</script>

<svelte:head>
	<title>Payment</title>
</svelte:head>

<div class="mx-auto w-full max-w-(--breakpoint-lg) p-6 pt-20 sm:p-12">
	<h4 class="mb-12 text-2xl font-semibold">Complete your Order, {firstName}!</h4>

	<div class="flex w-full flex-col gap-12 md:flex-row">
		<div class="flex flex-[60%] flex-col">
			<h5 class="mt-8 text-xl font-semibold">How would you like to pay?</h5>
			<p class="mb-8 max-w-100">
				Choose a payment method and verify your details to successfully place the order.
			</p>

			{#if checkout.method === 'card'}
				<div in:scale={{ start: 0.8, duration: 200 }} class="max-w-md">
					<div
						class={cn(
							'relative m-4 mb-12 ml-0 w-[calc(100%-2.5rem)] rounded-2xl bg-cover pb-[calc((100%-2rem)*0.6)] shadow-[0_2rem_2rem_-1rem_rgba(255,153,0,0.5)]',
							checkout.success && 'hue-rotate-80 transition-all duration-500 ease-in-out'
						)}
						style="background-image: url({asset('images/card.jpg')})"
					>
						<input
							bind:value={checkout.cardHolder}
							disabled={checkout.processing || checkout.success}
							type="text"
							aria-label="Card holder name"
							placeholder="Name (as appears in card)"
							autocomplete="cc-name"
							class="absolute top-8 left-8 w-[calc(100%-4rem)] border-none bg-transparent text-xl font-extrabold text-white text-shadow-navy/25 text-shadow-xs placeholder:text-white/75 focus:outline-none"
						/>
						<div
							use:checkout.cardElement
							class="absolute bottom-8 left-8 w-[calc(100%-4rem)]"
						></div>
					</div>
				</div>
			{/if}

			{#if checkout.error}
				<p
					in:scale={{ start: 0.8, duration: 200 }}
					role="alert"
					class="mx-4 -mt-4 mb-12 rounded-lg bg-destructive/5 px-4 py-2 text-sm text-destructive"
				>
					{checkout.error}
				</p>
			{/if}

			<RadioGroup.Root
				value={checkout.method}
				onValueChange={(value) => (checkout.method = value as PaymentMethod)}
				class="max-w-sm"
			>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="card" id="method-card" />
					<Field.Label for="method-card" class="font-bold">Credit / Debit Card</Field.Label>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="cash" id="method-cash" />
					<Field.Label for="method-cash" class="font-bold">Cash on Delivery</Field.Label>
				</Field.Field>
			</RadioGroup.Root>

			<Card.Root class="mx-4 my-8 max-w-105 shadow-sm">
				<Card.Header>
					<Card.Title class="text-xl font-semibold">Shipping Details</Card.Title>
				</Card.Header>
				<Card.Content class="text-sm leading-6">
					<p class="font-bold">{data.details.name}</p>
					<p>{data.details.address}, {data.details.state} {data.details.zip}</p>
					<p>{data.details.country}</p>
					<p>{data.details.phone}</p>
					<a href={resolve('/auth/welcome?next=/payment')} class="text-brand hover:underline">
						Edit details
					</a>
				</Card.Content>
			</Card.Root>
		</div>

		<Card.Root class="flex-[40%] self-start shadow-lg">
			{#if !checkout.success}
				<Card.Header>
					<Card.Title class="text-xl font-semibold">Order Summary</Card.Title>
					<Card.Description>
						{checkout.method === 'card'
							? `Payment ID: ${checkout.pendingOrderId ?? 'Generating...'}`
							: 'Pay in cash when your order arrives.'}
					</Card.Description>
				</Card.Header>
				<Card.Content>
					{#each summary as line (line.label)}
						<div class="flex w-full items-end overflow-hidden">
							<span class="truncate">{line.label}</span>
							{#if line.detail}<small class="pl-1 opacity-50">{line.detail}</small>{/if}
							<span class="ml-auto pl-4 whitespace-nowrap">
								<small>$</small>{line.amount.toFixed(2)}
							</span>
						</div>
					{/each}
					<Separator class="my-4" />
					<div class="flex w-full items-end">
						<span>Total</span>
						<span class="ml-auto">
							<small>$</small>{(cart.total + Pricing.DELIVERY_CHARGE).toFixed(2)}
						</span>
					</div>
					<div class="flex w-full items-end">
						<span>Tax</span><small class="pl-1 opacity-50">+5%</small>
						<span class="ml-auto"><small>$</small>{Pricing.tax(cart.items).toFixed(2)}</span>
					</div>
					<Separator class="my-4" />
					<div class="flex w-full items-end">
						<span>Grand Total</span>
						<strong class="ml-auto text-xl font-black">
							<small>$</small>{Pricing.grandTotal(cart.items).toFixed(2)}
						</strong>
					</div>

					<div class="mt-8 flex flex-col space-y-4">
						{#if checkout.method === 'card'}
							<Button
								size="lg"
								class="font-bold uppercase"
								disabled={!checkout.canPay || checkout.processing || cart.items.length === 0}
								onclick={() => checkout.payWithCard()}
							>
								{checkout.processing ? 'Processing...' : 'Pay Now'}
							</Button>
						{:else}
							<form method="POST" action="?/cash" use:cashEnhance>
								<Button
									type="submit"
									size="lg"
									class="w-full font-bold uppercase"
									disabled={$cashSubmitting || cart.items.length === 0}
								>
									{$cashSubmitting ? 'Processing...' : 'Confirm Order'}
								</Button>
							</form>
						{/if}
						<Button
							variant="outline"
							size="lg"
							class="border-2 border-[#635bff]/50 text-[#635bff] shadow-[0_0.5rem_1rem_rgba(99,91,255,0.15)]"
							disabled={checkout.processing || cart.items.length === 0}
							onclick={() => checkout.payWithStripeCheckout()}
						>
							<span>Pay via</span>
							<img src={asset('logos/stripe.svg')} alt="Stripe" class="h-6" />
						</Button>
					</div>
				</Card.Content>
			{:else}
				<div in:scale={{ start: 0.8, duration: 200 }}>
					<Card.Content>
						<img loading="lazy" src={asset('images/success.svg')} alt="" />
						<h5 class="mt-4 text-xl font-semibold">Yay, it is done!</h5>
						{#if checkout.orderId}<p class="truncate">Order ID: {checkout.orderId}</p>{/if}
						<p>
							Your payment has been successfully processed and we have received your order. Check
							your email for further details.
						</p>
						<Button href={resolve('/orders')} size="lg" class="mt-8 w-full font-bold uppercase">
							My Orders
						</Button>
					</Card.Content>
				</div>
			{/if}
		</Card.Root>
	</div>
</div>
