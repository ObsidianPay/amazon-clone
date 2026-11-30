<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { setMessage, superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import { auth, AuthClient } from '#lib/client/AuthClient.js';
	import FormInput from '#lib/components/form/FormInput.svelte';
	import FormStatus from '#lib/components/form/FormStatus.svelte';
	import GoogleSignInButton from '#lib/components/form/GoogleSignInButton.svelte';
	import CenterCard from '#lib/components/layout/CenterCard.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import { RegisterRequestSchema } from '#lib/types/requests/auth.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		SPA: true,
		validators: zod4Client(RegisterRequestSchema),
		resetForm: false,
		async onUpdate({ form }) {
			if (!form.valid) return;

			try {
				await ui.track(auth.register(form.data));
				setMessage(form, { type: 'success', text: AuthClient.VERIFY_EMAIL_MESSAGE });
			} catch (error) {
				setMessage(form, { type: 'error', text: AuthClient.messageFor(error) });
			}
		}
	});

	const { message, submitting, enhance } = form;
</script>

<svelte:head>
	<title>Create your Account</title>
</svelte:head>

<CenterCard title="Create your Account">
	<form method="POST" use:enhance novalidate>
		<Field.Group>
			<FormStatus message={$message} />
			<FormInput {form} name="name" label="Name" autocomplete="name" />
			<FormInput {form} name="email" label="Email" type="email" autocomplete="email" />
			<FormInput
				{form}
				name="password"
				label="Password"
				type="password"
				autocomplete="new-password"
			/>
			<Button type="submit" size="lg" class="w-full font-bold uppercase" disabled={$submitting}>
				{$submitting ? 'Signing up…' : 'Sign Up'}
			</Button>
		</Field.Group>
	</form>

	<p class="mb-4 block p-2 text-center text-sm">Already have an account?</p>
	<Field.Separator />
	<Button
		href={resolve('/auth/login') + page.url.search}
		variant="secondary"
		size="lg"
		class="mt-4 w-full font-bold uppercase"
	>
		Login, Instead
	</Button>
	<GoogleSignInButton />
</CenterCard>
