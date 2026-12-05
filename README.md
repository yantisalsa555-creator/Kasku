
# KasKu - Aplikasi Pencatatan Kas Kelas

KasKu adalah aplikasi berbasis mobile yang dirancang untuk membantu pencatatan dan pengelolaan keuangan kas kelas secara sederhana. Aplikasi ini memungkinkan pengguna mencatat pemasukan dan pengeluaran, melihat riwayat transaksi, serta memeriksa detail setiap transaksi.

Proyek ini dikembangkan sebagai bagian dari kegiatan Asesmen Sumatif Akhir Semester (ASAS) Ganjil pada program keahlian Pengembangan Perangkat Lunak dan Gim (PPLG).

---

## 1. Informasi Proyek

| Keterangan | Detail |
|---|---|
| Nama Aplikasi | KasKu |
| Kepanjangan | Kas Kelas |
| Jenis Aplikasi | Aplikasi pencatatan kas berbasis mobile |
| Tujuan | Membantu pencatatan keuangan kas kelas |
| Program Keahlian | Pengembangan Perangkat Lunak dan Gim (PPLG) |
| Sekolah | SMK Cibitung 1 |
| Tahun | 2026 |

## 2. Latar Belakang

Pencatatan keuangan kas kelas merupakan kegiatan yang membutuhkan ketelitian agar pemasukan dan pengeluaran dapat tercatat dengan baik. Pencatatan secara manual berisiko menyebabkan kesalahan dan kesulitan dalam mencari riwayat transaksi.

Oleh karena itu, KasKu dikembangkan sebagai solusi digital sederhana untuk membantu proses pencatatan dan pemantauan keuangan kas kelas melalui perangkat mobile.

## 3. Tujuan Pengembangan

- Mempermudah pencatatan pemasukan kas kelas.
- Mempermudah pencatatan pengeluaran kas kelas.
- Menampilkan riwayat transaksi secara terstruktur.
- Menyediakan informasi detail setiap transaksi.
- Membantu pengelolaan data kas kelas secara digital.

## 4. Fitur Aplikasi

| Fitur | Keterangan |
|---|---|
| Dashboard | Menampilkan ringkasan informasi kas |
| Pemasukan | Mencatat uang yang masuk |
| Pengeluaran | Mencatat uang yang keluar |
| Riwayat Transaksi | Menampilkan daftar transaksi |
| Detail Transaksi | Menampilkan informasi transaksi berdasarkan ID |
| Hapus Transaksi | Menghapus data transaksi |

## 5. Teknologi yang Digunakan

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- CORS
- dotenv

### Tools Pengembangan
- Visual Studio Code
- XAMPP
- Git dan GitHub
- Figma
- Live Server

## 6. Struktur Folder Proyek

```text
KasKu/
│
├── KasKu-Frontend/
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   │
│   ├── dashboard.html
│   ├── transaksi.html
│   ├── riwayat.html
│   ├── detail-transaksi.html
│   └── profil.html
│
├── KasKu-Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

*Struktur di atas merupakan gambaran umum. Sesuaikan dengan struktur folder aktual proyek.*

## 7. Persyaratan Menjalankan Aplikasi

Sebelum menjalankan KasKu, pastikan perangkat sudah memiliki:

1. Node.js dan npm.
2. Visual Studio Code.
3. XAMPP atau layanan MySQL.
4. Browser seperti Google Chrome.
5. Ekstensi Live Server pada VS Code.

## 8. Cara Menjalankan Backend

1. Buka folder `KasKu-Backend` melalui terminal VS Code.
2. Instal seluruh dependencies:

   ```bash
   npm install
   ```

3. Buat file `.env` berdasarkan konfigurasi database yang digunakan.

   Contoh konfigurasi:

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=kasku
   ```

4. Jalankan MySQL melalui XAMPP.
5. Pastikan database dan tabel `transactions` sudah dibuat sesuai kebutuhan aplikasi.
6. Jalankan backend:

   ```bash
   npm run dev
   ```

7. Jika berhasil, backend akan berjalan pada port 3000.

## 9. Cara Menjalankan Frontend

1. Buka folder `KasKu-Frontend` di Visual Studio Code.
2. Pastikan konfigurasi alamat backend pada `assets/js/config.js` sudah sesuai dengan alamat server.
3. Klik kanan file `dashboard.html`.
4. Pilih **Open with Live Server**.
5. Aplikasi akan terbuka melalui browser.

## 10. Alur Kerja Aplikasi

1. Pengguna membuka aplikasi KasKu.
2. Sistem menampilkan halaman dashboard.
3. Pengguna memilih menu transaksi.
4. Pengguna mengisi informasi pemasukan atau pengeluaran.
5. Data dikirim ke backend.
6. Backend memproses dan menyimpan data ke database MySQL.
7. Data transaksi dapat ditampilkan melalui halaman riwayat.
8. Pengguna dapat membuka detail atau menghapus transaksi.

## 11. Pengujian Aplikasi

Pengujian dilakukan untuk memastikan fungsi utama aplikasi dapat berjalan dengan baik.

Beberapa pengujian yang dilakukan meliputi:

- Pengujian penambahan transaksi pemasukan.
- Pengujian penambahan transaksi pengeluaran.
- Pengujian penampilan riwayat transaksi.
- Pengujian detail transaksi berdasarkan ID.
- Pengujian penghapusan transaksi.
- Pengujian akses aplikasi melalui perangkat mobile.

## 12. Status Pengembangan

KasKu dikembangkan secara bertahap. Fitur-fitur utama telah mulai diimplementasikan dan diuji untuk memenuhi kebutuhan dasar pencatatan kas kelas.

Pengembangan selanjutnya dapat mencakup penyempurnaan tampilan, validasi data, dan penambahan fitur sesuai kebutuhan.

## 13. Dokumentasi

Dokumentasi tampilan aplikasi, proses pengembangan, serta hasil pengujian dapat dilihat melalui folder dokumentasi atau lampiran laporan proyek.

## 14. Penutup

KasKu diharapkan dapat menjadi aplikasi sederhana yang membantu proses pencatatan dan pengelolaan keuangan kas kelas secara lebih terstruktur, praktis, dan mudah digunakan.

---

**Proyek ASAS Ganjil 2026**  
**Program Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG)**  
**SMK Cibitung 1**
