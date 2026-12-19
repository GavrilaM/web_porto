# Keputusan

## 19 Desember 2026 · Domain Vercel aktif dan tautan GardaMBG
- Domain produksi aktual adalah `https://webporto-alpha-six.vercel.app`, menggantikan `https://webporto-ashy.vercel.app` yang sudah 404. Nilai `site` di `astro.config.mjs`, fallback di `Shell.astro` dan `sitemap.xml.ts`, `public/robots.txt`, serta `origin` di `scripts/guard.mjs` disamakan ke domain aktif.
- Tautan repositori GardaMBG (`GustiMbotenSare/gusti_mboten_sare/tree/overhaul-r2`) mengembalikan 404 sehingga dihapus dari `gardambg.md` bersama field `branch`. Halaman tetap merujuk ke komit repositori secara tekstual di artikel.

## 19 Desember 2026 · Archive menjadi indeks karya di rilis
- Halaman `/archive/` (Work index) kini dibuat oleh `src/pages/archive.astro` untuk build rilis maupun pratinjau. `astro.preview.mjs` tidak lagi menyuntikkan rute sendiri; pengalihan `/c` tetap khusus pratinjau.
- Navigasi utama selalu memuat Archive dan beranda menautkan "Full archive" di kedua build. Selected work di beranda memakai hingga lima karya unggulan yang sama di kedua build, sedangkan Archive memuat keenam proyek asli non-draf: Genesis, GardaMBG, Ravenfield Chat Reborn, Project Pitch-Armor, Claudia, dan Blocky Shorts.
- Sitemap menyertakan `/archive/` dan `/work/stadium-defense-gdd/`. Guard rilis mewajibkan `dist/archive/index.html` berisi enam entri proyek, memeriksa canonical serta `og:url`, dan tetap menolak demo serta rute pratinjau lain.
- Baris daftar Archive memakai `column-gap` agar judul panjang tidak menempel ke kolom kategori pada lebar 768-900 px. Frontmatter GDD tidak lagi memuat tautan repositori.

## 19 Desember 2026 · Metadata produksi sementara
- Untuk sementara situs memakai domain Vercel `https://webporto-ashy.vercel.app` sebagai alamat produksi di `astro.config.mjs` (`site`). Saat domain kustom dipasang, ganti nilai ini; sitemap, robots, canonical, `og:url`, dan `og:image` akan mengikuti.
- Canonical, `og:url`, dan `og:image` hanya ditulis di build rilis. Halaman 404 tidak diberi canonical atau `og:url`. Pratinjau tetap `noindex,nofollow` dan tidak diberi tag itu. `robots.txt` diletakkan di `public/`, yang tidak dipakai pratinjau.
- `og-image.png` (1.200 × 630) dibuat ulang dengan `node scripts/og.mjs` memakai Playwright dan font lokal yang sama dengan situs, lalu dioptimalkan dengan sharp, agar gambar pratinjau tetap sejalan dengan identitas.
- Sitemap dibuat oleh endpoint statis `src/pages/sitemap.xml.ts` dari beranda, Profile, dan proyek asli non-draf, sehingga tidak perlu diperbarui manual saat proyek bertambah. Guard rilis memeriksa sitemap, robots, `og:image`, canonical, dan `og:url` agar tidak tertinggal.

## 19 Desember 2026 · Tanpa em dash
- Pemilik melarang em dash di situs. Pemisah judul tab, `og:title`, role, `focus`, deskripsi Profile, tautan GitHub dan badge Live kembali memakai titik tengah. Prosa artikel GardaMBG dan aria-label video memakai titik dua atau tanda kurung. En dash pada rentang angka dan tahun tetap dipakai karena bukan em dash.
- Guard rilis menolak karakter em dash dan entitas HTML-nya di berkas HTML, CSS, JS dan JSON, agar tidak muncul lagi tanpa sengaja.

## 19 Desember 2026 · Poles akhir sebelum rilis
- Meta robots dibuat bersyarat di `src/components/Shell.astro`: rilis memakai `index,follow`, pratinjau tetap `noindex,nofollow`. Guard rilis menolak halaman yang masih memuat `noindex`. Tambah `theme-color` dan meta Open Graph dasar tanpa `og:url`, karena domain produksi belum ada.
- Pemisah titik tengah pada judul tab, role, tag dan tautan GitHub diganti em dash atau garis miring. Halaman 404 memakai huruf display dengan titik aksen dan panah SVG agar sama dengan halaman lain.
- Mikro-interaksi kecil: panah tombol Selected work turun saat hover, panah catatan kerja bergeser masuk saat dipilih, label catatan kerja menyorot lembut saat hover (aksen hanya untuk yang terpilih), panel catatan muncul dengan animasi pendek, dan tombol List/Grid Archive bertransisi warna. Semua dimatikan oleh aturan reduced-motion yang sudah ada.
- Panduan anti-slop dipakai sebagai daftar periksa. Latar krem, Instrument Serif, label eyebrow, kata miring beraksen dan panah adalah identitas situs, jadi dipertahankan, bukan dihapus.

## 19 Desember 2026 · Tata letak How I work, Archive, logo
- How I work memakai dua kolom sejajar untuk judul dan pengantar, grid proses empat kolom, dan daftar proses satu kolom bertingkat nomor di ponsel. Panel catatan kerja diberi bingkai dan latar kertas lebih terang.
- Archive menyaring entri demo di `src/views/c.astro`, jadi hanya lima proyek asli yang tampil. Berkas demo di `src/demo/projects` tidak dihapus; halamannya masih dibuat di pratinjau.
- Logo baru adalah monogram G dengan titik matahari di kanan atas, dipakai di kepala halaman, footer dan favicon.

## 19 Desember 2026 · How I work
- Ganti "How I plan" menjadi "How I work" sesuai `docs/HOW_I_WORK_REVISED.md`: positioning, proses tujuh tahap dengan jalur balik, lalu empat panel catatan kerja. Pilihan radio tetap dipakai agar konten terbaca tanpa JavaScript.
- Pakai hanya bukti proyek yang tercatat. Angka diberi label (Verified, Model output, Implementation limits, Recording) dan batas klaim. Tidak ada klaim penghematan waktu, dampak frame rate, pengujian pengguna atau kolaborasi.
- Panel Decisions memakai Genesis karena alternatifnya tercatat di artikel. Research memakai Ravenfield, System memakai GardaMBG dan Testing memakai tiga catatan singkat. Tiap panel menaut ke anchor studi kasusnya.

## 18 Desember 2026 · Playground ditutup sementara
- Tutup Playground untuk sementara: cabut tautan dari navigasi pratinjau, About dan halaman Phase Shift, lalu hentikan pembuatan rute `/playground/` dan pengalihan `/b` di `astro.preview.mjs`. Kode dan data eksperimen tidak dihapus agar bisa dibuka lagi.
- Hapus Playground dari daftar rute capture, lab dan QA. Pemeriksaan khusus Playground di QA dibiarkan tidak terpakai; aktifkan kembali bersama rute saat Playground dibuka.

## 18 Desember 2026 · Profil dari CV baru
- Ganti isi profil dengan CV terbaru pemilik. Coursework lama tidak ada di CV baru, jadi bagian itu dihapus dan diganti Selected projects serta Key competencies. Toolbar mengikuti lima kelompok keahlian di CV baru.
- Pemilik menyetujui email sebagai satu-satunya kontak pribadi. Tampilkan `gavrilamko@gmail.com` sebagai tautan mailto di bagian Contact halaman Profile. GitHub, nomor telepon, nama lengkap dan berkas CV tetap tidak ditampilkan. QA sekarang mewajibkan tautan email di Profile dan memastikan beranda tidak memuat email.
- Perkecil judul dan potret Profile lalu pusatkan hero-nya. Di layar sempit potret berada di atas teks rata tengah. Judul besar di kiri dan potret di kanan membuat komposisi terasa berat di kiri.

## 18 Desember 2026 · Profile sebagai halaman terpisah
- Pindahkan potret dari hero beranda ke halaman /profile/ agar beranda tetap berfokus pada sapaan dan karya. Profile memakai gaya editorial yang sama dengan beranda dan tersedia di rilis maupun pratinjau.
- Isi profil berasal dari CV pemilik di folder Downloads. Hanya data yang aman untuk publik yang ditampilkan. Nama lengkap, nomor telepon, email, tautan kontak dan berkas CV tidak dimasukkan sampai pemilik menyetujui. Ejaan Python dibetulkan; isi lain mengikuti CV.
- Tambah /profile/ ke navigasi, daftar rute QA, capture dan lab. QA memeriksa bahwa halaman Profile tidak memuat nama lengkap, nomor telepon atau email.

## 18 Desember 2026 · Ingatan P1

- Perpanjang eksperimen Playground menjadi delapan bulan. Pertahankan dua jatah awal A dan tampilan bulan kedua agar perbandingan dengan rekaman C# tetap mudah. Pengaturan kedua berlaku juga untuk bulan 3–8 jika P1 berada di A. Tambahkan jatah B, ingatan 2/4/8 pengamatan, pemilih bulan, jumlah penyeberangan, dan preset kelangkaan pangan.
- Skenario yang disorot mengubah ingatan saja di tengah kelangkaan yang sama. Pengunjung bisa menguji aturan sebab-akibat tanpa membaca tabel besar, menjalankan engine dunia, atau memasang .NET. Garis waktu dapat dipilih langsung dan tidak diputar otomatis.
- Ambil keputusan dari MindPolicy.Advance di kode C# sumber. Untuk satu pintu keluar, hanya sisi ambang jatah yang memengaruhi keputusan. Browser memilih urutan dari berkas kecil yang diuji saat dibuat. [Catatan reproduksi dan batasan](CONTENT_GUIDE.md#genesis--eksperimen-ingatan-di-playground). Keputusan ini memperbarui eksperimen dua bulan di bawah.

## 18 Desember 2026 · Profil visual dan eksperimen
- How I plan menampilkan satu keputusan pada satu waktu. Pilihan radio native menjaga akses keyboard dan berfungsi tanpa JavaScript. Diagram dan keterangan mengikuti pilihan, dengan tautan langsung ke bukti teknis.
- Playground menguji satu aturan lewat satu perubahan yang bisa diamati. Dahulukan perpindahan Genesis, kemudian studi bentuk. MigrationLab dan GenesisReplay menggunakan GenesisMap yang sama. Hanya halaman studi kasus yang membaca rekaman mesin C#. Playground menghitung contoh dua bulan di browser dengan satu jalan keluar, hanya P1 bisa berpindah. Ambang ketat kedua bulan di bawah 80%.
- Keluarkan eksperimen dari pratinjau hanya setelah konten demo dipisahkan. Pertahankan guard rilis.

## 18 Desember 2026 · Gavrila
- Gunakan nama depan saja, tanpa telepon. Pertahankan nama akun proyek di URL sumber dan atribusi lisensi. Jangan menyertakan CV atau kontak yang belum disetujui.
- Tampilkan perkenalan dan akses langsung ke karya di awal, lalu cara kerja di About setelah karya. Biografi panjang di pembuka akan mendorong bukti teknis keluar layar pertama. Ilustrasi Genesis dipilih untuk menyambungkan sosok, matahari dan gunung dengan sketsa About. Pemilik kemudian meminta potret di samping “Hi, I’m”. Pakai hanya potongan foto dari CV sebagai WebP lokal, dengan bingkai bulat dan dimensi eksplisit. CV lengkap serta gambar sumber tetap di luar situs.
- Pertahankan perbedaan fungsi A/C/B. Satukan tipografi judul, warna aksen, logo, dan navigasi. Preview dan rilis berbagi beranda. Arsip serta playground bergantung pada data demo sehingga hanya diaktifkan saat preview.
- Tautan terkait dikurasi di Markdown. Contohnya, memori perjalanan di Genesis terhubung ke ingatan rival di Ravenfield. Pemilik memilih Software Developer dengan fokus simulasi, sistem dan perencanaan fondasi. Urutan aktif Genesis, GardaMBG, Ravenfield Chat Reborn, Claudia dan Blocky Shorts. Bagian How I plan memakai tiga keputusan teruji sebagai bukti perencanaan. Gunakan bidang planning dalam data proyek dan jangan tulis jabatan planner yang belum dikonfirmasi.

## Genesis · dari individu ke populasi
- Pertahankan ilustrasi dan demo pertama. Tampilkan dua rata-rata populasi akhir dengan skala bersama dari nol. Gunakan tabel yang bisa dibuka untuk delapan seed. Berkas yang tersedia hanya berisi agregat akhir, sehingga tidak mendukung grafik lintasan tahunan.
- Gunakan SVG sumber agar peta arsitektur dapat diperbesar. Ringkas pengujian reproduksibilitas, waktu median dan beban histori di halaman. Pisahkan potensi penggunaan untuk desain game dari hasil simulasi fiktif. ZIP tetap di workspace sumber.

## Claudia · sampul mod
- Pemilik memilih tampilan Workshop dengan latar planet dan tiga pawn. Headset dan gelembung percakapan menandai Claudia sebagai pendamping. Potret asli tetap ada di demo. Gunakan contain untuk menampilkan tipografi lengkap di carousel dan sisakan ruang tombol di bawah gambar. Hindari pemotongan otomatis pada sampul bertulisan.

## Ravenfield dan produksi animasi
- Pakai ilustrasi cetak terbatas warna untuk memperlihatkan momen permainan. Tampilkan syarat pengiriman pesan dengan kontrol HTML dan CSS. Tandai sebagai ilustrasi konseptual dan contoh percakapan. Pisahkan eksperimen lokal dari rilis v0.3.
- Tempatkan kelima karya asli di beranda. Pada layar besar, susun tiga kartu dan sepasang kartu lebar. Sesuaikan sizes dengan batas lebar kolom untuk menjaga anggaran transfer.
- Adaptasi diagram menjadi enam tahap HTML berbahasa Inggris dengan urutan baca yang sama pada layar kecil. Gunakan frame ulasan kafe sebagai contoh keputusan spasial, serta durasi master dan identitas rig sebagai bukti penggunaan ulang. Pertahankan film asli.


## Blocky Shorts · proses produksi untuk perekrut
- Pertahankan sampul Plotverse dan lanjutkan cuplikan hingga sebelum soal berikutnya. Jaga kecepatan asli, transisi kamera, dan audio hingga narasi menulis selesai. Gunakan tombol untuk menunjukkan teknik rig, kamera dan penanganan properti. Hindari sinopsis di pembuka.
- Episode penuh POV Guling Waifu EP03 menjadi acuan implementasi. Tunjukkan batas revisi lewat hitungan frame, pemakaian ulang komponen dan perbandingan sumber suara dengan mix. Jelaskan pemakaian produk lewat narasi dan konstruksi kostum. Hindari klaim performa pemasaran atau penghematan waktu.
- Sebut teknik 2D dalam 3D. Sisakan tes kontak tanpa suara. Keluarkan sampel pena 10 detik karena kualitas suara, serta video dan audio episode lama dari hasil build.
- Film dimuat setelah interaksi. Gunakan kontrol native, WebVTT, dan satu pemutar aktif bila JavaScript tersedia. Pertahankan struktur navigasi dan ketiga studi kasus perangkat lunak.

## Riwayat pilihan yang digantikan
### Blocky Shorts · pembuka baru
- Gunakan adegan ujian Plotverse sebagai pembuka dan sampul sesuai preferensi pemilik. Pertahankan rangkaian dari kertas dilipat sampai keputusan pindah kursi. Tanpa narasi dari adegan lain, lelucon masih utuh.
- Tampilkan sebagai studi gerak penggemar. Sumber yang ditinjau adalah video 360 × 640. Pertahankan ukuran asli dan suara kerja. Tinjau izin materi penggemar, pengisi suara dan aset sebelum distribusi.
- Magical Eggs tetap film lengkap untuk penjelasan produksi dan perbandingan dua versi suara. Setiap daftar penanda mengendalikan filmnya sendiri.

### Blocky Shorts · alur animasi
- Pertahankan tiga studi kasus pertama dan tambah satu tempat untuk animasi. Urutkan karya asli sebelum contoh di pratinjau. Empat kolom pada layar lebar, dua pada tablet, satu pada ponsel. Terrain tetap gambar pembuka.
- Magical Eggs bisa ditonton sampai selesai dalam 39 detik dan memiliki naskah serta penanda suara yang dapat diverifikasi. Dua tes 2D dalam 3D mendemonstrasikan teknik yang berbeda dalam porsi singkat. Lihat [alasan kurasi](ANIMATION_PIPELINE.md).
- Tampilkan video vertikal utuh. Gunakan potongan gambar 4∶3 hanya untuk kartu dan detail adegan. Gunakan master tanpa promosi kanal dan campuran suara tanpa musik pihak ketiga. Pengguna menentukan kapan pemutaran dimulai. Putar satu media pada satu waktu jika JavaScript tersedia. Pertahankan kontrol bawaan, WebVTT dan transkrip pembuka.
- Galeri menggunakan gambar lokal. Pemutar hanya ada di halaman karya. Server pengujian mendukung MIME audio, video dan VTT serta permintaan byte parsial untuk mencari waktu di media.

## Claudia · One colony, three voices
- Pilihan awal avatar idle sebagai sampul telah digantikan oleh versi pawn.
- Pisahkan pemilihan ilustrasi pembuka dari batas tiga karya utama. Terrain masih membuka beranda pratinjau, diikuti tiga sampul asli. Hanya tiga proyek asli tampil di Selected work.
- Gunakan peristiwa nyata dari tangkapan layar sebagai awal artikel. Demo berlabel Scripted dialogue menawarkan 12 contoh editorial. Dua grup radio HTML dan CSS :has mempertahankan interaksi saat JavaScript dimatikan. Tidak ada chat bebas, biaya model, telemetri, atau pengiriman data permainan dari situs.
- Versi 1.5 mengikuti About.xml. Tombol Mod on GitHub mengarah ke paket mod. Snapshot berisi DLL dan XML tanpa kode sumber C#. Jangan menjanjikan kompatibilitas universal, ketepatan saran, riwayat tanpa batas atau kepemilikan ilustrasi.

## Genesis · The first crossing
- Tampilkan Genesis sesudah GardaMBG. Pertahankan Terrain sebagai cetakan pembuka pratinjau. Kedua studi kasus asli masuk build statis. Peran pemilik di Genesis belum dikonfirmasi.
- Gunakan bentang alam cetak bergaya cukil kayu untuk sampul. Jubah merah menghubungkan pelintas dengan titik P1 pada peta. Peta adalah interpretasi dua wilayah. Rute, jarak grafis dan bentuk danau tidak mewakili koordinat dalam mesin simulasi.
- Buka bulan kedua dalam mode Decide. Pengunjung bisa memeriksa memori bulan pertama dan hasil bulan ketiga, atau mengganti mode sambil mempertahankan bulan. Hanya titik P1 yang bergerak saat lokasi berubah. Tanpa JavaScript, tampilkan keputusan bulan kedua dan ringkasan kedua rekaman.
- Gunakan angka dari rekaman lokal versi 0.5.0. Halaman statis tidak menjalankan C#, membuat prediksi baru, atau membutuhkan API. Jaga pemisahan antara jatah sebelum perpindahan dan lokasi setelahnya. Lihat [panduan konten](CONTENT_GUIDE.md#genesis).

## Studi kasus GardaMBG
- Satu record projects mengisi build rilis dan pratinjau. Pratinjau turut membaca examples dengan label Demo. GardaMBG nomor satu dalam daftar dan Terrain tetap ilustrasi pembuka melalui openingPrint. Urutan kartu dapat berubah tanpa kehilangan sampul lanskap.
- Gunakan tangkapan layar frontend dari snapshot Git fa12717, cabang overhaul-r2, agar perubahan lokal yang belum di-commit tidak ikut tampil. Ambil sampul dari layar perencanaan menu dan gambar landing-hero-bg.png milik aplikasi.
- Hindari ketergantungan layanan Go saat membaca portofolio. Tampilkan tiga tangkapan asli dan rekonstruksi interaktif satu baris nota dengan data contoh. Pemeriksaan deviasi meniru getDeviation pada LaporanBelanja.vue untuk kuantitas tetap dan harga minimal sebesar acuan. Simulasi tidak menyimpan masukan.
- Sumber peran adalah CV pemilik. Screenshot, kode frontend dan skema backend menjadi acuan fitur. Hasil tim, dampak produksi, angka dashboard dan klaim integrasi AI langsung tidak dipakai sebagai pencapaian.
- Pertahankan tautan branch yang diberikan pemilik, dengan peringatan akses. GitHub anonim memberi 404. Jangan mendistribusikan kode privat atau memublikasikan aplikasi.

## 17 Desember 2026 · prototipe terintegrasi
- Pilihan pemilik untuk tahap ini memakai A di /, C di /archive/ dan B di /playground/. Detail proyek dan About ikut sistem A. Pertahankan URL pendek studi sebagai pengalihan untuk pratinjau. Galeri lama menjadi arsip.
- Pemilik meminta Folio sementara dan Lorem ipsum. Profil tetap kosong, kontak dan CV tersembunyi. Label antarmuka dan contoh karya harus terbaca untuk pengujian.
- Gunakan sketsa generatif dan lambang matahari sebagai motif visual sementara. Keduanya dapat diganti setelah ada materi pemilik.
- WebGL2 native hanya setelah klik. Tidak ada loop animasi saat diam. Gambar statis tetap tersedia jika konteks gagal. Playground berisi bentuk demo mandiri sehingga jumlah eksperimen tidak mengikuti koleksi karya.
- Arah desain berlaku untuk pratinjau. Guard produksi tetap memblokir contoh dan teks dummy.

## Riwayat studi awal
- 17 Des 2026 · npm, Astro statis, TypeScript 6 sesuai peer checker. Node 24 lokal di Windows karena sistem 22.19 di bawah batas Astro 7.5.2. Tidak ada perubahan PATH permanen.
- Gunakan collection Markdown, komponen Astro dan CSS. React, MDX, Tailwind, GSAP, Three.js, analytics dan layanan dinamis belum memberi manfaat yang mengimbangi biaya.
- Preview terpisah, konten pribadi kosong, halaman produksi tertutup untuk indeks. Pemilihan visual dan kurasi karya milik pemilik.
- Rekomendasi awal A karena ilustrasi dan huruf membangun identitas tanpa menuntut interaksi. B menjadi pilihan bila fokus utama diputuskan sebagai pengalaman interaktif. C cocok untuk penelusuran arsip multi-kategori. Tiga opsi masih berdiri sendiri.
- Hindari memuat engine 3D ke klien. Aset Canvas, termasuk mesh parametrik, dirender di luar halaman. Uji ulang komposisi setelah media nyata ditambahkan.
- Hindari pemantauan direktori riset, hasil build dan dokumentasi oleh Vite saat dev. Sesudah pengecualian, startup lokal tercatat 1434 ms dan perubahan src/views tetap terdeteksi.
- npm audit melaporkan empat temuan sedang terkait css-what. Terapkan override 8.1.0 lokal. Audit ulang bersih dan kedua build lulus. Hindari npm audit fix --force yang menurunkan Astro ke versi mayor lama.
