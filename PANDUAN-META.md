# PANDUAN LENGKAP — Menghubungkan Katalog sentot.my.id ke WA Business lewat Meta

Nomor: **088214949749** · Website: **https://sentot.my.id** · Feed: **katalog-meta.csv**

Ikuti pelan-pelan dari atas. Nama menu bisa sedikit berbeda tergantung bahasa
tampilan (Inggris/Indonesia) — keduanya ditulis di bawah. Bila mentok di satu
langkah, catat bunyi pesan errornya / screenshot, lalu tanyakan.

---

## A. Persiapan (±5 menit)

1. Siapkan **komputer/laptop** dengan internet stabil, dan **HP** yang terpasang
   WA Business nomor 088214949749 di dekat Anda.
2. **Perbarui aplikasi WA Business** di HP: buka Play Store (Android) / App Store
   (iPhone) → cari "WhatsApp Business" → ketuk **Update** bila tersedia.
   (Syarat Meta: versi 2.24.17 ke atas.)
3. Pastikan file **katalog-meta.csv** sudah terunduh di komputer
   (link: https://github.com/sentotanis-glitch/website-sentotai/raw/arena/01a1000d-website-sentotai/katalog-meta.csv ).
4. Siapkan akun **Facebook** pribadi Anda untuk login.

## B. Login dari Facebook → buat akun bisnis (Meta Business Portfolio)

1. Buka **https://business.facebook.com** → login pakai akun Facebook Anda.
2. Kalau baru pertama kali, muncul permintaan membuat akun bisnis:
   - **Nama bisnis**: isi mis. `SENTOT AI - SOFIA COLLECTION`
   - **Nama Anda** dan **email bisnis**: `sentotanis@gmail.com`
   - Klik **Kirim / Submit**.
3. Cek email — bila ada pesan konfirmasi dari Meta, klik tombol konfirmasinya.
   Sampai di sini Anda sudah punya "rumah bisnis" di Meta.

## C. Daftarkan nomor WA Business (mode koeksistensi — aplikasi TETAP bisa dipakai)

> PENTING: di bagian ini selalu pilih opsi **menghubungkan akun yang sudah ada**,
> JANGAN membuat nomor baru dan JANGAN memilih migrasi penuh — supaya aplikasi
> WA Business di HP tidak terputus.

1. Di Meta Business Suite (business.facebook.com), klik ikon **gerigi Settings
   (Pengaturan)** — di sebagian tampilan namanya **Business Settings
   (Pengaturan Bisnis)**.
2. Menu kiri: **Accounts (Akun) → WhatsApp accounts (Akun WhatsApp)**.
3. Klik **Add (Tambahkan)** → pilih **"Link a WhatsApp Business account"
   (Hubungkan akun WhatsApp Business)**.
4. Masukkan nomor: **+62 882-1494-9749** → **Continue (Lanjut)**.
5. Meta mendeteksi nomor ini aktif di aplikasi WA Business dan akan mengirim
   pesan lewat akun resmi **"Facebook Business Account"**.
6. **Pindah ke HP**: buka aplikasi WA Business → di daftar chat ada chat baru
   dari **Facebook Business Account** (centang resmi) → buka → ketuk
   **"Connect to the Business Platform" / "Hubungkan ke Platform Bisnis"**.
7. Di layar komputer muncul **kode verifikasi** → masukkan/konfirmasi kode itu
   di HP → ketuk **Confirm (Konfirmasi)**.
8. Kembali ke komputer: nomor 088214949749 kini muncul di daftar
   **WhatsApp accounts**. Selesai — aplikasi WA Business tetap berfungsi normal.

*Bila muncul pesan "tidak memenuhi syarat / not eligible": nomor dianggap belum
cukup lama/aktif oleh Meta. Tetap pakai chat seperti biasa, coba lagi beberapa
hari kemudian.*

## D. Buat katalog di Commerce Manager & unggah katalog-meta.csv

Lewati bagian D bila katalog "Sofia Collection" sudah pernah dibuat.

1. Buka **https://business.facebook.com/commerce_manager** (atau dari menu
   **All tools (Semua Alat) → Commerce Manager**).
2. Klik **Create catalog (Buat katalog)** → pilih **Upload product info
   (Unggah info produk)** → beri nama `Sofia Collection` → buat.
3. Di dalam katalog: **Add items (Tambahkan item) → Upload via data feed
   (unggah lewat feed data)** → unggah **katalog-meta.csv** → tunggu diproses.
4. Cek hasilnya: semestinya 38 item; 37 statusnya *in stock*, dan
   **Bavvoc Lumi Veil** *out of stock* (memang belum ada harga/stok).

## E. Hubungkan katalog ke nomor WA Anda

1. Buka **WhatsApp Manager**: dari Business Settings → **WhatsApp Manager**
   (atau lewat https://business.facebook.com/wa/manage/home ).
2. Menu kiri: **Account tools (Alat akun) → Catalogue (Katalog)**.
3. Klik **Choose a catalogue (Pilih katalog)** → pilih `Sofia Collection` →
   **Connect (Sambungkan)**.
4. **Nyalakan visibilitas katalog** untuk nomor 088214949749 di pengaturan
   commerce nomor tersebut (posisi bawaannya MATI — inilah penyebab umum
   katalog "sudah tersambung tapi tidak muncul").

## F. Cek di HP

1. Buka aplikasi WA Business → **Pengaturan → Fitur Bisnis → Katalog**:
   katalog kini mengikuti katalog Meta (38 produk).
2. Ketuk ikon **🔗** di halaman katalog untuk membagikan link katalog.
3. Cantumkan juga `https://sentot.my.id` di **Profil Bisnis** (kolam situs web).

---

## Rambu-rambu

- Satu akun WA hanya bisa memakai **satu katalog** — bila nanti ingin ganti,
  putuskan dulu katalog yang lama.
- Dengan mode koeksistensi: daftar siaran (broadcast) jadi baca-saja, dan pesan
  sementara / "sekali lihat" dinonaktifkan di chat pribadi; grup aman.
- Buka aplikasi WA Business minimal **2 minggu sekali** agar sambungan
  koeksistensi tidak diputus otomatis oleh Meta.
- Item baru di katalog kadang perlu ditinjau Meta sebentar sebelum tampil
  publik (ikon tanda seru merah = ditolak; ketuk itemnya → minta tinjau ulang).
- Setelah produk di website berubah: buat ulang feed dengan
  `node scripts/katalog-meta.cjs`, lalu unggah ulang di Commerce Manager
  (bagian D langkah 3).
