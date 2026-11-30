import type { Product } from '#lib/types/domain/product.js';

type PricedLine = Pick<Product, 'price' | 'quantity'>;

/** Pure pricing rules shared by the browser and the server. */
export class Pricing {
	static readonly DELIVERY_CHARGE = 6.99;
	static readonly TAX_RATE = 0.05;
	static readonly FREE_DELIVERY_THRESHOLD = 25;

	static round(value: number) {
		return Math.round(value * 100) / 100;
	}

	static subtotal(items: PricedLine[]) {
		return Pricing.round(items.reduce((sum, { price, quantity }) => sum + price * quantity, 0));
	}

	static tax(items: PricedLine[]) {
		return Pricing.round(Pricing.subtotal(items) * Pricing.TAX_RATE);
	}

	static grandTotal(items: PricedLine[]) {
		return Pricing.round(Pricing.subtotal(items) + Pricing.tax(items) + Pricing.DELIVERY_CHARGE);
	}

	/** The fake "original" price shown struck through on discounted items. */
	static listPrice(price: number) {
		return (price + price * 0.25).toFixed() + '.99';
	}

	/** Stripe amounts are integer cents. */
	static toCents(amount: number) {
		return Math.round(amount * 100);
	}
}
