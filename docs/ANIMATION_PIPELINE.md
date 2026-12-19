# Blocky Shorts · studi kasus produksi animasi

[Halaman](http://127.0.0.1:4321/work/blocky-shorts/) · [Suara](http://127.0.0.1:4321/work/blocky-shorts/#voice) · [EP03](http://127.0.0.1:4321/work/blocky-shorts/#episode) · [Kostum](http://127.0.0.1:4321/work/blocky-shorts/#assets) · [2D dalam 3D](http://127.0.0.1:4321/work/blocky-shorts/#hybrid)

## Pesan utama untuk perekrut

Tunjukkan keputusan apa yang bisa direvisi secara terpisah, bagian yang dipakai ulang dan kapan perubahan menjalar ke shot lain. Pertahankan bukti yang bisa diperiksa melalui suara, frame dan kode. Durasi pengerjaan dan rasio penghematan waktu belum diukur.

## Materi lokal

- Sumber seri di proyek shorts, `episodes/pov_guling_waifu/ep03`. Master `final/GULING_WAIFU_EP03_STARBOY_MODAL_46_RIBU_1080x1920.mp4` disalin utuh ke `src/assets/work/blocky-shorts/ep03.mp4`. H.264 dan AAC, 29.450.093 byte, 1080 × 1920, 2.354 frame pada 24 fps. Pertahankan suara, teks layar dan akhir asli. Gunakan preload none.
- Cuplikan pembuka memakai `episodes/plotverse_isekai/review/EP01_MOTION_REVIEW_360.mp4` dari 24,56 hingga sebelum 52,04 detik. Video studi penggemar Naruto 360 × 640 dengan 687 frame pada 25 fps. Di detik 21,28 klip, ujung pensil mengikuti lintasan yang juga menentukan kemunculan segmen goresan. Mulai 25,04 detik, panel Source, Sasuke dan Eli menunjukkan giliran menulis. Goresan kedua dimulai pada 50,44, 50,66 dan 50,88 detik di sumber. Lihat fungsi pencilInsert dan relayProgress di `motion/props.js`. Penanda teknik mengikuti `motion/world.js`. Aset, kostum dan set dijelaskan di `ASSET_CREDITS.md`. Frame 33,00 detik untuk poster dan 32,64 detik untuk sampul.
- Eksperimen karakter 2D di ruang 3D memakai `phase3/renders/Phase3_MotionProof.mp4` dari proyek animasi terpisah. Tes bisu berdurasi 5,5 detik pada 30 fps. Pembuka pena 10 detik, film telur dan kedua rekaman lamanya tidak dipakai. Aset lama tetap tersimpan secara lokal dan dikecualikan dari build.

## Peta produksi dan verifikasi seri

Peta di [#pipeline](http://127.0.0.1:4321/work/blocky-shorts/#pipeline) mengadaptasi PORTOFOLIO.md dan MINDMAP_PRODUKSI.png (2400 × 1350) dari studio shorts. ProductionMap.astro memuat enam langkah berurutan dalam bahasa Inggris. Dimas dan tiga frame pintu kafe berasal dari review/stills EP03. Poster diambil pada 55,2 detik. Master video tidak diubah.

Tiga master seri berdurasi 86,000 + 118,625 + 98,083 detik pada 24 fps menurut ffprobe. Pembulatan total 302,708 detik menjadi 5 menit 03 detik. SHA-256 runtime/blocky_r6.glb pada ketiga episode identik, 705B02B2133B59586993CFE11799DED26FC948641CB25AA156667B512E20ACA6. Periksa ulang bila master atau rig berubah.

## Bukti proses EP03

| Tahap | Keputusan | Bukti dalam proyek produksi |
|---|---|---|
| Naskah | Pisahkan kalimat narator dari arah kamera, tujuan gestur, properti dan catatan bunyi. Gunakan panduan lokal studio-story-engine untuk motivasi dan ritme, studio-animation-engine untuk kontak, siluet dan review. | references/script_produksi_roblox_*.md dan .agents/skills proyek shorts |
| Suara | Ambil 5,50 detik pertama dari rekaman mentah dan 5,06 detik dari mix video final untuk membandingkan satu kalimat. Pertahankan rekaman sumber. Handoff episode menyebut Dewi. PORTOFOLIO.md mengonfirmasi ElevenLabs, model spesifik belum terverifikasi. | ../GULING_WAIFU_EP03_VO_V4_RAW.mp3, ../GULING_WAIFU_EP03_VO_V4_MASTER.wav, review/EP03_APPROVAL_HANDOFF.md |
| Waktu | Brief awal 106 detik. Master 48 kHz sepanjang 4.706.969 sampel atau 98,061854 detik. Pembulatan ke atas pada 24 fps menghasilkan 2.354 frame. Cocokkan kata dengan naskah sebelum menetapkan caption. | .sample-cache/vo-words.json, captions.json, film-timing.js |
| Adegan | Remotion menentukan waktu dari nomor frame. shotAt(t) mencari cut terakhir sebelum atau pada waktu tersebut. Kamera dan pose memakai waktu lokal shot. Caption memakai waktu global. Simpan adegan Three.js per ID dan perbarui tekstur Canvas layar HP. | film-entry.jsx, phone-stage.js, film-rooms.js, film-cafe.js |
| Aset | Gunakan rig GLB, kamar dan modul kostum episode terdahulu. Foto INFILESS 23 menjadi acuan bentuk kerah, badan, lengan dan sablon. Bidang grafis terpisah mengikuti torso dan kedua lengan. Model yang sama bisa dilihat terpisah atau dikenakan. | references/kaos-infiless-producer-reference.png, runtime/blocky_r6.glb, look.js, film-rooms.js, ../ep02/assets.js |
| Iterasi | Periksa still sebelum render, ulang rentang tertentu dengan mode patch, atau lanjutkan frame yang hilang dengan EP03_RESUME. File sementara diganti nama setelah ditulis. Render gagal bila urutan belum lengkap. | render-film.cjs, .sample-cache/master/frames |
| Audio | Mixer Python menurunkan musik saat ada narasi. Suara, musik dan efek tersedia terpisah. Periksa musik yang berhenti menjelang dialog sekitar detik 62. | audition.py, .sample-cache/master, final/EP03_AUDIO_CREDITS.json |

### Contoh revisi terisolasi

Jika kamera detail kerah berubah, rentang yang terdampak dimulai di 29,88 detik dan berakhir sebelum 31,74 detik. Indeks mulai dari nol. Awal dibulatkan ke atas ke frame 718 dan batas berikutnya ke 762. Render ulang frame 718–761 sebanyak 44 frame bila bagian lain tidak berubah. Ini contoh berdasarkan tabel cut, bukan catatan revisi yang pernah dilakukan. Perubahan sablon memerlukan semua shot yang memakai kaus tersebut. Perubahan durasi narasi dapat menggeser cut berikutnya. Setelah patch, video tetap perlu dienkode.

### Kontak 2D dalam 3D

Di `phase2/src/phase3/buttonMotion.ts`, capAt menghitung posisi permukaan tombol. pressingCenter menguranginya dengan radius tangan dalam satuan dunia, lalu memakai invers matriks worldToCard untuk memindahkan titik kontak ke koordinat ilustrasi. Penekanan frame 43–55, pegas kembali pada 81–88. ButtonProof.tsx merakit lapisan karakter dan set React Three Fiber.

## Penggantian dan izin

Sumber publikasi lokal ada di `src/content/projects/blocky-shorts.md` dan `src/components/Shorts.astro`. WebVTT Indonesia mengikuti caption episode. Terjemahan Inggris disiapkan untuk portfolio. Periksa ulang bahasa, timestamp, kredit dan batas shot bila master berubah. Pertahankan atribusi theplax dan ispeakwaves beserta tautan CC BY 4.0 di halaman. Verifikasi izin foto produk, materi penggemar, suara dan musik sebelum publikasi. Tidak ada pemanggilan API suara atau rendering Three.js saat pengunjung membuka halaman.
