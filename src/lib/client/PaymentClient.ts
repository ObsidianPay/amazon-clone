import { PUBLIC_STRIPE_PUBLIC_KEY } from '$app/env/public';
import {
	loadStripe,
	type Stripe,
	type StripeCardElement,
	type StripeCardElementChangeEvent,
	type StripeCardElementOptions
} from '@stripe/stripe-js';
import type { UserDetails } from '#lib/types/domain/user.js';

const CARD_STYLE: StripeCardElementOptions['style'] = {
	base: {
		fontSize: '20px',
		fontWeight: '800',
		fontFamily: 'Nunito Sans, sans-serif',
		iconColor: '#fff',
		color: '#fff',
		textShadow: '1px 1px 2px rgba(26,26,44,0.25)',
		'::placeholder': { color: 'rgba(255,255,255,0.75)', textShadow: 'none' },
		':-webkit-autofill': { color: '#fff' }
	},
	invalid: { color: '#fee', textShadow: '2px 2px 4px red' }
};

/** Owns the Stripe.js instance and the mounted card element for the payment page. */
export class PaymentClient {
	#stripe: Promise<Stripe | null> | undefined;
	#card: StripeCardElement | undefined;

	private get stripe() {
		return (this.#stripe ??= loadStripe(PUBLIC_STRIPE_PUBLIC_KEY));
	}

	async mountCard(node: HTMLElement, onChange: (event: StripeCardElementChangeEvent) => void) {
		const stripe = await this.stripe;
		if (!stripe) throw new Error('Stripe failed to load');

		const elements = stripe.elements({
			fonts: [
				{ cssSrc: 'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@800&display=swap' }
			]
		});

		this.#card = elements.create('card', { style: CARD_STYLE });
		this.#card.on('change', onChange);
		this.#card.mount(node);
	}

	unmountCard() {
		this.#card?.destroy();
		this.#card = undefined;
	}

	setCardDisabled(disabled: boolean) {
		this.#card?.update({ disabled });
	}

	/** Confirms the PaymentIntent with the mounted card. Resolves to the intent id. */
	async confirmCard(clientSecret: string, cardHolder: string, details: UserDetails) {
		const stripe = await this.stripe;
		if (!stripe || !this.#card) throw new Error('An error occurred. Please try again.');

		const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
			payment_method: {
				card: this.#card,
				billing_details: {
					name: cardHolder,
					phone: details.phone,
					email: details.email,
					address: {
						line1: details.address,
						state: details.state,
						country: details.country,
						postal_code: details.zip
					}
				}
			},
			receipt_email: details.email
		});

		if (error) throw new Error(error.message ?? 'Your card could not be charged.');
		if (paymentIntent?.status !== 'succeeded') {
			throw new Error(`Payment ${paymentIntent?.status ?? 'failed'}. Please try again.`);
		}

		return paymentIntent.id;
	}
}
