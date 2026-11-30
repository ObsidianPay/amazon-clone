import { z } from 'zod';

export const SaveUserDetailsRequestSchema = z.object({
	address: z.string().trim().min(1, 'Address is required'),
	state: z.string().trim().min(1, 'State is required'),
	country: z.string().min(1, 'Country is required'),
	zip: z.string().trim().regex(/^\d+$/, 'ZIP is required'),
	birth: z.iso.date('Date of Birth is required'),
	phone: z
		.string()
		.trim()
		.regex(/^(\+\d{1,3}[- ]?)?\d{10}$/, 'Phone number is not in the correct format'),
	terms: z.boolean().refine((accepted) => accepted, 'Accept Terms & Conditions is required')
});

export type SaveUserDetailsRequest = z.infer<typeof SaveUserDetailsRequestSchema>;
