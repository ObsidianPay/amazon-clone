import type { StripeCardElementChangeEvent } from '@stripe/stripe-js';
import { cart } from '#lib/stores/cart.svelte.js';
import { ui } from '#lib/stores/ui.svelte.js';
import type { PaymentMethod } from '#lib/types/domain/order.js';
import type { UserDetails } from '#lib/types/domain/user.js';
import { api, type ApiClient } from './ApiClient.js';
import { PaymentClient } from './PaymentClient.js';

/** State machine behind the payment page: card, cash and Stripe-hosted checkout. */
export class CheckoutController {
	method = $state<PaymentMethod>('card');
	cardHolder = $state('');
	cardComplete = $state(false);
	error = $state<string | null>(null);
	processing = $state(false);
	orderId = $state<string | null>(null);
	success = $state(false);

	#clientSecret: string | null = null;
	#paymentIntentId = $state<string | null>(null);

	readonly canPay = $derived(
		this.method === 'cash' ||
			(!!this.#paymentIntentId && this.cardComplete && this.cardHolder.trim() !== '' && !this.error)
	);
	readonly pendingOrderId = $derived(this.#paymentIntentId);

	constructor(
		private readonly details: UserDetails,
		private readonly payments = new PaymentClient(),
		private readonly client: ApiClient = api
	) {}

	/** Svelte action: mounts the Stripe card element into `node`. */
	readonly cardElement = (node: HTMLElement) => {
		this.payments
			.mountCard(node, (event) => this.onCardChange(event))
			.catch((error: Error) => (this.error = error.message));

		return { destroy: () => this.payments.unmountCard() };
	};

	async preparePaymentIntent() {
		if (cart.items.length === 0) return;

		try {
			const intent = await this.client.createPaymentIntent(cart.items);
			this.#clientSecret = intent.clientSecret;
			this.#paymentIntentId = intent.paymentIntentId;
		} catch {
			this.error = 'Some error occurred. Try again later.';
		}
	}

	async payWithCard() {
		if (!this.#clientSecret) {
			this.error = 'An error occurred. Please try again.';
			return;
		}

		this.processing = true;
		this.payments.setCardDisabled(true);

		try {
			const paymentIntentId = await ui.track(
				this.payments.confirmCard(this.#clientSecret, this.cardHolder, this.details)
			);
			const { orderId } = await this.client.recordCardOrder({ paymentIntentId, items: cart.items });
			this.complete(orderId);
		} catch (error) {
			this.error = (error as Error).message;
			this.payments.setCardDisabled(false);
		} finally {
			this.processing = false;
		}
	}

	async payWithStripeCheckout() {
		this.processing = true;

		try {
			const { url } = await ui.track(this.client.createCheckoutSession(cart.items));
			window.location.href = url;
		} catch (error) {
			this.error = (error as Error).message;
			this.processing = false;
		}
	}

	complete(orderId: string) {
		this.orderId = orderId;
		this.success = true;
		this.error = null;
		setTimeout(() => cart.clear(), 2000);
	}

	private onCardChange(event: StripeCardElementChangeEvent) {
		this.cardComplete = event.complete;
		this.error = event.error?.message ?? null;
	}
}
