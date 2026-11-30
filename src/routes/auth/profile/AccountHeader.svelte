<script lang="ts">
	import { asset } from '$app/paths';
	import type { Snippet } from 'svelte';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import type { SessionUser } from '#lib/types/domain/user.js';

	interface Props {
		user: SessionUser;
		greeting: string;
		description: string;
		children?: Snippet;
	}

	let { user, greeting, description, children }: Props = $props();
</script>

<div class="flex flex-col items-start gap-6 self-start sm:flex-row sm:items-center">
	<Avatar.Root class="size-20 shadow-sm">
		<Avatar.Image src={user.picture ?? asset('images/default.jpg')} alt={user.name} />
		<Avatar.Fallback>{user.name.slice(0, 1).toUpperCase()}</Avatar.Fallback>
	</Avatar.Root>
	<span class="sm:mt-16">
		<h3 class="text-[calc(1.3rem+.6vw)] font-semibold">{greeting}</h3>
		<p class="mb-8 max-w-120 opacity-50">{description}</p>
	</span>
	{#if children}
		<div class="sm:ml-auto">{@render children()}</div>
	{/if}
</div>
