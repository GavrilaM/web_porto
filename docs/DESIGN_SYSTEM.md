# Gavrila · sistem terintegrasi
- **Profil** Peran Software Developer di atas judul sapaan dan nama depan di beranda. Halaman Profile memakai hero terpusat dengan judul lebih kecil dan potret bundar maksimum 230 px; di layar sempit potret 108 px berada di atas teks rata tengah. Isinya ringkasan, pengalaman, Selected projects, pendidikan, Toolkit, Key competencies dan Contact dengan email sebagai satu-satunya kontak, memakai garis pemisah yang sama. Bagian How I work memakai judul "Understand the problem. Explore the possibilities. Build with purpose." diikuti peta tujuh tahap dengan jalur balik, lalu empat panel catatan kerja (Research, System, Decisions, Testing). Kontrol radio ada di kiri, bukti dan batas klaim di kanan; hingga 800 px panel muncul di bawah daftar. Setiap panel menaut ke anchor studi kasus dan memakai label status (Verified, Model output, Implementation limits, Recording).
- **Identitas bersama** Kertas #f7f5ee, tinta #181914 dan matahari #f04b1d. Header dan footer memakai tanda matahari yang sama. DM Sans untuk teks, IBM Plex Mono untuk keterangan, Instrument Serif untuk narasi. Navigasi dan fokus konsisten meski latar berganti gelap.
- **Beranda A** Ilustrasi Genesis dan titik di judul bertemu lagi dalam sketsa prosedural About. Redraw membuat 12 variasi garis tanpa gerak otomatis. Tiga karya sejajar di tablet dan desktop, satu kolom di ponsel. Merek mengarah ke beranda di semua lebar.
- **Arsip C** Judul Instrument Serif dengan aksen miring dan jumlah proyek terpisah dari demo. Baris aktif jingga, mode aktif hitam. Pratinjau mengikuti hover dan fokus, thumbnail menemani setiap judul di ponsel. Mode grid tersedia untuk pemindaian visual.
- **Playground B** Ditutup sementara 18 Desember 2026: tidak ada tautan atau rute di pratinjau. Kode disimpan untuk dibuka kembali. Bidang gelap #0b0c10 dan aksen lebih terang. Stay or move? memadukan kontrol jatah dan peta dua wilayah. Pertahankan status dalam teks dan penanda peta saat gerakan dikurangi. Tiga studi bentuk mengikuti di bawah. Judul Instrument Serif dan titik jingga mengikuti beranda. Pilih lewat gambar, panah atau usap. Setelah Try in 3D, geser objek untuk memutar atau gunakan slider, kemudian Reset form. Gambar WebP dan keterangan menjadi alternatif ringan.
- **Detail** Judul editorial dan artikel satu kolom. Tautan kembali mengikuti asal bila tersedia. Kontak, resume dan profil sosial menunggu data nyata.

## Riwayat eksplorasi awal


Folio adalah label demo. Mark geometris berubah mengikuti rancangan, bukan logo yang sudah disetujui. Seluruh halaman memakai font Latin WOFF2 lokal dari Fontsource dengan font-display swap, lebar tepi cair, fokus terlihat, indeks dua digit dan urutan dokumen yang bisa diikuti tanpa animasi. Font berlisensi OFL 1.1, teks lisensi ada dalam paket npm. Rujuk [riset](DESIGN_RESEARCH.md) untuk sumber visual.

## A · Code & Form · editorial
- **Konsep** Sampul cetak dengan matahari vermilion dan lanskap tinta. Referensi Maggie Appleton, Lee Robinson dan Lynn Fisher. Instrument Serif tegak dan miring untuk judul, DM Sans untuk narasi, IBM Plex Mono untuk folio. Kertas #f7f5ee, tinta #181914, vermilion #ed461d sebagai aksen.
- **Susunan** Masthead, Work dan About, headline kiri, ilustrasi menyatu dari kanan. Tautan Selected work menuju indeks gambar. Nomor, kategori dan judul mengarah ke artikel bersama. Pada ponsel, ilustrasi mengikuti pengantar, karya satu kolom.
- **Interaksi** Panah mengganti pelat cetak terpilih dan label gambar. Tanpa autoplay. Zoom kecil di gambar tautan dan umpan balik tombol. Tanpa JS, gambar utama dan tautan semua proyek tetap berfungsi.
- **Biaya** Kompleksitas rendah. Tekstur lanskap menjadi beban utama pada desktop lebar. Kesan personal paling jelas, tetapi gambar hero berulang di indeks dan karya pertama memerlukan gulir. Uji kembali dengan nama terverifikasi dan foto asli sebelum memilih.

## B · Object Viewer · interaktif
- **Konsep** Karya sebagai objek utama di ruang pamer gelap. Rauno Freiberg dan David Fiz memberi rujukan skala, Jhey Tompkins memberi rujukan interaksi. DM Sans variabel dan Plex Mono. Latar #0b0c10, judul #f0f2f5, teks sekunder #bcc0cd, aksen #97baff.
- **Susunan** Baris navigasi dan disiplin, judul besar serta sinopsis di kiri, objek di kanan. Pilih melalui filmstrip, buka lewat View project. Di ponsel objek di atas judul dan tiga thumbnail. Tombol panah, keyboard kiri/kanan dan usap horizontal memilih karya.
- **Interaksi** Gerak singkat mengonfirmasi perubahan pilihan, kemiringan kecil merespons mouse. Tidak ada loop render atau WebGL. Reduced motion meniadakan gerak. Tanpa skrip, pilihan menjadi tautan langsung.
- **Biaya** Kompleksitas sedang. Bentuk tiga dimensi dihitung offline. Karya paling menonjol, tetapi pengunjung perlu membedakan memilih preview dan membuka detail, serta menunggu gambar saat pertama beralih. Ketergantungan pada mutu sampul tinggi.

## C · Work Index · arsip eksperimental
- **Konsep** Indeks Swiss yang meminjam label katalog, nomor dan bidang tinta neon. Referensi Jakub Krehel, Paco Coursey, Siteinspire. Space Grotesk dan Plex Mono. Kertas #f1f2ed, hitam #151713, sorotan #c1fc49.
- **Susunan** Header kontras, judul kapital, filter kategori dan dua mode tampilan. Baris kiri memperlihatkan judul, kategori dan tahun. Preview kanan mengikuti sorotan. Di ponsel gambar masuk ke baris dan kolom tahun disederhanakan. About tetap tersedia.
- **Interaksi** Hover atau fokus menukar preview. Klik langsung ke detail. Mode grid untuk evaluasi gambar. Tanpa JS daftar menjadi jalur utama. Transisi warna singkat dan tanpa animasi bergulir.
- **Biaya** Kompleksitas sedang, tanpa framework klien. Paling cepat untuk membandingkan banyak jenis karya. Kepribadian lebih sedikit dan metadata perlu konsisten. Dua representasi gambar memerlukan perhatian saat arsip besar.

## Penilaian
|Aspek|A|B|C|
|---|---|---|---|
|Ciri visual|Tipografi dan ilustrasi menyatu|Siluet dan warna mencolok|Indeks tegas, lebih fungsional|
|Keunikan|Motif gambar berbasis algoritma|Efek ruang dan kontrol langsung|Metafora katalog|
|Akses karya|Gulir atau CTA|Pilih, lalu buka|Satu tautan per baris|
|Performa|Beban tekstur tertinggi|Tanpa render 3D langsung|LCP lab terendah|
|Perawatan|Paling sedikit state|Kontrol dan format gambar|Filter dan dua layout|

**Rekomendasi sementara A.** Pertimbangkan indeks C sebagai halaman Work saat proyek bertambah. Simpan pendekatan B untuk eksperimen visual yang membutuhkannya. Belum ada persetujuan arah final.
