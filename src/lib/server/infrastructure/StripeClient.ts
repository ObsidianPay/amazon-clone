import { STRIPE_SECRET_KEY } from '$app/env/private';
import Stripe from 'stripe';

/** Lazily constructs the Stripe SDK so the secret is only read at runtime. */
export class StripeClient {
	#stripe: Stripe | undefined;

	get api(): Stripe {
		return (this.#stripe ??= new Stripe(STRIPE_SECRET_KEY));
	}
}
