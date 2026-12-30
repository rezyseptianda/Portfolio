# Flow Aplikasi: Saya ingin membuat website portofolio saya. Website portofol

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  %% Nodes
  s(["Buka website portofolio"]):::terminal
  h["Lihat hero section"]
  w["Telusuri pengalaman dan project"]
  d{"Kandidat sesuai kriteria?"}:::decision
  c["Buka section contact"]
  m["Kirim email langsung"]
  e(["Rekruter menghubungi"]):::terminal
  x(["Tinggalkan website"]):::terminal

  %% Edges / Relations
  s --> h
  h --> w
  w --> d
  d -->|Ya| c
  d -->|Tidak| x
  c --> m
  m --> e

  %% Visual Styling
  classDef terminal fill:#2a706b,stroke:#1f5550,color:#ffffff,stroke-width:2px;
  classDef decision fill:#fdecea,stroke:#e0605c,color:#1f2421,stroke-width:2px;
```

## Langkah Alur
1. Buka website portofolio (Mulai)
2. Lihat hero section (Langkah)
3. Telusuri pengalaman dan project (Langkah)
4. Kandidat sesuai kriteria? (Keputusan)
5. Buka section contact (Langkah)
6. Kirim email langsung (Langkah)
7. Rekruter menghubungi (Selesai)
8. Tinggalkan website (Selesai)
