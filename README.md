# 🌐 Pemrograman Web

Repository dokumentasi praktikum mata kuliah **Pemrograman Web**, berisi materi, codelab, demo, dan proyek aplikasi.

## Struktur repository

- `modul_0/` sampai `modul_6/`: materi dan praktik setiap modul.
- `Tugas/`: tugas praktikum dan final project.

## FlipPlay (Modul 6)

FlipPlay adalah aplikasi katalog media dengan backend Laravel REST API + JWT dan frontend HTML/CSS/JavaScript statis. Backend menyediakan autentikasi berbasis role, katalog media, koleksi user, serta Creator Studio untuk upload dan pengelolaan media.

Proyek aktif: [`UAP/FlipPlay`](./UAP/FlipPlay/).

### Instalasi dan konfigurasi

```powershell
cd UAP/FlipPlay/backend
composer install
copy .env.example .env
New-Item database/database.sqlite -ItemType File
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan storage:link
```

SQLite digunakan secara default. Untuk Laragon MySQL, buat database `flipplay` dan atur `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` di `backend/.env`.

### Menjalankan

Terminal backend:

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

Terminal frontend:

```powershell
cd ../frontend
npm install
npm start
```

Frontend tersedia di `http://127.0.0.1:5173`; skrip `UAP/FlipPlay/start-demo.ps1` juga dapat menjalankan keduanya. Detail API dan tes E2E ada di [README FlipPlay](./UAP/FlipPlay/README.md).

### Fitur yang tersedia

- Pengunjung dapat melihat daftar/detail media dan memfilter berdasarkan `search`, `aura`, atau `type`.
- User dapat registrasi, login/logout, melihat profil, dan mengelola koleksi media.
- Creator dapat login menggunakan akun creator, melihat media studio, menambah media dengan upload file, mengubah, dan menghapus media.

Akun seed tersedia di README FlipPlay. Jangan commit `.env` atau secret JWT; gunakan `.env.example` sebagai template.
