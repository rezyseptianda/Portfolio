# PRD — Personal Portfolio Website
> Product Requirements Document (MVP)

## 1. Tujuan & Ringkasan Masalah
Rekruter dan calon klien luar negeri sulit menilai kandidat hanya dari CV statis dan tidak menemukan jejak digital yang meyakinkan saat mencari nama kandidat. MVP ini adalah portofolio satu halaman berbahasa Inggris penuh yang menampilkan kepribadian, pengalaman, project, dan aktivitas organisasi dalam desain unik ber-animasi ringan. Nilai intinya: dalam <60 detik pengunjung memahami siapa pemiliknya, lalu mengunduh CV atau mengirim email.

## 2. Target Pengguna
- **Rekruter/HR perusahaan (utama):** butuh cepat menilai kecocokan kandidat dan mengunduh CV resmi.
- **Calon klien internasional:** butuh melihat kualitas project dan cara menghubungi langsung.
- **Pemilik portofolio (admin tunggal):** butuh memperbarui konten tanpa menyentuh layout.

## 3. Fitur Utama

### F1. Fondasi Situs & Navigasi Satu Halaman
Pengunjung bisa membuka satu halaman berisi 7 seksi (Hero, About Me, Work Experience, Projects, Organizational Experiences, Personalities, Contact) dengan navigasi anchor yang mulus.
Selesai jika:
- Semua 7 seksi tampil berurutan dengan konten berbahasa Inggris.
- Klik menu meluncur ke seksi terkait tanpa reload.
- Situs live di domain `.com` (Hostinger) dengan deployment Vercel.

### F2. Hero Section & Unduh CV
Pengunjung bisa mengenali identitas pemilik dan mengunduh CV dalam satu klik dari Hero.
Selesai jika:
- Hero memuat nama, role, tagline, dan foto/visual utama.
- Tombol **Download CV** mengambil file PDF terbaru yang valid.
- Tautan ke LinkedIn/email tampil jelas.

### F3. Showcase Pengalaman, Projects & Organisasi
Pengunjung bisa menelusuri riwayat kerja, project, dan pengalaman organisasi secara kronologis.
Selesai jika:
- Tiap entri menampilkan judul, peran, periode, deskripsi singkat, dan tech/tools.
- Project menampilkan thumbnail, ringkasan dampak, serta tautan