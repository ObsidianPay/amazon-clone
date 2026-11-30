import { z } from 'zod';
import { CartItemsSchema } from './cart.js';

export const CreatePaymentIntentRequestSchema = z.object({
	items: CartItemsSchema
});

export const RecordCardOrderRequestSchema = z.object({
	paymentIntentId: z.string().startsWith('pi_'),
	items: CartItemsSchema
});

export const PlaceCashOrderRequestSchema = z.object({
	items: CartItemsSchema
});

export const CreateCheckoutSessionRequestSchema = z.object({
	items: CartItemsSchema
});

export type CreatePaymentIntentRequest = z.infer<typeof CreatePaymentIntentRequestSchema>;
export type RecordCardOrderRequest = z.infer<typeof RecordCardOrderRequestSchema>;
export type PlaceCashOrderRequest = z.infer<typeof PlaceCashOrderRequestSchema>;
export type CreateCheckoutSessionRequest = z.infer<typeof CreateCheckoutSessionRequestSchema>;
