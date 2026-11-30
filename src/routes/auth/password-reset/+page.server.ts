import { superValidate } from 'sveltekit-superforms';
import { zod as zod4 } from 'sveltekit-superforms/adapters/zod4';
import { PasswordResetRequestSchema } from '#lib/types/requests/auth.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	form: await superValidate(zod4(PasswordResetRequestSchema))
});
