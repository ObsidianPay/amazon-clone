import type { SessionUser } from '#lib/types/domain/user.js';
import { UnauthorizedError } from '../errors/DomainError.js';
import type { FirebaseAdmin } from '../infrastructure/FirebaseAdmin.js';

export interface SessionCookie {
	value: string;
	maxAgeSeconds: number;
}

/** Issues and verifies Firebase session cookies. */
export class SessionService {
	static readonly COOKIE_NAME = 'session';
	/** Firebase allows session cookies to last at most 14 days. */
	static readonly MAX_AGE_SECONDS = 14 * 24 * 60 * 60;
	/** Sessions may only be minted from a sign-in this recent. */
	static readonly MAX_SIGN_IN_AGE_SECONDS = 5 * 60;

	constructor(private readonly firebase: FirebaseAdmin) {}

	private get auth() {
		return this.firebase.auth;
	}

	async create(idToken: string): Promise<SessionCookie> {
		const decoded = await this.auth.verifyIdToken(idToken).catch(() => {
			throw new UnauthorizedError('Invalid sign in token');
		});

		if (Date.now() / 1000 - decoded.auth_time > SessionService.MAX_SIGN_IN_AGE_SECONDS) {
			throw new UnauthorizedError('Recent sign in required');
		}

		if (decoded.firebase.sign_in_provider === 'password' && !decoded.email_verified) {
			throw new UnauthorizedError('Email is not verified');
		}

		const value = await this.auth.createSessionCookie(idToken, {
			expiresIn: SessionService.MAX_AGE_SECONDS * 1000
		});

		return { value, maxAgeSeconds: SessionService.MAX_AGE_SECONDS };
	}

	async verify(cookie: string): Promise<SessionUser | null> {
		try {
			const decoded = await this.auth.verifySessionCookie(cookie, true);

			return {
				uid: decoded.uid,
				email: decoded.email ?? '',
				name: typeof decoded.name === 'string' ? decoded.name : (decoded.email ?? 'Customer'),
				picture: decoded.picture ?? null
			};
		} catch {
			return null;
		}
	}
}
