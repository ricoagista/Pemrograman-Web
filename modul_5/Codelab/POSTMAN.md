# Pengujian Modul 5

Collection siap import: `postman/WEB_MODUL_Codelab5.postman_collection.json`.

Import collection tersebut melalui **Postman → Import**, lalu jalankan request sesuai urutan berikut. Semua request memakai `Accept: application/json`.

## Urutan 17 request

### Group A: Auth & proteksi

1. Register.
2. Me tanpa token.
3. Borrow tanpa token.
4. Return tanpa token.
5. Login.
6. Me dengan token.

### Group B: Books & file upload

7. List books.
8. Create book dengan upload file.
9. Create book dengan file invalid.
10. Detail book.
11. Update book dengan upload file.

### Group C: Borrow & Return

12. Borrow dengan token.
13. Return dengan token.

### Group D: Cleanup & Logout

14. Delete book.
15. Logout.
16. Me setelah logout.
17. Request proteksi setelah logout.

> Jika collection yang diimpor mengelompokkan request dengan urutan internal berbeda, ikuti nama dan folder request di collection. Status utama tetap mengikuti tabel di bawah.

## Variabel collection

- `base_url`: default `http://127.0.0.1:8000`.
- `member_id`: ID member yang dipakai untuk borrow dan return.
- `book_id`: ID buku. Diisi otomatis oleh test script setelah create book.
- `token`: JWT dari request login, diisi otomatis oleh test script.
- `email`: email akun pengujian.
- `password`: password akun pengujian, minimal 8 karakter.

File pada request 8, 9, dan 11 dipilih manual pada tab **Body**. Request 11 menggunakan `POST` dengan field `_method=PATCH`, karena PHP tidak membaca form-data pada method PATCH.

## Status yang diharapkan

| Request | Status |
|---|---|
| 1, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15 | 200/201 |
| 2, 3, 4, 16, 17 | 401 |
| 9 | 422 |

Request 15 adalah logout dan request 16 menguji token yang sudah tidak berlaku. Request 17 menguji endpoint protected setelah logout.
