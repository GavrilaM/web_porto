# Gavrila · Software Developer · Simulations & Systems

[Mulai sesi Codex berikutnya dari HANDOFF.md](HANDOFF.md)

[Selected work](http://127.0.0.1:4321/#work) dibuka oleh Genesis, diikuti GardaMBG, Ravenfield Chat Reborn, Claudia dan Blocky Shorts. [How I work](http://127.0.0.1:4321/#about) menjelaskan proses kerja tujuh tahap dan empat catatan kerja.

[GardaMBG](http://127.0.0.1:4321/work/gardambg/). Data dan screenshot tersimpan lokal. Untuk membaca studi kasus atau mencoba perbandingan harga tidak diperlukan server GardaMBG.

[Genesis](http://127.0.0.1:4321/work/genesis/) menampilkan [The first crossing](http://127.0.0.1:4321/work/genesis/#replay), rekaman dua eksperimen C# selama tiga bulan. Situs dapat dibangun dan diakses tanpa menginstal .NET. Lihat [asal data dan ilustrasi](docs/CONTENT_GUIDE.md#genesis).

[Claudia](http://127.0.0.1:4321/work/claudia/) memasangkan empat tangkapan gameplay dengan [demo kepribadian](http://127.0.0.1:4321/work/claudia/#voices) yang memakai dialog contoh dan lima avatar dari mod. Demo dapat dicoba tanpa RimWorld atau kunci API. Lihat [asal aset](docs/CONTENT_GUIDE.md#claudia).

[Blocky Shorts](http://127.0.0.1:4321/work/blocky-shorts/) membahas sinkronisasi narasi, render sebagian, penggunaan ulang rig dan integrasi produk dari foto. Ada studi gerak Naruto, video utuh POV Guling Waifu EP03 dan uji kontak karakter 2D di ruang 3D. Baca [bukti implementasi](docs/ANIMATION_PIPELINE.md).

[Ravenfield Chat Reborn](http://127.0.0.1:4321/work/ravenfield/#lobby) menampilkan tiga ilustrasi interaktif berdasarkan aturan mod v0.3. Coba hapus ingatan rival atau putus pandangan ke tank. [Peta produksi animasi](http://127.0.0.1:4321/work/blocky-shorts/#pipeline) memperlihatkan enam tahap dan revisi adegan kafe.

[Buka galeri luring](docs/INTEGRATED.html) atau lihat [studi awal](docs/COMPARE.html).

Dari root proyek di PowerShell jalankan `npm.cmd ci` untuk checkout baru, lalu `npm.cmd run dev`. Buka http://127.0.0.1:4321/ untuk beranda A, kemudian `/archive/` untuk indeks C dan `/playground/` untuk eksperimen B. Gunakan Node 24 di CI. Windows x64 juga mendapat runtime lokal dari npm.

- `npm run check` memeriksa skill dan tipe.
- `npm run build` membuat dist statis tanpa demo. `npm run preview` untuk memeriksanya.
- `npm run build:preview` menghasilkan .preview lokal. `npm run qa` memeriksanya di Chrome.
- `npm run fixtures` menguji variasi jumlah karya. `npm run lab` mengukur build pratinjau dengan Lighthouse mobile. `npm run capture` memperbarui tangkapan layar awal desktop dan ponsel.
- Mulai dari [status](docs/PROGRESS.md), [brief](docs/PROJECT_BRIEF.md), [riset](docs/DESIGN_RESEARCH.md), [sistem](docs/DESIGN_SYSTEM.md), [arsitektur](docs/ARCHITECTURE.md), [konten](docs/CONTENT_GUIDE.md), [keputusan](docs/DECISIONS.md), [skill](docs/SKILLS_REGISTRY.md) dan [QA](docs/QA_REPORT.md).

Beranda, [Archive](http://127.0.0.1:4321/archive/) sebagai indeks karya, dan [profil](http://127.0.0.1:4321/profile/) tersedia di kedua build. Pembuka memakai ilustrasi Genesis. Playground dan contoh hanya di pratinjau. Gunakan nama Gavrila saja dan jangan sertakan nomor telepon.
