<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Header from '#lib/components/layout/Header.svelte';
	import LoadingBar from '#lib/components/layout/LoadingBar.svelte';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>Amazon Clone</title>
</svelte:head>

<Tooltip.Provider delayDuration={100}>
	<LoadingBar />
	<Toaster position="bottom-right" richColors />

	<div class="relative flex min-h-screen w-full flex-col bg-background">
		<Sidebar />
		<div class="mx-auto flex w-full max-w-(--breakpoint-1xl) grow flex-col sm:pl-24">
			<Header />
			{#key page.url.pathname}
				<main in:fly={{ y: -16, duration: 200 }} class="flex grow flex-col">
					{@render children()}
				</main>
			{/key}
		</div>
		<div class="mt-auto mb-20"></div>
		<Footer />
	</div>
</Tooltip.Provider>
