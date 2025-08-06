import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { db } from '$lib/server/db';
import { album, photo } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect, fail } from '@sveltejs/kit';

export const load = async ({ params, locals }) => {
  const user = locals.user;
  if (!user) throw redirect(302, '/login');

  const [albumRow] = await db
    .select()
    .from(album)
    .where(eq(album.id, params.albumId));

  if (!albumRow || albumRow.userId !== user.id) {
    throw redirect(302, '/albums');
  }

  const photos = await db
    .select()
    .from(photo)
    .where(eq(photo.albumId, albumRow.id));

  return { album: albumRow, photos };
};

export const actions = {
  upload: async ({ request }) => {
    const formData = await request.formData();
    const albumId = formData.get('albumId');
    const titles = formData
      .get('titles')
      ?.split(',')
      .map((t) => t.trim());
    const files = formData.getAll('images');

    if (!albumId || !files.length) {
      return fail(400, { message: 'Missing album or images' });
    }

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const title = titles?.[i] || file.name;
        const buffer = Buffer.from(await file.arrayBuffer());
        const filename = `${randomUUID()}-${file.name}`;
        const filepath = path.join('static/uploads', filename);

        await fs.writeFile(filepath, buffer);
        await db.insert(photo).values({
          id: randomUUID(),
          albumId,
          title,
          imageUrl: `/uploads/${filename}`,
          createdAt: new Date()
        });
      }
      return { success: true };
    } catch (err) {
      console.error('Photo upload failed:', err);
      return fail(500, { message: 'Failed to upload photos' });
    }
  },

  delete: async ({ request }) => {
    const formData = await request.formData();
    const photoId = formData.get('photoId');
    if (!photoId) {
      return fail(400, { message: 'Missing photo ID' });
    }

    try {
      const [row] = await db
        .select()
        .from(photo)
        .where(eq(photo.id, photoId));

      if (row) {
        const diskPath = path.join('static', row.imageUrl);
        await fs.unlink(diskPath).catch(() => {});

        await db.delete(photo).where(eq(photo.id, photoId));
      }

      return { success: true };
    } catch (err) {
      console.error('Photo delete failed:', err);
      return fail(500, { message: 'Failed to delete photo' });
    }
  }
};
