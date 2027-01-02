# Modul 5 — Autentikasi, Middleware, dan File Storage

Dokumentasi detail **Pemrograman Web** untuk folder `modul_5/`.

## Daftar Isi

- [Tujuan](#tujuan)
- [Materi dan Isi Folder](#materi-dan-isi-folder)
- [Persiapan](#persiapan)
- [Cara Menggunakan](#cara-menggunakan)
- [Struktur Praktik](#struktur-praktik)
- [Catatan](#catatan)

## Tujuan

Bagian ini membahas **Autentikasi, Middleware, dan File Storage**. Baca PDF terlebih dahulu, kemudian gunakan file latihan, codelab, demo, atau notebook untuk mengikuti praktik secara bertahap.

## Materi dan Isi Folder

- [`Codelab`](./Codelab)
- [`Demo`](./Demo)
- [`Modul 5 - Autentikasi, Middleware & File Storage.pdf`](./Modul%205%20-%20Autentikasi,%20Middleware%20&%20File%20Storage.pdf)

## Persiapan

Gunakan PHP 8.2+, Composer, Node.js/npm, dan Laravel untuk proyek backend.

## Cara Menggunakan

Untuk folder yang berisi Laravel backend, masuk ke folder backend terlebih dahulu:

```bash
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Untuk frontend berbasis npm:

```bash
npm install
npm run dev
```

Ikuti README pada subfolder `Codelab/` atau `Demo/` jika tersedia karena konfigurasi setiap proyek dapat berbeda.

## Struktur Praktik

- **Materi PDF**: teori, tujuan, dan instruksi praktikum.
- **Codelab/Assignment**: latihan yang dikerjakan mengikuti langkah modul.
- **Demo**: contoh implementasi atau hasil demonstrasi.
- **UAP**: materi dan berkas ujian akhir praktikum.

## Catatan

- Gunakan nama file dan folder sesuai struktur repository.
- Simpan hasil kerja pada salinan file, bukan pada materi asli.
- Jangan memasukkan `.env`, credential, `node_modules`, `vendor`, cache, atau log runtime ke repository.
- Jika sebuah subfolder memiliki README sendiri, README tersebut menjadi panduan paling spesifik untuk proyeknya.
