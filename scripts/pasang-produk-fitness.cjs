'use strict';
/* =====================================================================
   PASANG PRODUK TOKO FITNESS SURABAYA (tokofitnesssurabaya.com)
   ---------------------------------------------------------------------
   Menambahkan 18 produk unggulan (mewakili semua 9 kategori asli
   tokofitnesssurabaya.com, masing-masing 2 barang) ke katalog website
   sentot.my.id, lengkap dengan foto utama + galeri, harga, varian, dan
   deskripsi. Pesanan tetap mengarah ke WhatsApp utama website.

   Jalankan dari akar repo:
     node scripts/pasang-produk-fitness.cjs
   Setelah itu WAJIB:
     node scripts/sync-panel.cjs
     ADMIN_PASSWORD='...' node scripts/test-auth.cjs
   ===================================================================== */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const P = rel => path.join(ROOT, rel);
const baca = rel => fs.readFileSync(P(rel), 'utf8');
const tulis = (rel, isi) => fs.writeFileSync(P(rel), isi);

const LABEL_KATEGORI = [
  { id: 'commercial',      nama: 'Commercial Fitness',           ico: 'dumbbell' },
  { id: 'treadmill',       nama: 'Treadmill & Walking Pad',      ico: 'activity' },
  { id: 'sepeda-statis',   nama: 'Sepeda Statis & Crosstrainer', ico: 'bike' },
  { id: 'home-gym',        nama: 'Home Gym & Bench Press',       ico: 'dumbbell' },
  { id: 'fitness-outdoor', nama: 'Fitness Outdoor',              ico: 'sun' },
  { id: 'dumbbell',        nama: 'Dumbell & Weight Plate',       ico: 'dumbbell' },
  { id: 'accessories',     nama: 'Stick & Accessories',          ico: 'star' },
  { id: 'sparepart',       nama: 'Sparepart',                    ico: 'wrench' },
  { id: 'rubber-flooring', nama: 'Rubber Flooring',              ico: 'layers' }
];

const cdn = id => `https://cdn.sanity.io/images/856jrik3/production/${id}?w=900&auto=format&fit=max&q=80`;

const PRODUK_BARU = [
  /* 1. Commercial Fitness */
  {
    id: 'tfs-leg-press-bm-lphs2050',
    nama: 'Leg Press Hack Squat 2in1 Combo BM-LPHS2050',
    kategori: 'commercial',
    harga: 15900000, hargaCoret: 0,
    gambar: cdn('afe1c4e149d70d21fb8c55eea7d939ea6c41666e-800x800.jpg'),
    galeri: [
      cdn('36fdf24bc43d6d01657a8c33bfee71c83ebd85fc-800x800.jpg'),
      cdn('af18129c1a470204a69e0d6425885e18de7631d7-800x800.jpg')
    ],
    badge: 'Baru', varian: ['1 Unit (Garansi Resmi)'],
    deskripsi: 'Mesin gym komersial 2-in-1 Leg Press & Hack Squat rangka baja oval tube 100x50 mm tebal 2,5 mm. Dimensi 190 x 102 x 143 cm, kapasitas beban maksimal 350 kg, dilengkapi adjustable footplate, adjustable backrest, dan penyimpanan weight plate.'
  },
  {
    id: 'tfs-smith-multigym-tl-099',
    nama: 'Smith Machine MultiGym TL-099 (Free Rubber Plate 40kg)',
    kategori: 'commercial',
    harga: 32900000, hargaCoret: 0,
    gambar: cdn('0a4bca8b293d07dc86c0cf95901a0fb3b71d304e-1600x1600.jpg'),
    galeri: [
      cdn('c63256cd2eeb190348bc645263881f60a0b6bd58-1600x1600.jpg'),
      cdn('ed6b6852c5da2287d2f494aaec926de99b1ddb88-2132x2560.jpg'),
      cdn('16dc629b1151dbddf6a2722137101555410dfed2-2406x2560.jpg')
    ],
    badge: 'Baru', varian: ['Black & Red (+ Plate 40kg)'],
    deskripsi: 'Stasiun Smith Machine MultiGym komersial berdimensi 210 x 170 x 225 cm dengan weight stack 150 kg + bonus rubber plate 40 kg. Fungsi lengkap: High/Low Pulling, Chest Fly, Preacher, Abdominal, Butterfly, Chest Press, Squat, Rowing, dan Leg Press.'
  },

  /* 2. Treadmill & Walking Pad */
  {
    id: 'tfs-treadmill-tl-66',
    nama: 'Treadmill Electric TL-66 Motor DC 2.5HP Auto Incline',
    kategori: 'treadmill',
    harga: 7650000, hargaCoret: 0,
    gambar: cdn('904c60a445ce7bc8aa9cd3e0d95e6fb3e46b8187-445x447.png'),
    galeri: [
      cdn('3fb0003d5abc2aae15a75f3a2442382eba9d6155-442x448.png'),
      cdn('bcc9e8ff8b87c5b715af9726037a36f36d07a554-406x408.png'),
      cdn('ab0f721870a2bb9c429bbdce39da1abc905902a8-412x402.png'),
      cdn('2c9d17941061ab4d9548bec3d5b7ad562ceea0fd-408x487.png')
    ],
    badge: 'Baru', varian: ['Motor DC 2.5 HP (Auto Incline)'],
    deskripsi: 'Treadmill elektrik motor DC 2,5 HP kecepatan 1–16 km/jam, auto incline 0–18 derajat, dan 24 program latihan. Area lari 47 x 120 cm, dilengkapi mesin pijat, sit-up bar, shock absorption, speaker USB/MP3, bisa dilipat (maks beban pengguna 120 kg).'
  },
  {
    id: 'tfs-walking-pad-tl-555',
    nama: 'Treadmill Walking Pad TL-555 Auto Incline Motor 2HP',
    kategori: 'treadmill',
    harga: 5300000, hargaCoret: 0,
    gambar: cdn('42c47f19cd56ddb8c44fdda735bf2f78bcd17859-1280x1600.jpg'),
    galeri: [
      cdn('a580a09efd71d79c2a5d0e0b258353d59b1818d0-402x402.png'),
      cdn('e72f4ec73a4ae4d98b8d89650834f5a7c08a4fb3-410x350.png'),
      cdn('14c397caad7c83263a6b537a68aa40d810654ddf-381x319.png')
    ],
    badge: 'Baru', varian: ['Motor DC 2 HP (Auto Incline)'],
    deskripsi: 'Treadmill & walking pad praktis hemat ruang dengan motor DC 2 HP, kecepatan 0,8–14 km/jam, auto incline 1–12 level, dan 15 program otomatis. Running belt 110 x 43 cm, layar LED monitor waktu, jarak, kalori & detak jantung (maks beban 110 kg).'
  },

  /* 3. Sepeda Statis & Crosstrainer */
  {
    id: 'tfs-orbitrack-tl-8290',
    nama: 'Sepeda Statis Orbitrack Plat TL-8290 (5-in-1 + Twister & Dumbbell)',
    kategori: 'sepeda-statis',
    harga: 3190000, hargaCoret: 0,
    gambar: cdn('12a0cd996150f0cd1c66e39bb6f2485bf2dbd11e-487x488.png'),
    galeri: [
      cdn('d29e20548702e3a81ce70521169ea00f65ef9bf8-493x478.png'),
      cdn('b68eba95f81cc3c3a5697e4743f300fa6c51644a-477x486.png'),
      cdn('2665cc0cfab6b5524b22912534a84e74d14bb665-336x343.jpg')
    ],
    badge: 'Baru', varian: ['1 Set Lengkap (+ Twister & Dumbbell)'],
    deskripsi: 'Sepeda statis elliptical orbitrack multifungsi dilengkapi twister pelatih pinggang serta 2 pasang dumbbell (2 kg & 3 kg). Pengaturan level pemberat ringan–berat, monitor jarak, kecepatan, kalori, waktu & detak jantung (maks pengguna 120 kg).'
  },
  {
    id: 'tfs-spinning-bike-tl-960',
    nama: 'Sepeda Statis Spinning Bike TL-960',
    kategori: 'sepeda-statis',
    harga: 2480000, hargaCoret: 0,
    gambar: cdn('25485c3d430f172735548171fd63816f90f3631e-403x406.png'),
    galeri: [
      cdn('97670d57f79da5f3ee5370567408880cab57178e-410x400.png'),
      cdn('7f623908e5901bf5e047f85cde806bac82281a0a-402x406.png'),
      cdn('f64cc80e60dbf408a166e8b37e3b6efe3d3efa61-348x364.png')
    ],
    badge: 'Baru', varian: ['Kuning', 'Merah'],
    deskripsi: 'Sepeda kardio spinning bike dengan flywheel besi 6 kg yang halus dan stabil untuk latihan intens di rumah. Dilengkapi layar monitor LCD/LED (kalori, detak jantung, waktu, kecepatan, jarak tempuh), dimensi 108 x 49 x 128 cm, maks pengguna 110 kg.'
  },

  /* 4. Home Gym & Bench Press */
  {
    id: 'tfs-home-gym-tl-hg-009',
    nama: 'Home Gym 1 Sisi TL-HG-009 Beban 75kg',
    kategori: 'home-gym',
    harga: 5690000, hargaCoret: 0,
    gambar: cdn('1c152033e2877b9a965f4ba66b49ac23f200af3e-448x457.png'),
    galeri: [
      cdn('904c077dfdd6b239d18eed8848cb3f05514016a3-436x410.png'),
      cdn('88846208dd7ec16afec504efaf6acab4899691e1-434x448.png'),
      cdn('e3dfb88a5cee98c86c242e6b72238bbceaf6198a-445x458.png')
    ],
    badge: 'Baru', varian: ['Beban 75 kg'],
    deskripsi: 'Alat fitness Home Gym 1 sisi multifungsi dengan tumpukan beban (weight stack) 75 kg untuk latihan seluruh tubuh di rumah: Butterfly, Chest Press, Lat Pull Down, Bicep, Tricep, Leg Curl, dan Rope Exercise. Dimensi 165 x 95 x 202 cm.'
  },
  {
    id: 'tfs-adjustable-bench-bm-102',
    nama: 'Adjustable Bench BM-102 (Bangku Gym Lipat)',
    kategori: 'home-gym',
    harga: 1080000, hargaCoret: 0,
    gambar: cdn('d7f202a83a74b32afd7d5e65fcedd13e22dd8139-1024x1024.jpg'),
    galeri: [
      cdn('97ea09d0739e970513810f176fe8836ff5d0fff3-1024x1024.jpg'),
      cdn('04ebf8b581947900b75d92815fadd1ec0bbe3778-1024x1024.jpg'),
      cdn('051d58540bbe0861329ab2fcf75e0ac8654d2cf9-1024x1024.jpg')
    ],
    badge: 'Baru', varian: ['1 Unit (Bisa Dilipat)'],
    deskripsi: 'Bangku fitness import rangka besi kokoh dengan busa PU tebal empuk: 8 posisi sandaran, 4 posisi dudukan, dan 3 level sit-up support foam. Bisa dilipat rapi, kaki karet anti-slip aman untuk keramik, maks beban total 200 kg.'
  },

  /* 5. Fitness Outdoor */
  {
    id: 'tfs-outdoor-lat-pulldown-2seat',
    nama: 'Lat Pull Down 2 Seat Outdoor Total Fitness',
    kategori: 'fitness-outdoor',
    harga: 15000000, hargaCoret: 0,
    gambar: cdn('c2fe6f50f01c8cf02460c15da07f0d022b63f62d-718x1080.jpg'),
    galeri: [],
    badge: 'Baru', varian: ['Merah Kuning (+ Angkur)'],
    deskripsi: 'Alat fitness taman outdoor Lat Pull Down 2 kursi merk Total Fitness berbahan pipa baja tebal tahan cuaca & anti-karat. Cocok untuk taman kota, perumahan, sekolah, dan fasilitas umum. Dimensi 210 x 70 x 200 cm.'
  },
  {
    id: 'tfs-outdoor-elliptical',
    nama: 'Elliptical Machine Outdoor Total Fitness',
    kategori: 'fitness-outdoor',
    harga: 8500000, hargaCoret: 0,
    gambar: cdn('301e255a16f50c2133a47e264fbd7fa245481c76-450x450.webp'),
    galeri: [
      cdn('e78256e0bf37ab5a173381a66dd13a474f58b099-1024x1024.webp'),
      cdn('674f22ecc77eb3eebdd5556f955a77d7f319a22d-1024x1024.jpg')
    ],
    badge: 'Baru', varian: ['Merah Kuning (+ Angkur)'],
    deskripsi: 'Alat olahraga luar ruangan Elliptical Outdoor Total Fitness untuk taman, RTH, atau fasilitas perumahan. Material kokoh tahan panas & hujan, sudah termasuk angkur dan pelindung angkur. Dimensi 100 x 55 x 140 cm.'
  },

  /* 6. Dumbell & Weight Plate */
  {
    id: 'tfs-dumbell-chrome-30kg',
    nama: 'Dumbell Set Chrome 30kg + Connector Barbell',
    kategori: 'dumbbell',
    harga: 1550000, hargaCoret: 0,
    gambar: cdn('ad41bf7eed5a6164bf8637af3747d7109c190bda-700x700.webp'),
    galeri: [
      cdn('a818ba671e53677648e06559e8d0a9f1db955ed0-700x700.webp'),
      cdn('d2abe81d63e8133b76a5671ecc3f85b182988f42-700x700.webp')
    ],
    badge: 'Baru', varian: ['Set 30 kg Lengkap'],
    deskripsi: 'Paket dumbbell & barbell set lapis chrome 30 kg praktis untuk latihan beban di rumah: terdiri dari 4 piring beban 5 kg, 4 piring beban 2,5 kg, 2 stik dumbbell, 4 collar pengunci, dan konektor sambungan menjadi barbell.'
  },
  {
    id: 'tfs-rubber-plate-elite-10kg',
    nama: 'Rubber Plate Elite 10kg Lubang Olympic 5cm',
    kategori: 'dumbbell',
    harga: 425000, hargaCoret: 0,
    gambar: cdn('4686fb526cde224edf7fb0f8b8014200c1cd08e3-800x800.jpg'),
    galeri: [
      cdn('1b3b3c6653879a385454bac2f2058c5d839b56bf-1024x1024.jpg'),
      cdn('a10f4d65b3bb074e93d304c831bd1406572f9134-1024x1024.jpg'),
      cdn('579c6f4e9b91eeb5e289f4968f405f4e9aba889d-1024x1024.jpg'),
      cdn('ce66ef68b08c8f379cc5cdb15cca966bcd7bfbcd-1024x1024.jpg')
    ],
    badge: 'Baru', varian: ['10 kg / keping (Lubang 5cm)'],
    deskripsi: 'Plat beban Rubber Plate Elite 10 kg berbahan karet solid berkualitas untuk pemakaian home gym maupun gym komersial. Lubang tengah selongsong besi halus diameter 5 cm (Olympic) + 3 lubang grip samping yang nyaman digenggam.'
  },

  /* 7. Stick & Accessories */
  {
    id: 'tfs-lat-pulldown-bar-bm-a218',
    nama: 'Lat Pull Down Bar BM-A218 Solid Chrome',
    kategori: 'accessories',
    harga: 485000, hargaCoret: 0,
    gambar: cdn('0ccaf8c205438f5422f0a8cbf6c42e6e8a04d4ee-1024x1024.jpg'),
    galeri: [
      cdn('41442f9a39f43e169d7ad4ba9de1a7b630d099d8-800x800.jpg'),
      cdn('e81c4cfdf611ab4276c2d76917cb22e042008dfc-800x676.jpg')
    ],
    badge: 'Baru', varian: ['Panjang 121 cm (5.5 kg)'],
    deskripsi: 'Stik tarik Lat Pull Down Bar BM-A218 berbahan besi chrome solid berkualitas tinggi dengan pegangan rubber grip ergonomis anti-slip. Panjang 121 cm, berat 5,5 kg — cocok untuk mesin katrol home gym maupun commercial gym.'
  },
  {
    id: 'tfs-curl-bar-handle-28',
    nama: 'Curl Bar Handle 28" Solid Chrome',
    kategori: 'accessories',
    harga: 345000, hargaCoret: 0,
    gambar: cdn('24c15f86bfee93574e146e62413862159ab8c644-800x800.jpg'),
    galeri: [
      cdn('80fc566bfcff14f9d40d065662106d1fc1a48eb4-800x701.jpg'),
      cdn('5a8b6b43f0c0581df67b0406da6aefc5d85b78c2-800x800.jpg')
    ],
    badge: 'Baru', varian: ['28 Inch / 78 cm (3.5 kg)'],
    deskripsi: 'Handle stik kabel Curl Bar 28 inci (78 x 10 cm) berbahan besi chrome solid dengan rubber grip nyaman. Berat 3,5 kg, ideal untuk latihan bicep curl, tricep pressdown, dan upright row pada mesin kabel gym.'
  },

  /* 8. Sparepart */
  {
    id: 'tfs-weight-stack-75kg',
    nama: 'Weight Stack Import / Beban Kotak Alat Fitness 1 Set 75kg',
    kategori: 'sparepart',
    harga: 3850000, hargaCoret: 0,
    gambar: cdn('e72d0cb83afef2a4e016ec325457a265d3bfdb5a-570x640.jpg'),
    galeri: [
      cdn('5527548acdf9fcace11b3ceb1d039ce0245f4308-1024x672.jpg')
    ],
    badge: 'Baru', varian: ['Set 75 kg (15 Plat @5kg)'],
    deskripsi: '1 set Weight Stack import 75 kg untuk alat fitness commercial/home gym: 15 plat beban @5 kg (32 x 9 x 2,5 cm, lubang as 2 cm, jarak antar lubang 9 cm), dilengkapi center guide stick, 2 bushing, stiker nomor beban, dan pin magnet.'
  },
  {
    id: 'tfs-pulley-aluminium-9cm',
    nama: 'Pulley Roda Aluminium Tali Sling Alat Fitness 9cm',
    kategori: 'sparepart',
    harga: 145000, hargaCoret: 0,
    gambar: cdn('9d981a377c3ef9aced966132f9c2c9ccde37ee55-450x330.jpg'),
    galeri: [
      cdn('42544122c811728cbe9fdebc973e4afcc2246e73-640x543.jpg'),
      cdn('8c9e56b83fa4fb87fcf0e6dd47a5fca40d2dd63e-640x449.jpg')
    ],
    badge: 'Baru', varian: ['Diameter 9 cm (Aluminium)'],
    deskripsi: 'Roda katrol (pulley) tali sling berbahan aluminium kokoh untuk mesin gym komersial maupun fitness center. Diameter luar 9 cm, tebal as tengah 3 cm, diameter lubang bearing tengah 1 cm.'
  },

  /* 9. Rubber Flooring */
  {
    id: 'tfs-rubber-roll-1x10m-8mm',
    nama: 'Rubber Flooring Roll Gym Uk. 1x10m Tebal 8mm',
    kategori: 'rubber-flooring',
    harga: 3500000, hargaCoret: 0,
    gambar: cdn('9e5ea90121f81e06f0aa4b986714db0febaa5c8f-960x1280.jpg'),
    galeri: [],
    badge: 'Baru', varian: ['Roll 1 x 10 m (Hitam Bintik Biru)'],
    deskripsi: 'Karpet lantai karet gym model roll ukuran 1 x 10 meter dengan ketebalan 8 mm motif hitam bintik biru. Meredam benturan beban, suara, serta anti-slip sehingga area latihan tampak rapi dan terlindungi.'
  },
  {
    id: 'tfs-rubber-tile-50x50-15mm',
    nama: 'Rubber Flooring Tile Gym Uk. 50x50cm Tebal 15mm',
    kategori: 'rubber-flooring',
    harga: 150000, hargaCoret: 0,
    gambar: cdn('995e928cbb1b611c0d0961ea55ab0d51383ecbb9-448x394.jpg'),
    galeri: [
      cdn('fef1c367d2c4dc63cdb3ccf605ce873672fbf0f3-991x967.jpg'),
      cdn('04301861323d042c0d338489bf387fcf880930e0-1024x711.jpg'),
      cdn('3e03f98d68413d49e673c5a51bf358f80756de57-687x1024.jpg')
    ],
    badge: 'Baru', varian: ['50 x 50 cm Tebal 15mm (per lembar)'],
    deskripsi: 'Matras lantai karet padat (rubber tile) ukuran 50 x 50 cm tebal 15 mm warna hitam. Anti-slip, mudah dipasang, tahan benturan dumbbell/barbell berat, harga tertera per lembar.'
  }
];

/* ================= jalankan ================= */
const _t = Date.now();
const lap = [];

let dataJs = baca('src/data.js');
const kotakAwal = {};
new Function('window', dataJs + '\nreturn window.SA_DATA;')(kotakAwal);
const data = kotakAwal.SA_DATA;

const katIds = new Set(LABEL_KATEGORI.map(k => k.id));
const prodIds = new Set(PRODUK_BARU.map(p => p.id));

const katLain = data.KATEGORI.filter(x => x.id !== 'semua' && !katIds.has(x.id));
const katSemua = data.KATEGORI.find(x => x.id === 'semua') || { id: 'semua', nama: 'Semua Produk', ico: 'grid' };
data.KATEGORI = [{ ...katSemua }, ...LABEL_KATEGORI.map(k => ({ ...k })), ...katLain];

const prodLain = data.PRODUK.filter(x => !prodIds.has(x.id));
data.PRODUK = [...PRODUK_BARU.map(p => ({ ...p })), ...prodLain];
data._t = _t;

/* --- sunting src/data.js agar komentar tetap terjaga, fitness di paling awal --- */
let sumber = dataJs;
if (!/_t: \d+,/.test(sumber)) throw new Error('Penanda _t di src/data.js tidak ditemukan');
sumber = sumber.replace(/_t: \d+,/, `_t: ${_t},`);

const awalSemua = '  { id: "semua",   nama: "Semua Produk",           ico: "grid" },';
if (!sumber.includes(awalSemua)) throw new Error('Baris kategori "semua" di src/data.js tidak ditemukan');
if (!sumber.includes('"commercial"')) {
  const barisKategori = LABEL_KATEGORI
    .map(k => `  { id: ${JSON.stringify(k.id)}, nama: ${JSON.stringify(k.nama)}, ico: ${JSON.stringify(k.ico)} },`)
    .join('\n');
  sumber = sumber.replace(awalSemua, awalSemua + '\n' + barisKategori);
}

const awalProduk = '  PRODUK: [\n';
if (!sumber.includes(awalProduk)) throw new Error('Awal daftar PRODUK di src/data.js tidak ditemukan');
if (!sumber.includes('"tfs-leg-press-bm-lphs2050"')) {
  const teksProduk = PRODUK_BARU.map(p => [
    '  {',
    `    id: ${JSON.stringify(p.id)}, nama: ${JSON.stringify(p.nama)}, kategori: ${JSON.stringify(p.kategori)},`,
    `    harga: ${p.harga}, hargaCoret: ${p.hargaCoret}, gambar: ${JSON.stringify(p.gambar)},`,
    `    galeri: [${p.galeri.map(g => JSON.stringify(g)).join(', ')}], badge: ${JSON.stringify(p.badge)}, varian: [${p.varian.map(v => JSON.stringify(v)).join(', ')}],`,
    `    deskripsi: ${JSON.stringify(p.deskripsi)}`,
    '  },'
  ].join('\n')).join('\n');
  sumber = sumber.replace(
    awalProduk,
    awalProduk + '  /* ---------- ALAT FITNESS UNGGULAN (tokofitnesssurabaya.com) — TAMPIL PALING AWAL ---------- */\n' + teksProduk + '\n\n'
  );
}

const kotak = {};
new Function('window', sumber + '\nreturn window.SA_DATA;')(kotak);
const hasil = kotak.SA_DATA;
for (const kunci of ['PROFIL', 'KATEGORI', 'PRODUK', 'JASA', 'TESTIMONI', 'FAQ']) {
  if (JSON.stringify(hasil[kunci]) !== JSON.stringify(data[kunci])) {
    throw new Error(`Suntingan src/data.js tidak sama dengan data pada ${kunci} — dibatalkan`);
  }
}
tulis('src/data.js', sumber);

/* --- selaraskan index.html dengan src/{styles.css,data.js,app.js} --- */
const stylesCss = baca('src/styles.css');
const appJs = baca('src/app.js');
const AWAL = '/*__SA_DATA_START__*/', AKHIR = '/*__SA_DATA_END__*/';
let html = baca('index.html');
if (html.indexOf(AWAL) < 0 || html.indexOf(AKHIR) < 0) throw new Error('Penanda data di index.html tidak ditemukan');

const iGaya0 = html.indexOf('<style>') + '<style>'.length;
const iGaya1 = html.indexOf('</style>', iGaya0);
if (iGaya0 < 8 || iGaya1 < 0) throw new Error('Blok <style> storefront tidak ditemukan');
html = html.slice(0, iGaya0) + '\n' + stylesCss.trimEnd() + '\n' + html.slice(iGaya1);

const iSkrip0 = html.lastIndexOf('<script>') + '<script>'.length;
const iSkrip1 = html.indexOf('</script>', iSkrip0);
if (iSkrip0 < 8 || iSkrip1 < 0) throw new Error('Blok <script> storefront tidak ditemukan');
html = html.slice(0, iSkrip0) + '\n' + appJs.trimEnd() + '\n' + html.slice(iSkrip1);

const iData0 = html.indexOf(AWAL) + AWAL.length, iData1 = html.indexOf(AKHIR);
html = html.slice(0, iData0) + JSON.stringify(data).replace(/<\//g, '<\\/') + html.slice(iData1);
tulis('index.html', html);

lap.push(`Kategori total: ${data.KATEGORI.length} (9 kategori fitness di urutan paling awal)`);
lap.push(`Produk total: ${data.PRODUK.length} (18 produk unggulan Toko Fitness Surabaya di urutan paling awal)`);
lap.push('Selesai. Lanjutkan: node scripts/sync-panel.cjs && node scripts/test-auth.cjs');
console.log(lap.join('\n'));
