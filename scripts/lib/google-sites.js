'use strict';

const { escapeHtml } = require('./markdown');
const { prefixSvgIds } = require('./render');

/** Halaman embed tunggal: SVG pada latar putih, siap di-iframe ke Google Sites. */
function embedPageHtml(doc, diagram) {
  const svg = prefixSvgIds(diagram.svg, diagram.baseName);
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(doc.title)} — ${escapeHtml(diagram.label)}</title>
<style>
  html, body { margin: 0; padding: 0; background: #ffffff; }
  body { font-family: Arial, Helvetica, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
  .wrap { max-width: 1200px; width: 100%; padding: 16px; box-sizing: border-box; }
  svg { max-width: 100%; height: auto; display: block; margin: 0 auto; }
</style>
</head>
<body>
<div class="wrap">
${svg}
</div>
</body>
</html>
`;
}

/** index.html untuk output/google-sites: daftar aset + panduan + snippet iframe. */
function googleSitesIndexHtml(docs) {
  const rows = [];
  for (const doc of docs) {
    for (const d of doc.pageDiagrams) {
      rows.push(`<tr>
          <td>${escapeHtml(doc.title)}</td>
          <td>${escapeHtml(d.label)}</td>
          <td><a href="${d.baseName}.png">${d.baseName}.png</a></td>
          <td><a href="${d.baseName}.svg">${d.baseName}.svg</a></td>
          <td><code>&lt;iframe src="URL/${d.baseName}.html" width="100%" height="720" frameborder="0"&gt;&lt;/iframe&gt;</code></td>
        </tr>`);
    }
  }
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aset Diagram — Google Sites</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; margin: 32px auto; max-width: 1000px; padding: 0 20px; color: #17233b; line-height: 1.55; }
  table { border-collapse: collapse; width: 100%; margin: 18px 0; }
  th, td { border: 1px solid #d7dee8; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #0f1e38; color: #fff; }
  code { background: #eef2f8; padding: 2px 6px; border-radius: 6px; font-size: .85em; word-break: break-all; }
  .note { background: #fff8e5; border: 1px solid #f0d48a; border-radius: 10px; padding: 14px 18px; }
</style>
</head>
<body>
<h1>Aset Diagram Siap Unggah — Google Sites</h1>
<p>Folder ini berisi hasil render resolusi tinggi (<strong>PNG skala 3x, latar putih</strong>) dan vektor (<strong>SVG</strong>) untuk setiap diagram Mermaid di <code>src/</code>.</p>
<h2>Cara menggunakan di Google Sites</h2>
<ol>
  <li><strong>Unggah sebagai gambar:</strong> di editor Google Sites pilih <em>Insert &gt; Images</em>, lalu unggah file <code>.png</code> (atau <code>.svg</code>) dari folder ini.</li>
  <li><strong>Embed lewat URL:</strong> publikasikan folder ini ke web (GitHub Pages/Vercel/host statis), buka file <code>&lt;slug&gt;.html</code>, salin URL-nya, lalu di Google Sites pilih <em>Insert &gt; Embed</em> dan tempel snippet iframe pada tabel di bawah.</li>
</ol>
<div class="note">Snippet <code>&lt;iframe&gt;</code> hanya berfungsi bila file dapat diakses lewat URL publik. Google Sites sendiri tidak menerima unggahan file HTML langsung — untuk tampilan lokal gunakan <em>Insert &gt; Images</em>.</div>
<h2>Daftar Aset</h2>
<table>
<thead><tr><th>Dokumen</th><th>Diagram</th><th>PNG</th><th>SVG</th><th>Snippet Embed</th></tr></thead>
<tbody>
${rows.join('\n')}
</tbody>
</table>
<p style="color:#5b6b82;font-size:.9em">Dibuat otomatis oleh <code>npm run build</code>. Jangan edit manual — sumber kebenaran ada di folder <code>src/</code>.</p>
</body>
</html>
`;
}

/** README.md pendamping di output/google-sites. */
function googleSitesReadme(docs) {
  const lines = [
    '# Aset Diagram — Google Sites',
    '',
    'Hasil render setiap diagram Mermaid dari `src/` (PNG skala 3x latar putih, SVG vektor, dan halaman HTML embed per-diagram).',
    '',
    '## Cara pakai',
    '',
    '1. **Unggah gambar:** Google Sites → *Insert > Images* → pilih `.png`/`.svg`.',
    '2. **Embed via URL:** publikasikan folder ini, salin URL `<slug>.html`, lalu *Insert > Embed*:',
    '',
    '   ```html',
    '   <iframe src="URL/<slug>.html" width="100%" height="720" frameborder="0"></iframe>',
    '   ```',
    '',
    '## Daftar aset',
    '',
    '| Dokumen | Diagram | PNG | SVG | Halaman embed |',
    '|---|---|---|---|---|',
  ];
  for (const doc of docs) {
    for (const d of doc.pageDiagrams) {
      lines.push(`| ${doc.title} | ${d.label} | \`${d.baseName}.png\` | \`${d.baseName}.svg\` | \`${d.baseName}.html\` |`);
    }
  }
  lines.push('', 'Dibuat otomatis oleh `npm run build`.', '');
  return lines.join('\n');
}

module.exports = { embedPageHtml, googleSitesIndexHtml, googleSitesReadme };
