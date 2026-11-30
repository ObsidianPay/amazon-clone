import { z } from 'zod';

export const CreateSessionRequestSchema = z.object({
	idToken: z.string().min(1)
});

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>;
