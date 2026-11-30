import { redirect } from '@sveltejs/kit';
import { fail, superValidate } from 'sveltekit-superforms';
import { zod as zod4 } from 'sveltekit-superforms/adapters/zod4';
import { Navigation } from '#lib/domain/Navigation.js';
import { SaveUserDetailsCommand } from '#lib/server/commands/SaveUserDetails.js';
import { container } from '#lib/server/container.js';
import { GetUserDetailsQuery } from '#lib/server/queries/Users.js';
import { SaveUserDetailsRequestSchema } from '#lib/types/requests/user.js';
import type { Actions, PageServerLoad } from './$types';

const adapter = zod4(SaveUserDetailsRequestSchema);

export const load: PageServerLoad = async ({ locals }) => {
	const existing = await container.queries.execute(new GetUserDetailsQuery(locals.user!.email));

	return {
		form: existing
			? await superValidate({ ...existing, terms: false }, adapter, { errors: false })
			: await superValidate(adapter)
	};
};

export const actions: Actions = {
	default: async ({ request, locals, url }) => {
		const form = await superValidate(request, adapter);
		if (!form.valid) return fail(400, { form });

		await container.commands.execute(new SaveUserDetailsCommand(locals.user!, form.data));

		redirect(303, Navigation.safeNext(url.searchParams.get('next')));
	}
};
