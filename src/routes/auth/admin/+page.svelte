<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import CartItem from '#lib/components/cart/CartItem.svelte';
	import FormCheckbox from '#lib/components/form/FormCheckbox.svelte';
	import FormInput from '#lib/components/form/FormInput.svelte';
	import FormStatus from '#lib/components/form/FormStatus.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { AddProductRequestSchema } from '#lib/types/requests/product.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, { validators: zod4Client(AddProductRequestSchema) });
	const { message, submitting, enhance } = form;
</script>

<svelte:head>
	<title>Admin</title>
</svelte:head>

<div class="p-6 py-20 sm:p-12">
	<h4 class="mb-12 text-2xl font-bold">Hi, Admin</h4>
	<p class="mb-8 max-w-120 opacity-50">
		This is your Dashboard. Add, Edit and Manage your products. Monitor Orders, Deliveries, and much
		more.
	</p>
	<div class="flex flex-col-reverse gap-10 lg:flex-row">
		<div class="flex-[50%] space-y-4">
			{#each cart.items as item (item.id)}
				<CartItem {item} />
			{/each}
		</div>
		<Card.Root class="flex-[50%] self-start shadow-md">
			<Card.Header>
				<Card.Title class="text-2xl font-semibold">Add New Product</Card.Title>
			</Card.Header>
			<Card.Content>
				<form method="POST" use:enhance novalidate autocomplete="off">
					<Field.Group>
						<FormStatus message={$message} />
						<FormInput {form} name="title" label="Product Name" />
						<FormInput {form} name="category" label="Product Category" />
						<FormInput {form} name="description" label="Product Description" />
						<FormInput {form} name="rating" label="Rating" type="number" />
						<FormInput {form} name="image" label="Image Url" type="url" />
						<FormInput {form} name="price" label="Price" type="number" />
						<FormCheckbox {form} name="offer" label="In Offer" />
						<Button type="submit" size="lg" class="w-full font-bold" disabled={$submitting}>
							{$submitting ? 'Adding…' : 'Add Product'}
						</Button>
					</Field.Group>
				</form>
			</Card.Content>
		</Card.Root>
	</div>
</div>
