# Codelab Modul 6

## Backend
Di folder `backend`, jalankan satu per satu:

```text
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```

Atur `.env` ke MySQL database `perpustakaan` (root tanpa password). Akun admin demo: `admin@perpustakaan.test` / `password123`.

## Frontend
Buka folder `frontend` dengan Live Server pada port 5500. URL API berada di `frontend/js/config.js`.

Troubleshooting: `Failed to fetch` berarti server mati atau CORS belum benar. `401/403` berarti token admin belum tersimpan, kedaluwarsa, atau akun bukan admin—bukan masalah CORS.
