# Status

## 19 Desember · Perbaikan setelah audit situs live

- Audit `https://webporto-alpha-six.vercel.app` menemukan canonical, `og:url`, `og:image`, sitemap, dan robots masih menunjuk ke `https://webporto-ashy.vercel.app` yang 404. Semua nilai domain di kode dan guard diganti ke `https://webporto-alpha-six.vercel.app`.
- Tautan repositori GardaMBG di halaman studinya mengembalikan 404 karena repo tidak lagi publik. Field `repository` dan `branch` dihapus dari `src/content/projects/gardambg.md`.
- Audit live lain lulus: 9 rute, 63 tautan (satu tautan GardaMBG di atas yang gagal), 43 aset, axe, tanpa error konsol, tanpa gambar rusak, tanpa overflow di 360/390/768/1366, Archive 6 entri, filter, Grid, state kembali, dan tanpa JavaScript.

## 19 Desember · Archive masuk build rilis

- `src/pages/archive.astro` menambahkan `/archive/` ke build rilis dan pratinjau; suntikan rute di `astro.preview.mjs` dihapus. Navigasi memakai Archive di semua halaman, beranda menautkan "Full archive", dan sitemap memuat `/archive/` serta `/work/stadium-defense-gdd/`.
- Archive memuat enam proyek asli tanpa demo. Selected work di beranda memakai lima karya unggulan yang sama di rilis dan pratinjau. Tautan repositori dihapus dari `src/content/projects/stadium-defense-gdd.md`.
- Guard rilis kini mewajibkan `dist/archive/index.html` dengan enam entri proyek. QA pratinjau mengharapkan enam entri Archive dan mengenal rute GDD. `column-gap` ditambahkan pada baris daftar Archive agar judul panjang tidak menempel ke kolom kategori di 768-900 px.
- QA lulus: check 41 berkas, build rilis 10 halaman dengan guard 90 berkas, pratinjau 13 halaman, Playwright 9 rute × 6 ukuran, uji tanpa JavaScript, dan 33 audit axe tanpa temuan. Uji asap rilis independen lulus untuk 9 rute dan 22 tautan internal. Capture ditinjau di 360, 390, 768, 1366, 1920 dan 2560.
- Repositori baru `https://github.com/GavrilaM/web_porto` berisi commit root baru dari folder lokal, tanpa riwayat repo lama.

## 19 Desember · Metadata produksi sementara

- Domain sementara `https://webporto-ashy.vercel.app` dipasang sebagai `site` di `astro.config.mjs` dan menjadi `robots.txt`, sitemap, canonical, `og:url`, serta `og:image`.
- `public/robots.txt` mengizinkan semua perayap dan menunjuk ke `/sitemap.xml`. `src/pages/sitemap.xml.ts` membuat sitemap dari beranda, Profile dan lima proyek asli. `public/og-image.png` (1.200 × 630, 38.595 byte) dibuat dengan `node scripts/og.mjs` dari font lokal situs dan sudah ditinjau.
- Rilis saja yang mendapat canonical, `og:url`, `og:image`, dan Twitter large card. Halaman 404 tidak memakai canonical maupun `og:url`. Pratinjau tetap `noindex,nofollow` tanpa tag itu, dan `robots.txt` tidak ikut ke pratinjau.
- Guard rilis memeriksa keberadaan `robots.txt`, `sitemap.xml`, `og-image.png`, rute sitemap, canonical dan `og:url` tiap halaman, serta menolak canonical di 404. Pemeriksaan em dash kini juga mencakup XML dan TXT.
- QA lulus: check 40 berkas, build rilis 8 halaman dengan guard 86 berkas, pratinjau 12 halaman, Playwright 9 rute × 8 ukuran dan 32 audit axe tanpa temuan. Capture tidak dijalankan ulang karena tata letak tidak berubah.

## 19 Desember · Tanpa em dash

- Semua em dash di situs diganti. Pemisah judul tab, `og:title`, role, `focus`, deskripsi Profile, tautan GitHub dan badge Live memakai titik tengah; aria-label video dan dua kalimat di artikel GardaMBG memakai titik dua atau tanda kurung. Tidak ada em dash di `src`, `scripts`, `dist` maupun `.preview`.
- Guard rilis kini menolak em dash dan entitasnya di setiap berkas HTML, CSS, JS dan JSON hasil build.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 12 halaman, Playwright 9 rute × 8 ukuran dan 32 audit axe tanpa temuan. Capture tidak dijalankan ulang karena tata letak tidak berubah.
- Proyek di-commit dan di-push ke https://github.com/GavrilaM/webporto.

## 19 Desember · Poles akhir sebelum rilis

- Rilis kini dapat diindeks: meta robots menjadi `index,follow` hanya di build rilis, sedangkan pratinjau tetap `noindex,nofollow`. Guard rilis menolak `noindex` di halaman rilis. Tambah `theme-color` dan meta Open Graph dasar.
- Pemisah titik tengah diganti em dash atau garis miring pada judul tab, role, tag dan tautan GitHub. Halaman 404 disamakan dengan gaya display dan panah SVG.
- Mikro-interaksi dirapikan: panah tombol Selected work bergerak saat hover, panah catatan kerja bergeser masuk saat dipilih, hover label catatan kerja tidak lagi memakai warna aksen, panel catatan muncul dengan animasi pendek dan tombol List/Grid Archive bertransisi warna. Semua mengikuti reduced-motion.
- Audit panduan anti-slop dilakukan. Latar krem, Instrument Serif, label eyebrow dan panah dipertahankan sebagai identitas. Belum ada Lighthouse baru, canonical atau `og:url` karena domain produksi belum ada.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 12 halaman, capture, Playwright 9 rute × 8 ukuran dan 32 audit axe tanpa temuan.

## 19 Desember · How I work dirapikan, Archive dan logo

- Bagian How I work disusun ulang: judul dan pengantar berdampingan, proses tujuh tahap dengan tata letak rapat di ponsel, catatan kerja memakai panel berbingkai dengan kepala bagian sejajar. Panel tetap dapat dipilih dengan radio dan terbaca tanpa JavaScript.
- Archive kini hanya memuat lima proyek asli. Tiga contoh demo (Terrain, Phase Shift, Signal) tidak lagi masuk daftar maupun penghitung; QA archive memeriksa lima entri. Halaman demo lama masih ada di build pratinjau dan belum ditautkan.
- Logo diganti menjadi monogram G dengan titik di kanan atas, termasuk favicon. Hover logo memakai skala, bukan putaran.
- Judul How I work dirapatkan ulang: ukuran turun ke `clamp(2.5rem, 4.2vw, 4.6rem)`, jarak baris 1,08, dan spasi sebelum kata miring "purpose" yang sempat hilang sudah diperbaiki.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 12 halaman, capture, Playwright 9 rute × 8 ukuran tanpa temuan. Tangkapan About 1366 dan 390, Archive 1366 dan Home 1366 ditinjau.

## 19 Desember · Bagian How I work

- Bagian `#about` di beranda diganti mengikuti `docs/HOW_I_WORK_REVISED.md`. Judul barunya "Understand the problem. Explore the possibilities. Build with purpose.", dua paragraf pengantar dan satu kalimat pendukung. Peta proses berisi tujuh tahap beserta jalur balik. Empat panel catatan kerja (Research, System, Decisions, Testing) memakai radio dan CSS `:has()` sehingga teks tetap terbaca tanpa JavaScript. Research memakai Ravenfield, System memakai GardaMBG dengan diagram dua portal, Decisions memakai Genesis, dan Testing memuat catatan Genesis, Ravenfield dan Blocky Shorts. Setiap bukti diberi label status dan batas klaim.
- Tautan "About me" di beranda dan "How I plan" di Profile berganti menjadi "How I work"; label navigasi tetap "About". QA beranda sekarang memeriksa empat panel, tautan anchor `#lobby`, `#architecture`, `#replay` dan `#drought`, serta navigasi panah pada radio. Uji Redraw dihapus bersama sketsa lama.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 12 halaman, capture, Playwright 9 rute × 8 ukuran dan 32 audit axe tanpa temuan. Tangkapan `about-1366.webp` dan `about-390.webp` ditinjau.

## 18 Desember · Playground ditutup sementara

- Playground ditutup sementara atas permintaan pemilik. Tautan Playground dihapus dari navigasi pratinjau, bagian How I plan dan halaman demo Phase Shift. Rute `/playground/` dan pengalihan `/b` tidak lagi dibuat saat build pratinjau. Berkas `src/views/b.astro`, `MigrationLab.astro`, data eksperimen dan `scripts/verify-migration.mjs` tetap disimpan untuk membukanya kembali nanti.
- Daftar rute QA, capture dan lab disesuaikan. QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 12 halaman, capture, Playwright 9 rute × 8 ukuran dan 32 audit axe tanpa temuan. Tangkapan Home 1366 dan 390 ditinjau; navigasi dan About tampil tanpa Playground.

## 18 Desember · Data CV baru dan hero Profile

- Isi Profile diganti dengan data CV baru `GavrilaM_newCv2026.pdf`: ringkasan, pengalaman beserta keterangannya, Selected projects, pendidikan, Toolkit lima kelompok keahlian dan Key competencies. Coursework lama dihapus. Email `gavrilamko@gmail.com` tampil di bagian Contact; hanya email yang ditampilkan, tanpa GitHub, nomor telepon, nama lengkap atau berkas CV.
- Hero Profile diperkecil dan dipusatkan: judul `clamp(3.25rem, 6.5vw, 6.5rem)`, potret `clamp(120px, 15vw, 230px)`, pasangan teks dan foto berada di tengah. Di bawah 760 px potret kecil berada di atas teks yang rata tengah.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 83 berkas, pratinjau 13 halaman, capture, Playwright 10 rute × 8 ukuran dan 37 audit axe tanpa temuan. Tangkapan Profile 360, 768, 1366 dan 2560 ditinjau.

## 18 Desember · Tab Profile dan potret

- Tab [Profile](http://127.0.0.1:4321/profile/) ada di navigasi dan kedua build. Foto bundar pindah dari beranda ke halaman ini. Isinya diambil dari CV di folder Downloads: ringkasan, pengalaman, pendidikan, toolkit dan coursework. Nama publik tetap Gavrila; nama lengkap, nomor telepon, email dan berkas CV tidak ditampilkan.
- QA lulus: check 39 berkas, build rilis 8 halaman dengan guard 82 berkas, pratinjau 13 halaman, Playwright 10 rute × 8 ukuran dan 37 audit axe tanpa temuan. Tangkapan enam ukuran Home dan Profile ditinjau. Lighthouse Profile belum diukur ulang.

## 18 Desember · Pembaruan Genesis Playground

[Stay or move?](http://127.0.0.1:4321/playground/#migration) sekarang menjangkau delapan bulan. Pilih Try a drought lalu ubah Memory. Dengan jatah tetap 50%, P1 menyeberang 1, 2 atau 4 kali jika kapasitas ingatan berturut-turut 8, 4 atau 2 bulan. Pilih bulan keempat dan keenam untuk melihat alasannya. Kode C# asli menyediakan tabel keputusan lokal. [Panduan](CONTENT_GUIDE.md#genesis--eksperimen-ingatan-di-playground) mencatat cara membuatnya ulang. Hanya di pratinjau, tanpa perubahan di repo Genesis.

## 18 Desember · Potret, sketsa dan Playground

- [Home](http://127.0.0.1:4321/) memakai potret bundar sesuai CV, 382 × 382 piksel dalam WebP 15.148 byte. [About](http://127.0.0.1:4321/#about) memuat tiga sketsa pilihan yang menautkan studi kasus. Judul dan keputusan mengikuti data planning.
- [Stay or move?](http://127.0.0.1:4321/playground/) memperlihatkan dampak dua jatah bulanan pada P1 dan jumlah penduduk. Coba 79% lalu 80% dengan bulan lain tetap 50%. Bandingkan dengan [rekaman](http://127.0.0.1:4321/work/genesis/#replay). [Eksperimen 3D](http://127.0.0.1:4321/playground/#forms) tetap dapat dibuka.
- Berikutnya, pertimbangkan pengujian waktu kirim pesan Ravenfield di Playground. Masih gagasan. Pastikan narasi profil dan akses kontak telah disetujui sebelum rilis.

## Gavrila · profil dan kesinambungan

Nama publik Gavrila saja. Jangan tampilkan nama lengkap atau nomor telepon. Beranda editorial dan [About](http://127.0.0.1:4321/#about) tersedia di kedua build. Genesis menjadi gambar pembuka. Kartu menjelaskan tujuan tiap karya, dan setiap detail menghubungkan satu studi berikutnya. Arsip C dan Playground B tetap khusus pratinjau. Intro dan cara kerja ditulis berdasarkan proyek, menunggu masukan pemilik. Arah pilihan pemilik adalah Software Developer dengan fokus simulasi, sistem dan perencanaan arsitektur. How I plan menautkan tiga keputusan nyata di Genesis, GardaMBG dan Ravenfield. Karya selanjutnya Claudia dan Blocky Shorts. Jalur kontak publik belum dipilih. Belum ada publikasi.

## Genesis 0.5.0

[Eksperimen 30 tahun](http://127.0.0.1:4321/work/genesis/#drought) mendampingi demo migrasi tiga bulan. Tabel, grafik dan ringkasan berasal dari delapan pasangan keluaran lokal. Lihat [sumber dan batasan](CONTENT_GUIDE.md#genesis). Tidak ada perubahan di repo simulasi atau publikasi.

## Claudia · sampul Workshop

[Kartu](http://127.0.0.1:4321/#work) · [Detail](http://127.0.0.1:4321/work/claudia/). Versi pawn aktif di beranda, arsip dan detail. Periksa hak penggunaan logo serta materi referensi sebelum publikasi.
## Ravenfield Chat Reborn dan peta produksi

[Lobi interaktif](http://127.0.0.1:4321/work/ravenfield/#lobby) · [Peta alur](http://127.0.0.1:4321/work/blocky-shorts/#pipeline) · [Galeri](INTEGRATED.html#ravenfield)

Lima karya asli dan tiga contoh di pratinjau. Kelima karya masuk Selected work. Ravenfield memakai ilustrasi dan percabangan dialog berdasarkan v0.3. Rekaman permainan dapat ditambahkan saat tersedia. Peta produksi menggantikan kebutuhan untuk memperbesar gambar berbahasa Indonesia. Buka catatan kafe untuk melihat tiga frame review. Emberdeep dan Terrarium tetap dilewati. Belum ada publikasi.

## Blocky Shorts · studi kasus teknis

[Halaman](http://127.0.0.1:4321/work/blocky-shorts/) · [Proses](http://127.0.0.1:4321/work/blocky-shorts/#voice) · [Master EP03](http://127.0.0.1:4321/work/blocky-shorts/#episode) · [Eksperimen 2D dalam 3D](http://127.0.0.1:4321/work/blocky-shorts/#hybrid) · [Bukti](ANIMATION_PIPELINE.md)

Halaman animasi mengutamakan proses. Cuplikan Naruto kini berdurasi 27,48 detik dengan tujuh penanda teknik, termasuk gerak pensil di 21,28 dan tiga panel di 25,04 detik. EP03 menunjukkan alur produksi terbaru, dan uji kontak tanpa suara menunjukkan koordinat 2D dalam 3D. Tersedia perbandingan dua audio EP03, tujuh penanda rentang frame dan urutan foto ke kostum. Tinjau izin foto, suara, musik serta materi penggemar sebelum publikasi. Sumber voice EP03 teridentifikasi sebagai Dewi di handoff. Handoff produksi mengonfirmasi ElevenLabs. Model spesifik belum terverifikasi. Tidak ada unggahan atau push.

## Riwayat · Claudia sebagai karya ketiga

[Studi kasus](http://127.0.0.1:4321/work/claudia/) · [Coba kepribadian](http://127.0.0.1:4321/work/claudia/#voices) · [Galeri](INTEGRATED.html#claudia)

Selected work kini berisi GardaMBG, Genesis, dan Claudia. Terrain tetap menjadi gambar pembuka pratinjau. Archive memuat tiga karya asli dan tiga contoh. Build rilis hanya menyertakan karya asli. Ravenfield ditunda oleh pemilik sampai ada dokumentasi gameplay.

Claudia memakai lima avatar dan empat tangkapan dari repositori pemilik. Dialog ilustratif terpisah dari transkrip asli. Tidak ada pengujian mod di RimWorld atau panggilan OpenRouter. Belum ada deployment atau push.

## Genesis · karya kedua

[Studi kasus](http://127.0.0.1:4321/work/genesis/) · [Peta perbandingan](http://127.0.0.1:4321/work/genesis/#replay) · [Galeri](INTEGRATED.html#genesis)

Genesis tampil di Selected work dan Archive dengan kategori Simulation. Sumber artikel ada di src/content/projects/genesis.md. Komponen GenesisReplay.astro membaca enam observasi dari src/data/genesis.json. Asal dan cara memperbarui artefak tercatat di CONTENT_GUIDE. Dua rekaman lolos verifikasi CLI. Belum ada publikasi atau push.

Personalisasi yang masih terbuka adalah kontribusi pemilik dan motivasi awal membangun Genesis. Jangan menyimpulkan keduanya dari nama akun GitHub. Lanjutkan kurasi karya berikutnya tanpa mengubah backend GardaMBG.

## GardaMBG · karya pertama

GardaMBG sudah tampil sebagai proyek pertama di Selected work dan Archive. Buka [studi kasus](http://127.0.0.1:4321/work/gardambg/) atau [galeri luring](INTEGRATED.html#gardambg). Coba tautan Try the receipt check. Artikel dan gambar asli juga masuk build statis. Belum ada publikasi atau push.

- Acuan tangkapan layar menggunakan commit lokal fa12717 pada overhaul-r2. Ada perubahan lokal di aplikasi asal yang tidak disertakan. Kode dan database tim tetap di luar portofolio.
- Branch GitHub yang diminta mengembalikan 404 untuk pengunjung anonim saat diperiksa. Konfirmasi akses tim sebelum peluncuran. Jangan mengubah visibilitas repositori tanpa izin.
- Peran Lead Developer berasal dari CV yang diberikan pemilik. Nama profil dan bio tetap kosong. Program pemerintah serta kemampuan AI dijelaskan sebagai konteks dan simulasi prototipe, tanpa klaim penggunaan operasional.

## 17 Desember 2026 · integrasi A + C + B

Pemilik memilih kombinasi tiga pendekatan dan meminta Folio sementara dengan Lorem ipsum. Data profil kosong. Tidak ada publikasi atau push.

1. Jalankan `npm.cmd run dev` dan buka http://127.0.0.1:4321/. Ikuti Selected work → Full archive → detail. Coba Redraw di About dan Try in 3D di Playground. [Galeri luring](INTEGRATED.html) dan [hasil QA](QA_REPORT.md) tersedia tanpa server.
2. [Keputusan](DECISIONS.md), [aturan desain](DESIGN_SYSTEM.md) dan [panduan konten](CONTENT_GUIDE.md) menjelaskan batas prototipe. [Studi awal](COMPARE.html) tetap sebagai arsip.
3. Berikutnya uji dengan nama dan kalimat pembuka yang disetujui, materi personal serta karya nyata bila tersedia. Sesuaikan crop dan panjang teks. Siapkan versi produksi yang hanya memakai data terverifikasi. Pertahankan pemisahan demo dan guard.
4. Sebelum rilis lengkapi metadata dan kontak, evaluasi indeks, audit aksesibilitas manual dan uji lintas perangkat. Publikasi dan GitHub push memerlukan izin eksplisit.

Cache riset dan artefak lokal berada di .local dan diabaikan Git. Aplikasi hanya bergantung pada file proyek dan paket npm. Peringatan Astro tentang koleksi projects kosong diharapkan selama belum ada karya asli.
