# FlipPlay – Demo Modul 6

Integrasi frontend Blade dengan REST API FlipPlay Laravel 12. Teknologi: Laravel, MySQL/SQLite, JWT, Blade, dan JavaScript native `fetch` tanpa framework JS atau bundler baru.

## Instalasi

```powershell
composer install
copy .env.example .env
New-Item database/database.sqlite -ItemType File
# set DB_CONNECTION=sqlite in .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

For Laragon MySQL, set `DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=flipplay`, `DB_USERNAME=root`, and `DB_PASSWORD=` in `.env`, then create the empty database before migrating.

Buka `http://127.0.0.1:8000`. Registrasi selalu menghasilkan role `user`; role creator hanya tersedia untuk akun creator yang sudah disediakan. Base URL frontend mengikuti origin browser. Jalankan tes browser dengan `node tests-e2e/demo.mjs` setelah server aktif. Untuk MySQL, isi `DB_*` di `.env`. Jangan gunakan `migrate:fresh` pada database berisi data.

## Akun demo

| Role | Email | Password |
|---|---|---|
| user | rico@flipplay.test | password |
| user | alice@flipplay.test | password |
| user | bob@flipplay.test | password |
| creator | creator@flipplay.test | creatorpassword |

## Endpoint API

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| POST | `/api/auth/register` | Tidak | Semua | Registrasi |
| POST | `/api/auth/login` | Tidak | Semua | Login, respons berisi `token` dan `user` |
| GET | `/api/auth/me` | JWT | Semua | Profil pengguna aktif |
| POST | `/api/auth/logout` | JWT | Semua | Blacklist token |
| GET | `/api/media` | Tidak | Semua | Daftar media, filter `search`, `aura`, `type` |
| GET | `/api/media/{media}` | Tidak | Semua | Detail media |
| GET | `/api/users/me/collection` | JWT | Semua | Koleksi pengguna token |
| POST | `/api/users/me/collection` | JWT | Semua | Tambah media ke koleksi |
| DELETE | `/api/users/me/collection/{media}` | JWT | Semua | Hapus dari koleksi |
| GET | `/api/creator-studio/media` | JWT | creator | Daftar media studio |
| POST | `/api/creator-studio/media` | JWT | creator | Tambah media multipart dengan field `file` |
| GET | `/api/creator-studio/media/{media}` | JWT | creator | Detail media studio |
| PUT/PATCH | `/api/creator-studio/media/{media}` | JWT | creator | Update media; upload frontend memakai POST + `_method=PATCH` |
| DELETE | `/api/creator-studio/media/{media}` | JWT | creator | Hapus media dan file |

Resource media menyediakan `file_url` dan `thumbnail_url`. File disimpan pada disk public di `storage/app/public/media`; `storage:link` wajib dijalankan.

## Struktur penting

- `routes/api.php`, `routes/web.php`: route API dan Blade.
- `app/Http/Controllers`, `Requests`, `Resources`, `Models`: backend Modul 5.
- `resources/views`: kerangka Blade.
- `public/js/api.js`: konfigurasi base URL, `apiFetch`, sesi, dan error.
- `public/js/*.js`: integrasi halaman dengan API.
- `docs/FlipPlay.postman_collection.json`: koleksi pengujian API.

## Production checklist

Gunakan `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` dan `JWT_SECRET` baru, jalankan `php artisan migrate --force` dan `php artisan storage:link`, serta isi CORS dengan domain frontend yang sebenarnya. Jangan commit `.env`.
