'use strict';

/**
 * Build utama: src/ (.md/.mmd) -> output/google-sites, output/vercel, output/github-pages
 * Jalankan: npm run build
 */
const fs = require('fs');
const path = require('path');
const {
  slugify,
  escapeHtml,
  renderMarkdown,
  listSourceFiles,
  readSourceFile,
} = require('./lib/markdown');
const { renderDiagram, prefixSvgIds } = require('./lib/render');
const { pageShell, homePage } = require('./lib/templates');
const { embedPageHtml, googleSitesIndexHtml, googleSitesReadme } = require('./lib/google-sites');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const OUTPUT_DIR = path.join(ROOT, 'output');
const GOOGLE_DIR = path.join(OUTPUT_DIR, 'google-sites');
const VERCEL_DIR = path.join(OUTPUT_DIR, 'vercel');
const PAGES_DIR = path.join(OUTPUT_DIR, 'github-pages');
const TEMPLATES_DIR = path.join(__dirname, 'templates');

function log(msg) { console.log(`[build] ${msg}`); }
function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content);
}
function copyTemplates(targetDir) {
  const assetsDir = path.join(targetDir, 'assets');
  ensureDir(assetsDir);
  fs.copyFileSync(path.join(TEMPLATES_DIR, 'style.css'), path.join(assetsDir, 'style.css'));
  fs.copyFileSync(path.join(TEMPLATES_DIR, 'viewer.js'), path.join(assetsDir, 'viewer.js'));
}

/** Satu kartu diagram interaktif (zoom/pan, unduh PNG/SVG, salin kode Mermaid). */
function diagramCardHtml(diagram, assetBase) {
  const svgInline = prefixSvgIds(diagram.svg, diagram.baseName);
  return `
<section class="diagram-card" id="${diagram.anchor}">
  <div class="diagram-head">
    <h2 class="diagram-title">${escapeHtml(diagram.label)}</h2>
    <div class="diagram-actions">
      <button type="button" class="btn" data-zoom="out" title="Perkecil">&minus;</button>
      <button type="button" class="btn" data-zoom="in" title="Perbesar">+</button>
      <button type="button" class="btn" data-zoom="reset" title="Atur ulang">Reset</button>
      <a class="btn" href="${assetBase}${diagram.baseName}.png" download="${diagram.baseName}.png">Unduh PNG</a>
      <a class="btn" href="${assetBase}${diagram.baseName}.svg" download="${diagram.baseName}.svg">Unduh SVG</a>
      <button type="button" class="btn primary" data-copy-source>Salin Kode Mermaid</button>
    </div>
  </div>
  <div class="stage" title="Seret untuk geser, scroll untuk zoom, klik dua kali untuk reset">
    <div class="pan-zoom">${svgInline}</div>
  </div>
  <details class="diagram-source">
    <summary>Lihat kode Mermaid sumber</summary>
    <pre>${escapeHtml(diagram.code)}</pre>
  </details>
</section>`;
}

/** HTML halaman dokumen: teks penjelasan & diagram mengikuti urutan file sumber. */
function docPageHtml(doc, docs, assetBase) {
  const parts = [
    `<h1 class="doc-title">${escapeHtml(doc.title)}</h1>`,
    `<p class="doc-meta">Sumber: <code>src/${escapeHtml(doc.relPath.replace(/\\/g, '/'))}</code> &middot; ${doc.pageDiagrams.length} diagram</p>`,
  ];
  let pendingText = '';
  const flushText = () => {
    if (pendingText.trim()) {
      parts.push(`<div class="doc-text">${renderMarkdown(pendingText)}</div>`);
    }
    pendingText = '';
  };
  for (const segment of doc.segments) {
    if (segment.type === 'text') {
      pendingText += segment.markdown + '\n';
    } else {
      flushText();
      parts.push(diagramCardHtml(doc.pageDiagrams[segment.index], assetBase));
    }
  }
  flushText();
  return pageShell({
    docs,
    activeSlug: doc.slug,
    basePath: '',
    title: doc.title,
    bodyHtml: parts.join('\n'),
  });
}


async function build() {
  // 1) Bersihkan output lama agar tidak ada stale files
  fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
  ensureDir(GOOGLE_DIR);
  ensureDir(VERCEL_DIR);
  ensureDir(PAGES_DIR);
  log(`Folder output dibersihkan: ${OUTPUT_DIR}`);

  // 2) Baca semua sumber .md/.mmd di src/ (rekursif, nama berspasi aman)
  const files = listSourceFiles(SRC_DIR);
  if (files.length === 0) {
    log('PERINGATAN: folder src/ kosong atau tidak ada file .md/.mmd. Situs kosong tetap dibangun.');
  }
  const docs = files.map((f) => readSourceFile(f, SRC_DIR));

  // Slug unik agar tidak ada tabrakan path
  const usedSlugs = new Set();
  for (const doc of docs) {
    if (usedSlugs.has(doc.slug)) {
      let n = 2;
      while (usedSlugs.has(`${doc.slug}-${n}`)) n += 1;
      doc.slug = `${doc.slug}-${n}`;
    }
    usedSlugs.add(doc.slug);
  }

  // 3) Render setiap diagram -> SVG + PNG (skala 3x, latar putih)
  for (const doc of docs) {
    doc.pageDiagrams = [];
    for (const diagram of doc.diagrams) {
      const multi = doc.diagrams.length > 1;
      const baseName = `${doc.slug}${multi ? `-${diagram.index + 1}` : ''}`;
      const label = multi ? `Diagram ${diagram.index + 1}` : doc.title;
      const anchor = `diagram-${diagram.index + 1}`;

      log(`Render: src/${doc.relPath} -> ${baseName}`);
      const { svg, png } = await renderDiagram(diagram.code, baseName);
      const rendered = { index: diagram.index, code: diagram.code, baseName, label, anchor, svg, png };
      doc.pageDiagrams.push(rendered);

      // Target A: Google Sites (PNG + SVG + halaman embed untuk iframe)
      writeFile(path.join(GOOGLE_DIR, `${baseName}.png`), png);
      writeFile(path.join(GOOGLE_DIR, `${baseName}.svg`), svg);
      writeFile(path.join(GOOGLE_DIR, `${baseName}.html`), embedPageHtml(doc, rendered));

      // Target B & C: aset unduhan per diagram
      for (const target of [VERCEL_DIR, PAGES_DIR]) {
        const assetsDir = path.join(target, 'assets', 'diagrams');
        writeFile(path.join(assetsDir, `${baseName}.png`), png);
        writeFile(path.join(assetsDir, `${baseName}.svg`), svg);
      }
    }
    doc.pagePath = `${doc.slug}.html`;
  }

  // 4) Google Sites: index.html (panduan + snippet) dan README.md
  writeFile(path.join(GOOGLE_DIR, 'index.html'), googleSitesIndexHtml(docs));
  writeFile(path.join(GOOGLE_DIR, 'README.md'), googleSitesReadme(docs));

  // 5) Vercel & GitHub Pages: beranda + halaman dokumen + CSS/JS bersama
  for (const target of [VERCEL_DIR, PAGES_DIR]) {
    copyTemplates(target);
    writeFile(path.join(target, 'index.html'), homePage(docs));
    for (const doc of docs) {
      writeFile(path.join(target, doc.pagePath), docPageHtml(doc, docs, 'assets/diagrams/'));
    }
  }

  // GitHub Pages: .nojekyll agar tidak difilter Jekyll
  writeFile(path.join(PAGES_DIR, '.nojekyll'), '');

  // Vercel: config di dalam folder output (selain vercel.json di root repo)
  writeFile(
    path.join(VERCEL_DIR, 'vercel.json'),
    JSON.stringify(
      {
        framework: null,
        cleanUrls: true,
        trailingSlash: false,
        headers: [
          {
            source: '/assets/(.*)',
            headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
          },
        ],
      },
      null,
      2
    ) + '\n'
  );

  const totalDiagrams = docs.reduce((a, d) => a + d.pageDiagrams.length, 0);
  log(`Selesai. ${docs.length} dokumen, ${totalDiagrams} diagram dirender.`);
  log(`  - ${GOOGLE_DIR}`);
  log(`  - ${VERCEL_DIR}`);
  log(`  - ${PAGES_DIR}`);
}

if (require.main === module) {
  build().catch((err) => {
    console.error('[build] GAGAL:', err && err.message ? err.message : err);
    process.exit(1);
  });
}

module.exports = { build };
