# Hasil QA · 17 Desember 2026

## Audit situs live dan perbaikan domain

- Audit `https://webporto-alpha-six.vercel.app` pada 19 Desember 2026: 9 rute utama merespons 200, Archive berisi 6 proyek, tidak ada pelanggaran axe, error konsol, gambar rusak, atau overflow pada 360, 390, 768, dan 1366. Filter Software, tampilan Grid, state kembali, dan Archive tanpa JavaScript lulus.
- Temuan: seluruh canonical, `og:url`, `og:image`, `robots.txt`, dan `sitemap.xml` menunjuk ke `https://webporto-ashy.vercel.app` yang mengembalikan 404. Domain di `astro.config.mjs`, `Shell.astro`, `sitemap.xml.ts`, `public/robots.txt`, dan `scripts/guard.mjs` sudah diganti ke `https://webporto-alpha-six.vercel.app`.
- Temuan: tautan repositori GardaMBG (`https://github.com/GustiMbotenSare/gusti_mboten_sare/tree/overhaul-r2`) mengembalikan 404. Field `repository` dan `branch` dihapus dari `gardambg.md`.
- Dari 63 tautan yang diperiksa, hanya tautan GardaMBG tersebut yang gagal; 43 aset termuat. Email pada Profile adalah satu-satunya `mailto:`.
- Setelah perbaikan: check lulus 41 berkas, build rilis 10 halaman dengan guard 90 berkas, pratinjau 13 halaman, dan `npm run qa` lulus 9 rute pada 6 ukuran, tanpa JavaScript, 33 audit axe tanpa temuan.

## Archive di build rilis

- `npm run check` lulus 41 berkas tanpa diagnostik. `npm run build` menghasilkan 10 halaman dan guard memeriksa 90 berkas, termasuk `dist/archive/index.html` dengan enam entri proyek, canonical, `og:url`, dan sitemap untuk `/archive/` serta `/work/stadium-defense-gdd/`. `npm run build:preview` menghasilkan 13 halaman.
- `npm run qa` lulus: 9 rute pada 6 ukuran, uji tanpa JavaScript, 33 audit axe tanpa temuan, 0 masalah. Capture Archive di 360, 390, 768, 1366, 1920, 2560 serta tampilan Grid 390 dan 1366 ditinjau; judul panjang di 768 tidak lagi menempel ke kolom kategori.
- Uji asap terpisah pada `dist` lulus untuk 9 rute di 360 dan 1366: robots `index,follow`, canonical, tautan navigasi Archive, enam entri Archive, axe, tanpa overflow, tanpa error konsol, tanpa JavaScript, filter Software, tampilan Grid, dan state tersimpan saat kembali. 22 href internal merespons 200.
- Belum diuji: Lighthouse ulang, uji setelah deploy Vercel, perangkat fisik, Safari, Firefox, dan pembaca layar.

## Metadata produksi sementara

- Domain `https://webporto-ashy.vercel.app` dipakai untuk `robots.txt`, `sitemap.xml`, canonical, `og:url`, dan `og:image`. Semuanya hanya ada di build rilis.
- `dist/index.html`, `dist/profile/index.html`, dan lima halaman proyek memuat canonical serta `og:url` sesuai alamatnya, `og:image` ke `https://webporto-ashy.vercel.app/og-image.png` (1.200 × 630, 38.595 byte), `og:image:alt`, `og:site_name`, `og:locale`, dan Twitter large card. `dist/404.html` tidak memuat canonical atau `og:url`. `og-image.png` sudah ditinjau dan memakai latar krem, Instrument Serif, monogram G, serta titik aksen yang sama dengan situs.
- `dist/robots.txt` berisi `Allow: /` dan `Sitemap: https://webporto-ashy.vercel.app/sitemap.xml`. `dist/sitemap.xml` memuat 7 alamat: beranda, Profile, dan lima proyek asli.
- `npm run check` lulus 40 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 86 berkas, termasuk canonical, `og:url`, `og:image`, robots, sitemap, dan em dash di XML serta TXT. `npm run build:preview` menghasilkan 12 halaman; `robots.txt` dan tag khusus rilis tidak ikut ke pratinjau.
- `npm run qa` lulus: 9 rute × 8 ukuran, 0 masalah, 32 audit axe tanpa temuan. `npm run capture` tidak dijalankan ulang karena tata letak tidak berubah.
- Belum diuji: Lighthouse ulang, uji terhadap URL Vercel setelah deploy, perangkat fisik, Safari, Firefox, dan pembaca layar.

## Tanpa em dash

- Pencarian em dash di `src`, `scripts`, `astro.config.mjs` dan `astro.preview.mjs` bersih. Setelah build, pencarian yang sama di `dist` dan `.preview` juga bersih.
- `npm run check` lulus 39 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 83 berkas, kini termasuk aturan baru penolak em dash. `npm run build:preview` menghasilkan 12 halaman.
- `npm run qa` lulus: 9 rute × 8 ukuran, 0 masalah, 32 audit axe tanpa temuan. `npm run capture` tidak dijalankan ulang karena hanya teks yang berubah. Tangkapan layar tidak ditinjau ulang.
- Belum diuji: Lighthouse ulang, perangkat fisik, Safari, Firefox dan pembaca layar.

## Poles akhir sebelum rilis

[Pengujian](integrated/checks.json) · [Home desktop](integrated/home-1366.webp) · [Home ponsel](integrated/home-390.webp) · [Profile desktop](integrated/profile-1366.webp)

- `npm run check` lulus 39 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 83 berkas, termasuk aturan baru bahwa setiap halaman rilis tidak boleh memakai `noindex`. `npm run build:preview` menghasilkan 12 halaman.
- Meta robots di `dist/index.html` dan `dist/404.html` kini `index,follow`; pratinjau tetap `noindex,nofollow`. Judul tab memakai pemisah em dash dan halaman 404 memakai huruf display dengan titik aksen.
- `npm run capture` dan `npm run qa` lulus: 9 rute × 8 ukuran, 0 masalah, 32 audit axe tanpa temuan. Tangkapan Home 1366 dan 390 serta Profile 1366 ditinjau; tidak ada perubahan tata letak besar.
- Audit panduan anti-slop: tidak ada kata klise di salinan, tidak ada kartu berbingkai untuk semua isi, tidak ada efek pudar saat gulir, dan tidak ada angka karangan. Latar krem, Instrument Serif, label eyebrow, garis miring pada judul dan panah adalah identitas yang dipertahankan dengan sengaja.
- Belum diuji: Lighthouse ulang, domain produksi untuk canonical dan `og:url`, uji perangkat fisik, Safari, Firefox dan pembaca layar.

## How I work · revisi tata letak

[Pengujian](integrated/checks.json) · [About desktop](integrated/about-1366.webp) · [About ponsel](integrated/about-390.webp) · [Archive desktop](integrated/archive-1366.webp) · [Home desktop](integrated/home-1366.webp)

- `npm run check` lulus 39 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 83 berkas. `npm run build:preview` menghasilkan 12 halaman.
- `npm run capture` dan `npm run qa` lulus: 9 rute × 8 ukuran, 0 masalah, 32 audit axe tanpa temuan. Pemeriksaan archive kini menghitung 5 entri proyek asli. Tangkapan About 1366 dan 390, Archive 1366 dan Home 1366 ditinjau: tata letak How I work rapi, Archive hanya berisi lima proyek, logo monogram G tampil di kepala halaman. Judul How I work memakai jarak baris 1,08, ukuran sedikit lebih kecil dan spasi sebelum kata miring "purpose" diperbaiki; tangkapan About 1366 dan 390 ditinjau ulang.
- Panel System, Decisions dan Testing hanya lolos QA otomatis; tangkapannya belum ditinjau. Lighthouse belum dijalankan ulang.

## How I work

[Pengujian](integrated/checks.json) · [About desktop](integrated/about-1366.webp) · [About ponsel](integrated/about-390.webp)

- `npm run check` lulus 39 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 83 berkas. `npm run build:preview` menghasilkan 12 halaman.
- `npm run capture` dan `npm run qa` lulus. Playwright menguji 9 rute × 8 ukuran dengan 0 masalah dan 32 audit axe tanpa temuan. QA beranda memeriksa empat panel catatan kerja, tautan anchor `#lobby`, `#architecture`, `#replay` dan `#drought`, navigasi panah radio, fokus skip link dan anggaran sumber daya. Tangkapan About 1366 dan 390 ditinjau: judul, peta tujuh tahap dan panel Research tampil rapi; panel lain diuji QA.
- Lighthouse belum dijalankan ulang untuk bagian ini. Belum ada uji perangkat fisik, pembaca layar, Safari atau Firefox.

## Playground ditutup sementara

[Pengujian](integrated/checks.json) · [Beranda desktop](integrated/home-1366-full.webp) · [Beranda ponsel](integrated/home-390-full.webp)

- `npm run check` lulus 39 berkas tanpa diagnostik. `npm run build` menghasilkan 8 halaman dan guard memeriksa 83 berkas. `npm run build:preview` menghasilkan 12 halaman. Rute `/playground/` dan pengalihan `/b` tidak dibuat.
- `npm run capture` dan `npm run qa` lulus. Playwright menguji 9 rute × 8 ukuran, 0 masalah, tanpa temuan pada 32 audit axe. Tautan internal di semua rute tetap valid. Tangkapan Home 1366 dan 390 serta About ditinjau: navigasi berisi Home, Archive, Profile dan About tanpa Playground, dan About tidak lagi menampilkan tautan Playground. Pengukuran Lighthouse untuk Playground di `lab.json` adalah riwayat dan tidak diperbarui.
- Kode Playground tetap di `src/views/b.astro` dan komponen terkait; `scripts/verify-migration.mjs` belum dijalankan ulang sejak penutupan.

## Ravenfield Chat Reborn dan peta produksi

[Ilustrasi interaktif](INTEGRATED.html#ravenfield) · [Peta desktop](integrated/pipeline-1366.webp) · [Peta ponsel](integrated/pipeline-390.webp) · [Pengujian](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Pemeriksaan Astro 34 berkas tanpa diagnostik, build statis 7 halaman dengan pemeriksaan 75 berkas, pratinjau 12 halaman. Lima karya asli di dist. Tiga contoh tambahan hanya di pratinjau. Semua 108 referensi berkas lokal di galeri tersedia.
- Playwright di Chrome lulus 54 kombinasi halaman dan ukuran. Daftar 0, 1, 3, 6 dan 12 karya lulus pada lebar 360 dan 1366. Tidak ada temuan otomatis pada 34 audit axe di pratinjau dan dua pemeriksaan tambahan di dist dengan Payback diubah dan catatan kafe terbuka. Kedua studi kasus bisa dicapai lewat kartu beranda pada dist dan dev.
- Tinjauan gambar Home, Archive, Blocky Shorts dan Ravenfield pada 360 × 800, 390 × 844, 768 × 1024, 1366 × 768, 1920 × 1080 dan 2560 × 1440. Uji navigasi papan ketik dan sentuh, mode tanpa JavaScript, pengurangan gerak, tiga percabangan dialog, pemutar, tautan, aset dan konsol. Tidak ada permintaan video atau audio sebelum interaksi dalam uji pratinjau.
- Beranda 2560 px semula memindahkan 1.122.998 byte sumber daya pada pengukuran awal. Sesudah perbaikan sizes dan kompresi sampul, pengukuran ulang 962.303 byte. Ambang 1 MiB tetap berlaku. Angka ini berasal dari Resource Timing setelah font siap, sebelum pemuatan paksa gambar dan pemutaran media.
- Tidak menjalankan Ravenfield atau menguji instalasi paket, performa game, ponsel fisik, pembaca layar maupun INP lapangan. Izin publikasi media masih perlu peninjauan.

Satu pengukuran Lighthouse mobile 13.8.0 per halaman pada pratinjau lokal. Empat baris lain dalam lab.json berasal dari pengukuran sebelumnya. SEO 63 berkaitan dengan noindex yang sengaja dipertahankan. Audit menyarankan pemeriksaan cache dan pengiriman gambar lagi saat hosting tersedia.

| Halaman | Performa | Aksesibilitas | Praktik terbaik | SEO | LCP (ms) | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 63 | 1963 | 0,0255 |
| Archive | 100 | 100 | 100 | 63 | 1059 | 0,0056 |
| Blocky Shorts | 99 | 100 | 100 | 63 | 2034 | 0 |
| Ravenfield | 98 | 100 | 100 | 63 | 2332 | 0,0209 |

## Plotverse · gerak pensil

- Cuplikan 27,48 detik, 687 frame, 25 fps. Pada satu pemutaran penuh di Chrome lokal lebar 360 piksel, tidak ada frame terlewat. Gambar dan caption baru diperiksa pada 21,7 dan 26,1 detik. Uji sentuh 13 penanda termasuk dua penanda baru, pemutaran tanpa JavaScript dan navigasi kembali lulus.
- Pemeriksaan tipe, build, guard 66 berkas, pratinjau, daftar kosong dan 48 kombinasi Playwright lulus. Axe tidak menemukan masalah otomatis pada 31 audit pratinjau dan empat pemeriksaan dist. Tinjauan visual pembuka pada lebar 360, 390, 768, 1366, 1920 dan 2560 px.
- Satu audit Lighthouse mobile lokal mencatat performa 99, aksesibilitas 100, praktik terbaik 100 dan SEO 63 pada pratinjau noindex. LCP 1.961 ms dan CLS 0,0161. Belum diuji pada perangkat fisik atau di lapangan.

## Blocky Shorts · alur produksi EP03

[Desktop](integrated/shorts-1366-full.webp) · [Ponsel](integrated/shorts-390-full.webp) · [Proses](ANIMATION_PIPELINE.md) · [Hasil peramban](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Astro memeriksa 30 berkas tanpa diagnostik. Build statis enam halaman dan guard 66 berkas lulus. Pratinjau sebelas halaman. Uji ulang daftar kosong dan satu entri lulus pada lebar 360 dan 1366. Pengujian 3, 6 dan 12 entri ada pada iterasi sebelumnya.
- SHA-256 master EP03 di direktori produksi cocok dengan salinan di dist. FFmpeg mendekode seluruh video tanpa error. Pemutar Chrome memuat 1080 × 1920 dan mencapai akhir 98,083 detik setelah pindah ke bagian akhir. Terdapat 94 cue Indonesia dan 42 cue terjemahan Inggris tanpa tumpang tindih dalam tiap trek. Teks Inggris saat detail sablon terbaca di bawah teks Indonesia bawaan. File dan nama sampel lama tidak muncul di halaman.
- Playwright lulus 48 kombinasi halaman dan viewport. Tangkapan Home, Archive dan Blocky Shorts ditinjau di 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Uji ketuk 11 penanda, keyboard, tampilan 44 frame pada detail kerah, caption, kedua audio, hanya satu media aktif, reduced motion, fokus, filter dan navigasi kembali lulus. EP03 tetap bisa diputar tanpa JavaScript. Axe tidak menemukan pelanggaran pada 31 audit pratinjau dan empat pemeriksaan build statis.
- Sumber daya awal di luar HTML 238.921 byte di enam ukuran. Tidak ada MP3 atau MP4 yang dimuat sebelum interaksi. Lighthouse mobile lokal 13.8.0 satu kali untuk Blocky Shorts menunjukkan performa 99, aksesibilitas 100, praktik terbaik 100 dan SEO 63 karena noindex. LCP 2.035 ms dan CLS 0,0161. Halaman lain di laporan Lighthouse berasal dari pengukuran sebelumnya.
- Tinjauan mandiri perekrut menemukan alat dan metode langsung di pembuka. Penanda dan foto menghubungkan keputusan teknis dengan keluaran. Ini belum diuji dengan perekrut, perangkat fisik, Safari, pembaca layar atau data INP lapangan. Identitas dan kontak belum dikonfirmasi. Tinjau hak penggunaan sebelum publikasi.

## Arsip pengujian Blocky Shorts · Plotverse

[Klip ujian](../src/assets/work/blocky-shorts/exam.mp4) · [Desktop](integrated/shorts-1366-full.webp) · [Ponsel](integrated/shorts-390-full.webp) · [Kurasi](ANIMATION_PIPELINE.md)

- Pemotongan 00:24,56–00:41,72 dari pratinjau. H.264 dan AAC berdurasi sama, 17,16 detik. FFmpeg berhasil mendekode sampai akhir. Dalam satu pemutaran Chrome lokal pada lebar 360 px, 429 frame tampil tanpa frame terlewat. Belum diuji di ponsel fisik.
- Seluruh sepuluh penanda pada dua film lulus uji ketuk. Uji tombol spasi dengan JavaScript dimatikan menunjukkan posisi pemutaran bertambah. Filter Animation tetap terpilih setelah kembali dari halaman film. Uji Axe di hasil build untuk Home dan Blocky Shorts pada 360 dan 1366 px tidak menemukan pelanggaran. Tidak ada pengukuran INP lapangan, uji pembaca layar atau Safari.
- Astro memeriksa 30 berkas tanpa diagnostik. Enam halaman statis dan pemeriksaan 71 berkas lulus. Pratinjau berisi sebelas halaman. Daftar 0, 1, 3, 6 dan 12 entri lulus pemeriksaan di 360 dan 1366 px.

- Playwright lulus 48 kombinasi dan 31 pemeriksaan Axe tanpa temuan otomatis. Tangkapan Home, Archive dan Blocky Shorts ditinjau pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Label navigasi dipersingkat agar tiga tautan cukup satu baris. Penangkapan gambar memberi waktu indikator pemuatan poster menghilang. Transfer awal Blocky Shorts di luar HTML 248.238–288.438 byte, tanpa permintaan MP4 atau MP3 sebelum interaksi.
- Lighthouse mobile 13.8.0 lokal pada versi akhir Blocky Shorts. Saat QA lain aktif, performa 91 dengan TBT 340 ms, LCP 2.066 ms dan CLS 0. Setelah tes lain selesai, performa 99 dengan TBT 30 ms, LCP 1.961 ms dan CLS 0,0172. Keduanya mencatat aksesibilitas 100, praktik terbaik 100 dan SEO 63 pada pratinjau noindex. Satu pengukuran per kondisi. [Laporan](integrated/lab.json) menyimpan pengukuran terpisah terakhir, Home dan Archive dengan sampul baru serta hasil terdahulu untuk rute lain.

## Arsip pengujian awal · sebelum Plotverse

[Galeri](INTEGRATED.html#shorts) · [Desktop](integrated/shorts-1366-full.webp) · [Ponsel](integrated/shorts-390-full.webp) · [Pipeline](ANIMATION_PIPELINE.md) · [Playwright](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Pemeriksaan tipe 30 berkas lulus. Build statis enam halaman dan guard 67 berkas lulus. Pratinjau sebelas halaman. Fixture 0, 1, 3, 6 dan 12 lulus di lebar 360 dan 1366.
- Playwright Chrome lulus 48 kombinasi delapan halaman di 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Tinjauan tangkapan mencakup beranda, arsip, tampilan grid, film, perbandingan suara dan tes 2D dalam 3D. Bingkai bayangan dan anak makhluk ditambahkan agar pembaca dapat membandingkan hasil pergantian sudut lampu tanpa memutar video.
- Uji lima penanda waktu dengan sentuhan emulasi, ketiga video dengan caption WebVTT, kedua audio, penghentian otomatis media lain, keyboard, reduced motion, aset dan console. Saat JavaScript dimatikan, penanda disembunyikan dan film dapat diputar dengan tombol spasi. Pada tes awal mode ini, callback waitForFunction melewati batas waktu. Pemeriksaan ulang posisi pemutaran dari luar halaman menunjukkan film berjalan. Kembali ke filter Animation dan beranda statis lulus. Galeri luring memuat 16 sampul dan seluruh tautan gambar tersedia.
- Axe tidak mendeteksi pelanggaran pada 31 audit pratinjau dan empat audit beranda serta studi kasus di dist. Belum ada uji perangkat fisik, Safari, pembaca layar atau INP lapangan.
- FFmpeg berhasil mendekode ketiga video sampai akhir. Film utama berukuran 5.460.258 byte, 938 frame. Mix web sekitar −17 LUFS terintegrasi. Tidak ada permintaan MP4 atau MP3 sebelum interaksi pada enam ukuran. Transfer sumber daya awal selain HTML berkisar 196.945 hingga 237.145 byte.
- Lighthouse 13.8.0 mobile lokal, satu pengukuran dingin Blocky Shorts. Performa 99, aksesibilitas 100, praktik terbaik 100, SEO 63 karena noindex. LCP 1.807 ms, CLS 0,0154. Pengukuran ulang Home, Archive dan Playground setelah menambah gambar pratinjau 768 px menunjukkan LCP 1.957, 1.058 dan 1.885 ms. Sebelumnya LCP Home 2.557 ms. Hasil halaman proyek memakai putaran pertama karena aset yang berubah hanya dipakai di pratinjau tiga rute tersebut.
- Tinjauan mandiri untuk perekrut teknis dan manajer menilai naskah, kode adegan dan timing melalui contoh konkret. Perbandingan dua suara dan dua gaya memberi bukti visual untuk pengarah kreatif. Peran individu, profil dan kontak untuk HR serta kolaborator belum dikonfirmasi. Belum ada studi pengguna.

## Claudia · studi kasus ketiga

[Galeri](INTEGRATED.html#claudia) · [Desktop](integrated/claudia-1366-full.webp) · [Ponsel](integrated/claudia-390-full.webp) · [Demo](integrated/claudia-voices-1366.webp) · [Serangan](integrated/claudia-alert-390.webp) · [Playwright](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Acuan commit 38feb6d dari main, empat tangkapan dan lima potret. Kolom API key pada gambar pengaturan kosong. Mod, DLL dan layanan OpenRouter tidak dijalankan. Fitur dijelaskan dari dokumentasi dan tangkapan asli. Demo memakai dialog editorial lokal.
- Setelah memperbaiki tipe opsional pada potret, pemeriksaan 29 berkas lulus. Build statis menghasilkan lima halaman, guard lulus. Pratinjau sepuluh halaman. Fixtures 0, 1, 3, 6, 12 lulus pada lebar 360 dan 1366.
- Playwright di Chrome lulus 42 kombinasi tujuh halaman pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Tinjauan visual meliputi beranda, arsip, halaman Claudia, galeri serta pergantian dari kekurangan makanan ke serangan. Label demo dipendekkan agar muat di ponsel.
- Uji mencakup 12 kombinasi dialog per ukuran, lima ekspresi, gambar, keyboard, fokus, emulasi sentuhan, overflow, pengurangan gerak, tautan internal, kredit, console, serta pilihan dialog tanpa JavaScript. Filter Game mod bertahan setelah kembali. Uji terpisah pada dist untuk desktop dan ponsel meliputi navigasi dari beranda, pergantian peristiwa dan kembali. Axe tidak mendeteksi pelanggaran dalam 28 pemeriksaan pratinjau dan empat pemeriksaan dist. Belum diuji dengan pembaca layar atau perangkat fisik.
- Lighthouse 13.8.0 mobile lokal, satu pengukuran dingin Claudia. Performa 99, aksesibilitas 100, praktik terbaik 100, SEO 63 karena noindex, LCP 1.806 ms, CLS 0,0105, transfer total 408.998 byte. Belum ada data lapangan INP. Permintaan sumber daya awal Playwright di luar HTML berada pada 160.579–666.327 byte tanpa JS eksternal.
- Tinjauan internal perekrut pada /work/claudia/ menunjukkan platform, dependensi dan kegunaan mod di awal. Galeri menunjukkan pemisahan overlay dan chat. Perbandingan ekspresi memudahkan peninjauan visual. Peran individu, profil dan kontak untuk HR dan kolaborator belum diisi. Belum ada pengujian pengguna.

## Genesis · studi kasus kedua

[Galeri](INTEGRATED.html#genesis) · [Desktop](integrated/genesis-1366-full.webp) · [Ponsel](integrated/genesis-390-full.webp) · [Peta](integrated/genesis-replay-1366.webp) · [Playwright](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Salinan lokal Genesis 79f4390, SDK .NET 10.0.101, restore terkunci dan build Release CLI lulus. Perintah cognition-demo menghasilkan dua rekaman yang lolos verify. SHA-256 demo.json identik dengan docs/results/phase1b/demo.json pada commit yang sama. Tidak menjalankan seluruh rangkaian tes mesin.
- Dalam Decide, persentase jatah P1 adalah 50, 50, 100. Distribusi A/B pada akhir tiap bulan adalah 20/0, 19/1, 19/1. Dalam ObserveOnly, P1 menerima 50% setiap bulan dan distribusi tetap 20/0. Peta membedakan lokasi makan dari lokasi kedatangan. Jalur pejalan diambil sebagai ilustrasi.
- Pemeriksaan tipe lulus pada 27 berkas. Build rilis empat halaman, guard lulus, dua studi kasus nyata. Pratinjau sembilan halaman dengan tiga proyek contoh tambahan. Uji terpisah di dist pada 360 dan 1366 mencakup beranda, buka Genesis lewat keyboard, pergantian bulan, kembali ke #work, dan empat pemeriksaan axe tanpa temuan. Filter Simulation dan tombol kembali mempertahankan pilihan. Posisi penanda diambil sebelum, selama dan sesudah transisi.
- Evaluasi mandiri pada /work/genesis/ untuk perekrut teknis menunjukkan stack dan bukti kode, untuk manajer menunjukkan keputusan menjaga hitungan populasi, dan untuk peninjau visual menghubungkan warna jubah dan penanda peta. Kebutuhan HR dan calon kolaborator belum lengkap karena peran pribadi, profil dan kontak belum tersedia. Ini tinjauan internal tanpa studi pengguna.

- Playwright Chrome lulus 36 kombinasi halaman dan viewport pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Tidak ada pelanggaran axe pada 24 pemeriksaan pratinjau. Uji mencakup enam kombinasi mode dan bulan, keyboard, sentuhan emulasi, pengurangan gerak, tampilan tanpa JS, tautan internal, aset, overflow dan console. Fixtures 0, 1, 3, 6, 12 lulus di lebar 360 dan 1366. Galeri lokal memuat 12 sampul dan seluruh tautan gambar tersedia.
- Inspeksi tangkapan di enam ukuran mencakup Genesis, Home dan Archive. Perbaikan meliputi penjajaran tabel jatah di ponsel, label penanda P1, lingkaran awal rute, varian sampul 720 px dan peta ringan. Playwright mencatat sumber daya Genesis 205.256–333.026 byte di luar dokumen utama, dengan skrip inline dan tanpa permintaan JS eksternal.
- Lighthouse 13.8.0 mobile lokal, satu pengukuran dingin sebelum dan satu sesudah optimasi. LCP Genesis turun dari 2.859 ms menjadi 2.105 ms. Transfer total turun dari 448.681 menjadi 259.038 byte. Performa 99, aksesibilitas 100, praktik terbaik 100, SEO 63 dan CLS 0,0129. Pratinjau sengaja memakai noindex. Belum ada INP lapangan, uji perangkat fisik atau audit manual lengkap WCAG.

## GardaMBG · laporan sebelum penambahan Genesis

[Galeri](INTEGRATED.html#gardambg) · [Desktop](integrated/gardambg-1366-full.webp) · [Ponsel](integrated/gardambg-390-full.webp) · [Rekonstruksi nota](integrated/gardambg-receipt.webp) · [Playwright](integrated/checks.json) · [Lighthouse](integrated/lab.json)

- Frontend diambil dari salinan Git lokal overhaul-r2 pada fa12717. Commit tersebut cocok dengan origin/overhaul-r2 lokal. Aplikasi Vue berhasil dibangun dan dijalankan di Chrome dengan data contoh. Tangkapan berasal dari /menu, /belanja dan /dashboard. Backend Go diperiksa dari kode dan tidak dijalankan. Dashboard menggunakan fallback. Akses GitHub tanpa login mengembalikan 404 pada URL branch maupun API. Link sesuai permintaan pemilik dan dilengkapi catatan akses.
- npm run check lulus pada 26 berkas. Build rilis lolos guard dengan 3 halaman dan 20 berkas. Build preview menghasilkan 8 halaman. Root rilis memuat satu proyek nyata. Tautan kembali menuju #work sudah diverifikasi di dist dan dev. Pratinjau menambahkan tiga contoh yang diberi label.
- Playwright Chrome lulus 30 kombinasi beranda, arsip, Playground, Phase Shift, dan GardaMBG pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Pemeriksaan mencakup fokus keyboard, sentuhan emulasi, mode tanpa JS, reduced motion, tautan internal, galeri ukuran penuh, aset dan console. Filter dan grid juga diuji pada variasi jumlah yang relevan. Fixtures 0, 1, 3, 6, 12 lulus pada 360 dan 1366.
- Periksa nota 15 kg dengan harga acuan Rp38.000/kg. Pada Rp855.000 muncul +50%, pada Rp655.500 selisih +15% tidak melewati ambang. Setelah dua langkah tambahan sinyal peninjauan muncul. Reset dan versi statis tanpa JS lulus. Ini rekonstruksi satu aturan harga, bukan sistem OCR.
- Inspeksi visual dilakukan pada enam ukuran. Label sampul ponsel dipendekkan, galeri tablet menjadi tiga kolom dan grid arsip desktop menampung empat karya sejajar. Galeri luring memiliki sepuluh gambar awal dan tautan ke tangkapan penuh. Axe tidak menemukan pelanggaran otomatis dalam 20 pemeriksaan preview dan empat pemeriksaan tambahan dist pada beranda serta studi kasus di lebar 360 dan 1366.
- Lighthouse 13.8.0 mobile dijalankan lokal. Percobaan saat rebuild gagal memuat halaman dan tidak dipakai. Berikut hasil satu putaran sukses setelah build tersedia. QA Chrome lain sempat berjalan bersamaan.

|Rute|Performa|Aksesibilitas|Praktik terbaik|SEO|LCP (ms)|CLS|
|---|---:|---:|---:|---:|---:|---:|
|home|98|100|100|63|2392|0.0013|
|gardambg|98|100|100|63|1663|0.0000|
|archive|100|100|100|63|916|0.0073|
|playground|99|100|100|63|2035|0.0017|

SEO masih di bawah target karena noindex. Lighthouse menandai peluang optimasi cache, gambar dan sumber daya pemblokir render. Tidak ada pengukuran INP lapangan, pengujian perangkat fisik, pembaca layar, atau jaminan kepatuhan WCAG penuh. Belum ada publikasi.

---

## Riwayat sebelum GardaMBG · prototipe terintegrasi A + C + B

Bukti di folder integrated diperbarui setiap putaran. Angka di bagian riwayat mendahului studi kasus GardaMBG.

- Astro check lulus untuk 24 file dan 23 manifest skill tervalidasi. Build rilis memuat dua halaman dan empat berkas font tanpa penanda, rute atau materi demo. Build preview lulus. Peringatan koleksi produksi kosong sesuai kondisi saat ini.
- Playwright dengan Chrome 159 headless lulus 24 kombinasi halaman dan viewport. Beranda, arsip, Playground dan detail Phase Shift diperiksa di 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Inspeksi visual mencakup gambar halaman penuh, mode grid dan kontrol 3D. Galeri luring diperiksa di lebar 360 dan 1366 termasuk delapan gambar dan tujuan tautan gambar. Rute lama /a/, /b/ dan /c/ diperiksa melalui server dev.
- Pemeriksaan mencakup geometri, status aset, tautan, console, sentuhan, fokus keyboard, skip link, hover, tombol Redraw, perubahan sampul, filter, grid, tautan detail dan navigasi balik. Pengujian Playground mencakup pilihan bentuk, rotasi, jumlah rusuk, reset dan galeri saat WebGL2 tidak tersedia. Tautan tetap tersedia tanpa JS. Reduced motion diperiksa pada lebar 360. Sebanyak 17 pemeriksaan axe WCAG A/AA sampai 2.2 tidak menemukan pelanggaran otomatis. Audit ini belum membuktikan kepatuhan penuh.
- Uji tambahan Chrome dengan emulasi sentuhan pada 390×844 berhasil untuk usap menuju Drift, aktifkan 3D, putar 91°, buka About dan pilih Redraw. Pada usapan sintetis yang langsung berpindah jarak jauh tanpa jeda, pointerup berikutnya sempat tidak menghasilkan click. Gerakan bertahap lulus. Verifikasi gestur cepat pada ponsel fisik masih diperlukan.
- Fixtures beranda dan arsip lulus pada 0, 1, 6 dan 12 karya di lebar 360 dan 1366. Tiga karya diuji pada enam ukuran. Uji mencakup sampul kosong. Playground memakai tiga bentuk independen.
- Perbaikan visual dan fungsional mencakup tiga kolom tablet, footer halaman pendek, kontras mode arsip terpilih, keterangan tautan proses dan kesamaan presisi shader WebGL2. Pemeriksaan produksi mendeteksi selector CSS berisi marker demo. Selector diganti, guard tetap aktif dan lulus.

### Lab mobile
Satu kali Lighthouse 13.8.0 per rute pada server lokal tanpa konfigurasi cache CDN, sebelum penyesuaian selector CSS footer untuk guard produksi. Skor merujuk pada pemuatan awal dengan poster statis.

|Halaman|Performa|Aksesibilitas|Praktik terbaik|SEO|LCP|CLS|
|---|---:|---:|---:|---:|---:|---:|
|Beranda|99|100|100|63|2,259 dtk|0,026|
|Arsip|100|100|100|63|0,909 dtk|0,007|
|Playground|98|100|100|63|2,033 dtk|0,058|

SEO di bawah target karena noindex sengaja aktif. Tinjau cache dan ukuran gambar sebelum rilis. Dalam 24 uji akhir Chrome dengan konteks baru, maksimum transfer subresource awal 886.856 byte di luar dokumen HTML. HTML terbesar dari empat sampel 28.084 byte. JS eksternal maksimum 5.638 byte dan skrip inline maksimum 1.280 byte per halaman. Hasil lab tidak mewakili data pengguna. INP lapangan dan FPS pada GPU fisik belum diukur.

### Tinjauan mandiri
- HR melihat bidang umum serta Selected work di /, tetapi nama dan target posisi belum bisa dinilai. Untuk rekruter teknis dan engineering manager, /work/phase-shift/ memperlihatkan struktur keputusan teknis. Kontribusi dan dampak nyata masih perlu bukti.
- Creative director dapat menelusuri hubungan gambar sampul, sketsa dan interaksi melalui /#about dan /playground/. Kolaborator belum bisa menghubungi pemilik. Tambahkan kontak setelah disetujui.
- Belum ada uji sepuluh detik dengan peserta, pembaca layar, perangkat seluler fisik atau lintas browser pada versi ini. Ulangi setelah konten terverifikasi.

---

# Arsip hasil studi awal
## Cakupan dan bukti
- Windows 11, Chrome 159 headless, Playwright 1.66.0 dan @playwright/cli 0.1.26. [Pembanding offline](COMPARE.html) lolos pemeriksaan tiga mode tampilan, sembilan gambar dan lebar 360 px. [Beranda dev](screenshots/overview.webp) diperiksa melalui CLI. Rute /, /a/, /b/ dan /c/ memberi HTTP 200.
- npm run check berhasil. 23 manifest valid, 17 file diperiksa oleh Astro tanpa error, warning tipe atau hint. Peringatan loader untuk folder produksi kosong tetap muncul. npm audit terakhir melaporkan 0 kerentanan yang dikenal.
- npm run build menghasilkan dua halaman dan dua font di dist. Tidak ada data atau gambar demo. npm run build:preview menghasilkan delapan halaman termasuk ketiga beranda, pembanding, tiga artikel dan 404.
- npm run qa lulus untuk 18 kombinasi, tiga arah dan enam ukuran. Lihat [data](screenshots/checks.json). Pemeriksaan meliputi lebar dokumen dan elemen, pemuatan gambar, status HTTP, console, tujuan tautan, skip link, fokus keyboard, transisi ke detail dan kembali, sentuhan, hover, filter dan pergantian karya. Emulasi tanpa JS tetap menampilkan tautan ketiga proyek di tiap arah. Reduced motion diuji pada lebar 360. Usapan horizontal di B juga diuji melalui emulasi input sentuh Chrome pada server dev.
- npm run fixtures lulus untuk 0, 1, 6 dan 12 item per arah pada 360×800 dan 1366×768. Tambahan 24 kombinasi dengan pemeriksaan geometri dan interaksi yang relevan. Menggunakan replika entri demo termasuk sampul yang dihilangkan. Koleksi produksi sebenarnya tetap kosong.
- axe-core 4.14.1 dengan kelompok aturan WCAG A/AA sampai 2.2 tidak menemukan pelanggaran otomatis dalam 11 pemeriksaan. Ini mencakup A/B/C pada lebar 390 dan 1366, pembanding, 404 dan tiga detail. Hasil ini belum membuktikan kepatuhan WCAG penuh.

## Tangkapan halaman penuh
|Viewport|A|B|C|
|---|---|---|---|
|360×800|[A](screenshots/a-360-full.webp)|[B](screenshots/b-360-full.webp)|[C](screenshots/c-360-full.webp)|
|390×844|[A](screenshots/a-390-full.webp)|[B](screenshots/b-390-full.webp)|[C](screenshots/c-390-full.webp)|
|768×1024|[A](screenshots/a-768-full.webp)|[B](screenshots/b-768-full.webp)|[C](screenshots/c-768-full.webp)|
|1366×768|[A](screenshots/a-1366-full.webp)|[B](screenshots/b-1366-full.webp)|[C](screenshots/c-1366-full.webp)|
|1920×1080|[A](screenshots/a-1920-full.webp)|[B](screenshots/b-1920-full.webp)|[C](screenshots/c-1920-full.webp)|
|2560×1440|[A](screenshots/a-2560-full.webp)|[B](screenshots/b-2560-full.webp)|[C](screenshots/c-2560-full.webp)|

Tangkapan diperiksa secara visual, termasuk lembar perbandingan keenam ukuran. Tambahan [B alternatif](screenshots/b-alternate.webp), [grid desktop](screenshots/c-1366-grid.webp) dan [grid mobile](screenshots/c-390-grid.webp). Belum ada baseline pixel-diff yang disetujui.

## Temuan dan perbaikan
- Vite melampaui waktu tunggu 60 detik pada muatan konten saat dev. Penelusuran awal mencakup ribuan berkas riset dan keluaran. Mengecualikan folder itu dari watcher membuat startup terukur 1434 ms. Perubahan CSS di src/views masih terdeteksi.
- Perbaiki nilai null konstanta build untuk fixture, tracking judul, pembungkus About tablet, matahari pada 2560, peletakan CTA mobile, label filter, nama kontrol B dan inset judul kosong. Pisahkan batas ilustrasi gelap dari efek tinta di A. Panah grid C di ponsel sekarang memiliki baris sendiri bersama judul, dengan tes regresi geometri.
- Tes awal mengira batas SVG yang diputar sebagai luapan dan membandingkan huruf kapital hasil CSS. Rotasi dipindah ke path dan tes memeriksa textContent label.

## Lighthouse dan gerak
[Laporan ringkas](screenshots/lab.json) dari Lighthouse 13.8.0, emulasi mobile bawaan, Chrome headless, ekstensi mati, build statis .preview di loopback. Satu kali per rute pada putaran final. Ini sampel lab, bukan median atau hasil lapangan.

|Arah|Performance|Accessibility|Best Practices|SEO|LCP (s)|CLS|Transfer (KiB)|
|---|---:|---:|---:|---:|---:|---:|---:|
|A|99|100|100|63|2.033|0.0283|317|
|B|99|100|100|63|1.806|0.0015|211|
|C|100|100|100|63|0.763|0.0039|262|

- Tiga kategori mencapai 95, LCP di bawah 2,5 detik dan CLS di bawah 0,1. SEO 63 karena noindex mencegah pengindeksan. Pertahankan selama demo. Server uji sederhana tidak menyimulasikan CDN, kompresi atau cache produksi. Evaluasi kembali ukuran gambar, pemblokiran render dan rantai permintaan setelah arah dipilih.
- JS sebaris minifikasi pada HTML statis A/B/C masing-masing 376, 1824, 845 byte mentah. Batas awal 40 KiB JS dan 1 MiB per halaman terpenuhi pada sampel Lighthouse mobile. Data resource Playwright di checks.json adalah snapshot tersendiri, tidak termasuk dokumen dan bisa diambil sebelum semua gambar lazy selesai.
- Pemeriksaan B dengan event klik sintetis pada 1366×768, 24 frame per perpindahan. Durasi animasi 220 ms, median sela requestAnimationFrame 17 ms. Pada build statis ada sela hingga 100 ms saat perpindahan pertama, kemudian maksimum 17 ms pada tiga perpindahan berikut. Di server dev terlihat hingga 117 ms. Uji sementara decode awal seluruh gambar masih mencapai 67 ms dan menambah unduhan. Gerak teks saja masih mencapai 84 ms. Kedua eksperimen tidak dimasukkan. Reduced motion tidak menghasilkan animasi aktif. Ini indikasi potensi jeda awal pada Chrome headless, bukan pengukuran INP. Profilkan pada perangkat asli jika B dipilih.

## Evaluasi rekruter
Evaluasi mandiri terhadap layar pertama, tanpa partisipan atau studi waktu.
- HR dapat mengenali bidang dari pembuka A. B mendahulukan eksperimen dan C memperlihatkan ragam kategori. Identitas, peran dan lokasi personal belum dinilai.
- Rekruter teknis dapat menemukan tag di halaman detail. Kode, tautan publik dan bukti kerja nyata belum tersedia.
- Engineering manager bisa menilai struktur penjelasan keputusan, tetapi verifikasi kontribusi dan hasil menunggu materi asli.
- Creative director mendapatkan kesan terkuat dari A dan B. C memberi perbandingan antarkarya paling langsung.
- Kolaborator bisa menemukan About, tetapi belum ada tujuan kontak atau CV. Ini merupakan kekurangan sebelum rilis.

## Batas pemeriksaan
Belum diuji dengan screen reader, keyboard perangkat fisik, perangkat seluler asli, Safari, Firefox atau Edge. Belum ada uji lapangan, profil asli, proyek dengan video sungguhan, hosting publik, data INP, atau pengukuran p75 pengguna. Ulangi audit setelah konten dan arah dipilih.

## 18 Desember 2026 · Claudia

Sampul pawn diverifikasi pada kartu dan carousel di enam ukuran 360–2560 px. Logo dan judul utuh. Build rilis 76 berkas, pratinjau, pemeriksaan tipe, 54 kombinasi Playwright dan fixture 0/1/3/6/12 lulus. Satu Lighthouse mobile lokal halaman Claudia mencatat performa 97, aksesibilitas 100, praktik terbaik 100, SEO 63 (noindex), LCP 2486 ms dan CLS 0,0107. Belum ada data lapangan.

## 18 Desember 2026 · Genesis 0.5.0

Delapan pasangan JSON cocok dengan catatan JSONL sumber. Perhitungan ulang neraca 16 dunia lulus. Tidak menjalankan ulang engine. Build rilis 77 berkas, pratinjau, pemeriksaan tipe, QA 54 kombinasi dan fixture 0/1/3/6/12 lulus. Periksa [grafik desktop](integrated/genesis-drought-1366.webp) dan [ponsel](integrated/genesis-drought-390.webp). Uji dist tanpa JavaScript di enam ukuran termasuk tautan, tabel dan pemuatan SVG. Lighthouse mobile lokal sekali pada Genesis mencatat 99/100/100/63, noindex, LCP 2183 ms dan CLS 0. Belum ada INP lapangan.

## 18 Desember 2026 · Gavrila, Software Developer

[Beranda](integrated/home-1366.webp) · [Ponsel](integrated/home-390.webp) · [How I plan](integrated/about-1366.webp) · [Versi sempit](integrated/about-390.webp)

- Tinjauan mandiri dari sisi rekrutmen, tanpa uji waktu pada pengguna. Nama Gavrila, Software Developer, fokus simulasi dan desain sistem terlihat di layar pertama. Bukti teknis terdekat adalah Genesis dan C#. How I plan mengarahkan engineering manager ke tiga keputusan konkret. Arah kreatif memakai lanskap Genesis dan sketsa garis, animasi tetap ada di daftar karya. Kolaborator masih memerlukan saluran kontak yang disetujui pemilik.
- Pemeriksaan nama publik dan ketiadaan tautan telepon di HTML serta pemeriksaan tampilan rilis di Chrome. Tidak ada penambahan CV atau kontak. Tautan GitHub dan atribusi lisensi memuat nama akun proyek. Pengujian tidak mencakup seluruh frame video atau halaman pihak ketiga.
- Tinjauan visual 360, 390, 768, 1366, 1920 dan 2560 px. Di dist, uji tambahan 412 px dengan DPR 1,75. Berkas 768 px dipilih untuk ilustrasi Genesis pada lebar itu, 66.842 byte menggantikan 185.492 byte. Maksimum sumber daya awal di tujuh ukuran dist 927.470 byte. Pemeriksaan tujuh halaman dist mobile dengan axe tanpa temuan otomatis. Uji kembali ke karya dan rantai lima tautan terkait lulus. Tiga target perencanaan diuji dengan sentuhan, keyboard, dan tanpa JavaScript.
- Pemeriksaan tipe dan dua build lulus. Rilis 80 berkas, tanpa demo. Variasi 0/1/3/6/12 proyek lulus. Belum ada uji perangkat fisik, pembaca layar atau data lapangan.
- QA pratinjau 54 kombinasi dan 34 audit axe lulus sebelum penambahan varian gambar 768 px. Setelah kompresi terakhir, kedua build diperbarui, navigasi profil dan dimensi beranda diuji ulang di tujuh ukuran pratinjau. Lighthouse mobile lokal beranda sekali per versi, performa 91 → 96 → 97 dan LCP 3.462 → 2.570 → 2.412 ms. Akhir aksesibilitas 100, praktik terbaik 100, CLS 0, SEO 63 dengan noindex. Hasil halaman lain berasal dari putaran berbeda.


## 18 Desember 2026 · Potret dan Playground

[Beranda](integrated/home-1366.webp) · [About](integrated/about-390.webp) · [GardaMBG](integrated/about-gardambg-390.webp) · [Ravenfield](integrated/about-ravenfield-390.webp) · [Playground](integrated/playground-390.webp) · [Galeri](INTEGRATED.html)

- npm run check lulus untuk 37 berkas. Build rilis 7 halaman dan guard 81 berkas, pratinjau 12 halaman. Pengujian 0/1/3/6/12 karya lulus pada 360 dan 1366. Tautan berkas lokal di galeri 116 dari 116 tersedia.
- [Playwright di Chrome](integrated/checks.json) lulus 54 kombinasi halaman dan viewport serta 34 audit axe tanpa temuan otomatis. Tombol, sentuhan, fokus, tautan, reduced motion, tanpa JS, fallback WebGL, aset dan konsol diperiksa. Tujuh halaman dist pada 390 px lulus pemeriksaan tambahan axe, nama depan dan ketiadaan nomor telepon di teks halaman. Tidak mencakup semua frame video atau tujuan eksternal.
- Inspeksi visual foto, About dan aturan migrasi pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Uji dist tambahan pada 412 px DPR 1,75. Beban awal maksimum dari Resource Timing sebesar 944.808 byte di Home dan 551.411 byte di Playground. Potret WebP lokal 15.148 byte.
- Uji pilihan keyboard, sentuhan dan target replay, architecture, lobby, termasuk tanpa JavaScript. Tautan About → Playground → rekaman Genesis dan perpindahan marker diperiksa di enam ukuran. Dengan bulan lain di bawah ambang, 79% memberi 19/1, 80% memberi 20/0. Reset ke 50% untuk dua bulan. Tanpa JavaScript skenario awal dan tautan ke rekaman tersedia. Tangkapan About diambil sebelum interaksi agar efek fokus dan sorotan sentuhan sementara tidak ikut tersimpan.
- [Lighthouse 13.8.0](integrated/lab.json) mobile lokal pada pratinjau, satu pengukuran baru per halaman di bawah. Angka bagi halaman lain berasal dari sesi terdahulu. SEO pratinjau dipengaruhi noindex yang disengaja. Belum ada INP lapangan, uji perangkat fisik atau pembaca layar.

| Halaman | Performa | Aksesibilitas | Praktik terbaik | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Beranda | 95 | 100 | 100 | 63 | 2342 ms | 0,026 |
| Genesis | 98 | 100 | 100 | 63 | 2260 ms | 0,011 |
| Playground | 99 | 100 | 100 | 63 | 1972 ms | 0,007 |

## 18 Desember 2026 · Profile dan potret

- Halaman `/profile/` ditambahkan ke kedua build. Foto bundar dipindahkan dari beranda ke halaman ini. Isi berasal dari CV di folder Downloads tanpa nama lengkap, nomor telepon, email, tautan kontak atau berkas CV.
- `npm run check` 39 berkas tanpa galat. `npm run build` 8 halaman dengan guard 82 berkas. `npm run build:preview` 13 halaman. `npm run qa` lulus 10 rute × 8 ukuran, tanpa JavaScript, dan 37 audit axe; `docs/integrated/checks.json` mencatat 0 masalah. QA mengecek bahwa beranda tidak lagi memuat potret dan halaman Profile tidak memuat data pribadi.
- Tangkapan Home dan Profile ditinjau pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Tautan "Selected work" dan "How I plan" semula menempel di tepi kiri; margin tepi ditambahkan lalu diuji ulang.
- Lighthouse Profile belum dijalankan ulang. Belum diuji di perangkat fisik, pembaca layar, Safari atau Firefox. Izin publikasi data profil dan kontak masih menunggu keputusan pemilik.

## 18 Desember 2026 · Profil dari CV baru

- Profil sekarang memakai CV terbaru: ringkasan, pengalaman dengan keterangan, Selected projects, pendidikan, Toolkit lima kelompok dan Key competencies. Email `gavrilamko@gmail.com` tampil di Contact; GitHub dan nomor telepon tidak ditampilkan.
- Hero dipusatkan dengan judul dan potret lebih kecil; di bawah 760 px teks rata tengah dengan potret di atas. `npm run check` 39 berkas tanpa galat. `npm run build` 8 halaman dengan guard 83 berkas, `npm run build:preview` 13 halaman. `npm run qa` lulus 10 rute × 8 ukuran, tanpa JavaScript, dan 37 audit axe; `docs/integrated/checks.json` mencatat 0 masalah. QA sekarang mewajibkan tautan mailto email di Profile dan memastikan beranda tanpa email.
- Tangkapan Profile pada 360, 768, 1366 dan 2560 ditinjau ulang setelah perubahan. Lighthouse Profile belum dijalankan; belum ada uji perangkat fisik, pembaca layar, Safari atau Firefox.
