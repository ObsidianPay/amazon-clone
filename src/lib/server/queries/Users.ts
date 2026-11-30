import type { SessionUser, UserDetails } from '#lib/types/domain/user.js';
import type { Query, QueryHandler } from '../cqrs/types.js';
import type { UserRepository } from '../repositories/UserRepository.js';
import type { SessionService } from '../services/SessionService.js';

export class GetUserDetailsQuery implements Query<UserDetails | null> {
	declare readonly __result?: UserDetails | null;

	constructor(readonly email: string) {}
}

export class GetUserDetailsHandler implements QueryHandler<GetUserDetailsQuery> {
	constructor(private readonly users: UserRepository) {}

	execute({ email }: GetUserDetailsQuery) {
		return this.users.findByEmail(email);
	}
}

export class AuthenticateSessionQuery implements Query<SessionUser | null> {
	declare readonly __result?: SessionUser | null;

	constructor(readonly cookie: string) {}
}

export class AuthenticateSessionHandler implements QueryHandler<AuthenticateSessionQuery> {
	constructor(private readonly sessions: SessionService) {}

	execute({ cookie }: AuthenticateSessionQuery) {
		return this.sessions.verify(cookie);
	}
}
