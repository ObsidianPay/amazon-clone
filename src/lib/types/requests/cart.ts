import { z } from 'zod';

/** A cart line as sent from the browser. Prices are re-checked on the server. */
export const CartItemSchema = z.object({
	id: z.number().int().positive(),
	title: z.string(),
	price: z.number().nonnegative(),
	description: z.string(),
	category: z.string(),
	image: z.string(),
	quantity: z.number().int().positive(),
	discount: z.boolean()
});

export const CartItemsSchema = z.array(CartItemSchema).min(1, 'Your cart is empty!');

export type CartItemRequest = z.infer<typeof CartItemSchema>;
