# Portofolio — Rizka Farida Damayanti

Portofolio bergaya editorial monokrom: hero sinematik gelap dengan animasi GSAP,
section produk bento grid terang (`#F4F4F4`), dan section lain bergantian hitam-putih.
Tipografi Inter + JetBrains Mono.

**Stack:** React 19 · Vite · Tailwind CSS v4 · GSAP

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3100
npm run build    # output ke dist/
npm run lint     # type-check
```

## Struktur

| Folder | Isi |
| --- | --- |
| `src/components/` | `Hero` (GSAP timeline + parallax), `Projects` (bento showcase), `About`, `Skills`, `Certificates`, `Contact`, `Footer`, plus `Chapter`, `Reveal`, `ProfileImage`, `ProjectPreview`, dan dua modal |
| `src/data/` | Konten: `profile.ts`, `projects.ts`, `skills.ts`, `certifications.ts` — edit di sini |

Screenshot proyek: field `image` di `data/projects.ts` (format `/assets/projects/id.webp`);
jika kosong, kartu memakai mockup UI custom dari `ProjectPreview.tsx`. Foto profil: `public/assets/rizka.webp`.
Form kontak memakai [Web3Forms](https://web3forms.com); key diatur di `data/profile.ts`.

## Catatan desain

- Hero memakai GSAP Timeline (`power3.out`, total ±2,4 detik), parallax foto mengikuti kursor,
  dan animasi dimatikan otomatis saat `prefers-reduced-motion: reduce`.
- Tema section: `.section-dark` / `.section-light` mendefinisikan ulang token warna di `src/index.css`.
- Produk memakai bento grid 2 baris (60/40 lalu 40/60) dengan gap 8px dan radius 8px.
- Sertifikat digambar sebagai **SVG** (`CertificateArt.tsx`), tetap tajam di semua ukuran.
