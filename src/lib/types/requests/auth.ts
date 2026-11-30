import { z } from 'zod';

const email = z.email('Email is not in the correct format');
const password = z.string().min(1, 'Password is required');

export const LoginRequestSchema = z.object({ email, password });

export const RegisterRequestSchema = z.object({
	name: z.string().trim().min(1, 'Name is required'),
	email,
	password
});

export const PasswordResetRequestSchema = z.object({ email });

export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;
export type PasswordResetRequest = z.infer<typeof PasswordResetRequestSchema>;
