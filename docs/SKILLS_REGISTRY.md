# Registri lokal · 17 Desember 2026
Snapshot dari HEAD cabang default GitHub melalui git clone --depth 1. Lihat [lock](../portfolio-skills.lock.json) untuk commit penuh, tanggal, path dan adaptasi. Salinan lokal dipilih dari sumber yang diperiksa dengan helper salin skill-installer atau salinan teks terkurasi. Tidak ada perintah npx jarak jauh, hook, pemasangan global, atau lock installer lain. Lisensi di masing-masing folder.

|Sumber dan revisi|Pilihan dan batas|
|---|---|
|[Impeccable](https://github.com/pbakaus/impeccable) 4006cae Apache 2.0|impeccable 4.13.16 edisi teks. Rubrik kritik dan craft, tanpa launcher pengunduh binary atau mode live.|
|[Taste](https://github.com/Leonxlnx/taste-skill) 952435f MIT|design-taste-frontend 2.5.1 edisi teks lokal, referensi komposisi asli. Hook Stop Claude, library berat, gate dan skrip dikecualikan.|
|[Emil](https://github.com/emilkowalski/skills) 2f93ed7 MIT|animate, review-animations, animation-performance. Hapus kunci disable-model-invocation yang ditolak validator pada reviewer. Expo, Swift dan tiga set pedoman UI lain di luar lingkup.|
|[Vercel](https://github.com/vercel-labs/agent-skills) 18e8440 MIT menurut README|web-design-guidelines menyertakan aturan versi tetap. React dan composition patterns ditunda karena tidak memakai React. Tanpa deploy.|
|[Addy Osmani](https://github.com/addyosmani/web-quality-skills) afa8da9 MIT|web-quality-audit, performance, core-web-vitals, accessibility, seo, best-practices. Enam topik sesuai target. Skrip opsional Bash tidak diperlukan.|
|[Microsoft](https://github.com/microsoft/playwright-cli) d959ce0 Apache 2.0|playwright-cli untuk inspeksi dengan paket npm lokal. Tes matriks memakai API stabil Playwright.|
|[Corey Haines](https://github.com/coreyhaines31/marketingskills) 913b902 MIT|copywriting dan copy-editing untuk kejelasan. Abaikan promosi, CRO, integrasi pihak ketiga, strategi funnel dan audit SEO ganda.|
|[Jakub Krehel](https://github.com/jakubkrehel/skills) f8457b0 MIT 12 Des|better-typography untuk measure, angka dan wrapping CSS. Fokus sempit tanpa runtime, melengkapi kritik visual.|

## Penelusuran tambahan
- [Astro developer](https://github.com/withastro/astro/blob/main/.agents/skills/astro-developer/SKILL.md) membahas kontribusi monorepo internal. Untuk optimasi gambar, collections dan arsitektur aplikasi lebih tepat merujuk dokumentasi versi terpasang.
- [GreenSock](https://github.com/greensock/gsap-skills) aed9cfd MIT 21 April, materi gsap-core spesifik library. Tunda sampai gerak butuh timeline. [3D Web Pack](https://github.com/skinnye/3d-web-pack) berorientasi Claude dan WebGL. Status lisensi serta keamanan belum ditinjau menyeluruh, beban 3D tidak dibutuhkan.
- [Humanizer](https://github.com/blader/humanizer) a7d8ee0 MIT 13 Des punya contoh penyuntingan yang jelas. Tumpang tindih dengan pemeriksaan bukti lokal. [Web accessibility testing](https://github.com/danielhall/agent-skills) de6c241 16 Okt menekankan axe dan CI, tanpa LICENSE root yang jelas. Pilih axe langsung.
- [Editorial](https://github.com/bergside/awesome-design-skills/tree/main/skills/editorial) dan [visual regression](https://github.com/jnPiyush/AgentX/tree/master/.github/skills/design/visual-regression) hanya disaring dari penelusuran, tidak diaudit untuk instalasi. Sistem Swiss, CSS responsif dan komposisi ditangani Taste, Impeccable dan token proyek. Bukti visual dihasilkan skrip lokal. Ulangi evaluasi lisensi, aktivitas, dependensi dan skrip sebelum mengadopsi kandidat baru.

## Skill proyek
Semua 23 skill lokal muncul dalam katalog skill Codex pada giliran lanjutan di workspace ini. Tidak perlu restart pada sesi pengujian.

- [portfolio-director](../.agents/skills/portfolio-director/SKILL.md)
- [portfolio-case-study](../.agents/skills/portfolio-case-study/SKILL.md)
- [anti-ai-copywriting](../.agents/skills/anti-ai-copywriting/SKILL.md)
- [recruiter-review](../.agents/skills/recruiter-review/SKILL.md)
- [visual-consistency](../.agents/skills/visual-consistency/SKILL.md)
- [performance-budget](../.agents/skills/performance-budget/SKILL.md)
- [portfolio-qa](../.agents/skills/portfolio-qa/SKILL.md)

Validator Codex quick_validate dan cek nama folder dijalankan pada 23 entri. Periksa kembali dengan npm run check. [Codex](https://developers.openai.com/codex/skills/) memindai .agents/skills. Gunakan $nama-skill di giliran berikut, buka ulang proyek atau restart bila belum muncul. Pemilih UI sesi baru belum diverifikasi. Jika memperbarui, diff terhadap commit terkunci, audit skrip dan metadata, pertahankan adaptasi, perbarui lock dan ulangi tes.
