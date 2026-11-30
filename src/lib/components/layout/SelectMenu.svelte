<script lang="ts">
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		items: string[];
		class?: string;
		side?: 'top' | 'bottom';
	}

	let { items, class: className, side = 'bottom' }: Props = $props();

	// svelte-ignore state_referenced_locally
	let selected = $state(items[0]);
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
		class={cn(
			'group mr-4 flex items-center gap-1 rounded-lg bg-white py-1.5 pr-1 pl-2.5 text-sm shadow-md',
			className
		)}
	>
		{selected}
		<ChevronDownIcon
			class="size-4 opacity-75 transition-transform duration-200 group-data-[state=open]:-rotate-180"
		/>
	</DropdownMenu.Trigger>
	<DropdownMenu.Content {side} align="end" class="max-h-44">
		<DropdownMenu.RadioGroup bind:value={selected}>
			{#each items as item (item)}
				<DropdownMenu.RadioItem value={item}>{item}</DropdownMenu.RadioItem>
			{/each}
		</DropdownMenu.RadioGroup>
	</DropdownMenu.Content>
</DropdownMenu.Root>
