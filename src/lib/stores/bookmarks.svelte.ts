import type { Product } from '#lib/types/domain/product.js';
import { persistedMap } from './persisted.svelte.js';

class BookmarkStore {
	#items = persistedMap<number, Product>('bookmarks');

	items = $derived(Array.from(this.#items.values()));
	total = $derived(this.#items.size);

	has = (id: number) => this.#items.has(id);

	toggle = (product: Product) => {
		if (this.#items.has(product.id)) {
			this.#items.delete(product.id);
		} else {
			this.#items.set(product.id, product);
		}
	};
}

export const bookmarks = new BookmarkStore();
