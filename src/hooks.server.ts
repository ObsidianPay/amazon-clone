import { sequence } from '@sveltejs/kit/hooks';
import { container } from '#lib/server/container.js';

export const handle = sequence(...container.middleware.map((middleware) => middleware.handle));
