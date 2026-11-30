<script lang="ts">
	import { navigating } from '$app/state';
	import { ui } from '#lib/stores/ui.svelte.js';

	const active = $derived(!!navigating.to || ui.loading);
</script>

{#if active}
	<div
		class="fixed inset-x-0 top-0 z-100 h-0.75 overflow-hidden"
		role="progressbar"
		aria-label="Loading"
	>
		<div class="loading-bar h-full w-1/3 bg-brand shadow-[0_0_8px] shadow-brand"></div>
	</div>
{/if}

<style>
	.loading-bar {
		animation: slide 1.2s ease-in-out infinite;
	}

	@keyframes slide {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(300%);
		}
	}
</style>
