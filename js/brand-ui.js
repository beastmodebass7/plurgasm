/* brand-ui.js: brand card + detail modal shared by category.html and brands.html.
   Load with defer AFTER data.js. The homepage has its own versions in main.js. */
(function () {
  'use strict';

  const data       = window.PLURGASM_DATA || {};
  const brands     = data.brands     || [];
  const categories = data.categories || [];

  /* Brands added in admin.html (localStorage, this browser only) */
  try {
    const extra = JSON.parse(localStorage.getItem('pg_admin_brands') || '[]');
    if (extra.length) brands.push(...extra);
  } catch (e) {}

  /* Fill in any missing ids: the card and modal both look brands up by id */
  brands.forEach(b => {
    if (!b.id) b.id = b.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  });

  /* '$–$$$' covers levels 1..3; 'Varies' covers none */
  function parsePriceLevels(p) {
    const runs = (p || '').match(/\$+/g);
    if (!runs || !runs.length) return [];
    const lens = runs.map(r => Math.min(r.length, 4));
    const min = Math.min(...lens), max = Math.max(...lens);
    const out = [];
    for (let l = min; l <= max; l++) out.push(String(l));
    return out;
  }

  function priceChipClass(p) {
    if (!p) return 'chip-neutral';
    if (p.startsWith('$$$$') || p.startsWith('$$$–')) return 'chip-priceLux';
    if (p.startsWith('$$$') || p.startsWith('$$–$$$'))  return 'chip-priceHi';
    if (p.startsWith('$$')  || p.startsWith('$–$$'))    return 'chip-priceMid';
    if (p === '$') return 'chip-price';
    return 'chip-neutral';
  }

  /* ── CARD ── */
  function renderBrandCard(b) {
    return `
      <div class="brand-card" onclick="openBrandModal('${b.id}')">
        <div class="brand-badge ${b.badgeCls}">${b.badge}</div>
        <div class="brand-info">
          <p class="brand-name">${b.name}</p>
          <div class="brand-meta">
            <span class="brand-price ${b.priceCls}">${b.price}</span>
            <span class="brand-ship">⏱ ${b.ship}</span>
            <span class="brand-loc"><img src="images/icons/icon-pin.webp" class="icon-pin-inline" alt="location"> ${b.loc}</span>
          </div>
          <p class="brand-style">${b.style}</p>
          <p class="brand-desc">${b.desc}</p>
          ${b.ig ? `<a class="brand-ig-btn" href="https://instagram.com/${b.ig.replace('@', '')}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${b.ig}</a>` : ''}
        </div>
      </div>
    `;
  }

  /* ── MODAL (needs the #brand-modal markup on the page) ── */
  function openBrandModal(id) {
    const b = brands.find(x => x.id === id);
    if (!b) return;
    const igHandle = b.ig ? b.ig.replace(/^@/, '') : null;
    const hasUrl   = b.url && b.url !== '#';
    const catLabel = (categories.find(c => c.id === b.cat) || {}).label || b.cat;

    document.getElementById('brand-modal-content').innerHTML = `
      <div class="bm-header">
        <div class="bm-badge ${b.badgeCls}">${b.badge}</div>
        <div class="bm-title-group">
          <p class="bm-name">${b.name}</p>
          <p class="bm-cat">${catLabel} &nbsp;·&nbsp; ${b.loc}</p>
        </div>
      </div>
      <div class="bm-chips">
        <span class="bm-chip ${priceChipClass(b.price)}"><span class="bm-chip-icon">💰</span>${b.price || 'Price varies'}</span>
        ${b.ship ? `<span class="bm-chip chip-neutral"><span class="bm-chip-icon">⏱</span>${b.ship}</span>` : ''}
        ${b.loc  ? `<span class="bm-chip chip-neutral"><span class="bm-chip-icon"><img src="images/icons/icon-pin.webp" class="icon-pin-inline" alt="location"></span>${b.loc}</span>` : ''}
        ${b.ig   ? `<span class="bm-chip chip-neutral"><span class="bm-chip-icon">📱</span>${b.ig}</span>` : ''}
      </div>
      <div class="bm-body">
        <div>
          <p class="bm-section-label">About</p>
          <p class="bm-desc">${b.desc}</p>
        </div>
        <div>
          <p class="bm-section-label">What They Sell</p>
          <p class="bm-style-text">${b.style}</p>
        </div>
        ${b.note ? `<div><p class="bm-section-label">Community Notes</p><div class="bm-note">${b.note}</div></div>` : ''}
        ${b.tags && b.tags.length ? `<div><p class="bm-section-label">Tags</p><div class="bm-tags">${b.tags.map(t => `<span class="bm-tag">${t}</span>`).join('')}</div></div>` : ''}
      </div>
      <div class="bm-links">
        ${b.amazonAffiliate ? `<p class="bm-disclosure">Affiliate link: we may earn a commission at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.</p>` : ''}
        ${hasUrl
          ? `<a href="${b.url}" target="_blank" rel="${b.amazonAffiliate ? 'sponsored noopener' : 'noopener'}" class="bm-link-btn bm-link-primary">Visit Website →</a>`
          : `<span class="bm-link-btn bm-link-ghost" style="cursor:default;opacity:0.5;">No website listed</span>`}
        ${igHandle ? `<a href="https://instagram.com/${igHandle}" target="_blank" rel="noopener" class="brand-ig-btn">@${igHandle}</a>` : ''}
        <button onclick="closeBrandModal()" class="bm-link-btn bm-link-ghost" style="margin-left:auto;">Close</button>
      </div>
    `;

    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.getElementById('brand-modal').classList.add('open');
  }

  function closeBrandModal() {
    const modal = document.getElementById('brand-modal');
    /* no-op when already closed, so Escape doesn't jump the page to the top */
    if (!modal || !modal.classList.contains('open')) return;
    const scrollY = document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, parseInt(scrollY || '0') * -1);
    modal.classList.remove('open');
  }

  document.addEventListener('click', e => {
    if (e.target === document.getElementById('brand-modal')) closeBrandModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeBrandModal();
  });

  window.openBrandModal  = openBrandModal;
  window.closeBrandModal = closeBrandModal;
  window.PlurBrandUI = { brands, categories, renderBrandCard, parsePriceLevels };
})();
