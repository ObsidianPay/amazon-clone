<script lang="ts">
	import { asset } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import { languages } from '#lib/data.js';
	import HeaderSearch from './HeaderSearch.svelte';
	import SelectMenu from './SelectMenu.svelte';
</script>

<header class="relative flex items-center justify-end p-6 sm:p-12 sm:pb-0">
	{#if page.url.pathname !== '/'}
		<Button
			variant="outline"
			size="sm"
			class="mr-4 border-none bg-white shadow-md sm:mr-auto"
			onclick={() => history.back()}
		>
			Back
		</Button>
	{/if}
	<HeaderSearch />
	<SelectMenu class="hidden sm:flex" items={languages} />
	<img class="ml-4 hidden h-8 sm:inline" src={asset('icons/logo.svg')} alt="Amazon Clone logo" />
</header>
