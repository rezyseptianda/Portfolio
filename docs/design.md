# Design System — Rezy Septianda Personal Portfolio

> Baca file ini sebelum membuat atau mengubah UI apa pun. Semua warna, font, hairline, dan pola animasi WAJIB mengikuti sistem di bawah.

## 1. Gaya: Dark Editorial / Kinetic Scroll

Monokrom kontras tinggi, tipografi raksasa yang berani, banyak ruang negatif, dan koreografi animasi *scroll-linked* yang halus serta stabil. Terinspirasi dari publikasi editorial dan portofolio kreatif modern—tanpa warna-warni SaaS.

- Mode tema: **Dark Monochrome**
- Latar belakang utama: **`#0A0A0A`** (near black)
- Surface sekunder: **`#141414`**
- Hairline border: **`#262626`**
- Teks utama: **`#F5F5F5`**
- Teks sekunder: **`#A3A3A3`**
- Aksen: **Monokrom murni** (inversi `#F5F5F5` ↔ `#0A0A0A`, dan `mix-blend-difference` pada header serta custom cursor).

## 2. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| `canvas` / `background` | `#0A0A0A` | Latar halaman utama |
| `surface` | `#141414` | Surface kartu, drawer/modal, overlay menu |
| `border` / `hairline` | `#262626` | Garis pemisah horizontal/vertikal antar baris & seksi |
| `ink` / `foreground` | `#F5F5F5` | Teks utama, tombol primer, garis fokus |
| `muted` | `#A3A3A3` | Teks sekunder, label metadata, caption |
| `pure-white` | `#FFFFFF` | Lapisan `mix-blend-difference` pada chrome & cursor |

### Kontras (WCAG)

- `#F5F5F5` di atas `#0A0A0A`: rasio ~18.1:1.
- `#F5F5F5` di atas `#141414`: rasio ~16.9:1.
- `#A3A3A3` di atas `#0A0A0A`: rasio ~7.6:1.
- `#A3A3A3` di atas `#141414`: rasio ~7.1:1.
- `#0A0A0A` di atas `#F5F5F5`: rasio ~18.1:1.

## 3. Tipografi (`next/font/google`)

| Peran | Font | Weight | Gaya |
|---|---|---|---|
| Display Hero / Closing | **Anton** | 400 (ultra-bold condensed) | Uppercase, tight tracking, full-bleed (`clamp()`) |
| Editorial / Statement / Body | **Plus Jakarta Sans** | 400, 500, 600, 700 | Bersih, editorial, skala besar untuk statement |
| Metadata / Indeks / Label | **JetBrains Mono** | 400, 500, 600 | Uppercase tracking lebar untuk nomor & periode |

## 4. Arsitektur Chrome & Interaksi

- **Smooth Scroll**: `lenis` ringan dan otomatis nonaktif bila `prefers-reduced-motion: reduce`.
- **Fixed Header (`mix-blend-difference`)**:
  - Kiri atas: monogram `RS` (kembali ke atas).
  - Kanan atas: `Menu +` / `Close ×` membuka full-screen animated overlay menu dengan tautan ke seluruh seksi dan tombol **Download CV**.
- **Bottom-Right Utility**: Tombol bulat minimal untuk *Scroll to Top* dengan progress ring halus dari `useScroll` + akses cepat *Download CV*.
- **Custom Interactive Cursor (Desktop `pointer: fine` saja)**:
  - Dot dengan `useSpring` physics + `mix-blend-difference`.
  - Membesar menjadi label singkat (`VIEW`, `COPY`, `DOWNLOAD`, `OPEN`) saat hover elemen interaktif.
  - Otomatis nonaktif pada perangkat layar sentuh (`pointer: coarse`).

## 5. Koreografi 7 Seksi

1. **Hero (`#hero`)**: Full-viewport `#0A0A0A`, tipografi raksasa `REZY` (sedang, uppercase) + `SEPTIANDA` (full-bleed ultra-condensed) menempel di bawah-tengah, parallax/scale halus saat scroll.
2. **About (`#about`)**: Sticky scroll-linked morph (`~220vh–260vh` di desktop) — foto profil grayscale tampil full-screen lalu menyusut dan bergerak ke frame vertikal `rounded-xl` di kiri atas sementara statement editorial besar muncul bertahap di sampingnya, disusul biografi, fakta singkat, dan keahlian.
3. **Work Experience (`#experience`)**: Daftar baris tipografi besar ber-hairline `#262626`, interaktif klik-untuk-expand menampilkan dampak dan tools.
4. **Projects (`#projects`)**: Interactive list rows dengan filter kategori monokrom minimal; floating preview thumbnail mengikuti kursor di desktop; klik membuka modal/drawer detail proyek.
5. **Organizational Experiences (`#organizations`)**: Daftar editorial bersih dengan nomor indeks besar dan scroll-reveal berurutan.
6. **Personalities (`#personalities`)**: Statement besar + strip/kartu monokrom kinetik (marquee ringan & parallax scroll) menampilkan karakter, prinsip kerja, dan minat di luar pekerjaan.
7. **Contact (`#contact`)**: Closing section monumental dengan ajakan kolaborasi tipografi raksasa, email `mailto:` besar + tombol **Copy Email** (`COPIED`), tombol **Download CV**, dan tautan sosial.

## 6. Guardrails

- Hormati `prefers-reduced-motion` di CSS, Lenis, dan Framer Motion (`<MotionConfig reducedMotion="user">`).
- Pastikan nol overflow horizontal di mobile (`320px+`), termasuk tipografi display `SEPTIANDA`.
- Jangan memakai warna aksen SaaS, gradient blur neon, atau WebGL berat.
- Gunakan `lucide-react` untuk ikon UI; jangan pakai emoji sebagai ikon.
