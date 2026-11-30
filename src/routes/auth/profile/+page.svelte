<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { auth } from '#lib/client/AuthClient.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import type { PageProps } from './$types';
	import AccountHeader from './AccountHeader.svelte';

	let { data }: PageProps = $props();

	const rows = $derived([
		['Name', data.details.name],
		['Email Address', data.details.email],
		['Phone', data.details.phone],
		['Date of Birth', data.details.birth],
		['Address', `${data.details.address}, ${data.details.state}`],
		['Country', data.details.country],
		['Zip Code', data.details.zip]
	]);

	const logout = async () => {
		await ui.track(auth.logout());
		await goto(resolve('/'));
	};
</script>

<svelte:head>
	<title>Profile</title>
</svelte:head>

<div class="p-6 sm:p-12">
	<AccountHeader
		user={data.user!}
		greeting="Hi, {data.user!.name}"
		description="This is your profile page. Here, you can view and customize your profile details. Double check your details before check out."
	>
		<Button variant="destructive" size="lg" class="bg-destructive text-white" onclick={logout}>
			Sign Out
		</Button>
	</AccountHeader>

	<Card.Root class="mt-12 shadow-lg">
		<Card.Content class="space-y-3">
			{#each rows as [label, value] (label)}
				<p class="flex">
					<span class="mr-8 max-w-50 flex-[20%] font-bold">{label}</span>
					<span class="flex-[80%] truncate">{value}</span>
				</p>
			{/each}
		</Card.Content>
	</Card.Root>
</div>
