'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { escapeHtml } = require('./markdown');

/**
 * Versi aset CSS/JS berdasarkan isi file template, dipakai sebagai query
 * string agar browser tidak memakai cache lama setelah workflow di-update.
 */
const ASSET_VERSION = (() => {
  const dir = path.join(__dirname, '..', 'templates');
  return crypto
    .createHash('sha1')
    .update(fs.readFileSync(path.join(dir, 'style.css')))
    .update(fs.readFileSync(path.join(dir, 'viewer.js')))
    .digest('hex')
    .slice(0, 10);
})();

/**
 * Sidebar navigasi (dipakai Vercel & GitHub Pages).
 * @param {Array} docs hasil readSourceFile (+ diagrams dengan anchor id)
 * @param {string} activeSlug slug dokumen aktif ('' untuk beranda)
 * @param {string} basePath prefix relatif dari halaman saat ini, mis. '../'
 */
function sidebarHtml(docs, activeSlug, basePath) {
  const items = docs
    .map((doc) => {
      const active = doc.slug === activeSlug ? ' active' : '';
      const diagramLinks = doc.pageDiagrams
        .map(
          (d) =>
            `<a class="nav-diagram nav-item" data-search-text="${escapeHtml(
              `${doc.title} ${d.label}`
            )}" href="${basePath}${doc.pagePath}#${d.anchor}">${escapeHtml(d.label)}</a>`
        )
        .join('\n');
      return `
      <div class="nav-group">
        <a class="nav-doc nav-item${active}" data-search-text="${escapeHtml(
          doc.title
        )}" href="${basePath}${doc.pagePath}">${escapeHtml(doc.title)}</a>
        ${diagramLinks}
      </div>`;
    })
    .join('\n');

  return `
  <aside class="sidebar">
    <div class="brand">LawMapping</div>
    <div class="brand-small">Diagram Mermaid — UU Asuransi &amp; lainnya</div>
    <input type="search" data-search placeholder="Cari diagram / dokumen..." aria-label="Cari dokumen atau diagram">
    <nav>
      <div class="nav-group">
        <a class="nav-doc nav-item${activeSlug === '' ? ' active' : ''}" data-search-text="beranda home" href="${basePath}index.html">Beranda</a>
      </div>
      ${items}
    </nav>
    <div class="foot">Dibuat otomatis dari folder <code>src/</code> dengan Mermaid.</div>
  </aside>`;
}

function pageShell({ docs, activeSlug, basePath, title, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} — LawMapping</title>
<link rel="stylesheet" href="${basePath}assets/style.css?v=${ASSET_VERSION}">
</head>
<body>
<button class="btn menu-toggle" type="button" aria-label="Buka navigasi">&#9776; Menu</button>
<div class="layout">
  ${sidebarHtml(docs, activeSlug, basePath)}
  <main class="main">
${bodyHtml}
  </main>
</div>
<script src="${basePath}assets/viewer.js?v=${ASSET_VERSION}"></script>
</body>
</html>
`;
}

/** Beranda: kartu tiap dokumen. */
function homePage(docs) {
  const cards = docs
    .map(
      (doc) => `
    <a class="doc-card" href="${doc.pagePath}">
      <h3>${escapeHtml(doc.title)}</h3>
      <p>${doc.pageDiagrams.length} diagram${doc.pageDiagrams.length === 1 ? '' : ''} &middot; sumber: <code>src/${escapeHtml(doc.relPath.replace(/\\/g, '/'))}</code></p>
      <span class="badge">Buka dokumen &rarr;</span>
    </a>`
    )
    .join('\n');

  return pageShell({
    docs,
    activeSlug: '',
    basePath: '',
    title: 'Beranda',
    bodyHtml: `
    <h1 class="doc-title">Portal Diagram Hukum</h1>
    <p class="doc-meta">Pilih dokumen di samping atau klik kartu di bawah. Setiap diagram mendukung zoom/pan.</p>
    <div class="doc-grid">${cards}
    </div>`,
  });
}

module.exports = { sidebarHtml, pageShell, homePage };
