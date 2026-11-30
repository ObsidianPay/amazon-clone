<script lang="ts">
	import { page } from '$app/state';
	import type { ResolvedPathname } from '$app/types';
	import type HouseIcon from '@lucide/svelte/icons/house';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		href: ResolvedPathname;
		label: string;
		icon: typeof HouseIcon;
		count?: number;
		/** Extra paths that should mark this item as active. */
		match?: string[];
	}

	let { href, label, icon: Icon, count, match = [href] }: Props = $props();

	const active = $derived(match.includes(page.url.pathname));
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			<a
				{...props}
				{href}
				onclick={ui.closeSidebar}
				aria-label={label}
				aria-current={active ? 'page' : undefined}
				class="relative my-4 block"
			>
				<Icon
					class={cn(
						'size-9 scale-90 text-navy transition-all duration-200 hover:scale-105',
						active && 'scale-100 fill-navy'
					)}
					strokeWidth={active ? 2 : 1.5}
				/>
				{#if count !== undefined}
					<span
						class="absolute bottom-5 left-6 flex size-5 items-center justify-center rounded-full bg-brand text-xs font-bold text-white"
					>
						{count}
					</span>
				{/if}
			</a>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content side="right">{label}</Tooltip.Content>
</Tooltip.Root>
