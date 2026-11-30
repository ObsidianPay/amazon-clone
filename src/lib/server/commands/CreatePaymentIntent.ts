import type { SessionUser } from '#lib/types/domain/user.js';
import type { CartItemRequest } from '#lib/types/requests/cart.js';
import type { CreatePaymentIntentResponse } from '#lib/types/responses/payment.js';
import type { Command, CommandHandler } from '../cqrs/types.js';
import type { CartPricingService } from '../services/CartPricingService.js';
import type { PaymentService } from '../services/PaymentService.js';

export class CreatePaymentIntentCommand implements Command<CreatePaymentIntentResponse> {
	declare readonly __result?: CreatePaymentIntentResponse;

	constructor(
		readonly user: SessionUser,
		readonly items: CartItemRequest[]
	) {}
}

export class CreatePaymentIntentHandler implements CommandHandler<CreatePaymentIntentCommand> {
	constructor(
		private readonly pricing: CartPricingService,
		private readonly payments: PaymentService
	) {}

	async execute({ user, items }: CreatePaymentIntentCommand) {
		const cart = await this.pricing.price(items);
		const intent = await this.payments.createPaymentIntent(user, cart);

		return {
			clientSecret: intent.client_secret!,
			paymentIntentId: intent.id,
			amount: cart.total
		};
	}
}
