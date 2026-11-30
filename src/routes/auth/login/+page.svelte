<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { setMessage, superForm } from 'sveltekit-superforms';
	import { zodClient as zod4Client } from 'sveltekit-superforms/adapters/zod4';
	import { auth, AuthClient } from '#lib/client/AuthClient.js';
	import { Redirect } from '#lib/client/Redirect.js';
	import FormInput from '#lib/components/form/FormInput.svelte';
	import FormStatus from '#lib/components/form/FormStatus.svelte';
	import GoogleSignInButton from '#lib/components/form/GoogleSignInButton.svelte';
	import CenterCard from '#lib/components/layout/CenterCard.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import { LoginRequestSchema } from '#lib/types/requests/auth.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		SPA: true,
		validators: zod4Client(LoginRequestSchema),
		async onUpdate({ form }) {
			if (!form.valid) return;

			try {
				await ui.track(auth.login(form.data));
				await Redirect.toNext();
			} catch (error) {
				setMessage(form, { type: 'error', text: AuthClient.messageFor(error) });
			}
		}
	});

	const { message, submitting, enhance } = form;
</script>

<svelte:head>
	<title>Log In</title>
</svelte:head>

<CenterCard title="Log In">
	<form method="POST" use:enhance novalidate>
		<Field.Group>
			<FormStatus message={$message} />
			<FormInput {form} name="email" label="Email" type="email" autocomplete="email" />
			<FormInput
				{form}
				name="password"
				label="Password"
				type="password"
				autocomplete="current-password"
			/>
			<Button type="submit" size="lg" class="w-full font-bold uppercase" disabled={$submitting}>
				{$submitting ? 'Logging in…' : 'Log In'}
			</Button>
		</Field.Group>
	</form>

	<a href={resolve('/auth/password-reset')} class="mb-4 block p-2 text-center text-sm">
		Need help logging in?
	</a>
	<Field.Separator />
	<Button
		href={resolve('/auth/register') + page.url.search}
		variant="secondary"
		size="lg"
		class="mt-4 w-full font-bold uppercase"
	>
		Sign Up
	</Button>
	<GoogleSignInButton />
</CenterCard>
