# Modul 5 Codelab

Laravel 12 codelab autentikasi JWT, middleware, upload file buku, CORS, dan Blade.

## Menjalankan

```bash
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve --host=127.0.0.1
```

Set `APP_URL=http://127.0.0.1:8000`. Detail skenario API ada di `POSTMAN.md`. Upload PATCH multipart dikirim sebagai POST dengan field `_method=PATCH` karena PHP tidak mem-parse multipart PATCH.
