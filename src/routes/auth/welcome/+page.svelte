<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import FormCheckbox from '#lib/components/form/FormCheckbox.svelte';
	import FormInput from '#lib/components/form/FormInput.svelte';
	import FormSelect from '#lib/components/form/FormSelect.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { countries } from '#lib/data.js';
	import { SaveUserDetailsRequestSchema } from '#lib/types/requests/user.js';
	import AccountHeader from '../profile/AccountHeader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, { validators: zod4Client(SaveUserDetailsRequestSchema) });
	const { form: values, submitting, enhance } = form;

	const countryOptions = countries.map(({ country, abbreviation }) => ({
		value: abbreviation,
		label: country
	}));
</script>

<svelte:head>
	<title>Welcome</title>
</svelte:head>

<div class="flex flex-col items-center p-6 xs:p-12">
	<AccountHeader
		user={data.user!}
		greeting="Welcome {data.user!.name}"
		description="Your Amazon Account is created and we would like to know a little bit more about yourself. These details will be saved for future orders."
	/>

	<Card.Root class="shadow-md">
		<Card.Content>
			<form method="POST" use:enhance novalidate class="grid gap-8 semi:grid-cols-2">
				<Field.Set>
					<Field.Legend class="text-xl font-semibold">Delivery Address</Field.Legend>
					<Field.Group>
						<FormInput {form} name="address" label="Address" autocomplete="street-address" />
						<FormInput {form} name="state" label="State" autocomplete="address-level1" />
						<FormSelect {form} name="country" label="Country" options={countryOptions} />
						<FormInput {form} name="zip" label="ZIP Code" autocomplete="postal-code" />
					</Field.Group>
				</Field.Set>
				<Field.Set>
					<Field.Legend class="text-xl font-semibold">Personal Details</Field.Legend>
					<Field.Group>
						<FormInput {form} name="birth" label="Date of Birth" type="date" />
						<FormInput {form} name="phone" label="Mobile Number" type="tel" autocomplete="tel" />
						<FormCheckbox {form} name="terms" label="Accept Terms & Conditions" />
						<Button
							type="submit"
							size="lg"
							class="w-full font-bold"
							disabled={$submitting || !$values.terms}
						>
							{$submitting ? 'Updating…' : 'Update Profile'}
						</Button>
					</Field.Group>
				</Field.Set>
			</form>
		</Card.Content>
	</Card.Root>
</div>
