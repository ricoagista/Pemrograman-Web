# Modul 5 Codelab

Laravel 12 codelab autentikasi JWT, middleware, upload file buku, CORS, dan Blade. Tidak mencakup role, Creator Studio, atau frontend React.

## Setup Laragon (Windows)

Jalankan dari terminal Laragon:

1. Start MySQL di Laragon dan buka terminal Laragon.
2. Buat database:
   ```bash
   mysql -u root -e "CREATE DATABASE codelab5_web CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   ```
   Alternatifnya, buat database dengan HeidiSQL.
3. Pasang dependency:
   ```bash
   composer install
   ```
4. Buat environment:
   ```bash
   copy .env.example .env
   ```
5. Buat application key:
   ```bash
   php artisan key:generate
   ```
6. Buat secret JWT, wajib sebelum login:
   ```bash
   php artisan jwt:secret
   ```
7. Jalankan migrasi dan seeder:
   ```bash
   php artisan migrate:fresh --seed
   ```
8. Buat symbolic link storage:
   ```bash
   php artisan storage:link
   ```
9. Bersihkan cache setelah migrasi selesai:
   ```bash
   php artisan optimize:clear
   ```
   `CACHE_STORE=database` membutuhkan tabel `cache`, sehingga perintah ini jangan dijalankan sebelum migrasi.
10. Jalankan server:
   ```bash
   php artisan serve --host=127.0.0.1
   ```

`APP_URL` pada `.env` harus bernilai `http://127.0.0.1:8000`.

## Endpoint

| Method | Endpoint | Akses |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Protected, `auth:api` |
| POST | `/api/auth/logout` | Protected, `auth:api` |
| GET/POST/GET/PATCH/DELETE | `/api/books` dan `/api/books/{book}` | Public |
| GET/POST/GET/PATCH/DELETE | `/api/members` dan `/api/members/{member}` | Public |
| POST | `/api/members/{member}/borrow-book` | Protected, `auth:api` |
| PATCH | `/api/members/{member}/return-book/{book}` | Protected, `auth:api` |
| GET | `/books` | Blade web |

Nama route `books.index` dipakai oleh API dan Blade, seperti contoh pada modul. Ini tidak bermasalah selama `route:cache` tidak dijalankan.

## Troubleshooting

| Error | Solusi |
|---|---|
| `[2002] No connection could be made` | MySQL belum jalan, atau port salah |
| `[1045] Access denied for user 'root'` | `DB_PASSWORD` tidak sesuai |
| `[1049] Unknown database` | Database belum dibuat atau nama tidak sama dengan `DB_DATABASE` |
| `could not find driver` | Aktifkan `pdo_mysql` di Laragon (Menu → PHP → Extensions) |
| `No application encryption key` | Jalankan `key:generate` / buat `.env` |
| `optimize:clear` gagal di tabel `cache` | Jalankan `migrate` dulu |
| Login error terkait secret | Jalankan `jwt:secret` |

Detail pengujian API ada di `POSTMAN.md`. Untuk upload PATCH multipart, kirim `POST` dengan field `_method=PATCH` karena PHP tidak membaca form-data pada method PATCH.
