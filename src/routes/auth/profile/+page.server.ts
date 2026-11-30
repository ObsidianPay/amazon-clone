import { redirect } from '@sveltejs/kit';
import { UserProfile } from '#lib/domain/UserProfile.js';
import { container } from '#lib/server/container.js';
import { GetUserDetailsQuery } from '#lib/server/queries/Users.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const details = await container.queries.execute(new GetUserDetailsQuery(locals.user!.email));

	if (!UserProfile.isComplete(details)) {
		redirect(303, '/auth/welcome?next=/auth/profile');
	}

	return { details };
};
