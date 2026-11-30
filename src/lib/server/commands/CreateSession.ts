import type { Command, CommandHandler } from '../cqrs/types.js';
import type { SessionCookie, SessionService } from '../services/SessionService.js';

export class CreateSessionCommand implements Command<SessionCookie> {
	declare readonly __result?: SessionCookie;

	constructor(readonly idToken: string) {}
}

export class CreateSessionHandler implements CommandHandler<CreateSessionCommand> {
	constructor(private readonly sessions: SessionService) {}

	execute({ idToken }: CreateSessionCommand) {
		return this.sessions.create(idToken);
	}
}
