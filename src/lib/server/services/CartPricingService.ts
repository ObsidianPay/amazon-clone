import { Pricing } from '#lib/domain/Pricing.js';
import type { Product } from '#lib/types/domain/product.js';
import type { CartItemRequest } from '#lib/types/requests/cart.js';
import { ValidationError } from '../errors/DomainError.js';
import type { ProductRepository } from '../repositories/ProductRepository.js';

export interface PricedCart {
	items: Product[];
	subtotal: number;
	tax: number;
	total: number;
}

/**
 * Re-prices a browser-submitted cart against the catalogue so a tampered
 * price can never reach Stripe or an order document.
 */
export class CartPricingService {
	constructor(private readonly products: ProductRepository) {}

	async price(lines: CartItemRequest[]): Promise<PricedCart> {
		const catalogue = await this.products.findByIds(lines.map((line) => line.id));

		const items = lines.map((line) => {
			const product = catalogue.get(line.id);
			if (!product) throw new ValidationError(`"${line.title}" is no longer available`);

			return { ...product, discount: line.discount, quantity: line.quantity };
		});

		return {
			items,
			subtotal: Pricing.subtotal(items),
			tax: Pricing.tax(items),
			total: Pricing.grandTotal(items)
		};
	}
}
