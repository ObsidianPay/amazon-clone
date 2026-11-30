<script lang="ts">
	import { resolve } from '$app/paths';
	import { setMessage, superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import { auth, AuthClient } from '#lib/client/AuthClient.js';
	import FormInput from '#lib/components/form/FormInput.svelte';
	import FormStatus from '#lib/components/form/FormStatus.svelte';
	import CenterCard from '#lib/components/layout/CenterCard.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import { PasswordResetRequestSchema } from '#lib/types/requests/auth.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		SPA: true,
		validators: zod4Client(PasswordResetRequestSchema),
		async onUpdate({ form }) {
			if (!form.valid) return;

			try {
				await ui.track(auth.resetPassword(form.data.email));
				setMessage(form, { type: 'success', text: AuthClient.PASSWORD_RESET_MESSAGE });
			} catch (error) {
				setMessage(form, { type: 'error', text: AuthClient.messageFor(error) });
			}
		}
	});

	const { message, submitting, enhance } = form;
</script>

<svelte:head>
	<title>Password Reset</title>
</svelte:head>

<CenterCard title="Recover your Password">
	<form method="POST" use:enhance novalidate>
		<Field.Group>
			<FormStatus message={$message} />
			<FormInput {form} name="email" label="Email" type="email" autocomplete="email" />
			<Button type="submit" size="lg" class="w-full font-bold uppercase" disabled={$submitting}>
				Reset Password
			</Button>
		</Field.Group>
	</form>
	<Button
		href={resolve('/auth/login')}
		variant="secondary"
		size="lg"
		class="mt-4 w-full font-bold uppercase"
	>
		Log In
	</Button>
</CenterCard>
