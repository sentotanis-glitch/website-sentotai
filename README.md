# Website SENTOT AI × SOFIA COLLECTION — dengan panel admin berpassword

Toko + layanan jasa satu halaman, plus panel pengelola yang **terkunci password di server**.

- Toko: https://sentot.my.id
- Panel admin: https://sentot.my.id/admin ← halaman login
- Kontak: WhatsApp **088214949749** · Email **sentotanis@gmail.com** · BCA **1520514216** a/n Sentot Anis Irwan

Panel lama (`panel-sentot-2026.html`, `admin.html`) kini hanya **pengalih** ke `/admin`. Berkas editor terbuka
tidak ada lagi di repo — dulu panel itu bisa dibuka siapa pun tanpa password, sekarang tidak.

> **Satu hal yang hanya bisa Anda lakukan:** mengisi `ADMIN_PASSWORD` di Vercel (bagian 1 di bawah).
> Tanpa itu, `/admin` menolak semua orang — termasuk Anda — jadi tidak ada password bawaan yang perlu dicari.

---

## 1. Menyetel password (satu kali, ±2 menit)

Password **tidak disimpan di GitHub** (repo ini publik) — ia berada di Environment Variables Vercel,
dan diperiksa hanya di server.

1. Buka **vercel.com** → pilih project `website-sentotai`.
2. **Settings → Environment Variables → Production** → Add New:
   - Key: `ADMIN_PASSWORD`
   - Value: password buatan Anda sendiri, minimal **16** karakter. Pakai 4–5 kata tak berhubungan
     + angka (contoh bentuk: `kata-kata-kata-kata-kata-123`), jangan contoh ini dan jangan password
     yang dipakai di tempat lain. Jangan taruh password di berkas mana pun di repo ini.
     Spasi atau baris baru di awal/akhir ikut terhapus otomatis — jadi salin-tempel tidak bikin gagal masuk.
   - Key: `GITHUB_TOKEN` *(opsional, perlu untuk tombol Terbitkan/Kirim ke GitHub)* —
     fine-grained token, akses **hanya repo ini**, izin **Contents: Read and write**.
3. **Deployments → ⋯ → Redeploy** (env baru hanya aktif setelah deploy ulang).
4. Buka https://sentot.my.id/admin → masuk dengan password → panel terbuka.

**Belum menyetel `ADMIN_PASSWORD`?** Aman: `/admin` menjawab `503` dengan pesan penuntun, form login
disembunyikan, dan proxy GitHub tertutup. Panel gagal-tertutup (*fail-closed*), tidak pernah terbuka diam-diam.

Ganti password kapan saja: ubah `ADMIN_PASSWORD` → Redeploy. Sesi lama ikut hangus (kunci sesi dibuat ulang tiap
deploy, dan ditambatkan ke password).

## 1b. Produk dari tokocicha.my.id (ditambahkan 2 Oktober 2026)

Katalog Sofia Collection kini juga memuat **13 barang dagangan Candraningrum** (tokocicha.my.id) — hanya barang
yang memang dijual, sedangkan halaman lain di situs itu (profil pemilik, artikel, jasa titip beli, dan keagenan
VMA/Bumida) **tidak** dipindahkan, sesuai permintaan. Yang masuk:

| Kategori baru di website | Isi |
|---|---|
| **Skincare & Kecantikan** (5) | Misschique Encapsulated Retinol Serum, Misschique Peeling Serum, ICHIBOSS Papaya Brightening Soap, ICHIBOSS Tea Tree Acne Care Soap, Bavvoc Lumi Veil |
| **Perawatan Kewanitaan** (4) | Bavvoc Feminine Spray (Bubble Gum / Strawberry / Vanilla), Bavvoc Pure Essence Feminine Wash |
| **Rumah Tangga** (4) | ÓPTIMO+ Toilet Cleaner, ÓPTIMO+ Oxi-Bleach, ÓPTIMO+ Multi Spray Perfume, ÓPTIMO+ Multi Cleaner |

Catatan kecil:

- Harga, ukuran, dan keterangan disalin dari situs sumber saat pengambilan foto (2 Okt 2026). Bavvoc Lumi Veil
  belum punya harga di situs sumber — di website tampil **"Tanya harga"** dan tetap bisa masuk keranjang.
- Foto disimpan di `assets/img/cicha/` (berkas biasa, bukan tautan ke situs lain).
- Pesanan produk baru ini tetap masuk ke WhatsApp **088214949749** (nomor toko ini). Bila ingin dialihkan ke
  WhatsApp Cicha (0882 1749 3669), ubah lewat panel admin → Profil, atau minta perubahan di repo ini.
- Ubah/hapus/menambah produk berikutnya: lewat panel admin `https://sentot.my.id/admin` → tab Produk.
- Skrip sekali pakai yang dipakai untuk memasukkan semuanya: `node scripts/pasang-produk-cicha.cjs`
  (setelahnya wajib `node scripts/sync-panel.cjs`, lalu `ADMIN_PASSWORD='...' node scripts/test-auth.cjs`).

## 1c. Produk unggulan dari tokofitnesssurabaya.com

Katalog kini juga memuat **18 produk alat fitness unggulan** dari **Toko Fitness Surabaya** (`tokofitnesssurabaya.com`),
mewakili ke-**9 kategori asli** (masing-masing 2 barang lengkap dengan foto galeri, harga, varian, dan spesifikasi):

| Kategori baru di website | Isi (2 barang unggulan per kategori) |
|---|---|
| **Commercial Fitness** (2) | Leg Press Hack Squat 2in1 Combo BM-LPHS2050, Smith Machine MultiGym TL-099 (Free Rubber Plate 40kg) |
| **Treadmill & Walking Pad** (2) | Treadmill Electric TL-66 Motor DC 2.5HP Auto Incline, Treadmill Walking Pad TL-555 Auto Incline Motor 2HP |
| **Sepeda Statis & Crosstrainer** (2) | Sepeda Statis Orbitrack Plat TL-8290, Sepeda Statis Spinning Bike TL-960 |
| **Home Gym & Bench Press** (2) | Home Gym 1 Sisi TL-HG-009 Beban 75kg, Adjustable Bench BM-102 |
| **Fitness Outdoor** (2) | Lat Pull Down 2 Seat Outdoor Total Fitness, Elliptical Machine Outdoor Total Fitness |
| **Dumbell & Weight Plate** (2) | Dumbell Set Chrome 30kg + Connector Barbell, Rubber Plate Elite 10kg Lubang Olympic 5cm |
| **Stick & Accessories** (2) | Lat Pull Down Bar BM-A218 Solid Chrome, Curl Bar Handle 28" Solid Chrome |
| **Sparepart** (2) | Weight Stack Import 1 Set 75kg, Pulley Roda Aluminium Tali Sling 9cm |
| **Rubber Flooring** (2) | Rubber Flooring Roll Uk. 1x10m Tebal 8mm, Rubber Flooring Tile Uk. 50x50cm Tebal 15mm |

- Semua pesanan dan tombol tanya stok tetap mengarah ke WhatsApp utama (**088214949749**).
- Skrip pemasang: `node scripts/pasang-produk-fitness.cjs` (diikuti `node scripts/sync-panel.cjs` dan `scripts/test-auth.cjs`).

## 2. Isi repository

| Berkas / folder | Keterangan |
|---|---|
| `index.html`, `src/{data,app,styles}.*`, `assets/` | Toko publik. Konten tetap diedit lewat panel |
| `assets/img/cicha/` | 13 foto produk dari tokocicha.my.id (bagian 1b) |
| `scripts/pasang-produk-cicha.cjs` | Skrip sekali pakai: memasukkan produk Cicha + merapikan `index.html` dari sumber `src/` |
| `scripts/pasang-produk-fitness.cjs` | Skrip pemasang 18 produk unggulan & 9 kategori dari tokofitnesssurabaya.com |
| `assets/logo-sc.jpg` | Logo Sofia Collection, **800×800 (persegi)** — tampil 96×96 px di kartu brand |
| `assets/foto-sentot.jpg` | Foto Anda untuk kartu **SENTOT AI** (persegi, min. 400×400). Belum ada? Slot otomatis menampilkan monogram "S" dengan lencana **SAI** tetap di pojoknya |
| `api/admin.js` | Titik masuk Vercel Function (login, logout, sesi, panel, proxy GitHub) |
| `server/auth.cjs` | Password, sesi, CSRF, rate limit, penyaring operasi GitHub |
| `server/login.html` | Tampilan login |
| `server/panel-template.json` | Antarmuka panel — **bukan** kredensial, tidak ikut output publik |
| `server/panel-redirect.html` | Isi pengalih untuk alamat panel lama |
| `scripts/vercel-build.cjs` | Build: salin hanya storefront ke `public/`, buat kunci sesi acak di `.server/` |
| `scripts/test-auth.cjs` | Uji keamanan mandiri (19 pemeriksaan) |
| `scripts/sync-panel.cjs` | Menyalin ulang `index.html`/`src/app.js`/`src/styles.css` ke dalam `server/panel-template.json` — jalankan tiap kali storefront diubah agar "Terbitkan" tidak mengirim versi basi |
| `vercel.json` | Root directory repo ini; rewrite `/admin` → function; header cache |

## 3. Cara memakai panel

Isi website disimpan di `src/data.js`. Panel memuat data terbit terbaru, memakai draft perangkat ini bila lebih baru.
Setelah selesai: **Terbitkan** (lewat proxy GitHub, hanya branch `main`) → Vercel memperbarui ±1 menit → lalu **Keluar**.
Sesi berlaku 1 jam. Cadangan: **🗄 Unduh cadangan data (JSON)**; pulihkan lewat **📥 Pulihkan dari cadangan**.

## 4. Yang dijaga server

- Password diperiksa di server saja; tidak ada kata kunci di berkas publik maupun di riwayat commit.
- Sesi: cookie HMAC `__Host-` — **HttpOnly + Secure + SameSite=Strict**, TTL 1 jam, terikat ke domain,
  ada `jti` yang dicabut saat **Keluar**; penandatanganan memakai kunci acak per-deployment.
- Setiap perubahan butuh Origin sesame + token CSRF; token GitHub **tidak pernah** dikirim ke browser.
- Login dibatasi 5 percobaan / 15 menit per IP per instance (`Retry-After`), jeda 400 ms.
- Proxy GitHub hanya untuk repo `sentotanis-glitch/website-sentotai` branch `main`, hanya berkas
  `index.html`, `src/*`, `assets/**`: force push, penulisan `server/`, `api/`, `.env` ditolak.
- Respons admin: `no-store`, `X-Frame-Options: DENY`, CSP `frame-ancestors 'none'`, `noindex`.

Uji lokal sebelum terbit (tanpa jaringan, tanpa kredensial nyata):

```bash
ADMIN_PASSWORD='password-uji-anda-1234567890' node scripts/test-auth.cjs   # buat public/ + 19 uji
```

`public/`, `.server/`, `.env*` sudah di-`.gitignore` — jangan pernah diunggah.

## 5. Riwayat lama & GitHub Pages

Berkas panel terbuka lama masih terbaca di riwayat commit repo publik ini, tetapi isinya hanya antarmuka editor:
tidak ada password dan tidak ada token (token dulu tersimpan di browser pemilik, bukan di berkas).
Bila suatu ketika Anda pernah menempel token di panel lama, **cabut token itu** di GitHub
(Developer settings → token → Revoke) dan buat baru.

GitHub Pages **tidak** menjalankan Node.js, jadi di sana `/admin` tidak bisa login — halaman pengalih mengarah ke
`https://sentot.my.id/admin`. Jangan mengunggah panel luring (`admin.html` versi editor) ke hosting mana pun.
Setelah login aktif, tinjau deployment Vercel lama yang masih menayangkan editor terbuka: hapus yang tidak dipakai,
jangan hapus Production aktif.
