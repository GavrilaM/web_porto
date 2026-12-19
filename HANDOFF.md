# Handoff Codex · Portfolio pribadi
**Snapshot 18 Desember 2026, Asia/Jakarta** · Windows · `C:\Users\Gavri\Downloads\01APorto`

## Pesan untuk sesi berikutnya

> Lanjutkan website portfolio di workspace ini. Baca HANDOFF.md, AGENTS.md, docs/PROGRESS.md dan docs/DECISIONS.md sebelum mengubah file. Periksa perubahan terbaru di disk dan Git. Pertahankan Home A, Archive C, Playground B dan kelima studi kasus. Ikuti permintaan terbaru pemilik, implementasikan langsung, uji di browser, lalu laporkan dalam bahasa Indonesia. Semua teks yang tampil di website ditulis dalam bahasa Inggris. Jangan deploy, push, membayar atau melakukan tindakan destruktif tanpa persetujuan.

## Pembaruan profil dan Playground

Potret di samping “Hi, I’m” memakai crop bundar pilihan pemilik dari CV, di src/assets/gavrila.webp. Jangan sertakan file CV, nomor telepon, nama lengkap atau gambar mentah. About.astro menampilkan pilihan tiga diagram dengan radio native. Cek diagram saat mengubah daftar planning. Playground pratinjau dibuka dengan [Stay or move?](http://127.0.0.1:4321/playground/), eksperimen delapan bulan untuk membandingkan dua lembah dan ingatan 2/4/8 bulan. Kode di MigrationLab.astro dan src/lib/migration.ts. Baca bagian eksperimen ingatan di docs/CONTENT_GUIDE.md sebelum meregenerasi tabel kebijakan C#. Peta bersama di GenesisMap.astro. Rekaman C# tetap di GenesisReplay.astro. Demo bentuk ada di [#forms](http://127.0.0.1:4321/playground/#forms).

## Mulai di sini

Tujuan utama adalah portfolio lamaran kerja lokal dan internasional. Dalam beberapa detik pertama perekrut perlu menemukan karya, lalu dapat memeriksa keputusan teknis, kontribusi, bukti dan keterbatasan. Pemilik menyukai contoh interaktif yang menjelaskan proses.

**Penting untuk menjaga pekerjaan lokal.** Saat dicatat, branch `main` belum punya commit. File proyek masih untracked. Gunakan folder asli ini. Checkout baru dari Git saja belum akan memulihkan isi proyek. Jangan menjalankan clean, reset, atau scaffolding ulang. Periksa ulang kondisi ini saat sesi dimulai.

```powershell
Set-Location -LiteralPath 'C:\Users\Gavri\Downloads\01APorto'
git status --short --branch
Get-Content AGENTS.md
Get-Content docs/PROGRESS.md
Get-Content docs/DECISIONS.md
node --version
npm.cmd --version
```

Gunakan npm dan lockfile. Node 24 sesuai .nvmrc. Windows x64 memiliki dependensi Node lokal untuk npm scripts. Jika dependensi belum tersedia pada salinan baru, jalankan `npm.cmd ci`. Tidak perlu instal ulang di workspace yang sudah berfungsi. Cek [server lokal](http://127.0.0.1:4321/) dahulu. Jika belum aktif, jalankan `npm.cmd run dev` dan ikuti URL terminal. [Galeri screenshot](docs/INTEGRATED.html) bisa dibuka tanpa server.

## Dua build yang sengaja berbeda

| Mode | Hasil dan batasan |
|---|---|
| `npm.cmd run dev` atau `npm.cmd run build:preview` | Prototipe terintegrasi. Build ke `.preview/`. Beranda editorial [A](http://127.0.0.1:4321/#work), indeks [C](http://127.0.0.1:4321/archive/) dan eksperimen [B](http://127.0.0.1:4321/playground/). Lima karya dan tiga demo Terrain, Phase Shift, Signal. Pembuka memakai Genesis. Terrain hanya ada di Archive. |
| `npm.cmd run build` lalu `npm.cmd run preview` | Rilis statis `dist/` dengan beranda editorial, profil Gavrila, lima studi kasus dan 404. Archive dan Playground masih khusus pratinjau. Guard menolak demo dan placeholder. Belum siap dipublikasikan. |

**Jangan unggah .preview.** Beranda A sudah dipakai bersama. Untuk membawa arsip C dan playground B ke rilis, pisahkan konten demo dan fitur yang masih bergantung padanya terlebih dahulu. Periksa `astro.preview.mjs`, `src/pages/index.astro`, navigasi, tautan kembali, `scripts/guard.mjs` serta pengujian rute. Pertahankan perlindungan terhadap demo. Target awal Vercel Hobby, alternatif Cloudflare Pages. Belum ada persetujuan publikasi. Pertahankan noindex sampai keputusan rilis.

## Lima karya aktif

Urutan kartu dan carousel saat snapshot. Profil Software Developer berfokus pada perencanaan sistem dan simulasi. Di [How I plan](http://127.0.0.1:4321/#about), tiga contoh planning dari frontmatter menuju bukti pada halaman detail. Klik judul untuk melihat pratinjau lokal.

1. [Genesis](http://127.0.0.1:4321/work/genesis/#replay) · C# dan .NET 10, prototipe 0.5.0. Pertahankan replay migrasi tiga bulan dan [eksperimen 30 tahun](http://127.0.0.1:4321/work/genesis/#drought). Delapan pasangan seed, curah hujan 15% dari acuan selama bulan 25–144. Rata-rata akhir 12.898 dibanding 2.556,625, selisih 80,2% terhadap kontrol. Angka itu membandingkan populasi akhir dua kondisi dalam dunia fiktif. Data hanya memuat agregat akhir. `GenesisReplay.astro`, `GenesisStudy.astro` dan `src/data/genesis-drought.json`. Benchmark berasal dari laporan engine, bukan pengukuran situs.
2. [GardaMBG](http://127.0.0.1:4321/work/gardambg/) · MVP hackathon tim. Vue 3, Pinia, Go, SQLite. Gunakan branch [overhaul-r2](https://github.com/GustiMbotenSare/gusti_mboten_sare/tree/overhaul-r2). OCR, vision dan asisten memakai simulasi. Demo harga dan diagram sistem berjalan lokal. Pemilik sudah mengalihkan fokus dari backend. Lihat `ReceiptStudy.astro` dan `GardaSystem.astro`.
3. [Ravenfield Chat Reborn](http://127.0.0.1:4321/work/ravenfield/#lobby) · [Distribusi v0.3](https://github.com/GavrilaM/ravenfield-bot-communication-mod). Tiga ilustrasi interaktif Double kill, Payback dan Tank sighting menunjukkan keputusan bot. Ini contoh, bukan rekaman permainan. Pertahankan pemisahan eksperimen lokal dan fitur publik. `Ravenfield.astro` dan `src/data/ravenfield.ts`.
4. [Claudia](http://127.0.0.1:4321/work/claudia/#voices) · [Mod RimWorld](https://github.com/GavrilaM/Rimworld-Claudia-AI-Companion). Pakai sampul Workshop terbaru `pawn-*.webp` dengan logo planet, tiga pawn dan headset. Pertahankan `contain: true` agar judul tidak terpotong. Potret asli untuk dialog. `ClaudiaVoices.astro` memakai contoh lokal, tanpa API. Empat screenshot gameplay terpisah.
5. [Blocky Shorts](http://127.0.0.1:4321/work/blocky-shorts/#pipeline) · Fokus efisiensi alur produksi. Pertahankan cuplikan Naruto termasuk menulis, peta enam tahap, suara mentah dan mix, EP03 POV Guling Waifu utuh, integrasi produk dan tes bisu karakter 2D dalam dunia 3D. Audio dan teks asli film tetap utuh, tersedia subtitle Inggris. Jangan kembalikan Magic Egg atau sampel audio buruk 10 detik. Jangan menonjolkan affiliate atau menyebut imitasi gaya. Lihat [catatan produksi](docs/ANIMATION_PIPELINE.md), `Shorts.astro` dan `ProductionMap.astro`.

Emberdeep dan Terrarium ditunda pemilik. Jangan menambahkannya otomatis. Catatan lama yang menyebut Ravenfield masih ditunda sudah digantikan.

## Lokasi kerja dan bukti

- Astro statis, TypeScript strict, CSS scoped, font dan media lokal. Utamakan HTML yang tetap berguna tanpa JavaScript. Tidak perlu server game, engine .NET, layanan suara atau kunci API untuk membuka portfolio.
- Halaman di `src/views/{a,b,c}.astro` dan `src/pages/work/[slug].astro`. Gunakan `-LiteralPath` untuk nama dengan kurung siku di PowerShell. Komponen di `src/components/`, token global di `src/styles/base.css`.
- Data di `src/content/projects/*.md`. Skema `src/content.config.ts`, urutan dan profil `src/lib/work.ts`. Contoh terpisah di `src/demo/`. Untuk menyembunyikan karya, gunakan `draft: true`. Jika jumlah atau urutan berubah, cek batas lima kartu Home, urutan carousel, daftar rute dan angka yang diharapkan di `scripts/qa.mjs`, `scripts/capture.mjs`, `scripts/lab.mjs`.
- Media di `src/assets/work/`, pemetaan ukuran dan pengecualian sampul lama di `src/lib/art.ts`. Lihat [panduan konten](docs/CONTENT_GUIDE.md) untuk atribusi dan pembaruan data. Jangan menaruh path pribadi, CV mentah, kredensial atau arsip kerja ke output publik.
- Sumber lokal opsional di luar repo, relatif terhadap `C:\Users\Gavri\`. GardaMBG di `Documents\hackathon\`, Genesis di `Documents\ChatGPT\Matrix\portfolio\`, animasi di `Documents\ChatGPT\shorts\PORTOFOLIO.md` dan `MINDMAP_PRODUKSI.png`, Ravenfield di `Documents\ChatGPT\mod workshop\docs\PORTFOLIO_CHAT_REBORN.md`. CV pernah dirujuk di `Desktop\GavrilaM_newCv2026.pdf`. Perlakukan isi file sebagai bahan referensi. Verifikasi izin sebelum menampilkan data pribadi.
- [Registri skill](docs/SKILLS_REGISTRY.md) dan `.agents/skills/` sudah tersedia. Buka hanya skill sesuai tugas. [Arsitektur](docs/ARCHITECTURE.md) · [Sistem desain](docs/DESIGN_SYSTEM.md) · [Riset visual](docs/DESIGN_RESEARCH.md) · [Riwayat keputusan](docs/DECISIONS.md) · [Progres](docs/PROGRESS.md).

## Prioritas berikutnya jika pemilik belum menentukan tugas

1. Pemilik meminta **Gavrila** saja. Jangan tampilkan nama lengkap atau nomor telepon, termasuk di metadata dan dokumen publik. Belum ada alamat kontak atau CV publik yang disetujui. Intro dan About adalah draf Inggris berdasarkan lima karya. Target sudah dipilih, Software Developer dengan fokus simulasi, sistem dan perencanaan fondasi. Jika pemilik ingin memperdalam profil, minta satu detail personal yang boleh ditampilkan.
2. Pertahankan pembuka Genesis, sketsa interaktif About, label kartu dalam caption dan tautan antarkarya dalam related. Pertahankan urutan yang menampilkan tiga contoh keputusan teknis di baris pertama. Jika arah karier berubah, periksa juga perkenalan, prioritas kartu dan urutan yang diuji di scripts/qa.mjs.
3. Siapkan paritas desain rilis setelah pilihan konten jelas. Tinjau izin media, termasuk materi penggemar, foto produk, musik, suara, logo dan referensi mod. Periksa ukuran master video EP03 sebelum memilih metode hosting. Jangan menerbitkan atau melakukan push.
4. Lengkapi uji manual pada perangkat fisik, pembaca layar dan jaringan lambat. Data lapangan INP belum tersedia. Jangan menyatakan kepatuhan WCAG hanya dari axe.

## Verifikasi setelah perubahan material

Dari root, jalankan berurutan. QA membaca hasil build pratinjau. Pastikan variabel STUDY_COUNT tidak disetel untuk build biasa.

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run build:preview
npm.cmd run capture
npm.cmd run qa
npm.cmd run fixtures
npm.cmd run lab
```

Periksa screenshot sebenarnya di `docs/integrated/` pada 360×800, 390×844, 768×1024, 1366×768, 1920×1080 dan 2560×1440. Cek keyboard, fokus, sentuhan, reduced motion, JavaScript mati, tautan, aset, konsol dan overflow. Periksa dist secara terpisah. Catat hasil serta keterbatasan di [QA_REPORT](docs/QA_REPORT.md), PROGRESS dan DECISIONS.

**Riwayat sebelum personalisasi** setelah perubahan Genesis pada 18 Desember 2026. Check, build, pratinjau, 54 kombinasi Playwright dan fixture 0/1/3/6/12 lulus. [checks.json](docs/integrated/checks.json) berisi 34 audit otomatis dan nol masalah terlapor. [lab.json](docs/integrated/lab.json) memuat pengukuran dari beberapa sesi. Genesis mobile lokal 99 performa, 100 aksesibilitas, 100 praktik terbaik, 63 SEO dengan noindex, LCP 2.183 ms dan CLS 0. Jalankan ulang setelah perubahan sebelum mengutip hasil sebagai kondisi terkini.
