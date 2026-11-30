// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { Product, SessionUser } from '#lib/types/domain/index.js';
import type { FormMessage } from '#lib/types/responses/form.js';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: SessionUser | null;
		}
		interface PageData {
			user: SessionUser | null;
			products: Product[];
		}
		// interface PageState {}
		// interface Platform {}

		namespace Superforms {
			type Message = FormMessage;
		}
	}
}

export {};
