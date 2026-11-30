import { redirect } from '@sveltejs/kit';
import { fail, message, superValidate } from 'sveltekit-superforms';
import { zod as zod4 } from 'sveltekit-superforms/adapters/zod4';
import { UserProfile } from '#lib/domain/UserProfile.js';
import { PlaceCashOrderCommand } from '#lib/server/commands/PlaceCashOrder.js';
import { container } from '#lib/server/container.js';
import { DomainError } from '#lib/server/errors/DomainError.js';
import { GetUserDetailsQuery } from '#lib/server/queries/Users.js';
import { PlaceCashOrderRequestSchema } from '#lib/types/requests/payment.js';
import type { Actions, PageServerLoad } from './$types';

const adapter = zod4(PlaceCashOrderRequestSchema);

export const load: PageServerLoad = async ({ locals }) => {
	const details = await container.queries.execute(new GetUserDetailsQuery(locals.user!.email));

	if (!UserProfile.isComplete(details)) {
		redirect(303, '/auth/welcome?next=/payment');
	}

	return { details, cashForm: await superValidate(adapter) };
};

export const actions: Actions = {
	cash: async ({ request, locals }) => {
		const form = await superValidate(request, adapter);
		if (!form.valid) return fail(400, { form });

		try {
			const { orderId } = await container.commands.execute(
				new PlaceCashOrderCommand(locals.user!, form.data.items)
			);
			return message(form, { type: 'success', text: orderId });
		} catch (error) {
			if (!(error instanceof DomainError)) throw error;
			return message(form, { type: 'error', text: error.message }, { status: error.status });
		}
	}
};
