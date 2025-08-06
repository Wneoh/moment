import { db } from '$lib/server/db';
import { album } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect, fail } from '@sveltejs/kit';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

export const load = async ({ locals }) => {
	if (!locals.user) throw redirect(302, '/login');

	const albums = await db
		.select()
		.from(album)
		.where(eq(album.userId, locals.user.id))
		.orderBy(album.createdAt);

	return { albums };
};

export const actions = {
	add: async ({ request, locals }) => {
		if (!locals.user) throw redirect(302, '/login');

		const formData = await request.formData();
		const title = formData.get('title');
		const file = formData.get('cover');

		if (typeof title !== 'string' || !file || !(file instanceof File)) {
			return fail(400, { message: 'Invalid form submission' });
		}

		const ext = path.extname(file.name);
		const filename = `${randomUUID()}${ext}`;
		const filePath = path.resolve('static/uploads', filename);

		await fs.mkdir(path.dirname(filePath), { recursive: true });
		await fs.writeFile(filePath, new Uint8Array(await file.arrayBuffer()));

		await db.insert(album).values({
			id: randomUUID(),
			userId: locals.user.id,
			title,
			coverUrl: `/uploads/${filename}`,
			createdAt: new Date()
		});

		return { success: true };
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) throw redirect(302, '/login');

		const formData = await request.formData();
		const albumId = formData.get('albumId');
		const coverUrl = formData.get('coverUrl');

		if (!albumId || typeof albumId !== 'string') {
			return fail(400, { message: 'Invalid album ID' });
		}

		await db.delete(album).where(eq(album.id, albumId));

		if (coverUrl && typeof coverUrl === 'string') {
			try {
				await fs.unlink(path.resolve('static', coverUrl));
			} catch (e) {
				console.warn('Cover file not found:', coverUrl);
			}
		}

		return { success: true };
	}
};
