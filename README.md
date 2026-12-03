# Vol House Shoes Care — Aplikasi Web Cuci & Perawatan Sepatu

Aplikasi web interaktif berbasis **Vanilla JavaScript (ES6 Modules)** dan **Fetch API** untuk layanan cuci, perawatan, serta reparasi sepatu **Vol House Shoes Care**. Aplikasi ini memungkinkan pelanggan menjelajahi katalog layanan, menghitung estimasi biaya dan waktu pengerjaan secara langsung, menjadwalkan antar/jemput sepatu terintegrasi dengan WhatsApp, hingga melacak status pengerjaan pesanan.

Review Aplikasi Demo https://fahmiawaa.github.io/volhouse-shoescare/

---

## Fitur Utama Aplikasi

### 1. Katalog Layanan & Pencarian Dinamis (`js/galeri.js`)
* **Pemuatan Data Asinkron:** Mengambil daftar layanan beserta harga, estimasi durasi, dan ilustrasi dari `data/produk.json` menggunakan `fetch()`.
* **Pencarian & Filter Kategori:** Pelanggan dapat mencari layanan berdasarkan kata kunci (nama atau deskripsi) serta menyaring layanan berdasarkan kategori (*Semua*, *Cuci*, *Perawatan*, *Perbaikan*, *Proteksi*).
* **Kontrol Jumlah Pesanan (Stepper):** Tombol tambah/kurang (`+` / `−`) langsung pada setiap kartu layanan dengan indikator visual aktif.
* **Manajemen Empat State UI:** Menangani tampilan status *loading* (memuat), *empty* (data kosong/tidak ditemukan), *success* (berhasil dimuat), dan *error* (gagal memuat data/404) secara aksesibel dengan `aria-live`.

### 2. Keranjang & Ringkasan Pesanan Real-Time (`js/state.js`, `js/keranjang.js`)
* **Persistensi Lokal (`localStorage`):** Layanan yang dipilih tersimpan otomatis di browser (`ss_cart`) sehingga tidak hilang saat halaman dimuat ulang.
* **Kalkulasi Otomatis:** Menghitung total biaya dalam format Rupiah serta menentukan estimasi durasi pengerjaan terlama (hari kerja) dari kombinasi layanan yang dipilih.
* **Floating Action Bar (Mobile):** Bilah ringkasan melayang di bagian bawah layar perangkat seluler untuk akses cepat menuju formulir pemesanan.

### 3. Formulir Penjadwalan & Integrasi WhatsApp (`js/form.js`, `js/utils.js`)
* **Validasi Input Menyeluruh:** Memvalidasi panjang nama pelanggan, format nomor WhatsApp Indonesia (`08...` / `+628...`), jenis bahan sepatu, tanggal antar/jemput (minimal hari ini), serta persetujuan syarat pengecekan awal.
* **Opsi Serah Terima Fleksibel:** Mendukung pilihan *Antar sendiri ke outlet* atau *Jemput di alamat* (kolom alamat jemput muncul secara kondisional).
* **Generator Kode Pesanan & Pesan WhatsApp:** Setiap pesanan yang dibuat otomatis menghasilkan kode unik (format `BS-XXXX`), tersimpan ke riwayat perangkat, dan menyediakan tautan langsung ke WhatsApp admin dengan format rincian pesanan yang sudah terisi otomatis.

### 4. Pelacakan Status Pesanan (`js/lacak.js`)
* **Stepper Progres 5 Tahap:** Menampilkan tahapan pengerjaan sepatu secara visual: *Diterima* → *Dicuci* → *Dikeringkan* → *Quality check* → *Siap diambil*.
* **Riwayat Pesanan Cepat:** Menampilkan hingga 5 kode pesanan terbaru yang tersimpan di perangkat dalam bentuk *chips* yang dapat diklik langsung.
* **Simulasi Tahap (Demo Admin):** Dilengkapi tombol simulasi untuk menguji perpindahan status pengerjaan dari tahap awal hingga selesai.

### 5. Panduan Perawatan Sepatu & Buletin (`js/tips.js`, `js/newsletter.js`)
* **Tips Perawatan per Bahan:** Memuat panduan langkah pembersihan serta hal yang harus dihindari untuk bahan *Kanvas*, *Kulit*, *Suede & Nubuck*, dan *Knit & Mesh* dari `data/tips.json` dalam tampilan akordeon (`<details>`).
* **Interaksi Buletin:** Fitur langganan buletin bulanan dengan umpan balik status interaktif.

---

## Struktur Proyek

```text
umkm-shoes-care/
├── index.html                # Struktur utama halaman (Hero, Layanan, Pesan, Lacak, Tips, Buletin)
├── css/
│   └── style.css             # Desain responsif, sistem warna (Ink, Aqua, Lime), dan aksesibilitas
├── js/
│   ├── app.js                # Titik masuk (entry point) aplikasi dan kontrol tombol uji state
│   ├── api.js                # Pembungkus fetch() dengan validasi HTTP status & Content-Type JSON
│   ├── state.js              # Manajemen state keranjang pesanan & sinkronisasi localStorage
│   ├── galeri.js             # Render katalog layanan, pencarian, filter kategori, dan 4 state UI
│   ├── keranjang.js          # Render ringkasan pesanan, rincian item, total harga, & floating bar
│   ├── form.js               # Validasi formulir booking, pembuatan kode pesanan, & link WhatsApp
│   ├── lacak.js              # Pencarian kode pesanan, visualisasi tahap progres, & simulasi status
│   ├── tips.js               # Pemuatan dan render panduan perawatan sepatu dari data/tips.json
│   ├── newsletter.js         # Pengelolaan status langganan buletin
│   └── utils.js              # Fungsi utilitas (formatRupiah, formatPesan WA, buatKode, DOM helper)
├── data/
│   ├── produk.json           # Data 8 layanan utama Vol House Shoes Care (harga, durasi, kategori)
│   ├── tips.json             # Data panduan perawatan sepatu berdasarkan jenis bahan
│   └── produk-kosong.json    # Array kosong ([]) untuk simulasi pengujian state empty
│                             # (data/tidak-ada.json sengaja tidak dibuat untuk uji error HTTP 404)
└── img/                      # Aset ilustrasi vektor (SVG) untuk masing-masing kategori layanan
