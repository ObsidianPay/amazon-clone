import { UserProfile } from '#lib/domain/UserProfile.js';
import type { SessionUser } from '#lib/types/domain/user.js';
import type { CartItemRequest } from '#lib/types/requests/cart.js';
import type { CreateCheckoutSessionResponse } from '#lib/types/responses/payment.js';
import type { Command, CommandHandler } from '../cqrs/types.js';
import { DomainError } from '../errors/DomainError.js';
import type { UserRepository } from '../repositories/UserRepository.js';
import type { CartPricingService } from '../services/CartPricingService.js';
import type { PaymentService } from '../services/PaymentService.js';

export class CreateCheckoutSessionCommand implements Command<CreateCheckoutSessionResponse> {
	declare readonly __result?: CreateCheckoutSessionResponse;

	constructor(
		readonly user: SessionUser,
		readonly items: CartItemRequest[],
		readonly origin: string
	) {}
}

export class CreateCheckoutSessionHandler implements CommandHandler<CreateCheckoutSessionCommand> {
	constructor(
		private readonly users: UserRepository,
		private readonly pricing: CartPricingService,
		private readonly payments: PaymentService
	) {}

	async execute({ user, items, origin }: CreateCheckoutSessionCommand) {
		const details = await this.users.findByEmail(user.email);
		if (!UserProfile.isComplete(details)) {
			throw new DomainError('Please update your shipping details', 422);
		}

		const cart = await this.pricing.price(items);
		const session = await this.payments.createCheckoutSession(user, details, cart, origin);

		return { url: session.url! };
	}
}
