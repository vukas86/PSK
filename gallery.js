/**
 * ПСК Челик Смедерево – Логика за страницу Галерија
 * Подржава рутирање:
 *   /galerija
 *   /galerija/{kategorija}
 *   /galerija/{kategorija}/{godina}/{albumSlug}
 */

'use strict';

/* ==========================================================================
   1. СТАЊЕ АПЛИКАЦИЈЕ
   ========================================================================== */

const ALBUMS_STEP = 6;

const state = {
  view: 'categories', // 'categories' | 'category' | 'album'
  categoryId: null,
  selectedYear: 'all',
  searchQuery: '',
  visibleAlbumsLimit: ALBUMS_STEP,
  currentAlbum: null,
  lightboxPhotos: [],
  lightboxIndex: 0
};

/* ==========================================================================
   2. ПОМОЋНЕ ФУНКЦИЈЕ (Транслитерација, Fallback слика, URL рутирање)
   ========================================================================== */

function normalizeText(text) {
  const map = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ђ: 'dj', е: 'e', ж: 'z', з: 'z',
    и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o',
    п: 'p', р: 'r', с: 's', т: 't', ћ: 'c', у: 'u', ф: 'f', х: 'h', ц: 'c',
    ч: 'c', џ: 'dz', ш: 's', ć: 'c', č: 'c', ž: 'z', š: 's', đ: 'dj'
  };
  return String(text || '')
    .toLowerCase()
    .split('')
    .map((ch) => map[ch] || ch)
    .join('');
}

function formatAlbumCount(count) {
  if (count % 10 === 1 && count % 100 !== 11) return `${count} албум`;
  if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) return `${count} албума`;
  return `${count} албума`;
}

function attachImgFallback(imgEl, label) {
  imgEl.addEventListener('error', function onErr() {
    if (this.dataset.fallbackApplied) return;
    this.dataset.fallbackApplied = 'true';
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#06466B"/>
            <stop offset="100%" stop-color="#72C1F0"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <path d="M0 390 L210 190 L380 320 L550 150 L800 340 L800 500 L0 500 Z" fill="#042e47" opacity="0.65"/>
        <text x="40" y="455" fill="#ffffff" font-family="sans-serif" font-size="26" font-weight="700">${label || 'ПСК Челик Смедерево'}</text>
      </svg>`;
    this.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  });
}

function getRouteUrl(categoryId, year, slug) {
  let path = '/galerija';
  if (categoryId) path += `/${categoryId}`;
  if (year && slug) path += `/${year}/${slug}`;
  return path;
}

function navigateTo(categoryId = null, year = null, slug = null, push = true) {
  const targetUrl = getRouteUrl(categoryId, year, slug);

  if (push && window.location.protocol !== 'file:') {
    try {
      window.history.pushState({ categoryId, year, slug }, '', targetUrl);
    } catch (_) {
      window.location.hash = targetUrl;
    }
  } else if (push) {
    window.location.hash = targetUrl;
  }

  applyRoute(categoryId, year, slug);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function parseCurrentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  const rawPath = hash.startsWith('/galerija') ? hash : window.location.pathname;
  const clean = rawPath.replace(/^\/+|\/+$/g, '');
  const parts = clean.split('/');

  // parts[0] је "galerija" или "galerija.html"
  if (parts[0] === 'galerija' || parts[0] === 'galerija.html') {
    const cat = parts[1] || null;
    const year = parts[2] ? Number(parts[2]) : null;
    const slug = parts[3] || null;
    return { cat, year, slug };
  }
  return { cat: null, year: null, slug: null };
}

function applyRoute(categoryId, year, slug) {
  const validCat = GALLERY_CATEGORIES.find((c) => c.id === categoryId);

  if (!validCat) {
    state.view = 'categories';
    state.categoryId = null;
    state.currentAlbum = null;
    renderCategoriesView();
    return;
  }

  if (year && slug) {
    const foundAlbum = GALLERY_ALBUMS.find(
      (a) => a.category === validCat.id && a.year === Number(year) && a.slug === slug
    );
    if (foundAlbum) {
      state.view = 'album';
      state.categoryId = validCat.id;
      state.currentAlbum = foundAlbum;
      renderAlbumView(validCat, foundAlbum);
      return;
    }
  }

  state.view = 'category';
  state.categoryId = validCat.id;
  state.currentAlbum = null;
  state.selectedYear = 'all';
  state.searchQuery = '';
  state.visibleAlbumsLimit = ALBUMS_STEP;
  renderCategoryDetailView(validCat);
}

/* ==========================================================================
   3. ХЕРО, BREADCRUMB И ПРИКАЗ КАТЕГОРИЈА
   ========================================================================== */

function updateHeroAndBreadcrumb({ title, subtitle, description, image, breadcrumbs }) {
  document.getElementById('heroTitle').textContent = title;
  document.getElementById('heroSubtitle').textContent = subtitle;
  document.getElementById('heroDesc').textContent = description;

  const heroImg = document.getElementById('heroBgImg');
  if (image) {
    heroImg.src = image;
    heroImg.alt = title;
  }

  const nav = document.getElementById('breadcrumbNav');
  nav.innerHTML = '';

  breadcrumbs.forEach((crumb, idx) => {
    const isLast = idx === breadcrumbs.length - 1;
    if (idx > 0) {
      const sep = document.createElement('span');
      sep.className = 'breadcrumb-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '/';
      nav.appendChild(sep);
    }

    if (isLast) {
      const current = document.createElement('span');
      current.className = 'breadcrumb-current';
      current.textContent = crumb.label;
      nav.appendChild(current);
    } else if (crumb.href) {
      const link = document.createElement('a');
      link.href = crumb.href;
      link.textContent = crumb.label;
      nav.appendChild(link);
    } else if (crumb.onClick) {
      const link = document.createElement('a');
      link.href = crumb.route || '#';
      link.textContent = crumb.label;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        crumb.onClick();
      });
      nav.appendChild(link);
    }
  });
}

function toggleViewPanels(activeId) {
  ['categoriesView', 'categoryDetailView', 'albumDetailView'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.hidden = id !== activeId;
  });
}

function renderCategoriesView() {
  toggleViewPanels('categoriesView');
  document.title = 'Галерија | ПСК Челик Смедерево';

  updateHeroAndBreadcrumb({
    title: 'Галерија',
    subtitle: 'Успеси, успони и авантуре које памтимо.',
    description: 'Завирите у нашу архиву планинарских акција, оријентиринга и алпинистичких подухвата.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85',
    breadcrumbs: [
      { label: 'Почетна', href: 'index.html' },
      { label: 'Галерија' }
    ]
  });

  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = '';

  GALLERY_CATEGORIES.forEach((cat) => {
    const albumCount = GALLERY_ALBUMS.filter((a) => a.category === cat.id).length;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'category-card';
    card.setAttribute('aria-label', `Отвори категорију ${cat.name} (${formatAlbumCount(albumCount)})`);

    card.innerHTML = `
      <img src="${cat.coverImage}" alt="${cat.coverAlt}" class="category-card-img" loading="lazy">
      <div class="category-card-gradient"></div>
      <span class="category-count-pill">${formatAlbumCount(albumCount)}</span>
      <div class="category-card-body">
        <h3 class="category-card-title">${cat.name}</h3>
        <p class="category-card-desc">${cat.description}</p>
        <span class="category-card-cta">
          <span>Отвори галерију</span>
          <span class="arrow-shift" aria-hidden="true">→</span>
        </span>
      </div>
    `;

    attachImgFallback(card.querySelector('img'), cat.name);
    card.addEventListener('click', () => navigateTo(cat.id));
    grid.appendChild(card);
  });
}

/* ==========================================================================
   4. ПРИКАЗ КАТЕГОРИЈЕ И АЛБУМА ПО ГОДИНАМА
   ========================================================================== */

function renderCategoryDetailView(category) {
  toggleViewPanels('categoryDetailView');
  document.title = `${category.name} – Галерија | ПСК Челик Смедерево`;

  updateHeroAndBreadcrumb({
    title: category.name,
    subtitle: 'Успеси, успони и авантуре које памтимо.',
    description: category.heroDescription,
    image: category.coverImage,
    breadcrumbs: [
      { label: 'Почетна', href: 'index.html' },
      { label: 'Галерија', route: '/galerija', onClick: () => navigateTo() },
      { label: category.name }
    ]
  });

  // Брзо пребацивање између категорија
  const switcher = document.getElementById('categorySwitcher');
  switcher.innerHTML = '';
  GALLERY_CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-tab-btn${cat.id === category.id ? ' active' : ''}`;
    btn.textContent = cat.name;
    btn.addEventListener('click', () => navigateTo(cat.id));
    switcher.appendChild(btn);
  });

  // Филтери по годинама (од најновије ка најстаријој)
  const categoryAlbums = GALLERY_ALBUMS.filter((a) => a.category === category.id);
  const years = [...new Set(categoryAlbums.map((a) => a.year))].sort((a, b) => b - a);

  const yearGroup = document.getElementById('yearFilterGroup');
  yearGroup.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `year-pill-btn${state.selectedYear === 'all' ? ' active' : ''}`;
  allBtn.textContent = 'Све године';
  allBtn.addEventListener('click', () => {
    state.selectedYear = 'all';
    state.visibleAlbumsLimit = ALBUMS_STEP;
    renderCategoryDetailView(category);
  });
  yearGroup.appendChild(allBtn);

  years.forEach((yr) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `year-pill-btn${state.selectedYear === yr ? ' active' : ''}`;
    btn.textContent = `${yr}.`;
    btn.addEventListener('click', () => {
      state.selectedYear = yr;
      state.visibleAlbumsLimit = ALBUMS_STEP;
      renderCategoryDetailView(category);
    });
    yearGroup.appendChild(btn);
  });

  const searchInput = document.getElementById('albumSearchInput');
  searchInput.value = state.searchQuery;

  renderFilteredAlbums(category);
}

function renderFilteredAlbums(category) {
  const container = document.getElementById('albumsByYearContainer');
  const loadMoreWrap = document.getElementById('loadMoreWrap');
  const query = normalizeText(state.searchQuery.trim());

  let filtered = GALLERY_ALBUMS.filter((a) => a.category === category.id);

  if (state.selectedYear !== 'all') {
    filtered = filtered.filter((a) => a.year === state.selectedYear);
  }

  if (query) {
    filtered = filtered.filter((a) =>
      normalizeText(`${a.title} ${a.description} ${a.year}`).includes(query)
    );
  }

  // Сортирање од најновије године ка најстаријој
  filtered.sort((a, b) => b.year - a.year);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <strong>Нема пронађених албума</strong> за изабрану годину или појам претраге.
      </div>`;
    loadMoreWrap.hidden = true;
    return;
  }

  const visibleAlbums = filtered.slice(0, state.visibleAlbumsLimit);
  loadMoreWrap.hidden = filtered.length <= state.visibleAlbumsLimit;

  // Груписање видљивих албума по годинама
  const grouped = new Map();
  visibleAlbums.forEach((album) => {
    if (!grouped.has(album.year)) grouped.set(album.year, []);
    grouped.get(album.year).push(album);
  });

  container.innerHTML = '';

  grouped.forEach((albums, year) => {
    const yearSection = document.createElement('div');
    yearSection.className = 'year-group-block';

    yearSection.innerHTML = `
      <div class="year-group-header">
        <h2 class="year-badge-title">${year}.</h2>
        <div class="year-group-line"></div>
        <span class="year-group-count">${formatAlbumCount(albums.length)}</span>
      </div>
      <div class="albums-grid"></div>
    `;

    const albumsGrid = yearSection.querySelector('.albums-grid');

    albums.forEach((album) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'album-card';
      card.setAttribute('aria-label', `${album.title}, ${album.date} – ${album.photos.length} фотографија`);

      card.innerHTML = `
        <div class="album-card-media">
          <img src="${album.coverImage}" alt="${album.title}" loading="lazy">
          <span class="album-year-tag">${album.year}.</span>
          <span class="album-photo-count">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm2 10h9l-2.8-3.7-2.2 2.9-1.6-2L6 15z"/>
            </svg>
            <span>${album.photos.length} фото</span>
          </span>
        </div>
        <div class="album-card-body">
          <span class="album-card-date">${album.date}</span>
          <h3 class="album-card-title">${album.title}</h3>
          <div class="album-card-footer">
            <span>Отвори албум</span>
            <span class="arrow-shift" aria-hidden="true">→</span>
          </div>
        </div>
      `;

      attachImgFallback(card.querySelector('img'), album.title);
      card.addEventListener('click', () => navigateTo(category.id, album.year, album.slug));
      albumsGrid.appendChild(card);
    });

    container.appendChild(yearSection);
  });
}

/* ==========================================================================
   5. ПРИКАЗ ПОЈЕДИНАЧНОГ АЛБУМА И СВИХ ФОТОГРАФИЈА
   ========================================================================== */

function renderAlbumView(category, album) {
  toggleViewPanels('albumDetailView');
  document.title = `${album.title} (${album.year}) | ПСК Челик Смедерево`;

  updateHeroAndBreadcrumb({
    title: album.title,
    subtitle: `${category.name} • ${album.year}.`,
    description: album.description,
    image: album.coverImage,
    breadcrumbs: [
      { label: 'Почетна', href: 'index.html' },
      { label: 'Галерија', route: '/galerija', onClick: () => navigateTo() },
      { label: category.name, route: `/galerija/${category.id}`, onClick: () => navigateTo(category.id) },
      { label: `${album.year}.`, route: `/galerija/${category.id}`, onClick: () => {
        navigateTo(category.id);
        state.selectedYear = album.year;
        renderCategoryDetailView(category);
      }},
      { label: album.title }
    ]
  });

  document.getElementById('backToCategoryLabel').textContent = `Назад на ${category.name}`;
  document.getElementById('backToCategoryBtn').onclick = () => navigateTo(category.id);

  document.getElementById('albumInfoCard').innerHTML = `
    <div>
      <h2>${album.title}</h2>
      <p>${album.description}</p>
    </div>
    <div class="album-info-badges">
      <span class="album-meta-chip">${category.name}</span>
      <span class="album-meta-chip">${album.date}</span>
      <span class="album-meta-chip">${album.photos.length} фотографија</span>
    </div>
  `;

  const photosGrid = document.getElementById('albumPhotosGrid');
  photosGrid.innerHTML = '';

  album.photos.forEach((photo, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'photo-tile';
    tile.setAttribute('aria-label', `Отвори фотографију ${index + 1}: ${photo.caption || album.title}`);

    tile.innerHTML = `
      <img src="${photo.url}" alt="${photo.caption || album.title}" loading="lazy">
      <div class="photo-tile-overlay">
        <span>${photo.caption || album.title}</span>
        <span>${index + 1} / ${album.photos.length}</span>
      </div>
    `;

    attachImgFallback(tile.querySelector('img'), photo.caption || album.title);
    tile.addEventListener('click', () => openLightbox(album.photos, index, album.title));
    photosGrid.appendChild(tile);
  });
}

/* ==========================================================================
   6. LIGHTBOX (ТАСТАТУРА + БРОЈАЧ + TOUCH SWIPE НА МОБИЛНИМ)
   ========================================================================== */

const lightbox = document.getElementById('archiveLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');

function showLightboxPhoto(index, albumTitle) {
  const total = state.lightboxPhotos.length;
  if (total === 0) return;

  state.lightboxIndex = (index + total) % total;
  const photo = state.lightboxPhotos[state.lightboxIndex];

  lightboxImg.src = photo.url;
  lightboxImg.alt = photo.caption || albumTitle || 'Фотографија из галерије';
  lightboxCaption.textContent = photo.caption ? `${albumTitle} — ${photo.caption}` : albumTitle;
  lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${total}`;
}

function openLightbox(photos, startIndex, albumTitle) {
  state.lightboxPhotos = photos;
  state.currentAlbumTitle = albumTitle;
  showLightboxPhoto(startIndex, albumTitle);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

function initLightboxControls() {
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () =>
    showLightboxPhoto(state.lightboxIndex - 1, state.currentAlbumTitle)
  );
  document.getElementById('lightboxNext')?.addEventListener('click', () =>
    showLightboxPhoto(state.lightboxIndex + 1, state.currentAlbumTitle)
  );

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Тастатура: лево/десно + ESC
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxPhoto(state.lightboxIndex - 1, state.currentAlbumTitle);
    if (e.key === 'ArrowRight') showLightboxPhoto(state.lightboxIndex + 1, state.currentAlbumTitle);
  });

  // Мобилно превлачење прстом лево/десно (Touch Swipe)
  let touchStartX = 0;
  let touchEndX = 0;
  const swipeArea = document.getElementById('lightboxSwipeArea');

  swipeArea?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  swipeArea?.addEventListener(
    'touchend',
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          showLightboxPhoto(state.lightboxIndex - 1, state.currentAlbumTitle);
        } else {
          showLightboxPhoto(state.lightboxIndex + 1, state.currentAlbumTitle);
        }
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   7. ХЕДЕР, МОБИЛНИ МЕНИ, ПРЕТРАГА, ДЕЉЕЊЕ И НАЗАД НА ВРХ
   ========================================================================== */

function initHeaderAndUtilities() {
  const header = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mainNav = document.getElementById('mainNav');
  const backToTopBtn = document.getElementById('backToTopBtn');

  hamburgerBtn?.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 24);
      backToTopBtn?.classList.toggle('visible', y > 400);
    },
    { passive: true }
  );

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Дугме "Све категорије"
  document.getElementById('backToCategoriesBtn')?.addEventListener('click', () => navigateTo());

  // Претрага албума
  const searchInput = document.getElementById('albumSearchInput');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.visibleAlbumsLimit = ALBUMS_STEP;
    const cat = GALLERY_CATEGORIES.find((c) => c.id === state.categoryId);
    if (cat) renderFilteredAlbums(cat);
  });

  // Лупица у хедеру: фокус на претрагу (ако си на почетној категорији, отвара Планинарење и фокусира претрагу)
  document.getElementById('headerSearchFocusBtn')?.addEventListener('click', () => {
    if (state.view !== 'category') {
      navigateTo('planinarenje');
    }
    setTimeout(() => document.getElementById('albumSearchInput')?.focus(), 120);
  });

  // Дугме "Прикажи још"
  document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
    state.visibleAlbumsLimit += ALBUMS_STEP;
    const cat = GALLERY_CATEGORIES.find((c) => c.id === state.categoryId);
    if (cat) renderFilteredAlbums(cat);
  });

  // Копирање линка за директно дељење албума
  const shareBtn = document.getElementById('shareAlbumBtn');
  const shareText = document.getElementById('shareAlbumText');
  shareBtn?.addEventListener('click', async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      shareText.textContent = 'Линк копиран!';
    } catch (_) {
      shareText.textContent = shareUrl;
    }
    setTimeout(() => {
      shareText.textContent = 'Подели албум';
    }, 2200);
  });

  // Назад / Напред дугме у прегледачу
  window.addEventListener('popstate', () => {
    const { cat, year, slug } = parseCurrentRoute();
    applyRoute(cat, year, slug);
  });

  window.addEventListener('hashchange', () => {
    const { cat, year, slug } = parseCurrentRoute();
    applyRoute(cat, year, slug);
  });
}

/* ==========================================================================
   8. ИНИЦИЈАЛИЗАЦИЈА
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  attachImgFallback(document.getElementById('heroBgImg'), 'Галерија ПСК Челик');
  initHeaderAndUtilities();
  initLightboxControls();

  const { cat, year, slug } = parseCurrentRoute();
  applyRoute(cat, year, slug);
});