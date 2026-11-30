import { Pricing } from '#lib/domain/Pricing.js';
import type { Product } from '#lib/types/domain/product.js';
import { persistedMap } from './persisted.svelte.js';

class CartStore {
	#items = persistedMap<number, Product>('cart');

	items = $derived(Array.from(this.#items.values()));
	total = $derived(Pricing.subtotal(this.items));
	totalItems = $derived(this.items.reduce((sum, item) => sum + item.quantity, 0));

	has = (id: number) => this.#items.has(id);

	add = (product: Product) => {
		const item = this.#items.get(product.id);
		this.#items.set(product.id, { ...product, quantity: (item?.quantity ?? 0) + 1 });
	};

	/** Decrements the quantity, removing the item when it reaches zero. */
	remove = (id: number) => {
		const item = this.#items.get(id);
		if (!item) return;

		if (item.quantity > 1) {
			this.#items.set(id, { ...item, quantity: item.quantity - 1 });
		} else {
			this.#items.delete(id);
		}
	};

	removeAll = (id: number) => {
		this.#items.delete(id);
	};

	clear = () => {
		this.#items.clear();
	};
}

export const cart = new CartStore();
