import type { Handle } from '@sveltejs/kit/hooks';

/** A unit of request processing that composes into `hooks.server.ts` via `sequence`. */
export interface Middleware {
	readonly handle: Handle;
}
