import type { Product } from './product.js';

export type PaymentMethod = 'card' | 'cash';

export interface Order {
	id: string;
	/** Unix timestamp in seconds */
	created: number;
	amount: number;
	items: Product[];
	type: PaymentMethod;
}

export type NewOrder = Omit<Order, 'id' | 'created'>;
