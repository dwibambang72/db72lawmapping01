(function () {
  'use strict';

  /* ---------- Zoom & Pan per diagram ---------- */
  document.querySelectorAll('.stage').forEach(function (stage) {
    var target = stage.querySelector('.pan-zoom');
    if (!target) return;
    var media = target.querySelector('svg, img');
    var scale = 1, x = 0, y = 0;
    var pointers = new Map();
    var lastDist = 0;
    var PADDING = 18;
    var vb = media && media.viewBox && media.viewBox.baseVal;
    var naturalW = (vb && vb.width) || (media && media.getBoundingClientRect().width) || 1000;
    var naturalH = (vb && vb.height) || (media && media.getBoundingClientRect().height) || 600;
    var baseW = naturalW;
    var baseH = naturalH;

    function apply() {
      if (media) {
        // Resize SVG sebenarnya agar browser menggambar ulang vektor di skala baru.
        media.style.width = (baseW * scale) + 'px';
        media.style.height = (baseH * scale) + 'px';
        media.style.maxWidth = 'none';
      }
      // Hanya geser (translate), tanpa scale CSS, supaya tidak pecah.
      target.style.transform =
        'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px)';
    }
    function layout() {
      var availW = Math.max(120, stage.clientWidth - PADDING * 2);
      baseW = Math.min(naturalW, availW);
      baseH = baseW * (naturalH / naturalW);
      stage.style.height = Math.max(220, Math.ceil(baseH + PADDING * 2)) + 'px';
      apply();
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

    layout();
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 100);
    });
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
