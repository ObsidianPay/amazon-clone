import { fail, message, superValidate } from 'sveltekit-superforms';
import { zod as zod4 } from 'sveltekit-superforms/adapters/zod4';
import { AddProductRequestSchema } from '#lib/types/requests/product.js';
import type { Actions, PageServerLoad } from './$types';

const adapter = zod4(AddProductRequestSchema);

export const load: PageServerLoad = async () => ({
	form: await superValidate(adapter)
});

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await superValidate(request, adapter);
		if (!form.valid) return fail(400, { form });

		// The catalogue is read-only (FakeStore API), so there is nowhere to persist this yet.
		return message(form, {
			type: 'success',
			text: `"${form.data.title}" is valid. Saving products isn't connected to a backend yet.`
		});
	}
};
