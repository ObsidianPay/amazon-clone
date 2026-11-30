import type { SessionUser } from '#lib/types/domain/user.js';
import type { CartItemRequest } from '#lib/types/requests/cart.js';
import type { RecordOrderResponse } from '#lib/types/responses/payment.js';
import type { Command, CommandHandler } from '../cqrs/types.js';
import type { OrderRepository } from '../repositories/OrderRepository.js';
import type { CartPricingService } from '../services/CartPricingService.js';
import type { PaymentService } from '../services/PaymentService.js';

/** Records an order after the browser has confirmed a card payment with Stripe. */
export class RecordCardOrderCommand implements Command<RecordOrderResponse> {
	declare readonly __result?: RecordOrderResponse;

	constructor(
		readonly user: SessionUser,
		readonly paymentIntentId: string,
		readonly items: CartItemRequest[]
	) {}
}

export class RecordCardOrderHandler implements CommandHandler<RecordCardOrderCommand> {
	constructor(
		private readonly payments: PaymentService,
		private readonly pricing: CartPricingService,
		private readonly orders: OrderRepository
	) {}

	async execute({ user, paymentIntentId, items }: RecordCardOrderCommand) {
		const intent = await this.payments.getSucceededPaymentIntent(user, paymentIntentId);

		// The PaymentIntent id doubles as the order id, so retries can't create duplicates.
		if (await this.orders.exists(user.email, intent.id)) {
			return { orderId: intent.id };
		}

		const cart = await this.pricing.price(items);
		const orderId = await this.orders.create(
			user.email,
			{ amount: intent.amount / 100, items: cart.items, type: 'card' },
			intent.id
		);

		return { orderId };
	}
}
