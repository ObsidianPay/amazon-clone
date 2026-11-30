import { z } from 'zod';

export const AddProductRequestSchema = z.object({
	title: z.string().trim().min(1, 'Name is required'),
	category: z.string().trim().min(1, 'Category is required'),
	description: z.string().trim().min(1, 'Description is required'),
	rating: z.number({ error: 'Rating is required' }).min(0).max(5),
	image: z.url('Image Url is required'),
	price: z.number({ error: 'Price is required' }).positive('Price is required'),
	offer: z.boolean().default(false)
});

export type AddProductRequest = z.infer<typeof AddProductRequestSchema>;
