# Handoff PT2 · Pendalaman Genesis Playground

**Posisi saat berhenti: 18 Desember 2026**  
Workspace: `C:\Users\Gavri\Downloads\01APorto`

## Tujuan perubahan

Memperdalam eksperimen Genesis di Playground setelah masukan Gavrila bahwa versi sebelumnya terasa terlalu sederhana. Perubahan mengembangkan skenario migrasi dari dua bulan menjadi perjalanan delapan bulan, dengan perhatian utama pada dampak ingatan terhadap keputusan P1.

Pratinjau lokal: [Playground · Genesis](http://127.0.0.1:4321/playground/#migration)  
Catatan teknis: [Content guide · eksperimen ingatan](docs/CONTENT_GUIDE.md#genesis--eksperimen-ingatan-di-playground)

## Cara mencoba

1. Buka **Try a drought** untuk mengatur jatah 50% di kedua lembah.
2. Pilih ingatan **8 mo**, **4 mo**, atau **2 mo**.
3. Bandingkan jalur delapan bulan di garis waktu. Pilih bulan keempat atau keenam untuk membaca alasan P1 bertahan atau berpindah.
4. Ubah jatah A bulan pertama, A bulan 2–8, atau B. Tombol **Reset** memulihkan skenario awal.

Dalam skenario kekeringan yang sama, P1 menyeberang sekali dengan ingatan delapan bulan, dua kali dengan empat bulan, dan empat kali dengan dua bulan. Ketika kekurangan makanan di lembah sebelumnya sudah keluar dari ingatan, model memperlakukannya sebagai wilayah yang belum dikenal. Jumlah penduduk mengikuti posisi P1 di peta.

## Asal dan batas model

Urutan keputusan dihasilkan dengan memanggil `MindPolicy.Advance` dari kode C# Genesis pada commit `79f439004fddf9311003b177a24488b091630e7e`. Lokasi kode sumber yang tersedia di mesin ini adalah `.local/genesis-src`. Skrip generator opsional berada di [scripts/genesis-policy.cs](scripts/genesis-policy.cs). Hasil yang telah dihasilkan untuk situs tersimpan di [src/data/genesis-policy.json](src/data/genesis-policy.json), kemudian dibaca melalui [src/lib/migration.ts](src/lib/migration.ts).

Generator memeriksa 375 kombinasi nilai jatah dan kapasitas ingatan, lalu menggabungkan kombinasi yang menghasilkan urutan sama menjadi 24 rekaman. Berkas hasil menyimpan urutan keputusan C# agar situs tetap ringan. Tidak ada engine simulasi atau backend yang dijalankan oleh browser.

Eksperimen ini memodelkan satu P1 dengan satu pintu keluar legal. Keputusan pindah langsung berlaku untuk bulan selanjutnya. Pasokan jatah ditentukan oleh pengunjung dan model tidak menghitung kelahiran, kematian, cuaca, ekonomi pangan, atau keputusan penduduk lain. Ini prototipe sebab-akibat interaktif. Ia bukan simulasi populasi penuh dan bukan rekaman delapan bulan dari engine dunia. Studi Genesis tiga bulan dan eksperimen 30 tahun di halaman studi kasus tetap berdiri terpisah.

Untuk mengulang generator dengan .NET SDK 10.0.101 setelah membuat ulang lingkungan lokal, lihat langkah reproduksi di [Content guide](docs/CONTENT_GUIDE.md#genesis--eksperimen-ingatan-di-playground). Build situs menggunakan JSON yang sudah dihasilkan. Perbandingan dengan C# terakhir menghasilkan berkas identik.

## File yang berubah atau ditambahkan

- `src/components/MigrationLab.astro` — kontrol jatah, pilihan ingatan, preset kekeringan, garis waktu, jumlah perjalanan, alasan keputusan, dan peta.
- `src/lib/migration.ts` — mengambil urutan dari hasil kebijakan dan menjelaskan setiap langkah.
- `src/data/genesis-policy.json` — tabel hasil kebijakan C#.
- `scripts/genesis-policy.cs` — generator tabel dari implementasi `MindPolicy.Advance`.
- `scripts/verify-migration.mjs` — membandingkan semua 192 keadaan bulanan UI di batas 79% dan 80%.
- `scripts/qa.mjs` — pengujian interaksi, jalur migrasi, reset, jumlah populasi, tampilan dan keadaan tanpa JavaScript.
- `docs/CONTENT_GUIDE.md`, `docs/DECISIONS.md`, `docs/PROGRESS.md`, dan `HANDOFF.md` — batas model, alasan keputusan, status dan konteks sesi.
- `docs/INTEGRATED.html` — tautan ke eksperimen dan tangkapan skenario berbeda.

Lihat juga `docs/integrated/migration-drought-1366.webp`, `migration-drought-390.webp`, `migration-loop-1366.webp`, dan `migration-loop-390.webp` untuk tangkapan dari dua kondisi memori.

## Pengujian yang sudah tercatat

- `npm run check` selesai tanpa galat atau peringatan setelah perubahan aksesibilitas.
- `npm run build` dan release guard selesai. Rilis statis menghasilkan tujuh halaman dan pemeriksaan 81 berkas.
- `npm run build:preview` selesai dengan 12 halaman pratinjau.
- `npm run qa` sempat gagal pada putaran pertama dengan 37 pemeriksaan, termasuk nama tombol garis waktu yang tidak cocok dengan teks terlihat dan geometri teks pembaca layar. Perbaikan dilakukan. Log pengulangan berakhir dengan **All checks passed**.
- `node scripts/verify-migration.mjs` melaporkan **All 192 monthly browser states match policy samples at 79% and 80%**.
- Pemeriksaan visual interaksi melaporkan enam ukuran layar berhasil, yaitu 360, 390, 768, 1366, 1920, dan 2560 piksel.
- Pemeriksaan Axe lokal khusus Playground pada 360 dan 1366 piksel melaporkan nol pelanggaran.

Ada respons video 404 dan timeout pemutar Shorts pada log QA sementara ketika beberapa build pratinjau berlangsung berdekatan. Pengulangan QA berikutnya mencatat lulus. Jika meneruskan QA penuh, jalankan build, capture dan QA secara berurutan dan tinjau hasil terbaru di `docs/integrated/checks.json` serta `.local/profile/fix-recall-qa.log`.

## Langkah aman untuk sesi berikutnya

1. Baca `AGENTS.md`, `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/SKILLS_REGISTRY.md`, dan bagian eksperimen Genesis di `docs/CONTENT_GUIDE.md`.
2. Periksa isi file ini bersama file yang disebutkan di atas dan kondisi workspace sebelum mengubah apa pun. Jangan hapus scratch, hasil build, log, atau file lokal.
3. Tinjau interaksi langsung di `http://127.0.0.1:4321/playground/#migration`, terutama kapan ingatan pendek melupakan kekurangan pangan lembah sebelumnya.
4. Bila melanjutkan perubahan, jalankan `npm run check`, `npm run build`, `npm run build:preview`, lalu `npm run qa` secara berurutan, kemudian periksa ulang tangkapan keenam ukuran.

Pekerjaan dihentikan atas permintaan pemilik setelah handoff ini. File maupun hasil lokal tidak dihapus.
