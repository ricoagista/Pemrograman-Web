# Pengujian Modul 5

Gunakan `Accept: application/json` pada semua request. Base URL: `http://127.0.0.1:8000`.

1. `POST /api/auth/register` JSON `{name,email,password}` menghasilkan 201.
2. `GET /api/auth/me` tanpa token menghasilkan 401 `Unauthenticated.`.
3. Borrow dan return tanpa token menghasilkan 401.
4. `POST /api/auth/login` menghasilkan token. Simpan token sebagai Bearer.
5. Uji `me`, borrow (`POST /api/members/1/borrow-book`, `{book_id:1}`), dan return (`PATCH /api/members/1/return-book/1`).
6. Logout, lalu `me` dengan token lama menghasilkan 401.
7. `POST /api/books` form-data `title`, `author`, dan `file_path` file menghasilkan 201 dan URL file.
8. Ekstensi selain jpg/jpeg/png/webp/pdf atau file di atas 2 MB menghasilkan 422.
9. Update upload memakai `POST /api/books/{id}` dengan form-data `_method=PATCH`.
10. Buka `GET /books` untuk melihat tabel buku.

Untuk Postman, buat collection bernama `WEB MODUL`, set Bearer Token di level collection, lalu gunakan `Inherit auth from parent` pada request yang membutuhkan token.
