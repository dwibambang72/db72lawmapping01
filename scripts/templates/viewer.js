(function () {
  'use strict';

  /* ---------- Toast ---------- */
  var toastEl = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- Salin kode Mermaid ---------- */
  document.querySelectorAll('[data-copy-source]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.diagram-card');
      var pre = card && card.querySelector('.diagram-source pre');
      if (!pre) return;
      var code = pre.innerText;
      function done() { toast('Kode Mermaid disalin.'); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done, function () { fallback(); });
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { toast('Gagal menyalin — salin manual dari blok kode.'); }
        document.body.removeChild(ta);
      }
    });
  });

  /* ---------- Zoom & Pan per diagram ---------- */
  document.querySelectorAll('.stage').forEach(function (stage) {
    var target = stage.querySelector('.pan-zoom');
    if (!target) return;
    var scale = 1, x = 0, y = 0;
    var pointers = new Map();
    var lastDist = 0;

    function apply() {
      target.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
    }
    function clampScale() {
      scale = Math.min(6, Math.max(0.3, scale));
    }
    function reset() { scale = 1; x = 0; y = 0; apply(); }

    stage.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var delta = ev.deltaY < 0 ? 1.12 : 1 / 1.12;
      scale *= delta;
      clampScale();
      apply();
    }, { passive: false });

    stage.addEventListener('pointerdown', function (ev) {
      stage.setPointerCapture(ev.pointerId);
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      stage.classList.add('panning');
      if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        lastDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });
    stage.addEventListener('pointermove', function (ev) {
      if (!pointers.has(ev.pointerId)) return;
      var prev = pointers.get(ev.pointerId);
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pointers.size === 1) {
        x += ev.clientX - prev.x;
        y += ev.clientY - prev.y;
        apply();
      } else if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastDist > 0) {
          scale *= dist / lastDist;
          clampScale();
          apply();
        }
        lastDist = dist;
      }
    });
    function endPointer(ev) {
      pointers.delete(ev.pointerId);
      if (pointers.size === 0) stage.classList.remove('panning');
      lastDist = 0;
    }
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);
    stage.addEventListener('dblclick', reset);

    var card = stage.closest('.diagram-card');
    if (card) {
      card.querySelectorAll('[data-zoom]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var action = btn.getAttribute('data-zoom');
          if (action === 'reset') reset();
          else if (action === 'in') { scale *= 1.25; clampScale(); apply(); }
          else if (action === 'out') { scale /= 1.25; clampScale(); apply(); }
        });
      });
    }
  });

  /* ---------- Pencarian sidebar ---------- */
  var search = document.querySelector('[data-search]');
  if (search) {
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      document.querySelectorAll('.sidebar .nav-item').forEach(function (item) {
        var text = (item.getAttribute('data-search-text') || '').toLowerCase();
        item.style.display = (!q || text.indexOf(q) !== -1) ? '' : 'none';
      });
    });
  }

  /* ---------- Sidebar mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', function () { sidebar.classList.toggle('open'); });
  }
})();
