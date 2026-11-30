import { isHttpError, isRedirect, type RequestEvent } from '@sveltejs/kit';
import type { z } from 'zod';
import type { ApiErrorResponse } from '#lib/types/responses/api.js';
import { DomainError, UnauthorizedError, ValidationError } from '../errors/DomainError.js';

type EndpointHandler = (event: RequestEvent) => Promise<Response> | Response;

/** Helpers that adapt `+server.ts` handlers to the command/query layer. */
export class ApiEndpoint {
	/** Wraps a handler so domain errors become typed JSON error responses. */
	static handle(handler: EndpointHandler): EndpointHandler {
		return async (event) => {
			try {
				return await handler(event);
			} catch (error) {
				if (isRedirect(error) || isHttpError(error)) throw error;

				if (error instanceof DomainError) {
					return ApiEndpoint.error(error.message, error.status, {
						fieldErrors: error instanceof ValidationError ? error.fieldErrors : undefined
					});
				}

				console.error(error);
				return ApiEndpoint.error('Something went wrong. Please try again later.', 500);
			}
		};
	}

	static async body<TSchema extends z.ZodType>(
		request: Request,
		schema: TSchema
	): Promise<z.infer<TSchema>> {
		const json: unknown = await request.json().catch(() => undefined);
		const result = schema.safeParse(json);

		if (!result.success) {
			const issue = result.error.issues[0];
			throw new ValidationError(issue?.message ?? 'Invalid request body', {
				[issue?.path.join('.') || 'body']: [issue?.message ?? 'Invalid value']
			});
		}

		return result.data;
	}

	static user(event: RequestEvent) {
		if (!event.locals.user) throw new UnauthorizedError();
		return event.locals.user;
	}

	static json<TResponse>(data: TResponse, init?: ResponseInit) {
		return Response.json(data, init);
	}

	static error(message: string, status: number, extra: Omit<ApiErrorResponse, 'message'> = {}) {
		return Response.json({ message, ...extra } satisfies ApiErrorResponse, { status });
	}
}
