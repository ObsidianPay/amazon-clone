import { error } from '@sveltejs/kit';
import { DomainError } from '../errors/DomainError.js';

/** Adapts command/query results for `load` functions and form actions. */
export class PageLoad {
	/** Awaits `task`, converting a `DomainError` into a SvelteKit HTTP error page. */
	static async unwrap<T>(task: Promise<T>): Promise<T> {
		try {
			return await task;
		} catch (cause) {
			if (cause instanceof DomainError) error(cause.status, cause.message);
			throw cause;
		}
	}
}
