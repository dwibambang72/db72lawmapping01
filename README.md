# lawmapping — Render Otomatis Diagram Mermaid.

Sistem Node.js + GitHub Actions yang me-render seluruh diagram Mermaid di
folder `src/` menjadi tiga target di folder `output/`:

| Target | Isi |
|---|---|
| `output/google-sites/` | PNG resolusi tinggi (skala 3x, latar putih), SVG, halaman embed per-diagram, `index.html` + `README.md` berisi panduan upload dan snippet `<iframe>` |
| `output/vercel/` | Situs statis mandiri (sidebar otomatis, zoom/pan, unduh PNG/SVG, salin kode Mermaid) siap deploy ke Vercel |
| `output/github-pages/` | Portal dokumentasi siap publish ke GitHub Pages (dengan `.nojekyll`) |

## Cara pakai

```bash
npm install   # sekali saja (CI memakai npm ci)
npm run build # membersihkan output/ lalu me-render semua diagram
```

Pratinjau lokal:

```bash
npm run preview:vercel   # http://localhost:3000 -> output/vercel
npm run preview:pages    # http://localhost:3000 -> output/github-pages
```

## Menambah diagram

1. Taruh file `.md` / `.mmd` di `src/` (nama file boleh mengandung spasi,
   mis. `src/uu asuransi.md` — nama output HTML/aset otomatis dibuatkan
   *slug* URL-safe, judul asli tetap ditampilkan).
2. Di file `.md`, tulis satu atau lebih blok ```` ```mermaid ````. Teks di
   luar blok dirender rapi di bawah diagram pada situs Vercel/GitHub Pages.
3. Push ke branch `main` (path `src/**` atau `scripts/**`) — GitHub Actions
   akan build dan men-deploy otomatis.

## Deploy

- **GitHub Pages:** aktif otomatis setelah workflow `Build & Deploy Diagram
  Mermaid` sukses. Pastikan di Settings → Pages dipilih *GitHub Actions*.
- **Vercel:** deploy production berjalan otomatis di workflow yang sama
  setiap push ke `main` (dan `workflow_dispatch`). Buat project Vercel dari
  repo ini, lalu tambahkan secret `VERCEL_TOKEN`, `VERCEL_ORG_ID`, dan
  `VERCEL_PROJECT_ID` di Settings → Secrets and variables → Actions. Tidak
  perlu variable `VERCEL_ENABLED` lagi.
- **Google Sites:** unduh artifact `google-sites-assets` dari tab Actions,
  lalu unggah PNG/SVG lewat *Insert > Images*, atau publish folder tersebut
  ke web dan tempel snippet `<iframe>` dari `output/google-sites/index.html`.

## Struktur

```
src/                        <- sumber .md/.mmd (blok ```mermaid + teks)
scripts/build.js            <- orkestrator build (npm run build)
scripts/lib/markdown.js     <- ekstraksi blok, slug, parsing Markdown
scripts/lib/render.js       <- panggil @mermaid-js/mermaid-cli (mmdc)
scripts/lib/templates.js    <- shell HTML bersama (sidebar + halaman)
scripts/lib/google-sites.js <- index/README/embed khusus Google Sites
scripts/templates/          <- style.css & viewer.js (zoom/pan, unduh, salin)
scripts/puppeteer-config.json / mermaid-config.json
.github/workflows/deploy.yml
output/                     <- hasil build (di-.gitignore, dibuat CI)
```

Folder `output/` sengaja tidak di-commit: isinya dihasilkan CI. Lihat
`.gitignore`.
