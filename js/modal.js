/* ================================================
   Netflix Clone — Modal JS
   Detail modal, similar titles
   ================================================ */

(function () {
  'use strict';

  let currentItem = null;

  // ── Open Modal ───────────────────────────────
  window.openModal = function (item) {
    if (!item) return;
    currentItem = item;

    const overlay = document.getElementById('detail-modal');
    if (!overlay) return;

    // Hero
    const heroImg = overlay.querySelector('.modal-hero-img');
    setImgOrGradient(heroImg, item.hero || item.poster, item.title, item.posterClass || 'poster-generic-1');

    // Title
    overlay.querySelector('.modal-title').textContent = item.title;

    // Meta
    overlay.querySelector('.modal-match').textContent   = `${item.match}% Match`;
    overlay.querySelector('.modal-year').textContent    = item.year;
    overlay.querySelector('.modal-rating').textContent  = item.rating;
    overlay.querySelector('.modal-duration').textContent= item.duration;
    overlay.querySelector('.modal-synopsis').textContent= item.synopsis;
    overlay.querySelector('.modal-cast-list').textContent = item.cast.join(', ');
    overlay.querySelector('.modal-genre-list').textContent= item.genre.join(' • ');

    // Similar titles
    const grid = overlay.querySelector('.similar-grid');
    if (grid) {
      const similar = (window.CONTENT || [])
        .filter(c => c.id !== item.id && c.genre.some(g => item.genre.includes(g)))
        .slice(0, 6);

      grid.innerHTML = similar.map(c => `
        <div class="similar-card" onclick="openModal(getById(${c.id}))">
          <div class="similar-card-img card-gradient ${c.posterClass || 'poster-generic-1'}"
               style="aspect-ratio:16/9; display:flex; align-items:center; justify-content:center;">
            <span style="font-size:0.7rem;font-weight:700;color:rgba(255,255,255,0.85);text-align:center;padding:4px;">
              ${c.title}
            </span>
          </div>
          <div class="similar-card-info">
            <div class="similar-card-title">${c.title}</div>
            <div class="similar-card-meta">${c.year} &bull; ${c.rating}</div>
          </div>
        </div>
      `).join('');
    }

    // Show
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  // ── Close Modal ──────────────────────────────
  window.closeModal = function () {
    const overlay = document.getElementById('detail-modal');
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    currentItem = null;
  };

  // ── Helper: set img src or fall back to gradient ─
  function setImgOrGradient(el, src, title, cls) {
    if (!el) return;
    if (src) {
      el.src = src;
      el.alt = title;
      el.onerror = () => applyGradient(el, title, cls);
    } else {
      applyGradient(el, title, cls);
    }
  }

  function applyGradient(el, title, cls) {
    const wrap = el.closest('.modal-hero');
    if (!wrap) return;
    el.style.display = 'none';
    if (!wrap.querySelector('.modal-grad-bg')) {
      const div = document.createElement('div');
      div.className = `modal-grad-bg ${cls}`;
      div.style.cssText = 'position:absolute;inset:0;';
      wrap.insertBefore(div, wrap.firstChild);
    }
  }

  // ── Close on overlay click ───────────────────
  document.addEventListener('click', e => {
    const overlay = document.getElementById('detail-modal');
    if (e.target === overlay) closeModal();
  });

  // ── Close on Escape ──────────────────────────
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // ── Play button in modal ─────────────────────
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action="modal-play"]');
    if (btn && currentItem) showPlayToast(currentItem.title);
  });

  function showPlayToast(title) {
    const container = getOrCreateToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = `▶  Playing "${title}"… (demo mode)`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function getOrCreateToastContainer() {
    let c = document.querySelector('.toast-container');
    if (!c) {
      c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }

})();
