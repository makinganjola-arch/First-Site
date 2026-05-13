/* ================================================
   Netflix Clone — Browse Page JS
   Hero rotate, content rows, carousels, hover cards,
   search, navbar scroll, profile dropdown
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Poster class mapping ─────────────────────
  const POSTER_CLASSES = [
    'poster-action-1','poster-action-2','poster-scifi-1','poster-scifi-2',
    'poster-drama-1','poster-drama-2','poster-drama-3','poster-horror-1',
    'poster-horror-2','poster-comedy-1','poster-comedy-2','poster-crime-1',
    'poster-generic-1','poster-generic-2','poster-generic-3'
  ];

  // Assign poster classes to content items
  CONTENT.forEach((item, i) => {
    item.posterClass = POSTER_CLASSES[i % POSTER_CLASSES.length];
  });

  // ── Auth guard ───────────────────────────────
  // (optional) if (!localStorage.getItem('netflixLoggedIn')) { window.location.href = 'signin.html'; return; }

  // ── Navbar scroll ────────────────────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ── Search toggle ────────────────────────────
  const searchWrap = document.querySelector('.navbar-search');
  const searchBtn  = document.querySelector('.search-btn');
  const searchInput= document.querySelector('.search-input-wrap input');

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      searchWrap.classList.toggle('active');
      if (searchWrap.classList.contains('active')) searchInput.focus();
    });
  }

  // ── Hero Banner Rotation ─────────────────────
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots   = document.querySelectorAll('.hero-dot');
  let heroIndex    = 0;
  let heroTimer    = null;

  function showHeroSlide(n) {
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === n));
    heroDots.forEach((d, i)  => d.classList.toggle('active', i === n));
    heroIndex = n;

    // Update hero text from FEATURED array
    const item = FEATURED[n];
    if (!item) return;

    const titleEl = document.querySelector('.hero-title-text');
    const descEl  = document.querySelector('.hero-description');
    const matchEl = document.querySelector('.hero-match');
    const yearEl  = document.querySelector('.hero-year');
    const ratingEl= document.querySelector('.hero-rating-badge');

    if (titleEl)  titleEl.textContent  = item.title;
    if (descEl)   descEl.textContent   = item.synopsis;
    if (matchEl)  matchEl.textContent  = `${item.match}% Match`;
    if (yearEl)   yearEl.textContent   = item.year;
    if (ratingEl) ratingEl.textContent = item.rating;

    // Update play/info button data
    const playBtn = document.querySelector('[data-hero-play]');
    const infoBtn = document.querySelector('[data-hero-info]');
    if (playBtn) playBtn.dataset.id = item.id;
    if (infoBtn) infoBtn.dataset.id = item.id;
  }

  function nextHeroSlide() {
    const next = (heroIndex + 1) % Math.max(heroSlides.length, 1);
    showHeroSlide(next);
  }

  function startHeroTimer() {
    heroTimer = setInterval(nextHeroSlide, 7000);
  }

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(heroTimer);
      showHeroSlide(i);
      startHeroTimer();
    });
  });

  if (heroSlides.length) {
    showHeroSlide(0);
    startHeroTimer();
  }

  // Hero buttons
  document.querySelector('[data-hero-play]')?.addEventListener('click', e => {
    const id = parseInt(e.currentTarget.dataset.id);
    const item = getById(id);
    if (item) showToast(`▶  Playing "${item.title}"… (demo mode)`);
  });

  document.querySelector('[data-hero-info]')?.addEventListener('click', e => {
    const id = parseInt(e.currentTarget.dataset.id);
    openModal(getById(id));
  });

  // ── Build Content Rows ───────────────────────
  const rowsContainer = document.querySelector('.rows-container');
  if (rowsContainer) {
    ROWS.forEach(row => {
      const items = getByCategory(row.id);
      if (!items.length) return;
      rowsContainer.appendChild(buildRow(row, items));
    });
  }

  // ── Build a single row ───────────────────────
  function buildRow(rowDef, items) {
    const section = document.createElement('div');
    section.className = 'content-row';

    // Header
    section.innerHTML = `
      <div class="row-header">
        <span class="row-title">${rowDef.label}</span>
        <span class="row-see-all">Explore All ›</span>
      </div>
      <div class="row-slider-wrapper">
        <button class="row-arrow prev" aria-label="Scroll left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div class="row-slider" data-row="${rowDef.id}"></div>
        <button class="row-arrow next" aria-label="Scroll right">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    `;

    const slider = section.querySelector('.row-slider');

    items.forEach((item, idx) => {
      slider.appendChild(buildCard(item, rowDef, idx));
    });

    // Arrow scroll
    const prevBtn = section.querySelector('.row-arrow.prev');
    const nextBtn = section.querySelector('.row-arrow.next');
    const scrollAmt = () => slider.clientWidth * 0.75;

    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -scrollAmt(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: scrollAmt(), behavior: 'smooth' });
    });

    return section;
  }

  // ── Build a single card ───────────────────────
  function buildCard(item, rowDef, idx) {
    const wrap = document.createElement('div');
    wrap.className = 'card' +
      (rowDef.numbered ? ' numbered' : '') +
      (rowDef.large    ? ' large'    : '');
    wrap.dataset.id = item.id;

    let imgHtml = '';
    // Use real image if available (action-1, scifi-1, drama-1, horror-1 exist)
    const realImages = {
      1: 'assets/images/poster_action_1.png',
      4: 'assets/images/poster_scifi_1.png',
      7: 'assets/images/poster_drama_1.png',
      12:'assets/images/poster_horror_1.png',
    };

    if (realImages[item.id]) {
      imgHtml = `
        <img class="card-img" src="${realImages[item.id]}" alt="${item.title}"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="card-gradient ${item.posterClass}" style="display:none;width:100%;height:100%;">
          <span class="card-gradient-title">${item.title}</span>
        </div>`;
    } else {
      imgHtml = `
        <div class="card-gradient ${item.posterClass}" style="width:100%;height:100%;">
          <span class="card-gradient-title">${item.title}</span>
        </div>`;
    }

    const progressHtml = item.progress
      ? `<div class="card-progress"><div class="card-progress-fill" style="width:${item.progress}%"></div></div>`
      : '';

    if (rowDef.numbered) {
      wrap.innerHTML = `
        <span class="card-number">${idx + 1}</span>
        <div class="card-img-wrap">${imgHtml}${progressHtml}</div>
      `;
    } else {
      wrap.innerHTML = `<div class="card-img-wrap">${imgHtml}${progressHtml}</div>`;
    }

    // Hover card
    attachHoverCard(wrap, item);

    // Click → modal
    wrap.addEventListener('click', () => openModal(item));

    return wrap;
  }

  // ── Hover Card ────────────────────────────────
  function attachHoverCard(cardEl, item) {
    let hoverCard = null;
    let showTimer = null;
    let hideTimer = null;

    function buildHoverCard() {
      const hc = document.createElement('div');
      hc.className = 'hover-card';

      const seasons = item.duration.includes('Season') ? item.duration : null;
      const progressHtml = item.progress
        ? `<div class="hc-progress-bar"><div class="hc-progress-fill" style="width:${item.progress}%"></div></div>`
        : '';

      hc.innerHTML = `
        <div class="hover-card-img card-gradient ${item.posterClass}"
             style="aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;">
          <span style="font-size:0.75rem;font-weight:700;color:rgba(255,255,255,0.9);text-align:center;padding:6px;">
            ${item.title}
          </span>
        </div>
        <div class="hover-card-body">
          <div class="hover-card-actions">
            <button class="hc-btn hc-btn-play" title="Play" data-action="hc-play">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </button>
            <button class="hc-btn" title="Add to My List" data-action="hc-list">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <button class="hc-btn" title="Like" data-action="hc-like">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
                <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
              </svg>
            </button>
            <span class="hc-spacer"></span>
            <button class="hc-btn" title="More Info" data-action="hc-info">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
          </div>
          <div class="hover-card-meta">
            <span class="hc-match">${item.match}% Match</span>
            <span class="hc-rating">${item.rating}</span>
            ${seasons ? `<span class="hc-seasons">${seasons}</span>` : `<span class="hc-seasons">${item.duration}</span>`}
          </div>
          <div class="hover-card-title">${item.title}</div>
          <div class="hover-card-genres">
            ${item.genre.map((g, i) => `
              <span class="hc-genre">${g}</span>
              ${i < item.genre.length - 1 ? '<span class="hc-dot"></span>' : ''}
            `).join('')}
          </div>
          ${progressHtml}
        </div>
      `;

      // Button actions
      hc.querySelector('[data-action="hc-play"]').addEventListener('click', e => {
        e.stopPropagation();
        showToast(`▶  Playing "${item.title}"… (demo mode)`);
      });

      hc.querySelector('[data-action="hc-list"]').addEventListener('click', e => {
        e.stopPropagation();
        showToast(`Added "${item.title}" to My List`);
      });

      hc.querySelector('[data-action="hc-like"]').addEventListener('click', e => {
        e.stopPropagation();
        showToast(`You liked "${item.title}"`);
      });

      hc.querySelector('[data-action="hc-info"]').addEventListener('click', e => {
        e.stopPropagation();
        hideHoverCard();
        openModal(item);
      });

      return hc;
    }

    function showHoverCard() {
      if (!hoverCard) {
        hoverCard = buildHoverCard();
        cardEl.style.position = 'relative';
        cardEl.appendChild(hoverCard);
      }

      // Position: center above card, shift if too close to edge
      const cardRect = cardEl.getBoundingClientRect();
      const hcW = parseFloat(getComputedStyle(document.documentElement)
        .getPropertyValue('--card-width')) * 1.5 || 300;

      let left = '50%';
      let transform = 'translateX(-50%)';
      let top = 'auto';
      let bottom = 'calc(100% + 6px)';

      // If card is in the bottom half, show above; else show below
      if (cardRect.bottom > window.innerHeight * 0.6) {
        bottom = 'calc(100% + 6px)';
        top = 'auto';
      } else {
        top = 'calc(100% + 6px)';
        bottom = 'auto';
      }

      Object.assign(hoverCard.style, {
        position: 'absolute',
        left,
        top,
        bottom,
        transform,
        zIndex: 50,
      });

      requestAnimationFrame(() => hoverCard.classList.add('visible'));
    }

    function hideHoverCard() {
      if (hoverCard) {
        hoverCard.classList.remove('visible');
        setTimeout(() => {
          hoverCard?.remove();
          hoverCard = null;
        }, 300);
      }
    }

    cardEl.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);
      showTimer = setTimeout(showHoverCard, 400);
    });

    cardEl.addEventListener('mouseleave', () => {
      clearTimeout(showTimer);
      hideTimer = setTimeout(hideHoverCard, 200);
    });
  }

  // ── Toast ─────────────────────────────────────
  function showToast(msg) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  // ── My List toggle (add to list) ─────────────
  let myList = JSON.parse(localStorage.getItem('netflixMyList') || '[]');

  function toggleMyList(id) {
    const idx = myList.indexOf(id);
    if (idx === -1) { myList.push(id); showToast('Added to My List'); }
    else            { myList.splice(idx, 1); showToast('Removed from My List'); }
    localStorage.setItem('netflixMyList', JSON.stringify(myList));
  }

  // ── Sign out ──────────────────────────────────
  document.querySelector('[data-action="signout"]')?.addEventListener('click', () => {
    localStorage.removeItem('netflixLoggedIn');
    window.location.href = 'index.html';
  });

});
