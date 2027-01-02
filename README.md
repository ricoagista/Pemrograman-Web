# 🌐 Pemrograman Web

Repository dokumentasi praktikum mata kuliah **Pemrograman Web**, berisi materi, codelab, demo, dan proyek aplikasi.

## 📚 Daftar Isi

- [Struktur Repository](#struktur-repository)
- [Daftar Modul](#daftar-modul)
  - [Modul 0](./modul_0/)
  - [Modul 1](./modul_1/)
  - [Modul 2](./modul_2/)
  - [Modul 3](./modul_3/)
  - [Modul 4](./modul_4/)
  - [Modul 5](./modul_5/)
  - [Modul 6](./modul_6/)
  - [UAP FlipPlay](./UAP/FlipPlay/)
- [FlipPlay](#flipplay-modul-6)
- [Instalasi dan Konfigurasi](#instalasi-dan-konfigurasi)
- [Menjalankan](#menjalankan)
- [Fitur](#fitur-yang-tersedia)

## Struktur Repository

- [`modul_0/`](./modul_0/) sampai [`modul_6/`](./modul_6/): materi dan praktik setiap modul.
- [`UAP/`](./UAP/): proyek Ujian Akhir Praktikum.
- Tugas praktikum dan final project didokumentasikan pada folder modul terkait atau UAP.

## Daftar Modul

| Modul | Topik | Materi / Proyek |
|---|---|---|
| [Modul 0](./modul_0/) | Setup | [Modul 0 - Setup.pdf](./modul_0/Modul%200%20-%20Setup.pdf) |
| [Modul 1](./modul_1/) | Fundamental Pemrograman Web Modern | [PDF modul](./modul_1/Modul%201%20-%20Fundamental%20Pemrograman%20Web%20Modern.pdf) · [Codelab](./modul_1/Codelab/) · [Demo](./modul_1/Demo/) |
| [Modul 2](./modul_2/) | JavaScript Fundamentals & DOM Manipulation | [PDF modul](./modul_2/Modul%202%20-%20Javascript%20Fundamentals%20%26%20DOM%20Manipulation.pdf) · [Codelab](./modul_2/Codelab/) · [Demo](./modul_2/Demo/) |
| [Modul 3](./modul_3/) | PHP Prosedural & PHP OOP | [PDF modul](./modul_3/Modul%203%20-%20PHP%20Prosedural%20%26%20PHP%20OOP.pdf) · [Codelab](./modul_3/Codelab/) · [Demo](./modul_3/Demo/) |
| [Modul 4](./modul_4/) | Laravel REST API, Eloquent & Relationship | [PDF modul](./modul_4/Modul%204%20-%20Laravel%20REST%20API%20CRUD%2C%20Eloquent%20ORM%20%26%20Relationship.pdf) · [Codelab](./modul_4/Codelab/) · [Demo](./modul_4/Demo/) |
| [Modul 5](./modul_5/) | Autentikasi, Middleware & File Storage | [PDF modul](./modul_5/Modul%205%20-%20Autentikasi%2C%20Middleware%20%26%20File%20Storage.pdf) · [Codelab](./modul_5/Codelab/) · [Demo](./modul_5/Demo/) |
| [Modul 6](./modul_6/) | Integrasi Frontend, Dokumentasi & Deployment | [PDF modul](./modul_6/Modul%206%20-%20Integrasi%20Frontend%2C%20Dokumentasi%20%26%20Deployment.pdf) · [Codelab](./modul_6/Codelab/) · [Demo](./modul_6/Demo/) |
| [UAP FlipPlay](./UAP/FlipPlay/) | Katalog media & rating | [README proyek](./UAP/FlipPlay/README.md) · [Postman](./UAP/postman.json) · [Soal UAP](./UAP/test.txt) |

## FlipPlay (Modul 6)

FlipPlay adalah aplikasi katalog media dengan backend Laravel REST API + JWT dan frontend HTML/CSS/JavaScript statis. Backend menyediakan autentikasi berbasis role, katalog media, koleksi user, Creator Studio, upload media, dan rating.

Proyek aktif: [`UAP/FlipPlay`](./UAP/FlipPlay/).

## Instalasi dan Konfigurasi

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

SQLite digunakan secara default. Untuk Laragon MySQL, atur konfigurasi database di `backend/.env`.

## Menjalankan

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

Frontend tersedia di `http://127.0.0.1:5173`. Detail API dan tes E2E tersedia di [README FlipPlay](./UAP/FlipPlay/README.md).

## Fitur yang tersedia

- Pengunjung dapat melihat daftar/detail media dan melakukan filter.
- User dapat registrasi, login/logout, melihat profil, mengelola koleksi, dan memberi rating.
- Creator dapat mengelola media melalui Creator Studio, termasuk upload, edit, dan hapus media.

Akun seed tersedia di README FlipPlay. Jangan commit `.env` atau secret JWT; gunakan `.env.example` sebagai template.
