import { mysqlTable, serial, int, varchar, datetime, text } from 'drizzle-orm/mysql-core';

//
// USERS
//
export const user = mysqlTable('user', {
	id: varchar('id', { length: 255 }).primaryKey(),
	age: int('age'),
	username: varchar('username', { length: 32 }).notNull().unique(),
	passwordHash: varchar('password_hash', { length: 255 }).notNull()
});

//
// SESSIONS
//
export const session = mysqlTable('session', {
	id: varchar('id', { length: 255 }).primaryKey(),
	userId: varchar('user_id', { length: 255 })
		.notNull()
		.references(() => user.id),
	expiresAt: datetime('expires_at').notNull()
});

//
// ALBUMS
//
export const album = mysqlTable('album', {
	id: varchar('id', { length: 255 }).primaryKey(),
	userId: varchar('user_id', { length: 255 })
		.notNull()
		.references(() => user.id),
	title: varchar('title', { length: 255 }).notNull(),
	coverUrl: text('cover_url').notNull(),
	createdAt: datetime('created_at').default(new Date().toISOString())
});

//
// PHOTOS
//
export const photo = mysqlTable('photo', {
	id: varchar('id', { length: 255 }).primaryKey(),
	albumId: varchar('album_id', { length: 255 })
		.notNull()
		.references(() => album.id),
	title: varchar('title', { length: 255 }).notNull(),
	imageUrl: text('url').notNull(),
	createdAt: datetime('uploaded_at').default(new Date().toISOString())
});
