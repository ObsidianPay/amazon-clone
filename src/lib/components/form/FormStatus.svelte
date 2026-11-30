<script lang="ts">
	import { scale } from 'svelte/transition';
	import type { FormMessage } from '#lib/types/responses/form.js';
	import { cn } from '#lib/utils.js';

	let { message }: { message: FormMessage | undefined } = $props();
</script>

{#if message}
	<p
		in:scale={{ start: 0.8, duration: 200 }}
		role={message.type === 'error' ? 'alert' : 'status'}
		class={cn(
			'w-full max-w-xs rounded-lg px-4 py-2 text-sm',
			message.type === 'error' ? 'bg-destructive/5 text-destructive' : 'bg-success/20 text-success'
		)}
	>
		{message.text}
	</p>
{/if}
