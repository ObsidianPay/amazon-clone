import { STRIPE_SHIPPING_RATE_ID, STRIPE_TAX_RATE_ID } from '$app/env/private';
import type Stripe from 'stripe';
import { Pricing } from '#lib/domain/Pricing.js';
import type { SessionUser, UserDetails } from '#lib/types/domain/user.js';
import { DomainError } from '../errors/DomainError.js';
import type { StripeClient } from '../infrastructure/StripeClient.js';
import type { PricedCart } from './CartPricingService.js';

const CURRENCY = 'usd';

export class PaymentService {
	constructor(private readonly stripe: StripeClient) {}

	async createPaymentIntent(user: SessionUser, cart: PricedCart) {
		const description = cart.items
			.map((item) => `${item.title.replaceAll(' ', '').substring(0, 15)}_${item.quantity}`)
			.join(', ');

		return this.stripe.api.paymentIntents.create({
			amount: Pricing.toCents(cart.total),
			currency: CURRENCY,
			description: `Amazon Clone Order for ${cart.total.toFixed(2)} USD: ${description}`,
			receipt_email: user.email,
			metadata: { uid: user.uid, email: user.email }
		});
	}

	/** Returns the PaymentIntent only if it succeeded and belongs to `user`. */
	async getSucceededPaymentIntent(user: SessionUser, id: string) {
		const intent = await this.stripe.api.paymentIntents.retrieve(id);

		if (intent.metadata.uid !== user.uid) {
			throw new DomainError('This payment does not belong to you', 403);
		}
		if (intent.status !== 'succeeded') {
			throw new DomainError(`Payment has not completed (status: ${intent.status})`, 409);
		}

		return intent;
	}

	async createCheckoutSession(
		user: SessionUser,
		details: UserDetails,
		cart: PricedCart,
		origin: string
	) {
		const session = await this.stripe.api.checkout.sessions.create({
			mode: 'payment',
			line_items: cart.items.map((product): Stripe.Checkout.SessionCreateParams.LineItem => ({
				quantity: product.quantity,
				tax_rates: STRIPE_TAX_RATE_ID ? [STRIPE_TAX_RATE_ID] : undefined,
				price_data: {
					currency: CURRENCY,
					unit_amount: Pricing.toCents(product.price),
					product_data: {
						name: product.title,
						description: product.description,
						images: [product.image]
					}
				}
			})),
			shipping_options: STRIPE_SHIPPING_RATE_ID
				? [{ shipping_rate: STRIPE_SHIPPING_RATE_ID }]
				: undefined,
			payment_intent_data: {
				shipping: {
					name: details.name,
					phone: details.phone,
					address: {
						line1: details.address,
						state: details.state,
						country: details.country,
						postal_code: details.zip
					}
				}
			},
			customer_email: user.email,
			success_url: `${origin}/orders`,
			cancel_url: `${origin}/payment`,
			metadata: { uid: user.uid, email: user.email }
		});

		if (!session.url) throw new DomainError('Stripe did not return a checkout URL', 502);

		return session;
	}
}
