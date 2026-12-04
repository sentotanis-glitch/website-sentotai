/* =====================================================================
   DATA WEBSITE — SENTOT AI x SOFIA COLLECTION
   ---------------------------------------------------------------------
   Berkas ini berisi SEMUA isi website: profil usaha, produk, layanan jasa,
   testimoni, dan FAQ.
   Cara paling mudah mengeditnya: buka https://sentot.my.id/admin (login pakai
   password), ubah lewat tampilan yang tersedia, lalu klik "Terbitkan".
   (Mengedit berkas ini langsung juga boleh, tapi lebih rawan salah ketik.)
   ===================================================================== */
window.SA_DATA = {
  _t: 1796421203330,   // penanda versi (diisi otomatis oleh build/admin)

  PROFIL: {
  brandJasa: "SENTOT AI",              // divisi jasa & teknologi
  brandToko: "SOFIA COLLECTION",  // divisi toko / fashion & kebutuhan muslim
  pemilik: "Sentot",
  kota: "Surabaya, Jawa Timur",
  alamat: "Melayani area Surabaya & sekitarnya (Sidoarjo, Gresik) — pengiriman ke seluruh Indonesia",
  jam: "Setiap hari, 08.00 – 21.00 WIB",
  wa: "6288214949749",                 // nomor WhatsApp aktif (088214949749)
  email: "sentotanis@gmail.com",       // email aktif
  ig: "@sentot.ai",                    // kosongkan dengan "" bila belum ada
  tiktok: "@sofia.collection",         // kosongkan dengan "" bila belum ada
  rekening: "BCA 1520514216 a/n Sentot Anis Irwan",   // tampil di catatan pembayaran
  gratisOngkirMin: 250000,             // gratis ongkir area Surabaya mulai nominal ini
  ongkirSurabaya: 12000,               // ongkir dasar dalam kota (tampil di catatan)
  stat: [
    { angka: "500+", label: "pesanan & job selesai" },
    { angka: "4.9/5", label: "rating pembeli" },
    { angka: "2", label: "brand dalam satu tempat" }
  ]
},

  KATEGORI: [
  { id: "semua",   nama: "Semua Produk",           ico: "grid" },
  { id: "commercial", nama: "Commercial Fitness", ico: "dumbbell" },
  { id: "treadmill", nama: "Treadmill & Walking Pad", ico: "activity" },
  { id: "sepeda-statis", nama: "Sepeda Statis & Crosstrainer", ico: "bike" },
  { id: "home-gym", nama: "Home Gym & Bench Press", ico: "dumbbell" },
  { id: "fitness-outdoor", nama: "Fitness Outdoor", ico: "sun" },
  { id: "dumbbell", nama: "Dumbell & Weight Plate", ico: "dumbbell" },
  { id: "accessories", nama: "Stick & Accessories", ico: "star" },
  { id: "sparepart", nama: "Sparepart", ico: "wrench" },
  { id: "rubber-flooring", nama: "Rubber Flooring", ico: "layers" },
  { id: "pakaian", nama: "Pakaian Muslim",         ico: "shirt" },
  { id: "haji",    nama: "Perlengkapan Ibadah, Haji & Umroh", ico: "kaaba" },
  { id: "parfum",  nama: "Minyak Wangi & Parfum",  ico: "drop" },
  { id: "kosmetik",nama: "Kosmetik & Perawatan Tubuh", ico: "sparkle" },
  { id: "skincare", nama: "Skincare & Kecantikan", ico: "sparkle" },
  { id: "kewanitaan", nama: "Perawatan Kewanitaan", ico: "drop" },
  { id: "rumahtangga", nama: "Rumah Tangga", ico: "box" }
],

  PRODUK: [
  /* ---------- ALAT FITNESS UNGGULAN (tokofitnesssurabaya.com) — TAMPIL PALING AWAL ---------- */
  {
    id: "tfs-leg-press-bm-lphs2050", nama: "Leg Press Hack Squat 2in1 Combo BM-LPHS2050", kategori: "commercial",
    harga: 15900000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/afe1c4e149d70d21fb8c55eea7d939ea6c41666e-800x800.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/36fdf24bc43d6d01657a8c33bfee71c83ebd85fc-800x800.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/af18129c1a470204a69e0d6425885e18de7631d7-800x800.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["1 Unit (Garansi Resmi)"],
    deskripsi: "Mesin gym komersial 2-in-1 Leg Press & Hack Squat rangka baja oval tube 100x50 mm tebal 2,5 mm. Dimensi 190 x 102 x 143 cm, kapasitas beban maksimal 350 kg, dilengkapi adjustable footplate, adjustable backrest, dan penyimpanan weight plate."
  },
  {
    id: "tfs-smith-multigym-tl-099", nama: "Smith Machine MultiGym TL-099 (Free Rubber Plate 40kg)", kategori: "commercial",
    harga: 32900000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/0a4bca8b293d07dc86c0cf95901a0fb3b71d304e-1600x1600.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/c63256cd2eeb190348bc645263881f60a0b6bd58-1600x1600.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/ed6b6852c5da2287d2f494aaec926de99b1ddb88-2132x2560.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/16dc629b1151dbddf6a2722137101555410dfed2-2406x2560.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Black & Red (+ Plate 40kg)"],
    deskripsi: "Stasiun Smith Machine MultiGym komersial berdimensi 210 x 170 x 225 cm dengan weight stack 150 kg + bonus rubber plate 40 kg. Fungsi lengkap: High/Low Pulling, Chest Fly, Preacher, Abdominal, Butterfly, Chest Press, Squat, Rowing, dan Leg Press."
  },
  {
    id: "tfs-treadmill-tl-66", nama: "Treadmill Electric TL-66 Motor DC 2.5HP Auto Incline", kategori: "treadmill",
    harga: 7650000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/904c60a445ce7bc8aa9cd3e0d95e6fb3e46b8187-445x447.png?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/3fb0003d5abc2aae15a75f3a2442382eba9d6155-442x448.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/bcc9e8ff8b87c5b715af9726037a36f36d07a554-406x408.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/ab0f721870a2bb9c429bbdce39da1abc905902a8-412x402.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/2c9d17941061ab4d9548bec3d5b7ad562ceea0fd-408x487.png?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Motor DC 2.5 HP (Auto Incline)"],
    deskripsi: "Treadmill elektrik motor DC 2,5 HP kecepatan 1–16 km/jam, auto incline 0–18 derajat, dan 24 program latihan. Area lari 47 x 120 cm, dilengkapi mesin pijat, sit-up bar, shock absorption, speaker USB/MP3, bisa dilipat (maks beban pengguna 120 kg)."
  },
  {
    id: "tfs-walking-pad-tl-555", nama: "Treadmill Walking Pad TL-555 Auto Incline Motor 2HP", kategori: "treadmill",
    harga: 5300000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/42c47f19cd56ddb8c44fdda735bf2f78bcd17859-1280x1600.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/a580a09efd71d79c2a5d0e0b258353d59b1818d0-402x402.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/e72f4ec73a4ae4d98b8d89650834f5a7c08a4fb3-410x350.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/14c397caad7c83263a6b537a68aa40d810654ddf-381x319.png?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Motor DC 2 HP (Auto Incline)"],
    deskripsi: "Treadmill & walking pad praktis hemat ruang dengan motor DC 2 HP, kecepatan 0,8–14 km/jam, auto incline 1–12 level, dan 15 program otomatis. Running belt 110 x 43 cm, layar LED monitor waktu, jarak, kalori & detak jantung (maks beban 110 kg)."
  },
  {
    id: "tfs-orbitrack-tl-8290", nama: "Sepeda Statis Orbitrack Plat TL-8290 (5-in-1 + Twister & Dumbbell)", kategori: "sepeda-statis",
    harga: 3190000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/12a0cd996150f0cd1c66e39bb6f2485bf2dbd11e-487x488.png?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/d29e20548702e3a81ce70521169ea00f65ef9bf8-493x478.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/b68eba95f81cc3c3a5697e4743f300fa6c51644a-477x486.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/2665cc0cfab6b5524b22912534a84e74d14bb665-336x343.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["1 Set Lengkap (+ Twister & Dumbbell)"],
    deskripsi: "Sepeda statis elliptical orbitrack multifungsi dilengkapi twister pelatih pinggang serta 2 pasang dumbbell (2 kg & 3 kg). Pengaturan level pemberat ringan–berat, monitor jarak, kecepatan, kalori, waktu & detak jantung (maks pengguna 120 kg)."
  },
  {
    id: "tfs-spinning-bike-tl-960", nama: "Sepeda Statis Spinning Bike TL-960", kategori: "sepeda-statis",
    harga: 2480000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/25485c3d430f172735548171fd63816f90f3631e-403x406.png?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/97670d57f79da5f3ee5370567408880cab57178e-410x400.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/7f623908e5901bf5e047f85cde806bac82281a0a-402x406.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/f64cc80e60dbf408a166e8b37e3b6efe3d3efa61-348x364.png?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Kuning", "Merah"],
    deskripsi: "Sepeda kardio spinning bike dengan flywheel besi 6 kg yang halus dan stabil untuk latihan intens di rumah. Dilengkapi layar monitor LCD/LED (kalori, detak jantung, waktu, kecepatan, jarak tempuh), dimensi 108 x 49 x 128 cm, maks pengguna 110 kg."
  },
  {
    id: "tfs-home-gym-tl-hg-009", nama: "Home Gym 1 Sisi TL-HG-009 Beban 75kg", kategori: "home-gym",
    harga: 5690000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/1c152033e2877b9a965f4ba66b49ac23f200af3e-448x457.png?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/904c077dfdd6b239d18eed8848cb3f05514016a3-436x410.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/88846208dd7ec16afec504efaf6acab4899691e1-434x448.png?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/e3dfb88a5cee98c86c242e6b72238bbceaf6198a-445x458.png?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Beban 75 kg"],
    deskripsi: "Alat fitness Home Gym 1 sisi multifungsi dengan tumpukan beban (weight stack) 75 kg untuk latihan seluruh tubuh di rumah: Butterfly, Chest Press, Lat Pull Down, Bicep, Tricep, Leg Curl, dan Rope Exercise. Dimensi 165 x 95 x 202 cm."
  },
  {
    id: "tfs-adjustable-bench-bm-102", nama: "Adjustable Bench BM-102 (Bangku Gym Lipat)", kategori: "home-gym",
    harga: 1080000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/d7f202a83a74b32afd7d5e65fcedd13e22dd8139-1024x1024.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/97ea09d0739e970513810f176fe8836ff5d0fff3-1024x1024.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/04ebf8b581947900b75d92815fadd1ec0bbe3778-1024x1024.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/051d58540bbe0861329ab2fcf75e0ac8654d2cf9-1024x1024.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["1 Unit (Bisa Dilipat)"],
    deskripsi: "Bangku fitness import rangka besi kokoh dengan busa PU tebal empuk: 8 posisi sandaran, 4 posisi dudukan, dan 3 level sit-up support foam. Bisa dilipat rapi, kaki karet anti-slip aman untuk keramik, maks beban total 200 kg."
  },
  {
    id: "tfs-outdoor-lat-pulldown-2seat", nama: "Lat Pull Down 2 Seat Outdoor Total Fitness", kategori: "fitness-outdoor",
    harga: 15000000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/c2fe6f50f01c8cf02460c15da07f0d022b63f62d-718x1080.jpg?w=900&auto=format&fit=max&q=80",
    galeri: [], badge: "Baru", varian: ["Merah Kuning (+ Angkur)"],
    deskripsi: "Alat fitness taman outdoor Lat Pull Down 2 kursi merk Total Fitness berbahan pipa baja tebal tahan cuaca & anti-karat. Cocok untuk taman kota, perumahan, sekolah, dan fasilitas umum. Dimensi 210 x 70 x 200 cm."
  },
  {
    id: "tfs-outdoor-elliptical", nama: "Elliptical Machine Outdoor Total Fitness", kategori: "fitness-outdoor",
    harga: 8500000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/301e255a16f50c2133a47e264fbd7fa245481c76-450x450.webp?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/e78256e0bf37ab5a173381a66dd13a474f58b099-1024x1024.webp?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/674f22ecc77eb3eebdd5556f955a77d7f319a22d-1024x1024.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Merah Kuning (+ Angkur)"],
    deskripsi: "Alat olahraga luar ruangan Elliptical Outdoor Total Fitness untuk taman, RTH, atau fasilitas perumahan. Material kokoh tahan panas & hujan, sudah termasuk angkur dan pelindung angkur. Dimensi 100 x 55 x 140 cm."
  },
  {
    id: "tfs-dumbell-chrome-30kg", nama: "Dumbell Set Chrome 30kg + Connector Barbell", kategori: "dumbbell",
    harga: 1550000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/ad41bf7eed5a6164bf8637af3747d7109c190bda-700x700.webp?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/a818ba671e53677648e06559e8d0a9f1db955ed0-700x700.webp?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/d2abe81d63e8133b76a5671ecc3f85b182988f42-700x700.webp?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Set 30 kg Lengkap"],
    deskripsi: "Paket dumbbell & barbell set lapis chrome 30 kg praktis untuk latihan beban di rumah: terdiri dari 4 piring beban 5 kg, 4 piring beban 2,5 kg, 2 stik dumbbell, 4 collar pengunci, dan konektor sambungan menjadi barbell."
  },
  {
    id: "tfs-rubber-plate-elite-10kg", nama: "Rubber Plate Elite 10kg Lubang Olympic 5cm", kategori: "dumbbell",
    harga: 425000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/4686fb526cde224edf7fb0f8b8014200c1cd08e3-800x800.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/1b3b3c6653879a385454bac2f2058c5d839b56bf-1024x1024.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/a10f4d65b3bb074e93d304c831bd1406572f9134-1024x1024.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/579c6f4e9b91eeb5e289f4968f405f4e9aba889d-1024x1024.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/ce66ef68b08c8f379cc5cdb15cca966bcd7bfbcd-1024x1024.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["10 kg / keping (Lubang 5cm)"],
    deskripsi: "Plat beban Rubber Plate Elite 10 kg berbahan karet solid berkualitas untuk pemakaian home gym maupun gym komersial. Lubang tengah selongsong besi halus diameter 5 cm (Olympic) + 3 lubang grip samping yang nyaman digenggam."
  },
  {
    id: "tfs-lat-pulldown-bar-bm-a218", nama: "Lat Pull Down Bar BM-A218 Solid Chrome", kategori: "accessories",
    harga: 485000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/0ccaf8c205438f5422f0a8cbf6c42e6e8a04d4ee-1024x1024.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/41442f9a39f43e169d7ad4ba9de1a7b630d099d8-800x800.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/e81c4cfdf611ab4276c2d76917cb22e042008dfc-800x676.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Panjang 121 cm (5.5 kg)"],
    deskripsi: "Stik tarik Lat Pull Down Bar BM-A218 berbahan besi chrome solid berkualitas tinggi dengan pegangan rubber grip ergonomis anti-slip. Panjang 121 cm, berat 5,5 kg — cocok untuk mesin katrol home gym maupun commercial gym."
  },
  {
    id: "tfs-curl-bar-handle-28", nama: "Curl Bar Handle 28\" Solid Chrome", kategori: "accessories",
    harga: 345000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/24c15f86bfee93574e146e62413862159ab8c644-800x800.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/80fc566bfcff14f9d40d065662106d1fc1a48eb4-800x701.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/5a8b6b43f0c0581df67b0406da6aefc5d85b78c2-800x800.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["28 Inch / 78 cm (3.5 kg)"],
    deskripsi: "Handle stik kabel Curl Bar 28 inci (78 x 10 cm) berbahan besi chrome solid dengan rubber grip nyaman. Berat 3,5 kg, ideal untuk latihan bicep curl, tricep pressdown, dan upright row pada mesin kabel gym."
  },
  {
    id: "tfs-weight-stack-75kg", nama: "Weight Stack Import / Beban Kotak Alat Fitness 1 Set 75kg", kategori: "sparepart",
    harga: 3850000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/e72d0cb83afef2a4e016ec325457a265d3bfdb5a-570x640.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/5527548acdf9fcace11b3ceb1d039ce0245f4308-1024x672.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Set 75 kg (15 Plat @5kg)"],
    deskripsi: "1 set Weight Stack import 75 kg untuk alat fitness commercial/home gym: 15 plat beban @5 kg (32 x 9 x 2,5 cm, lubang as 2 cm, jarak antar lubang 9 cm), dilengkapi center guide stick, 2 bushing, stiker nomor beban, dan pin magnet."
  },
  {
    id: "tfs-pulley-aluminium-9cm", nama: "Pulley Roda Aluminium Tali Sling Alat Fitness 9cm", kategori: "sparepart",
    harga: 145000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/9d981a377c3ef9aced966132f9c2c9ccde37ee55-450x330.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/42544122c811728cbe9fdebc973e4afcc2246e73-640x543.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/8c9e56b83fa4fb87fcf0e6dd47a5fca40d2dd63e-640x449.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["Diameter 9 cm (Aluminium)"],
    deskripsi: "Roda katrol (pulley) tali sling berbahan aluminium kokoh untuk mesin gym komersial maupun fitness center. Diameter luar 9 cm, tebal as tengah 3 cm, diameter lubang bearing tengah 1 cm."
  },
  {
    id: "tfs-rubber-roll-1x10m-8mm", nama: "Rubber Flooring Roll Gym Uk. 1x10m Tebal 8mm", kategori: "rubber-flooring",
    harga: 3500000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/9e5ea90121f81e06f0aa4b986714db0febaa5c8f-960x1280.jpg?w=900&auto=format&fit=max&q=80",
    galeri: [], badge: "Baru", varian: ["Roll 1 x 10 m (Hitam Bintik Biru)"],
    deskripsi: "Karpet lantai karet gym model roll ukuran 1 x 10 meter dengan ketebalan 8 mm motif hitam bintik biru. Meredam benturan beban, suara, serta anti-slip sehingga area latihan tampak rapi dan terlindungi."
  },
  {
    id: "tfs-rubber-tile-50x50-15mm", nama: "Rubber Flooring Tile Gym Uk. 50x50cm Tebal 15mm", kategori: "rubber-flooring",
    harga: 150000, hargaCoret: 0, gambar: "https://cdn.sanity.io/images/856jrik3/production/995e928cbb1b611c0d0961ea55ab0d51383ecbb9-448x394.jpg?w=900&auto=format&fit=max&q=80",
    galeri: ["https://cdn.sanity.io/images/856jrik3/production/fef1c367d2c4dc63cdb3ccf605ce873672fbf0f3-991x967.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/04301861323d042c0d338489bf387fcf880930e0-1024x711.jpg?w=900&auto=format&fit=max&q=80", "https://cdn.sanity.io/images/856jrik3/production/3e03f98d68413d49e673c5a51bf358f80756de57-687x1024.jpg?w=900&auto=format&fit=max&q=80"], badge: "Baru", varian: ["50 x 50 cm Tebal 15mm (per lembar)"],
    deskripsi: "Matras lantai karet padat (rubber tile) ukuran 50 x 50 cm tebal 15 mm warna hitam. Anti-slip, mudah dipasang, tahan benturan dumbbell/barbell berat, harga tertera per lembar."
  },

  {
    id: "hijab-pashmina", nama: "Hijab Pashmina Premium", kategori: "pakaian",
    harga: 85000, hargaCoret: 119000, gambar: "assets/img/hijab.jpg",
    galeri: ["assets/img/hijab-pashmina-b.jpg", "assets/img/hijab-pashmina-c.jpg"],
    rating: 4.9, terjual: "320+", badge: "Terlaris",
    varian: ["Cream", "Dusty Rose", "Sage", "Mocha", "Hitam"],
    deskripsi: "Bahan rayon korea adem, jatuh, dan tidak menerawang. Cocok untuk harian, kerja, maupun acara. Lebar 180 x 75 cm, jahitan rapi."
  },
  {
    id: "gamis-abaya", nama: "Gamis Syar'i Abaya Mutiara (Bordir Emas)", kategori: "pakaian",
    harga: 285000, hargaCoret: 349000, gambar: "assets/img/abaya.jpg",
    galeri: ["assets/img/gamis-abaya-b.jpg", "assets/img/gamis-abaya-c.jpg"],
    rating: 4.8, terjual: "180+", badge: "Best Seller",
    varian: ["S", "M", "L", "XL", "XXL"],
    deskripsi: "Abaya bahan nida premium, tebal tapi tidak panas, bordir emas di lengan. Potongan longgar dan sopan, nyaman untuk ibadah & kegiatan sehari-hari."
  },
  {
    id: "koko-basic", nama: "Koko Basic Premium Pria", kategori: "pakaian",
    harga: 165000, hargaCoret: 0, gambar: "assets/img/koko.jpg",
    galeri: ["assets/img/koko-basic-b.jpg", "assets/img/koko-basic-c.jpg"],
    rating: 4.8, terjual: "140+", badge: "",
    varian: ["M", "L", "XL", "XXL", "Putih", "Hitam", "Navy"],
    deskripsi: "Koko lengan panjang bahan katun premium, bordir halus di kerah. Adem, tidak mudah kusut, cocok untuk sholat Jumat sampai acara formal."
  },
  {
    id: "mukena-travel", nama: "Mukena Travel Lady Amira + Tas", kategori: "pakaian",
    harga: 195000, hargaCoret: 235000, gambar: "assets/img/mukena.jpg",
    galeri: ["assets/img/mukena-travel-b.jpg", "assets/img/mukena-travel-c.jpg"],
    rating: 4.9, terjual: "210+", badge: "Promo",
    varian: ["Lilac", "Cream", "Dusty Pink", "Hitam"],
    deskripsi: "Mukena travel ringan dengan renda halus, dilengkapi tas jinjing. Dilipat rapi sehingga mudah dibawa saat perjalanan atau disimpan di tas kerja."
  },
  {
    id: "paket-umroh", nama: "Paket Perlengkapan Umroh Lengkap (9 Item)", kategori: "haji",
    harga: 750000, hargaCoret: 950000, gambar: "assets/img/umroh-set.jpg",
    galeri: ["assets/img/paket-umroh-b.jpg", "assets/img/paket-umroh-c.webp"],
    rating: 5.0, terjual: "95+", badge: "Paling Hemat",
    varian: ["Pria", "Wanita"],
    deskripsi: "Isi: kain ihram/mukena, sajadah travel, tasbih, Al-Qur'an kecil, id card & lanyard, kantong sepatu, tas perlengkapan, buku panduan manasik, dan pouch kecil. Siap dipakai berangkat."
  },
  {
    id: "tas-travel-haji", nama: "Tas Travel Haji & Umroh Premium", kategori: "haji",
    harga: 320000, hargaCoret: 0, gambar: "assets/img/travelbag.jpg",
    galeri: ["assets/img/tas-travel-haji-b.jpg", "assets/img/tas-travel-haji-c.jpg"],
    rating: 4.8, terjual: "120+", badge: "",
    varian: ["Hijau Tua", "Hitam", "Cokelat"],
    deskripsi: "Bahan kanvas tebal anti air, resleting YKK, banyak kompartemen. Bisa dipakai kabin dan tersedia strap tambahan untuk sajadah/gulungan."
  },
  {
    id: "sajadah-tasbih", nama: "Sajadah Travel Premium + Tasbih Kayu", kategori: "haji",
    harga: 95000, hargaCoret: 125000, gambar: "assets/img/umroh-set.jpg",
    galeri: ["assets/img/sajadah-tasbih-b.jpg", "assets/img/sajadah-tasbih-c.jpg"],
    rating: 4.9, terjual: "260+", badge: "Terlaris",
    varian: ["Motif Masjid", "Motif Bunga", "Polos Cream"],
    deskripsi: "Sajadah bulu halus dengan busa tipis, tidak sakit saat dipakai di lantai keras. Bonus tasbih kayu 33 butir dengan tali rapi."
  },
  {
    id: "ihram-sabuk", nama: "Kain Ihram + Sabuk Haji Pria", kategori: "haji",
    harga: 150000, hargaCoret: 0, gambar: "assets/img/hero.jpg",
    galeri: ["assets/img/ihram-sabuk-b.jpg", "assets/img/ihram-sabuk-c.jpg"],
    rating: 4.8, terjual: "110+", badge: "",
    varian: ["Standar", "Jumbo"],
    deskripsi: "Kain ihram katun tebal nyaman dipakai, dilengkapi sabuk/kantong uang haji anti air. Aman untuk menyimpan uang, kartu, dan dokumen penting."
  },
  /* ---------- PAKAIAN: SARUNG (pria) ---------- */
  {
    id: "sarung-wadimor", nama: "Sarung Wadimor Katun Premium", kategori: "pakaian",
    harga: 175000, hargaCoret: 215000, gambar: "assets/img/sarung-wadimor.jpg",
    galeri: ["assets/img/sarung-wadimor-b.jpg", "assets/img/sarung-wadimor-c.jpg"],
    rating: 4.9, terjual: "240+", badge: "Terlaris",
    varian: ["Hijau", "Navy", "Maroon", "Cokelat", "Motif Kotak"],
    deskripsi: "Sarung wadimor katun halus, adem dan tidak licin saat dipakai sholat. Tersedia warna polos dan motif kotak, nyaman untuk harian maupun acara."
  },
  {
    id: "sarung-satin", nama: "Sarung Satin Sutra Motif (Edisi Bagus)", kategori: "pakaian",
    harga: 265000, hargaCoret: 320000, gambar: "assets/img/sarung-satin.jpg",
    galeri: ["assets/img/sarung-satin-b.webp", "assets/img/sarung-satin-c.jpg"],
    rating: 4.8, terjual: "95+", badge: "Favorit",
    varian: ["Emas Hijau", "Emas Maroon", "Emas Hitam"],
    deskripsi: "Sarung satin mengkilap dengan motif tenun halus, jatuh rapi dan mewah. Pilihan tepat untuk sholat Jumat, kondangan, atau hadiah untuk ayah dan kakek."
  },
  {
    id: "sarung-anak", nama: "Sarung Anak Motif Lucu (Ukuran 3-12 th)", kategori: "pakaian",
    harga: 85000, hargaCoret: 105000, gambar: "assets/img/sarung-anak.jpg",
    galeri: ["assets/img/sarung-anak-b.jpg", "assets/img/sarung-anak-c.jpg"],
    rating: 4.9, terjual: "160+", badge: "",
    varian: ["Biru", "Kuning", "Mint", "Merah", "Ukuran 3-6 th", "Ukuran 7-12 th"],
    deskripsi: "Sarung anak warna cerah dengan motif lucu, bahan katun lembut tidak panas. Karet pinggang elastis sehingga mudah dipakai anak sendiri."
  },

  /* ---------- SAJADAH ---------- */
  {
    id: "sajadah-premium", nama: "Sajadah Bulu Tebal Premium Motif Masjid", kategori: "haji",
    harga: 185000, hargaCoret: 235000, gambar: "assets/img/sajadah-premium.jpg",
    galeri: ["assets/img/sajadah-premium-b.jpg", "assets/img/sajadah-premium-c.jpg"],
    rating: 4.9, terjual: "180+", badge: "Terlaris",
    varian: ["Hijau Masjid", "Maroon", "Cokelat", "Biru Tua"],
    deskripsi: "Sajadah bulu tebal 1,5 cm dengan busa empuk, tidak sakit saat dipakai di lantai keras. Motif masjid klasik, bagian bawah anti licin."
  },
  {
    id: "sajadah-kado", nama: "Sajadah Kado Set (Sajadah + Tasbih + Al-Qur'an)", kategori: "haji",
    harga: 275000, hargaCoret: 340000, gambar: "assets/img/sajadah-kado.jpg",
    galeri: ["assets/img/sajadah-kado-b.jpg", "assets/img/sajadah-kado-c.webp"],
    rating: 5.0, terjual: "120+", badge: "Paling Hemat",
    varian: ["Dusty Rose", "Cream", "Hijau"],
    deskripsi: "Paket kado cantik: sajadah bulu halus, tasbih, dan Al-Qur'an kecil dalam kotak dengan pita. Siap diberikan untuk walimah, kelahiran, atau hadiah untuk orang tua."
  },

  /* ---------- MUKENA ---------- */
  {
    id: "mukena-premium", nama: "Mukena Katun Jepang Premium (Bukan Travel)", kategori: "pakaian",
    harga: 235000, hargaCoret: 295000, gambar: "assets/img/mukena-premium.jpg",
    galeri: ["assets/img/mukena-premium-b.webp", "assets/img/mukena-premium-c.jpg"],
    rating: 4.9, terjual: "150+", badge: "Terlaris",
    varian: ["Putih", "Cream", "Dusty Pink", "Hijau Mint"],
    deskripsi: "Mukena katun jepang tebal dan adem, dengan renda halus serta bordir rapi. Potongan panjang dan lebar, nyaman untuk sholat di rumah maupun di masjid."
  },
  {
    id: "mukena-anak", nama: "Mukena Anak Motif Bunga (3-12 th)", kategori: "pakaian",
    harga: 145000, hargaCoret: 175000, gambar: "assets/img/mukena-anak.jpg",
    galeri: ["assets/img/mukena-anak-b.jpg", "assets/img/mukena-anak-c.jpg"],
    rating: 4.8, terjual: "110+", badge: "",
    varian: ["Pink", "Mint", "Ungu", "Biru"],
    deskripsi: "Mukena anak warna pastel dengan bordir bunga kecil, bahan katun lembut. Ringan dipakai anak dan mudah dibawa ke masjid atau mengaji."
  },

  /* ---------- HIJAB ---------- */
  {
    id: "hijab-instan", nama: "Hijab Instan Jersey Premium (Bergo)", kategori: "pakaian",
    harga: 55000, hargaCoret: 75000, gambar: "assets/img/hijab-instan.jpg",
    galeri: ["assets/img/hijab-instan-b.jpg", "assets/img/hijab-instan-c.jpg"],
    rating: 4.9, terjual: "380+", badge: "Terlaris",
    varian: ["Cream", "Dusty Rose", "Hitam", "Abu", "Navy"],
    deskripsi: "Hijab instan bahan jersey adem, langsung pakai tanpa peniti dan tidak mudah melorot. Cocok untuk kerja, kuliah, dan aktivitas harian."
  },
  {
    id: "hijab-voal", nama: "Hijab Segi Empat Voal Motif Bunga", kategori: "pakaian",
    harga: 65000, hargaCoret: 85000, gambar: "assets/img/hijab-voal.jpg",
    galeri: ["assets/img/hijab-voal-b.jpg", "assets/img/hijab-voal-c.jpg"],
    rating: 4.8, terjual: "290+", badge: "Promo",
    varian: ["Dusty Blue", "Cream", "Mauve", "Sage"],
    deskripsi: "Hijab voal segi empat dengan motif bunga halus dan jahitan tepi rapi (baby seam). Tidak menerawang, mudah dibentuk, nyaman dipakai seharian."
  },

  {
    id: "parfum-oud", nama: "Parfum Arab Oud Al-Layl 50 ml", kategori: "parfum",
    harga: 185000, hargaCoret: 225000, gambar: "assets/img/parfum-arab.jpg",
    galeri: ["assets/img/parfum-oud-b.jpg", "assets/img/parfum-oud-c.jpg"],
    rating: 4.9, terjual: "230+", badge: "Favorit",
    varian: ["Oud", "Musk", "Amber"],
    deskripsi: "Parfum arab konsentrat tinggi (tanpa alkohol), aroma oud hangat dan tahan lama sampai seharian. Botol kaca mewah, cocok untuk hadiah."
  },
  {
    id: "rollon-6in1", nama: "Minyak Wangi Roll-On Series 6 in 1", kategori: "parfum",
    harga: 75000, hargaCoret: 95000, gambar: "assets/img/parfum-rollon.jpg",
    galeri: ["assets/img/rollon-6in1-b.jpg", "assets/img/rollon-6in1-c.webp"],
    rating: 4.8, terjual: "410+", badge: "Terlaris",
    varian: ["Isi 6 botol (mix aroma)"],
    deskripsi: "Minyak wangi roll-on praktis dibawa di tas atau kantong. Enam pilihan aroma: bunga, musk, oud, vanila, melati, dan sandalwood. Bebas alkohol."
  },
  {
    id: "parfum-musk", nama: "Parfum Al-Rehab Floral Musk", kategori: "parfum",
    harga: 65000, hargaCoret: 0, gambar: "assets/img/parfum-rollon.jpg",
    galeri: ["assets/img/parfum-musk-b.jpg", "assets/img/parfum-musk-c.jpg"],
    rating: 4.7, terjual: "190+", badge: "",
    varian: ["Floral", "Musk Putih", "Rose"],
    deskripsi: "Aroma lembut floral-musk yang tidak menyengat, disukai banyak pengguna parfum arab. Cocok untuk aktivitas harian dan setelah sholat."
  },
  {
    id: "bakhoor", nama: "Bakhoor / Dupa Arab Premium", kategori: "parfum",
    harga: 55000, hargaCoret: 0, gambar: "assets/img/parfum-arab.jpg",
    galeri: ["assets/img/bakhoor-b.webp", "assets/img/bakhoor-c.webp"],
    rating: 4.8, terjual: "150+", badge: "",
    varian: ["50 gr", "100 gr"],
    deskripsi: "Wewangian kayu gaharu khas Timur Tengah untuk mengharumkan rumah, ruang tamu, atau kamar. Wangi menenangkan, tahan lama, tanpa bau terbakar."
  },
  {
    id: "skincare-glow", nama: "Paket Skincare Glow + Body Lotion", kategori: "kosmetik",
    harga: 145000, hargaCoret: 189000, gambar: "assets/img/skincare.jpg",
    galeri: ["assets/img/skincare-glow-b.jpg", "assets/img/skincare-glow-c.jpg"],
    rating: 4.9, terjual: "280+", badge: "Promo",
    varian: ["Kulit Normal", "Kulit Kering", "Kulit Berminyak"],
    deskripsi: "Paket hemat: serum pencerah, pelembap, dan body lotion. Tekstur ringan, cepat meresap, membantu kulit tampak lebih cerah dan lembut setelah pemakaian rutin."
  },
  {
    id: "handbody-spf", nama: "Hand & Body Lotion SPF 30", kategori: "kosmetik",
    harga: 48000, hargaCoret: 0, gambar: "assets/img/skincare.jpg",
    galeri: ["assets/img/handbody-spf-b.jpg", "assets/img/handbody-spf-c.jpg"],
    rating: 4.8, terjual: "350+", badge: "",
    varian: ["250 ml", "500 ml"],
    deskripsi: "Losion badan dengan perlindungan SPF 30, membantu menjaga kulit tetap lembap dan melindungi dari sinar matahari saat beraktivitas di luar ruangan."
  },
  {
    id: "lulur-kopi", nama: "Lulur & Body Scrub Kopi Arabika", kategori: "kosmetik",
    harga: 45000, hargaCoret: 0, gambar: "assets/img/skincare.jpg",
    galeri: ["assets/img/lulur-kopi-b.jpg", "assets/img/lulur-kopi-c.webp"],
    rating: 4.7, terjual: "170+", badge: "",
    varian: ["250 gr"],
    deskripsi: "Scrub alami dari kopi arabika dan madu untuk mengangkat sel kulit mati. Dipakai 2x seminggu, kulit terasa lebih halus dan segar."
  },
  {
    id: "gift-set-bodycare", nama: "Body Care Gift Set (Kado Cantik)", kategori: "kosmetik",
    harga: 110000, hargaCoret: 140000, gambar: "assets/img/skincare.jpg",
    galeri: ["assets/img/gift-set-bodycare-b.jpg", "assets/img/gift-set-bodycare-c.png"],
    rating: 4.9, terjual: "85+", badge: "Baru",
    varian: ["Blush", "Cream", "Mix"],
    deskripsi: "Paket kado berisi sabun, body butter, dan scrub kecil dalam kotak cantik. Cocok untuk hadiah ulang tahun, hantaran, atau seserahan ibu."
  },

  /* ---------- BARANG DAGANGAN CICHA (tokocicha.my.id) ---------- */
  {
    id: "misschique-retinol-serum", nama: "Misschique Encapsulated Retinol Serum 20 ml", kategori: "skincare",
    harga: 190000, hargaCoret: 0, gambar: "assets/img/cicha/misschique-encapsulated-retinol-serum.jpg",
    galeri: [], badge: "Baru", varian: ["20 ml"],
    deskripsi: "Serum retinol terenkapsulasi 5% + Niacinamide 4% — membantu meremajakan kulit dengan lembut dan minim iritasi."
  },
  {
    id: "misschique-peeling-serum", nama: "Misschique Peeling Serum 20 ml", kategori: "skincare",
    harga: 130000, hargaCoret: 0, gambar: "assets/img/cicha/misschique-peeling-serum.jpg",
    galeri: [], badge: "Baru", varian: ["20 ml"],
    deskripsi: "Peeling serum multi-acid: 5% AHA · 0,5% BHA · 2% PHA — eksfoliasi lembut, termasuk untuk kulit sensitif."
  },
  {
    id: "ichiboss-papaya-soap", nama: "ICHIBOSS Papaya Brightening Soap", kategori: "skincare",
    harga: 38500, hargaCoret: 0, gambar: "assets/img/cicha/ichiboss-papaya-brightening-soap.jpg",
    galeri: [], badge: "Baru", varian: ["1 pcs"],
    deskripsi: "Sabun perawatan kulit cerah & glowing — membantu mencerahkan, menyamarkan noda hitam dan bekas jerawat, serta melembapkan."
  },
  {
    id: "ichiboss-tea-tree-soap", nama: "ICHIBOSS Tea Tree Acne Care Soap 50 g", kategori: "skincare",
    harga: 38500, hargaCoret: 0, gambar: "assets/img/cicha/ichiboss-tea-tree-acne-care-soap.jpg",
    galeri: [], badge: "Baru", varian: ["50 g"],
    deskripsi: "Sabun perawatan kulit berjerawat — melawan bakteri penyebab jerawat, mengurangi minyak, dan menjaga kelembapan kulit."
  },
  {
    id: "bavvoc-spray-bubble-gum", nama: "Bavvoc Feminine Spray Bubble Gum 10 ml", kategori: "kewanitaan",
    harga: 38500, hargaCoret: 0, gambar: "assets/img/cicha/bavvoc-feminine-spray-bubble-gum.jpg",
    galeri: [], badge: "Baru", varian: ["10 ml"],
    deskripsi: "Spray area kewanitaan bebas alkohol & bebas kimia — pH balance dengan aroma bubble gum yang manis."
  },
  {
    id: "bavvoc-spray-strawberry", nama: "Bavvoc Feminine Spray Strawberry 10 ml", kategori: "kewanitaan",
    harga: 38500, hargaCoret: 0, gambar: "assets/img/cicha/bavvoc-feminine-spray-strawberry.jpg",
    galeri: [], badge: "Baru", varian: ["10 ml"],
    deskripsi: "Spray area kewanitaan bebas alkohol & bebas kimia — pH balance dengan aroma strawberry yang segar."
  },
  {
    id: "bavvoc-spray-vanilla", nama: "Bavvoc Feminine Spray Vanilla 10 ml", kategori: "kewanitaan",
    harga: 39500, hargaCoret: 0, gambar: "assets/img/cicha/bavvoc-feminine-spray-vanilla.jpg",
    galeri: [], badge: "Baru", varian: ["10 ml"],
    deskripsi: "Spray area kewanitaan bebas alkohol & bebas kimia — pH balance dengan aroma vanilla yang lembut."
  },
  {
    id: "bavvoc-feminine-wash", nama: "Bavvoc Pure Essence Feminine Wash", kategori: "kewanitaan",
    harga: 55780, hargaCoret: 0, gambar: "assets/img/cicha/bavvoc-pure-essence-feminine-wash.jpg",
    galeri: [], badge: "Baru", varian: ["1 botol"],
    deskripsi: "Pembersih area kewanitaan dengan 3 bahan aktif + 10 ekstrak alami — pH balance, membantu mencerahkan, dan perlindungan anti bakteri."
  },
  {
    id: "bavvoc-lumi-veil", nama: "Bavvoc Lumi Veil — Soft Care Brighter Arm 10 g", kategori: "skincare",
    harga: 0, hargaCoret: 0, gambar: "assets/img/cicha/bavvoc-lumi-veil.jpg",
    galeri: [], badge: "Baru", varian: ["10 g"],
    deskripsi: "Krim perawatan lembut yang membantu mencerahkan & melembapkan kulit — gentle on skin untuk pemakaian harian. Stok sedang kosong: tetap bisa chat untuk PO atau kabar stok berikutnya."
  },
  {
    id: "optimo-toilet-cleaner", nama: "ÓPTIMO+ Toilet Cleaner 1000 ml", kategori: "rumahtangga",
    harga: 62000, hargaCoret: 0, gambar: "assets/img/cicha/optimo-toilet-cleaner.jpg",
    galeri: [], badge: "Baru", varian: ["1000 ml"],
    deskripsi: "Penghilang noda membandel, kerak, karat & bekas sabun pada kamar mandi — bersih, higienis, dan berkilau."
  },
  {
    id: "optimo-oxi-bleach", nama: "ÓPTIMO+ Oxi-Bleach 500 gr", kategori: "rumahtangga",
    harga: 35000, hargaCoret: 0, gambar: "assets/img/cicha/optimo-oxi-bleach.jpg",
    galeri: [], badge: "Baru", varian: ["500 gr"],
    deskripsi: "Penghilang noda pakaian berbasis oksigen — bersih maksimal, pakaian kembali seperti baru."
  },
  {
    id: "optimo-multi-spray", nama: "ÓPTIMO+ Multi Spray Perfume 60 ml", kategori: "rumahtangga",
    harga: 18500, hargaCoret: 0, gambar: "assets/img/cicha/optimo-multi-spray-perfume.jpg",
    galeri: [], badge: "Baru", varian: ["60 ml"],
    deskripsi: "Penghilang bau tak sedap + pewangi tahan lama untuk helm, sofa, sepatu, bantal, dan permukaan lain."
  },
  {
    id: "optimo-multi-cleaner", nama: "ÓPTIMO+ Multi Cleaner 100 ml", kategori: "rumahtangga",
    harga: 28000, hargaCoret: 0, gambar: "assets/img/cicha/optimo-multi-cleaner.jpg",
    galeri: [], badge: "Baru", varian: ["100 ml"],
    deskripsi: "Pembersih noda serbaguna berbentuk busa — cepat, praktis, tanpa dibilas."
  }
],

  JASA: [
  {
    id: "website", ico: "monitor", foto: "assets/img/jasa-website.jpg", nama: "Pembuatan Website & Toko Online",
    tagline: "Website toko, profil usaha, atau undangan digital — langsung siap dipakai jualan.",
    harga: "Mulai Rp750.000", satuan: "per paket",
    fitur: ["Desain rapi & mobile friendly", "Tombol pesan otomatis ke WhatsApp", "Katalog produk + form pesanan", "Optimasi dasar Google (SEO)", "Dibantu sampai website online", "Bonus panduan cara update sendiri"],
    wa: "Assalamualaikum SENTOT AI, saya mau tanya-tanya soal jasa pembuatan website.\nJenis usaha saya: \nKira-kira paket apa yang cocok?"
  },
  {
    id: "desain", ico: "pen", nama: "Desain Logo & Konten Sosial Media",
    tagline: "Bikin brand terlihat lebih meyakinkan dengan identitas visual yang konsisten.",
    harga: "Mulai Rp250.000", satuan: "per paket",
    fitur: ["Logo utama + 3 alternatif", "File siap cetak & siap medsos", "Desain feed / banner promosi", "Paket konten bulanan tersedia", "Revisi sampai cocok"],
    wa: "Assalamualaikum SENTOT AI, saya mau pesan jasa desain logo / konten sosmed.\nNama usaha saya: \nBergerak di bidang: "
  },
  {
    id: "titip-beli", ico: "box", foto: "assets/img/jasa-kurir.jpg", nama: "Jasa Titip Beli & Antar Barang",
    tagline: "Belanja atau ambil paket lalu diantar ke alamat Anda. Area Surabaya & sekitarnya.",
    harga: "Mulai Rp10.000", satuan: "sekali antar",
    fitur: ["Same-day area Surabaya", "Bantu belanja bahan / barang titipan", "Ambil paket dari ekspedisi atau toko", "Foto bukti serah terima", "Bisa langganan harian / mingguan"],
    wa: "Assalamualaikum, saya mau pakai jasa antar barang.\nTitik jemput: \nTitik antar: \nBarang yang diantar: \nWaktu: "
  },
  {
    id: "dokumen", ico: "file", nama: "Jasa Antar Dokumen & Surat Penting",
    tagline: "Dokumen, surat, atau berkas penting diantar cepat dan aman dengan bukti foto.",
    harga: "Mulai Rp15.000", satuan: "sekali antar",
    fitur: ["Antar ke kantor, sekolah, atau instansi", "Pengiriman via ekspedisi juga bisa", "Dikabari prosesnya secara berkala", "Bukti foto + tanda terima", "Bisa sekaligus urus ambil berkas"],
    wa: "Assalamualaikum, saya mau pakai jasa antar dokumen.\nJenis dokumen: \nDari: \nKe: \nHarus sampai kapan: "
  },
  {
    id: "tenaga-bantu", ico: "hand", nama: "Tenaga Bantu Serba Bisa (Harian)",
    tagline: "Butuh tambahan tenaga untuk urusan apa saja? Saya siap bantu sesuai kebutuhan Anda.",
    harga: "Mulai Rp150.000", satuan: "per hari (4 jam)",
    fitur: ["Bantu antri / urus administrasi", "Bantu jaga stand atau bantu di toko", "Bantu angkat & packing barang", "Bantu pekerjaan online / admin", "Kesepakatan tugas disesuaikan dulu"],
    wa: "Assalamualaikum, saya mau pakai jasa tenaga bantu harian.\nJenis pekerjaan: \nLokasi: \nTanggal & jam: \nPerkiraan lama: "
  }
],

  TESTIMONI: [
  { nama: "Ummi Rina", kota: "Sidoarjo", bintang: 5, teks: "Mukena travelnya ringan banget, dipakai sholat di perjalanan jadi enak. Packing rapi dan dikirim cepat, alhamdulillah." },
  { nama: "Pak Andi", kota: "Surabaya", bintang: 5, teks: "Pesan paket perlengkapan umroh untuk ibu, semua lengkap dalam satu paket jadi tidak perlu beli satu-satu. Harganya masuk." },
  { nama: "Dina", kota: "Gresik", bintang: 5, teks: "Minyak wanginya wangi dan tahan lama, harganya ramah. Sudah repeat order tiga kali untuk hadiah keluarga." },
  { nama: "Bu Sari", kota: "Surabaya", bintang: 5, teks: "Selain belanja, saya juga pakai jasanya bikin website toko. Komunikatif, hasilnya rapi, dan diajari cara update sendiri." }
],

  FAQ: [
  { q: "Apakah produknya halal dan original?", a: "Ya. Semua produk parfum dan perawatan tubuh yang dijual dipilih dari supplier terpercaya, bebas alkohol untuk minyak wangi, dan tidak mengandung bahan yang diharamkan. Jika ada sertifikasi halal dari produsen, bisa kami kirimkan foto labelnya sebelum Anda memesan." },
  { q: "Bagaimana cara memesan?", a: "Pilih produk, masukkan ke keranjang, lalu klik “Checkout via WhatsApp”. Pesanan Anda otomatis tersusun rapi dan bisa langsung dikirim ke WhatsApp kami. Bisa juga langsung chat tanpa lewat keranjang." },
  { q: "Apakah bisa COD atau bayar di tempat?", a: "Bisa. Untuk area Surabaya dan sekitarnya tersedia COD (bayar saat barang diterima) atau ambil sendiri di titik yang disepakati. Untuk luar kota, pembayaran melalui transfer bank, QRIS, atau e-wallet, lalu barang dikirim via ekspedisi." },
  { q: "Ongkos kirimnya berapa?", a: "Ongkir dalam kota Surabaya mulai Rp12.000 dan gratis untuk belanja minimal Rp250.000 (area tertentu). Luar kota mengikuti tarif ekspedisi pilihan Anda — akan kami hitung dulu sebelum Anda membayar." },
  { q: "Bisa custom order, misalnya satu paket perlengkapan umroh lengkap?", a: "Sangat bisa. Kami sering menyiapkan paket sesuai kebutuhan dan budget, termasuk untuk diserahkan ke jamaah atau dibagikan ke keluarga. Kirimkan daftar kebutuhan Anda via WhatsApp untuk kami buatkan penawaran." },
  { q: "Untuk jasa antar barang dan dokumen, areanya di mana?", a: "Pengantaran same-day melayani area Surabaya, serta Sidoarjo dan Gresik untuk jam tertentu. Untuk luar kota, pengiriman memakai ekspedisi dengan estimasi 1–4 hari kerja." },
  { q: "Belum pernah punya website, apakah tetap bisa dibantu?", a: "Bisa. Kami bantu dari nol: pemilihan nama domain, pembuatan website, sampai website bisa dibuka calon pembeli. Anda cukup menyiapkan foto produk dan daftar harga, sisanya kami kerjakan dan Anda diajari cara mengelolanya." }
]
};
