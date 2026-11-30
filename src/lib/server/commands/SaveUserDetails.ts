import type { SessionUser } from '#lib/types/domain/user.js';
import type { SaveUserDetailsRequest } from '#lib/types/requests/user.js';
import type { Command, CommandHandler } from '../cqrs/types.js';
import type { UserRepository } from '../repositories/UserRepository.js';

export class SaveUserDetailsCommand implements Command<void> {
	declare readonly __result?: void;

	constructor(
		readonly user: SessionUser,
		readonly details: SaveUserDetailsRequest
	) {}
}

export class SaveUserDetailsHandler implements CommandHandler<SaveUserDetailsCommand> {
	constructor(private readonly users: UserRepository) {}

	async execute({ user, details }: SaveUserDetailsCommand) {
		const { address, state, country, zip, birth, phone } = details;

		await this.users.upsert(user.email, {
			name: user.name,
			email: user.email,
			photoURL: user.picture ?? `https://i.pravatar.cc/150?u=${user.email}`,
			address,
			state,
			country,
			zip,
			birth,
			phone
		});
	}
}
