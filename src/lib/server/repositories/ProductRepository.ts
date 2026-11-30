import { shuffle } from '#lib/domain/collections.js';
import type { Product } from '#lib/types/domain/product.js';
import type { FakeStoreApi, FakeStoreProduct } from '../infrastructure/FakeStoreApi.js';

/**
 * Read-only catalogue backed by the FakeStore API. The (public) catalogue is
 * cached briefly so every page render doesn't hit the upstream API.
 */
export class ProductRepository {
	#cache: { products: Product[]; expires: number } | undefined;

	constructor(
		private readonly api: FakeStoreApi,
		private readonly ttlMs = 5 * 60 * 1000
	) {}

	async findAll(): Promise<Product[]> {
		if (this.#cache && this.#cache.expires > Date.now()) {
			return this.#cache.products;
		}

		const products = shuffle(await this.api.listProducts()).map((product) =>
			ProductRepository.toProduct(product)
		);
		this.#cache = { products, expires: Date.now() + this.ttlMs };

		return products;
	}

	async findById(id: number): Promise<Product | null> {
		const cached = (await this.findAll()).find((product) => product.id === id);
		if (cached) return cached;

		const product = await this.api.getProduct(id);
		return product ? ProductRepository.toProduct(product) : null;
	}

	async findByIds(ids: readonly number[]): Promise<Map<number, Product>> {
		const products = await Promise.all(ids.map((id) => this.findById(id)));
		return new Map(products.filter((p): p is Product => !!p).map((p) => [p.id, p]));
	}

	private static toProduct(raw: FakeStoreProduct): Product {
		return { ...raw, quantity: 1, discount: Math.random() >= 0.5 };
	}
}
