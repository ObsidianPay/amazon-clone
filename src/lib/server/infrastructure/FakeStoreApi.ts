import type { Product } from '#lib/types/domain/product.js';
import { UpstreamError } from '../errors/DomainError.js';

/** Raw product shape returned by https://fakestoreapi.com */
export type FakeStoreProduct = Omit<Product, 'quantity' | 'discount'>;

export class FakeStoreApi {
	constructor(
		private readonly baseUrl = 'https://fakestoreapi.com',
		private readonly fetcher: typeof fetch = fetch
	) {}

	async listProducts(): Promise<FakeStoreProduct[]> {
		const res = await this.fetcher(`${this.baseUrl}/products`).catch(() => null);
		if (!res?.ok) {
			throw new UpstreamError(
				`The product catalogue is unavailable right now (${res?.status ?? 'network error'}).`
			);
		}

		return (await res.json()) as FakeStoreProduct[];
	}

	async getProduct(id: number): Promise<FakeStoreProduct | null> {
		const res = await this.fetcher(`${this.baseUrl}/products/${id}`).catch(() => null);
		if (!res) throw new UpstreamError('The product catalogue is unavailable right now.');
		if (res.status === 404) return null;
		if (!res.ok) throw new UpstreamError(`The product catalogue responded ${res.status}.`);

		// Unknown ids come back as an empty 200 body.
		const body = await res.text();
		return body ? (JSON.parse(body) as FakeStoreProduct) : null;
	}
}
