# Panduan konten
Semua contoh di src/demo/projects/ adalah fiksi. Contoh media lokal di src/demo/public/art/. Untuk karya asli, buat satu file Markdown per karya di src/content/projects/. Letakkan WebP yang disetujui di src/assets/work/<slug>/ lalu gunakan /work/<slug>/<nama>-960.webp di frontmatter agar tersedia dalam kedua build. Media koleksi ini dapat masuk bundel walau record draft, jadi simpan aset privat di luar src dan public. Gunakan slug unik huruf kecil dan tanda hubung. Jangan memakai data pribadi dari perangkat.

```yaml
---
title: "Judul terverifikasi"
slug: judul-terverifikasi
shortDescription: "Satu kalimat tentang apa yang dilakukan artefak."
category: Research
order: 10
featured: false
draft: true
demo: false
---
```

- Ubah draft ke false setelah kurasi. Jika dihilangkan default true. demo wajib true dalam examples dan false dalam projects. Pindah example langsung ke projects membuat validasi gagal. Preview menggabungkan projects aktif dengan examples berlabel Demo. Slug harus unik lintas koleksi. Untuk melihat data produksi, gunakan npm run build dan npm run preview.
- Kategori bebas termasuk Games, Automation, Animation, Software, Design dan Research. Metadata opsional meliputi year numerik, tags berupa array string, status, role, repository serta liveUrl HTTPS. Urutkan dengan order. featured memilih maksimum tiga karya di A. openingPrint memprioritaskan satu sampul lanskap di hero. Jika tidak ada unggulan, tampilkan tiga teratas berdasarkan order. C menampilkan semua entri aktif. B memakai src/demo/experiments.ts. Hapus file jika memang diminta, atau sembunyikan sementara lewat draft.
- cover menggunakan objek src berupa jalur lokal dari root dan alt deskriptif. Jika responsive true sediakan varian -480.webp, -960.webp dan -1920.webp, src mengarah ke versi -960.webp. Rasio standar 4:3. gallery berisi array objek yang sama. caption dan height opsional. height diukur pada lebar 960 px. Gunakan team, event, role dan branch untuk konteks proyek bersama. video memakai src, captions VTT dan lang. Sediakan alternatif teks bila perlu. Tanpa cover tampil fallback.
- Isi Markdown untuk overview, masalah, konteks, peran, kendala, proses, keputusan, implementasi, tantangan, hasil dan pelajaran. Gunakan heading tingkat dua hanya untuk bagian yang punya bukti. Jangan mengarang angka, profil, pengalaman, klien, penghargaan atau hasil.
- profile di src/lib/work.ts menampung name, intro, bio, email, resume PDF dan links dengan label serta href. Lengkapi saat disetujui. Verifikasi urutan kontak dan profil di desain pilihan sebelum meluncurkan.

## Personalisasi saat materi tersedia
- Nama publik hanya Gavrila. Dilarang mencantumkan nama lengkap dan nomor telepon, termasuk pada metadata, screenshot dan unduhan. Periksa teks lisensi dan pertahankan atribusi. Role dan bio di src/lib/work.ts memperkenalkan fokus pengembangan sistem dan simulasi. Bagian How I work kini memakai empat catatan kerja tetap di `src/components/About.astro` (Research, System, Decisions, Testing) sesuai `docs/HOW_I_WORK_REVISED.md`. Field `planning` pada frontmatter tidak dipakai lagi di beranda, tetapi dipertahankan untuk data proyek. Setiap angka publik harus punya label status, batas klaim dan anchor studi kasus yang tersedia di kedua build. Jangan menebak identitas, tempat tinggal atau pekerjaan dari akun.
- Isi caption untuk ringkasan kartu dan related.slug serta related.note untuk menjelaskan hubungan teknis ke studi kasus yang tersedia. Jika target hilang atau draft, tautannya tidak dirender. openingPrint memilih pembuka dari karya asli unggulan.
- Mulai dari nama atau alias publik, bidang yang ingin dituju, bahasa utama dan satu kalimat yang biasa digunakan pemilik ketika memperkenalkan diri. Uji kembali masthead di lebar 360 px.
- Pilih satu detail nyata seperti kebiasaan membuat sketsa, objek yang sering dipakai atau minat di luar pekerjaan. Foto, tulisan tangan atau potongan proses milik sendiri bersifat opsional. Gunakan sebagai dasar mengganti motif sketsa.
- Untuk setiap karya prioritaskan kontribusi pribadi, satu keputusan sulit, gambar proses dan bukti yang dapat dibuka. Tanyakan tujuan kontak utama. Tambahkan alamat publik, profil atau CV hanya bila disetujui.

## Claudia

[Snapshot 38feb6d](https://github.com/GavrilaM/Rimworld-Claudia-AI-Companion/tree/38feb6db17adc903426d931614024b0da3660801) berasal dari main. Gunakan README, Claudia_AI/About/About.xml dan Defs/RimAI_MainTabDef.xml sebagai acuan cakupan mod. Artikel ada di src/content/projects/claudia.md. Jangan mengeksekusi atau memasukkan DLL ke build portofolio.

- Avatar dari Claudia_AI/Textures/RimAI dikonversi menjadi WebP 520 px untuk dialog. Berkas LICENSE.txt dari repo disertakan dalam bagian kredit.
- Sampul fan art pawn-*.webp dibuat memakai ImageGen berdasarkan dua gambar dari pemilik, sampul RimWorld dan thumbnail RimWar:WW2. Varian 480, 720, 960 dan 1448 px berasio 4∶3. Sampul lama cover-* dan rimworld-* dikecualikan dari build. Periksa izin penggunaan materi RimWorld sebelum publikasi.
- Empat lampiran bagian In-game Preview pada README berurutan menjadi overlay, chat, colony dan settings. Tampilkan colony sebagai panorama pertama. Selalu periksa kunci API, identitas pemain dan isi percakapan saat mengganti gambar.
- Dialog src/data/claudia.ts adalah contoh buatan untuk membandingkan ekspresi dan nada. Dua pesan tentang makanan dan permintaan bantuan di artikel bersumber dari screenshot. Jangan menganggap 12 respons contoh sebagai keluaran aktual model.
- Saat menambah pilihan, sesuaikan selector :has di ClaudiaVoices.astro dan matriks di scripts/qa.mjs. Uji navigasi radio dengan panah, sentuhan dan mode tanpa JavaScript.

## Genesis

Pembaruan 0.5.0 bersumber dari Matrix/portfolio/README.md, Genesis-Mind-Map.svg dan drought-results.json. Salinan lokal ada di src/assets/work/genesis/architecture.svg dan src/data/genesis-drought.json. Cocokkan hasil dengan baris drought di artifacts/portfolio-paired-8.jsonl. Periksa SVG untuk referensi eksternal dan skrip sebelum mengganti aset.

GenesisStudy.astro memeriksa 8 seed berbeda, arah selisih tiap pasangan dan 38.400 + kelahiran − kematian untuk 16 dunia. Selisih relatif dihitung dari rata-rata akhir yang belum dibulatkan, 1 − 2.556,625 / 12.898. Jangan mengartikan 80,2% sebagai penurunan dari populasi awal atau angka kematian. Jika parameter atau hasil berubah, revisi narasi dan uji sebelum menerima data baru. Hasil benchmark berasal dari docs/PHASE1B_HANDOFF.md dan docs/results/phase1b/test-results.json milik Genesis. Pengujian situs tidak menjalankan engine C#.

Gunakan [sumber yang diuji](https://github.com/GavrilaM/genesis/tree/79f439004fddf9311003b177a24488b091630e7e) di branch codex/genesis-prototype-001. Simpan salinan kerja dan hasil mentah di luar folder rilis. Untuk mereproduksi data, dari root portofolio dengan salinan repo itu di .local/genesis-src dan SDK 10.0.101, pilih jalur keluaran yang belum ada.

```powershell
$env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
Push-Location .local/genesis-src
dotnet restore src/Genesis.Cli/Genesis.Cli.csproj --locked-mode
dotnet build src/Genesis.Cli/Genesis.Cli.csproj -c Release --no-restore
$cli = 'src/Genesis.Cli/bin/Release/net10.0/Genesis.Cli.dll'
dotnet $cli cognition-demo --out ../genesis-new
dotnet $cli verify ../genesis-new/Decide
dotnet $cli verify ../genesis-new/ObserveOnly
Pop-Location
node scripts/genesis-recording.mjs .local/genesis-new | Set-Content .local/genesis-new.json -Encoding utf8
Compare-Object (Get-Content src/data/genesis.json) (Get-Content .local/genesis-new.json)
```

Ekstraktor membaca cognition-events.jsonl dan population.csv. Angka A dan B adalah populasi akhir bulan. Persentase memakai jatah saat makan, sebelum perpindahan. Jika skenario berubah, cocokkan kembali narasi enam keadaan, penanda, mode tanpa JavaScript, dan uji QA sebelum mengganti JSON. Mesin asli tetap terpisah dari runtime web.

Ilustrasi pejalan berjubah merah dibuat dengan ImageGen untuk halaman ini. Varian WebP berukuran 480, 720, 768, 960 dan 1920 memakai rasio 4∶3 dari sumber 1448 × 1086, termasuk perbesaran pada varian terbesar. Peta medan ilustratif dibuat lokal dengan `node scripts/genesis-map.mjs` dan ditampilkan bersama SVG. Jangan menganggap bentuk geografis atau posisi titik sebagai pengukuran mesin.

## Ravenfield Chat Reborn

Gunakan handoff lokal mod workshop, docs/PORTFOLIO_CHAT_REBORN.md, dan [README distribusi](https://github.com/GavrilaM/ravenfield-bot-communication-mod) untuk mengecek v0.3. Repositori membagikan paket ChatReborn.rfc. Jangan menyebutnya repositori kode sumber. Periksa ulang URL unduhan dan cakupan versi sebelum rilis. Simpan eksperimen lokal di bagian terpisah sampai dirilis.

Sampul dan tiga gambar WebP di src/assets/work/ravenfield adalah ilustrasi editorial yang dibuat dengan ImageGen untuk studi kasus ini. Nama dan percakapan di src/data/ravenfield.ts adalah contoh, tanpa tangkapan gameplay atau log sesi pemain. Kontrol pada Ravenfield.astro mengganti kondisi dan hasil secara statis. Mod tidak dijalankan di situs. Uji tombol panah, sentuhan dan skenario saat JavaScript dimatikan setelah mengubah aturan.

## Genesis · eksperimen ingatan di Playground

Buka [Stay or move?](http://127.0.0.1:4321/playground/#migration), pilih **Try a drought**, lalu bandingkan **8 mo**, **4 mo** dan **2 mo**. Bulan keempat menunjukkan perbedaan pertama. Bulan keenam memisahkan ingatan empat bulan dari delapan bulan. Reset kembali ke bulan kedua dengan jatah 50%, 50%, 100% dan kapasitas delapan pengamatan.

- Gunakan kode sumber Genesis pada commit yang dirujuk di bagian Genesis di atas. Skrip opsional scripts/genesis-policy.cs memanggil Genesis.Core.MindPolicy.Advance dengan CognitionMode.Decide, survival-v1 dan satu jalur legal ke lembah sebelah berbiaya 1. Setiap keputusan pindah langsung diterapkan setelah P1 makan di wilayah asal. Penduduk lain tetap 19 di A. Satu pengamatan per bulan, termasuk bulan berjalan.
- Tiga pasokan sintetis adalah persentase jatah penuh untuk A bulan 1, A bulan 2 sampai 8, dan B semua bulan. P1 tidak bisa melihat pasokan tujuan. P1 mempertimbangkan pindah setelah dua bulan berturut-turut di tempat yang sama dengan jatah di bawah 80%. P1 menghindari lembah yang masih diingat kekurangan makanan. Jika pengamatan itu sudah keluar dari ingatan, tujuan dianggap baru.
- Generator mengecek 5³ × 3 = 375 kombinasi dengan 0, 50, 79, 80 dan 100 persen serta 3 kapasitas. Hasil disimpan di 24 kelompok, satu urutan per kombinasi kapasitas dan tiga tanda ambang. Contoh 2-001 berarti kapasitas dua, kedua jatah A di bawah 80%, jatah B setidaknya 80%. Jika dua hasil dalam kelompok yang sama berbeda, generator berhenti. Saat aturan atau jumlah jalur berubah, periksa ulang pengelompokan ini.
- src/lib/migration.ts memilih urutan lokal dan menghitung tampilan bulan per bulan. Tidak ada server, API atau eksekusi C# di browser. Model ini mengisolasi keputusan, tanpa kelahiran, kematian, ekonomi pangan atau perubahan iklim. Preset kekeringan berarti jatah tetap 50% di dua lembah. Eksperimen ini terpisah dari rekaman tiga bulan dan studi 30 tahun di halaman Genesis.

Reproduksi opsional dengan SDK .NET 10.0.101 dari root situs. Gunakan salinan kode di .local/genesis-src. Build Astro sehari-hari hanya membutuhkan JSON yang sudah disimpan.

```powershell
$env:DOTNET_CLI_TELEMETRY_OPTOUT='1'
dotnet run --file scripts/genesis-policy.cs -- .local/genesis-policy-check.json
Compare-Object (Get-Content src/data/genesis-policy.json) (Get-Content .local/genesis-policy-check.json)
```

Sesudah npm run build:preview, jalankan node scripts/verify-migration.mjs untuk mencocokkan 192 keadaan di browser terhadap seluruh urutan di tabel pada batas 79/80%. Uji ini tidak membutuhkan .NET.
