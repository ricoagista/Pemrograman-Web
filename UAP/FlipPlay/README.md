# FlipPlay – Demo Modul 6

FlipPlay adalah aplikasi media dengan Laravel REST API + JWT sebagai backend dan HTML/CSS/JavaScript statis sebagai frontend terpisah. Backend berjalan di `http://127.0.0.1:8000`, frontend di `http://127.0.0.1:5173`.

## Instalasi dan menjalankan

### Backend

```powershell
cd backend
composer install
copy .env.example .env
New-Item database/database.sqlite -ItemType File
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

SQLite adalah konfigurasi default. Untuk MySQL Laragon, buat database `flipplay`, lalu isi `DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=flipplay`, `DB_USERNAME=root`, dan `DB_PASSWORD=` di `backend/.env`. Jangan gunakan `migrate:fresh` pada database yang berisi data.

### Frontend

Di terminal lain:

```powershell
cd frontend
npm install
npm start
```

Atau dari folder Demo jalankan `./start-demo.ps1` (skrip memakai PHP Laragon pada path yang tercantum di dalamnya). Buka `http://127.0.0.1:5173/index.html`.

Tes browser setelah kedua server aktif:

```powershell
cd tests-e2e
npm install
node demo.mjs
```

Koleksi Postman: [`docs/FlipPlay.postman_collection.json`](docs/FlipPlay.postman_collection.json).

## Akun demo

| Role | Email | Password |
|---|---|---|
| user | rico@flipplay.test | password |
| user | alice@flipplay.test | password |
| user | bob@flipplay.test | password |
| creator | creator@flipplay.test | creatorpassword |

## Fitur dan API

- **Semua pengunjung:** melihat daftar media (`GET /api/media`) dan detail media (`GET /api/media/{media}`), dengan filter `search`, `aura`, dan `type`.
- **User:** registrasi (`POST /api/auth/register`), login/logout, melihat profil, melihat koleksi, menambah media ke koleksi, dan menghapusnya. Registrasi selalu membuat role `user`.
- **Creator:** login dengan akun creator, lalu memakai Creator Studio untuk melihat, menambah (multipart `file`), mengubah, dan menghapus media pada `/api/creator-studio/media`. Endpoint studio memerlukan JWT dan role `creator`.

File upload disimpan di `backend/storage/app/public/media`; `php artisan storage:link` diperlukan. CORS mengizinkan origin localhost/127.0.0.1 port 5173 (serta port 5500 yang tersedia di konfigurasi).

## Struktur penting

- `backend/routes/api.php`: route REST API.
- `frontend/`: halaman statis dan integrasi `fetch`.
- `start-demo.ps1`: menjalankan kedua server.
- `docs/FlipPlay.postman_collection.json`: koleksi Postman.
