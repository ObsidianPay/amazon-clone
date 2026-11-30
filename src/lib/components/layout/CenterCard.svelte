<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Card from '#lib/components/ui/card/index.js';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<div class="flex grow items-center justify-center">
	<Card.Root class="m-6 mt-20 w-full max-w-sm px-2 py-8 shadow-xl sm:m-12">
		<Card.Header>
			<Card.Title class="text-2xl font-semibold">{title}</Card.Title>
		</Card.Header>
		<Card.Content>
			{@render children()}
		</Card.Content>
	</Card.Root>
</div>
