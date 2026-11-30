<script lang="ts">
	import { asset } from '$app/paths';
	import { currency, footerLinks, languages } from '#lib/data.js';
	import SelectMenu from './SelectMenu.svelte';
</script>

<footer class="mx-auto mt-auto flex w-full flex-col bg-[#eaeaea] sm:pl-24">
	<div class="bg-navy px-12 py-4 text-base text-white">
		<strong>Disclaimer:</strong> This is not the official Amazon Store. It is a redesign, built purely
		for educational purpose.
	</div>

	<div class="grid p-12 sm:grid-cols-2 lg:grid-cols-4">
		{#each footerLinks as link (link.title)}
			<div class="mb-4">
				<h6 class="mb-2 font-bold whitespace-nowrap">{link.title}</h6>
				<ul>
					{#each link.list as item (item)}
						<li
							class="mb-2 cursor-pointer text-sm whitespace-nowrap text-navy opacity-60 transition-all duration-200 hover:opacity-100"
						>
							{item}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>

	<div class="flex-col items-center border-t border-navy/5 px-12 py-8 md:flex md:flex-row">
		<img src={asset('icons/logo.svg')} alt="Amazon Clone logo" class="h-6 w-20 object-contain" />
		<span class="ml-4 text-sm whitespace-nowrap opacity-75">
			&copy; 2020 | Developed by
			<a
				href="https://github.com/MartsTech"
				class="border-b border-dotted border-brand text-brand transition-all duration-200 hover:border-destructive hover:text-destructive"
			>
				Martin Velkov
			</a>
		</span>
		<span class="m-4 ml-auto flex items-center pl-4">
			<SelectMenu items={languages} side="top" />
			<SelectMenu items={currency} side="top" class="mr-0" />
		</span>
	</div>
</footer>
