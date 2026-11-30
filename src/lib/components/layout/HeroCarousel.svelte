<script lang="ts">
	import { asset } from '$app/paths';
	import Autoplay from 'embla-carousel-autoplay';
	import * as Carousel from '#lib/components/ui/carousel/index.js';

	const slides = [
		asset('images/slides/one.jpg'),
		asset('images/slides/two.jpg'),
		asset('images/slides/three.jpg'),
		asset('images/slides/four.jpg'),
		asset('images/slides/five.jpg')
	];
	const autoplay = Autoplay({ delay: 5000, stopOnInteraction: false });
</script>

<Carousel.Root
	opts={{ loop: true, duration: 20 }}
	plugins={[autoplay]}
	class="overflow-hidden shadow-md sm:m-12 sm:rounded-lg"
>
	<Carousel.Content class="ml-0">
		{#each slides as slide, i (slide)}
			<Carousel.Item class="pl-0">
				<img
					src={slide}
					alt="Promotion {i + 1}"
					class="w-full"
					loading={i === 0 ? 'eager' : 'lazy'}
				/>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
</Carousel.Root>
