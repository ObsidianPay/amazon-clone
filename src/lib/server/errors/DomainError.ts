/** An expected failure with a user-facing message and HTTP status. */
export class DomainError extends Error {
	constructor(
		message: string,
		readonly status: 400 | 401 | 403 | 404 | 409 | 422 | 502 = 400
	) {
		super(message);
		this.name = new.target.name;
	}
}

export class NotFoundError extends DomainError {
	constructor(message = 'Not found') {
		super(message, 404);
	}
}

export class UnauthorizedError extends DomainError {
	constructor(message = 'You need to sign in first') {
		super(message, 401);
	}
}

/** A dependency such as the product API or Stripe failed or is unreachable. */
export class UpstreamError extends DomainError {
	constructor(message: string) {
		super(message, 502);
	}
}

export class ValidationError extends DomainError {
	constructor(
		message: string,
		readonly fieldErrors: Record<string, string[] | undefined> = {}
	) {
		super(message, 422);
	}
}
