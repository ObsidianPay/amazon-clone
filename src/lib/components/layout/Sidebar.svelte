<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import BookmarkIcon from '@lucide/svelte/icons/bookmark';
	import CircleUserRoundIcon from '@lucide/svelte/icons/circle-user-round';
	import ClockIcon from '@lucide/svelte/icons/clock';
	import HouseIcon from '@lucide/svelte/icons/house';
	import ShoppingCartIcon from '@lucide/svelte/icons/shopping-cart';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { bookmarks } from '#lib/stores/bookmarks.svelte.js';
	import { cart } from '#lib/stores/cart.svelte.js';
	import { ui } from '#lib/stores/ui.svelte.js';
	import { cn } from '#lib/utils.js';
	import SidebarItem from './SidebarItem.svelte';

	const user = $derived(page.data.user);
</script>

<nav
	class={cn(
		'fixed top-0 left-0 z-50 flex h-screen w-20 -translate-x-20 flex-col items-center justify-between bg-white py-6 shadow-lg transition-all duration-200 sm:w-24 sm:translate-x-0 sm:py-12',
		ui.sidebarOpen && 'translate-x-0'
	)}
>
	<button
		type="button"
		onclick={ui.toggleSidebar}
		aria-label="Toggle menu"
		class={cn(
			'z-20 w-10 translate-x-20 rounded-full bg-white p-2 shadow-md transition-all duration-200 sm:w-8 sm:translate-x-0 sm:p-0 sm:shadow-none',
			ui.sidebarOpen && 'translate-x-0! shadow-none!'
		)}
	>
		<img src={asset('icons/icon.svg')} alt="Amazon Clone" />
	</button>

	<div class="flex flex-col">
		<SidebarItem href={resolve('/')} label="Home" icon={HouseIcon} />
		<SidebarItem
			href={resolve('/cart')}
			label="Cart"
			icon={ShoppingCartIcon}
			count={cart.totalItems}
		/>
		<SidebarItem
			href={resolve('/bookmarks')}
			label="Bookmarks"
			icon={BookmarkIcon}
			count={bookmarks.total}
		/>
		<SidebarItem href={resolve('/orders')} label="Orders" icon={ClockIcon} />
	</div>

	{#if user}
		<Tooltip.Root>
			<Tooltip.Trigger>
				{#snippet child({ props })}
					<a
						{...props}
						href={resolve('/auth/profile')}
						onclick={ui.closeSidebar}
						class="rounded-full shadow-md transition-all duration-200 hover:scale-105 hover:shadow-lg"
					>
						<Avatar.Root class="size-10">
							<Avatar.Image src={user.picture} alt={user.name} />
							<Avatar.Fallback>{user.name.slice(0, 1).toUpperCase()}</Avatar.Fallback>
						</Avatar.Root>
					</a>
				{/snippet}
			</Tooltip.Trigger>
			<Tooltip.Content side="right">My Account</Tooltip.Content>
		</Tooltip.Root>
	{:else}
		<SidebarItem
			href={resolve('/auth/login')}
			label="Login / Register"
			icon={CircleUserRoundIcon}
			match={['/auth/login', '/auth/register', '/auth/password-reset']}
		/>
	{/if}
</nav>
