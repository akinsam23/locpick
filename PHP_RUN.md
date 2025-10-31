## Run the PHP API locally

Requirements:
- PHP 8.0+ with extensions: curl, pdo_pgsql

Environment variables (set in your shell or web server):
- `SUPABASE_URL` — e.g. https://YOUR-PROJECT.supabase.co
- `SUPABASE_SERVICE_ROLE_KEY` — service role key from Supabase
- `SUPABASE_DB_URI` — Postgres connection string for the Supabase project
  - Example: `postgres://USER:PASSWORD@HOST:5432/postgres`

Start the server:

```bash
cd locpick
set SUPABASE_URL=https://YOUR-PROJECT.supabase.co
set SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
set SUPABASE_DB_URI=postgres://USER:PASSWORD@HOST:5432/postgres
php -S 127.0.0.1:8000 -t public
```

Available endpoints (parity with the original server):
- `GET /make-server-abd19537/health`
- `POST /make-server-abd19537/signup`
- `POST /make-server-abd19537/verify-email`
- `POST /make-server-abd19537/login`
- `POST /make-server-abd19537/create-admin`
- `POST /make-server-abd19537/verify-admin-access`
- `GET /make-server-abd19537/news`
- `POST /make-server-abd19537/news` (requires Authorization: Bearer <token>)
- `POST /make-server-abd19537/upload` (multipart form-data, file field "file")
- `PATCH /make-server-abd19537/news/:id/approve` (admin)
- `PATCH /make-server-abd19537/news/:id/reject` (admin)

Notes:
- This implementation stores structured data in the `kv_store_abd19537` table, matching the original TypeScript server.
- Supabase Storage signed URL generation is not performed server-side in this PHP version; returned media URLs use the `storage:` prefix. The client can request signed URLs as needed.


