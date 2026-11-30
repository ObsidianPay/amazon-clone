<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import SearchIcon from '@lucide/svelte/icons/search';
	import Fuse from 'fuse.js';
	import { fly } from 'svelte/transition';

	let query = $state('');
	let open = $state(false);
	let container: HTMLDivElement | undefined = $state();

	const fuse = $derived(new Fuse(page.data.products ?? [], { keys: ['title', 'category'] }));
	const results = $derived(query ? fuse.search(query) : []);

	const close = () => {
		open = false;
		query = '';
	};
</script>

<svelte:window
	onmousedown={(e: MouseEvent) => {
		if (open && container && !container.contains(e.target as Node)) open = false;
	}}
/>

<div bind:this={container} class="w-full sm:w-auto">
	<label
		class="relative flex w-full items-center rounded-lg bg-white py-1.5 pr-1 pl-2.5 text-sm shadow-md sm:mr-4 sm:w-auto"
	>
		<SearchIcon class="size-4 opacity-75" />
		<span class="sr-only">Search products</span>
		<input
			type="search"
			placeholder="Search..."
			bind:value={query}
			oninput={() => (open = query.length > 0)}
			onfocus={() => (open = query.length > 0)}
			onkeydown={(e) => e.key === 'Escape' && (open = false)}
			class="grow border-none bg-transparent px-2 placeholder:text-navy/50 focus:outline-none"
		/>
	</label>

	{#if open && results.length > 0}
		<ul
			transition:fly={{ y: -16, duration: 150 }}
			class="absolute top-full right-0 z-50 mx-6 my-4 scrollbar-hide max-h-80 w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl bg-white shadow-md md:right-12 md:m-4 md:max-h-96"
		>
			{#each results as { item } (item.id)}
				<li>
					<a
						href={resolve('/product/[id]', { id: String(item.id) })}
						onclick={close}
						class="flex items-center transition-colors duration-200 hover:bg-muted"
					>
						<span class="flex shrink-0 basis-18 items-center justify-center bg-white p-3">
							<img src={item.image} alt="" class="size-10 object-contain" loading="lazy" />
						</span>
						<span class="w-4/5 p-4 pl-2">
							<p class="line-clamp-1 text-sm font-medium">{item.title}</p>
							<small class="line-clamp-1 text-sm opacity-70">{item.description}</small>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</div>
