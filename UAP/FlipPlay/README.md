# FlipPlay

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

Atau dari root proyek jalankan `./start-demo.ps1` (skrip memakai PHP Laragon pada path yang tercantum di dalamnya). Buka `http://127.0.0.1:5173/index.html`.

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

### Rating media (B1)

Semua endpoint rating memerlukan header `Authorization: Bearer <token>` (JWT user login) dan hanya mengelola rating milik user tersebut. `user_id` selalu diambil dari token, bukan dari body request.

| Method | Endpoint | Body | Keterangan |
|---|---|---|---|
| `GET` | `/api/users/me/ratings` | - | Daftar rating milik sendiri beserta data `media` (200) |
| `POST` | `/api/users/me/ratings` | `{ "media_id": 1, "rating": 5 }` | Buat rating baru (201); duplikat user + media ditolak 422 |
| `PATCH` | `/api/users/me/ratings/{rating}` | `{ "rating": 4 }` | Ubah nilai rating milik sendiri (200) |
| `DELETE` | `/api/users/me/ratings/{rating}` | - | Hapus rating milik sendiri (200) |

Aturan dan respons:

- `rating` wajib integer 1-5; `media_id` wajib ada di tabel `media`.
- Label rating: `1` Sangat Buruk, `2` Buruk, `3` Cukup, `4` Baik, `5` Sangat Baik.
- Bentuk respons sukses (single): `{ "data": { "id", "media_id", "rating", "label", "media": { ... } } }`.
- Mengubah/menghapus rating milik user lain menghasilkan 403; rating yang tidak ada menghasilkan 404; validasi gagal dan duplikat menghasilkan 422.

Cara pakai di frontend:

1. Login sebagai user, lalu buka `detail.html?id=<id>` untuk memilih rating 1-5 dan menyimpan. Jika belum pernah menilai, frontend memanggil `POST`; jika sudah, memanggil `PATCH`. Saat belum login, tombol/opsi rating mengarahkan ke `login.html`.
2. Buka `ratings.html` (link **Rating Saya** di navbar) untuk melihat daftar rating, mengubah nilai, atau menghapus rating dengan konfirmasi. Halaman ini membaca `GET /api/users/me/ratings`, `PATCH`, dan `DELETE`.

Migrasi database: jalankan `php artisan migrate` (jangan `migrate:fresh` jika database sudah berisi data). File terkait: `backend/database/migrations/2026_12_28_000001_create_ratings_table.php`, `backend/app/Models/Rating.php`, `backend/app/Http/Controllers/RatingController.php`, `backend/app/Http/Requests/RatingRequest.php`, `backend/app/Http/Resources/RatingResource.php`, `frontend/ratings.html`, dan `frontend/js/ratings.js`.

## Belum selesai/kendala

- Belum ada fitur agregasi rata-rata rating atau menampilkan rating pengguna lain di katalog/detail; challenge ini hanya mengelola rating milik sendiri.
- Belum ada moderasi rating atau pembatasan jumlah rating selain satu rating per user per media (unique `user_id`, `media_id`).
- Pengujian frontend bergantung pada backend Laravel port 8000 dan frontend statis port 5173 yang berjalan bersamaan; JWT disimpan di `localStorage`.
- Konfigurasi `.env` (termasuk `APP_URL`) tetap lokal dan tidak di-commit.

## Struktur penting

- `backend/routes/api.php`: route REST API.
- `frontend/`: halaman statis dan integrasi `fetch`.
- `start-demo.ps1`: menjalankan kedua server.
- `docs/FlipPlay.postman_collection.json`: koleksi Postman.
