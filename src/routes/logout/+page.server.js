import { redirect, fail } from '@sveltejs/kit';
import * as auth from '$lib/server/auth';

export const actions = {
	default: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}

		await auth.invalidateSession(event.locals.session.id);
		auth.deleteSessionTokenCookie(event);

		throw redirect(302, '/login');
	}
};
