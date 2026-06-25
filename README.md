# GarasiKu - Sistem Inventaris Suku Cadang Bengkel 🏍️

**GarasiKu** adalah aplikasi manajemen inventaris suku cadang berbasis web yang dirancang khusus untuk mengelola ketersediaan komponen dan onderdil pada bengkel sepeda motor. Aplikasi ini menerapkan arsitektur *full-stack monolithic* (single service) menggunakan **Next.js (App Router)** dengan **TypeScript** untuk keamanan tipe data, serta menggunakan **MongoDB Atlas** sebagai penyimpanan data NoSQL.

Aplikasi ini memisahkan hak akses secara tegas antara pelanggan (publik) yang ingin memantau ketersediaan barang dan pemilik bengkel (admin) yang mengelola seluruh data inventaris.

---

## 🚀 Fitur Utama & Alur Aplikasi

Aplikasi ini memenuhi seluruh syarat fungsionalitas penuh (CRUD) dan autentikasi yang terintegrasi dalam satu layanan:

### 1. Hak Akses Publik (Pelanggan / Customer)
* **Katalog Stok Real-Time (Read):** Pelanggan dapat melihat daftar suku cadang yang tersedia di bengkel, lengkap dengan status ketersediaan (tersedia/habis), kategori barang (Oli, Busi, Kampas Rem, dll.), serta posisi rak/lokasi penyimpanan jika diperlukan.
* **Fitur Pencarian & Filter:** Memudahkan pelanggan mencari suku cadang spesifik berdasarkan nama atau kategori tanpa harus melakukan autentikasi login.

### 2. Dashboard Manajemen (Admin / Pemilik Bengkel)
* **Autentikasi Sesi Aman (NextAuth.js / Better Auth):** Mengamankan rute dashboard admin. Hanya pengguna dengan kredensial admin sah yang dapat masuk dan memanipulasi data.
* **Tambah Suku Cadang (Create):** Admin dapat menginput barang baru yang masuk ke bengkel beserta detail nama, kategori, harga, jumlah stok, dan foto barang.
* **Pembaruan Data & Stok (Update):** Admin dapat mengubah detail informasi barang atau memperbarui jumlah stok secara berkala (misal: saat barang terjual atau saat kulakan baru).
* **Penghapusan Data (Delete):** Admin dapat menghapus data suku cadang dari sistem jika barang tersebut sudah tidak disediakan lagi oleh bengkel.

### 3. Modul Penyimpanan Media (In-Service Image Upload)
* **Base64 Image Processing:** Sesuai dengan batasan *single service* tanpa penyimpanan cloud eksternal, file gambar suku cadang yang diunggah oleh admin dikonversi langsung menjadi string *Base64* di sisi klien, lalu disimpan langsung ke dalam dokumen MongoDB Atlas.

---

## 🛠️ Tech Stack & Arsitektur

* **Framework:** Next.js (TypeScript) - App Router
* **Styling:** Tailwind CSS
* **Database:** MongoDB Atlas (NoSQL Document Store)
* **Authentication:** NextAuth.js / Better Auth (Secure Session)
* **Deployment Philosophy:** Monolithic Single-Service