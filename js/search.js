(function () {
  let allTours = [];
  let searchTimeout;

  function escapeHtml(value) {
    return String(value || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  }

  async function loadSearchData() {
    try {
      allTours = await apiFetchTours();
    } catch (err) {
      console.error('Search: Failed to load tours', err);
    }
  }

  function performSearch(query) {
    const container = document.getElementById('searchResults');
    if (!container) return;

    if (!query || query.length < 2) {
      container.innerHTML = '';
      container.classList.remove('is-active');
      return;
    }

    const q = query.toLowerCase().trim();
    const results = allTours.filter(tour => {
      const title = (tour.title || '').toLowerCase();
      const desc = (tour.description || '').toLowerCase();
      return title.includes(q) || desc.includes(q);
    });

    if (!results.length) {
      container.innerHTML = '<div class="glass-card empty-state" style="padding: 20px; margin: 0;">Турлар табылган жок: "' + escapeHtml(query) + '"</div>';
      container.classList.add('is-active');
      return;
    }

    container.innerHTML = results.slice(0, 6).map(tour => {
      const title = tour.title || 'Razak Travel';
      const image = tour.image_url || '';
      return '<a href="tour-detail.html?id=' + tour.id + '" class="glass-card search-result-item" style="display: flex; gap: 12px; padding: 12px; border-radius: 16px; align-items: center; margin-bottom: 4px;">'
        + (image ? '<div style="width: 56px; height: 56px; border-radius: 12px; flex-shrink: 0; background-size: cover; background-position: center; background-image: linear-gradient(180deg, rgba(3,8,12,0.3), rgba(3,8,12,0.7)), url(\'' + image + '\');"></div>' : '')
        + '<div>'
          + '<strong style="font-size: 0.95rem;">' + escapeHtml(title) + '</strong>'
          + '<div style="color: var(--muted); font-size: 0.82rem;">' + escapeHtml(tour.destination || '') + '</div>'
        + '</div>'
      + '</a>';
    }).join('');
    container.classList.add('is-active');
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    loadSearchData();
    searchInput.addEventListener('input', function () {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(function () { performSearch(searchInput.value); }, 300);
    });
    document.addEventListener('click', function (e) {
      const container = document.getElementById('searchResults');
      if (container && !e.target.closest('.search-bar')) {
        container.classList.remove('is-active');
      }
    });
  }
})();
