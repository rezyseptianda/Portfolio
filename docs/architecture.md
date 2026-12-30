# Panduan Arsitektur & Aturan Teknis: Saya ingin membuat website portofolio saya. Website portofol

## Pilihan Teknologi (Tech Stack)
- **Fullstack Framework**: Next.js
- **Deploy**: Vercel
- **Pola Arsitektur**: fullstack

## Keputusan Spesifikasi & Pertanyaan Terjawab
- **Siapa pengunjung utama portofoliomu?**: HR perusahaan
- **Satu hal utama pengunjung harus bisa lakukan?**: Unduh CV (dipilih AI)
- **Pengunjung menghubungi kamu lewat cara apa?**: Email langsung

## Konvensi Rekayasa Perangkat Lunak
1. **Keterbacaan**: Utamakan kode yang jelas dan memiliki kepemilikan layer yang tegas.
2. **Keamanan Boundary**: Validasi semua input pengguna di API boundary (server-side).
3. **Konsistensi Gaya**: Ikuti pola penamaan file dan struktur folder yang sudah ada di codebase.
