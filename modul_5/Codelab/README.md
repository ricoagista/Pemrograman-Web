# Codelab 4 → Modul 5: REST API Perpustakaan dengan Autentikasi JWT, Middleware & File Upload (Laravel 12)

Modul ini melanjutkan REST API perpustakaan dari Modul 4 dengan autentikasi JWT dan middleware `auth:api`. Modul ini juga menambahkan upload file buku, URL file publik, konfigurasi CORS, serta halaman Blade untuk menampilkan daftar buku.

## Fitur

- Autentikasi JWT: register, login, melihat profil (`me`), dan logout.
- Proteksi route menggunakan middleware `auth:api`.
- Upload dan validasi file pada data buku.
- Akses file buku melalui URL publik.
- Konfigurasi CORS untuk frontend pada origin berbeda.
- Halaman Blade `/books` untuk melihat daftar buku dan tombol file.

## Requirement

- PHP 8.2 atau lebih tinggi, sesuai `composer.json`.
- Composer.
- MySQL melalui Laragon.
- Postman.

## Setup (Laragon, Windows)

Jalankan langkah berikut secara berurutan:

1. Pilih **Start All** di Laragon. Pastikan MySQL berjalan, lalu buka terminal Laragon.
2. Clone repository dan masuk ke direktori Codelab:

   ```bash
   git clone https://github.com/ricoagista/Pemrograman-Web.git
   cd Pemrograman-Web/modul_5/Codelab
   ```

3. Buat database:

   ```bash
   mysql -u root -e "CREATE DATABASE codelab5_web CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   ```

   Database juga dapat dibuat melalui HeidiSQL.

4. Pasang dependency:

   ```bash
   composer install
   ```

5. Salin file environment, lalu periksa nilai database dan URL berikut:

   ```bash
   copy .env.example .env
   ```

   ```dotenv
   DB_DATABASE=codelab5_web
   DB_USERNAME=root
   DB_PASSWORD=
   APP_URL=http://127.0.0.1:8000
   ```

6. Buat application key:

   ```bash
   php artisan key:generate
   ```

7. Buat secret JWT. Langkah ini wajib, karena tanpa secret login akan error:

   ```bash
   php artisan jwt:secret
   ```

8. Jalankan migrasi dan seeder:

   ```bash
   php artisan migrate:fresh --seed
   ```

9. Buat symbolic link untuk storage:

   ```bash
   php artisan storage:link
   ```

10. Jalankan server:

    ```bash
    php artisan serve --host=127.0.0.1
    ```

Catatan:

- `php artisan optimize:clear` hanya boleh dijalankan setelah `migrate`, karena cache menggunakan tabel database. Jika dijalankan lebih awal, akan muncul error bahwa tabel `cache` tidak ditemukan.
- Project ini menggunakan MySQL, bukan SQLite.

### Ulang dari awal

Gunakan perintah berikut untuk menghapus tabel dan mengisi ulang data seeder:

```bash
php artisan migrate:fresh --seed
```

Data member dummy tidak akan menggandakan karena tabel dibuat ulang.

## Daftar Endpoint

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Mendaftarkan user baru |
| POST | `/api/auth/login` | Public | Login dan memperoleh token JWT |
| POST | `/api/auth/logout` | Protected | Logout dari sesi JWT |
| GET | `/api/auth/me` | Protected | Mengambil user yang sedang login |
| GET | `/api/books` | Public | Daftar buku dengan pagination |
| POST | `/api/books` | Public | Membuat buku, mendukung form-data dan upload file |
| GET | `/api/books/{book}` | Public | Detail buku |
| PUT | `/api/books/{book}` | Public | Memperbarui buku |
| PATCH | `/api/books/{book}` | Public | Memperbarui sebagian data buku |
| DELETE | `/api/books/{book}` | Public | Menghapus buku |
| GET | `/api/members` | Public | Daftar member |
| POST | `/api/members` | Public | Membuat member |
| GET | `/api/members/{member}` | Public | Detail member |
| PUT | `/api/members/{member}` | Public | Memperbarui member |
| PATCH | `/api/members/{member}` | Public | Memperbarui sebagian data member |
| DELETE | `/api/members/{member}` | Public | Menghapus member |
| POST | `/api/members/{member}/borrow-book` | Protected | Meminjam buku |
| PATCH | `/api/members/{member}/return-book/{book}` | Protected | Mengembalikan buku |
| GET | `/books` | Public | Halaman daftar buku berbasis Blade |

Route protected menggunakan middleware `auth:api`. Endpoint API lainnya terdaftar sebagai route resource dan tidak diberi middleware tersebut.

## Autentikasi JWT

Login mengembalikan token JWT. Kirim token tersebut pada request protected melalui header berikut:

```http
Authorization: Bearer <token>
Accept: application/json
```

Header `Accept: application/json` dianjurkan di Postman agar response dikembalikan sebagai JSON. Request protected tanpa token akan mendapat status `401` dengan pesan `Unauthenticated.`.

Contoh request login:

```http
POST http://127.0.0.1:8000/api/auth/login
Content-Type: application/json
Accept: application/json
```

```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Contoh response sukses sesuai `AuthController`:

```json
{
  "message": "Login successfully",
  "user": {
    "id": 1,
    "name": "Nama User",
    "email": "user@example.com"
  },
  "token": "<token-jwt-dari-response>"
}
```

Nilai user dapat memuat atribut lain dari model user. Jangan menulis token asli di README.

## File Upload

Request membuat buku menggunakan `form-data` dengan field berikut:

| Field | Tipe | Keterangan |
|---|---|---|
| `title` | Text | Wajib, string, maksimal 255 karakter |
| `author` | Text | Wajib, string, maksimal 255 karakter |
| `file_path` | File | Opsional pada create, wajib hanya jika dikirim pada update |

Aturan `file_path` adalah file dengan tipe `jpg`, `jpeg`, `png`, `webp`, atau `pdf`, dengan ukuran maksimal `2048 KB` (2 MB). Pada PATCH, `title`, `author`, dan `file_path` bersifat `sometimes`.

File disimpan di `storage/app/public/books/` dan URL-nya dikembalikan melalui field `file_url`. Jalankan `php artisan storage:link` dan gunakan `APP_URL=http://127.0.0.1:8000` agar URL publik benar.

Untuk update buku dengan file, kirim `POST` dengan field `_method=PATCH`, karena PHP tidak membaca form-data pada method PATCH.

## Pengujian (Postman)

Panduan detail pengujian ada di `POSTMAN.md`. Collection siap-import belum ditemukan di repository ini, sehingga collection tersebut tidak dapat disebutkan sebagai file yang tersedia.

Jika request dibuat manual di Postman:

1. Jalankan server Laravel.
2. Buat request dan tambahkan header `Accept: application/json`.
3. Jalankan request dari atas ke bawah: register, request protected tanpa token, login, request dengan token, daftar dan detail buku, create book, update, borrow, return, delete, lalu logout.
4. Pilih file secara manual pada tab **Body** untuk setiap request upload.

Hasil status yang diharapkan:

| Skenario | Status |
|---|---|
| Request protected tanpa token | 401 |
| Register dan create book | 201 |
| File tidak valid | 422 |
| Request lainnya yang berhasil | 200 |

## Halaman Blade & CORS

Buka `http://127.0.0.1:8000/books` untuk menampilkan daftar buku beserta tombol menuju file yang tersedia.

Konfigurasi `config/cors.php` mengizinkan path `api/*`, semua method dan header, serta origin berikut:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

CORS dibutuhkan ketika frontend berjalan pada origin berbeda, misalnya React di port `5173`, lalu mengakses API Laravel. Halaman Blade `/books` tidak membutuhkan CORS karena berjalan pada origin yang sama dengan aplikasi Laravel.

## Troubleshooting

| Error | Solusi |
|---|---|
| `[2002] No connection could be made` | MySQL belum jalan atau port salah |
| `[1045] Access denied for user 'root'` | `DB_PASSWORD` tidak sesuai |
| `[1049] Unknown database` | Database belum dibuat atau namanya berbeda dengan `DB_DATABASE` |
| `could not find driver` | Aktifkan `pdo_mysql` di Laragon melalui Menu → PHP → Extensions |
| `No application encryption key` | Jalankan `key:generate` atau buat `.env` |
| `optimize:clear` gagal di tabel `cache` | Jalankan `migrate` terlebih dahulu |
| Login error terkait secret | Jalankan `jwt:secret` |
| `file_url` mengarah ke alamat salah | Set `APP_URL=http://127.0.0.1:8000` dan jalankan `storage:link` |
| Token ditolak setelah logout | Normal, login ulang dan gunakan token baru |
