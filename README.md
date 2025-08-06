# Photo Album API

A lightweight SvelteKit application backed by Drizzle-ORM for creating and managing photo albums and images. Before you start the server, make sure to run the necessary MySQL table-creation scripts.

---

## 🛠️ Prerequisites

- **Node.js** v22.12.0 or later  
- **Docker** (optional) — if you'd like to run MySQL in a container  
- **Database schema** — SQL commands for creating all tables can be found in `src/lib/server/db/migration.txt`

---

## 📝 Overview

**Moment** lets you register an account, create albums, and upload or remove photos with ease. Browse into any album to add new images or delete existing ones as you capture life’s best moments.

---

## 🚧 Challenges

I ran into a few bumps working with Svelte’s reactivity and routing syntax. By starting with small examples and diving into the official docs, I mastered how state and page reloads behave in SvelteKit.

---

## ⚠️ Assumptions

- User sessions do not expire automatically  
- No bulk-delete functionality for albums or photos  
- No confirmation modals before deleting items  
- Albums and photos listings are not paginated  
- No TS, only JS
