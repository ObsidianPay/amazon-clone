<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';

	interface Props {
		image: string;
		title: string;
		description: string;
		action: string;
	}

	let { image, title, description, action }: Props = $props();
</script>

<div class="flex flex-col space-y-10 md:flex-row md:space-y-0 md:space-x-10">
	<div class="flex flex-[60%] items-center justify-center p-8">
		<img src={image} alt="" class="max-h-64 w-full object-contain px-8 py-4" />
	</div>
	<Card.Root class="self-start shadow-sm">
		<Card.Header>
			<Card.Title class="text-2xl font-semibold">{title}</Card.Title>
		</Card.Header>
		<Card.Content>
			<p class="mb-8">{description}</p>
			<Button href={resolve('/')} size="lg" class="px-6 font-bold">{action}</Button>
		</Card.Content>
	</Card.Root>
</div>
