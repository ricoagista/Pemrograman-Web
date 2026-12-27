# Modul 5 Codelab 1-4 — REST API Perpustakaan

## Setup
```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan storage:link
php artisan serve
```
Atur koneksi database di `.env`. Admin seeder: `admin@gmail.com` / `11223344`.

## Endpoint dan akses
- Public: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/books`, `GET /api/books/{id}`.
- User/admin: `GET /api/auth/me`, `POST /api/auth/logout` dengan Bearer token.
- Admin saja: POST/PUT/PATCH/DELETE books, seluruh CRUD members, borrow dan return.
- Upload sampul memakai field `file_path` (jpg/jpeg/png/webp, maksimum 10 MB). Untuk update dengan file, gunakan POST dengan form-data `_method=PATCH` karena multipart PATCH/PUT tidak dibaca Laravel secara native.

Periksa route dengan `php artisan route:list --path=api`. Collection Postman tersedia di folder `postman/`; gunakan collection variable `base_url` dan `token`.
