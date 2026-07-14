(function () {
  const urlParams = new URLSearchParams(window.location.search);
  const tourId = urlParams.get('id');

  async function loadTourDetails() {
    if (!tourId) {
      showError('Тур табылган жок');
      return;
    }

    showLoading();

    try {
      const [toursRes, categoriesRes, departuresRes] = await Promise.allSettled([
        apiFetchSingleTour(tourId),
        apiFetchCategories(),
        apiFetchDepartures(tourId),
      ]);

      const tours = toursRes.status === 'fulfilled' ? toursRes.value : [];
      const categories = categoriesRes.status === 'fulfilled' ? categoriesRes.value : [];
      const departures = departuresRes.status === 'fulfilled' ? departuresRes.value : [];

      const tour = Array.isArray(tours) ? tours[0] : null;
      if (!tour) {
        showError('Тур табылган жок');
        return;
      }

      const category = categories.find(c => String(c.id) === String(tour.category_id));
      renderHero(tour, category, departures);
      renderContent(tour, category, departures);
    } catch (err) {
      console.error(err);
      showError('Маалыматты жүктөө мүмкүн болгон жок');
    }
  }

  function showLoading() {
    const hero = document.getElementById('tourDetailsHero');
    const content = document.getElementById('tourDetailsContent');
    if (hero) hero.innerHTML = '<div class="hero-content"><div class="skeleton-card" style="min-height: 200px;"></div></div>';
    if (content) content.innerHTML = '<div style="grid-column: 1 / -1;"><div class="skeleton-card" style="min-height: 300px;"></div></div>';
  }

  function showError(msg) {
    const container = document.querySelector('.tour-details') || document.body;
    container.innerHTML = '<div class="container"><article class="glass-card empty-state">' + escapeHtml(msg) + '</article></div>';
  }

  function renderHero(tour, category, departures) {
    const hero = document.getElementById('tourDetailsHero');
    if (!hero) return;

    const image = tour.image_url || '';
    const title = getLocalizedTitle(tour.title) || 'Razak Travel';
    const location = getCategoryName(category);
    const date = formatDate(tour.date);
    const price = formatPrice(tour.price);
    const availableSeats = getAvailableSeats(tour, departures);

    hero.innerHTML = ''
      + '<div class="tour-image-bg" style="background-image: url(\'' + image + '\')"></div>'
      + '<div class="hero-content">'
        + '<h1>' + escapeHtml(title) + '</h1>'
        + '<div class="tour-meta">'
          + (location ? '<span>' + escapeHtml(location) + '</span>' : '')
          + (date ? '<span>' + date + '</span>' : '')
          + (price ? '<span>' + price + '</span>' : '')
          + (availableSeats !== null ? '<span>' + availableSeats + ' ' + t('availableSeats') + '</span>' : '')
        + '</div>'
      + '</div>';
  }

  function renderContent(tour, category, departures) {
    const container = document.getElementById('tourDetailsContent');
    if (!container) return;

    const description = tour.description || '';
    const price = Number(tour.price || 0);
    const date = tour.date || '';
    const categoryName = getCategoryName(category);
    const availableSeats = getAvailableSeats(tour, departures);
    const totalSeats = tour.total_seats || 0;

    let departuresHtml = '';
    if (departures.length) {
      departuresHtml = '<div class="description-card glass-card" style="margin-top: 18px;">'
        + '<h2>' + t('departures') + '</h2>'
        + '<div class="departures-list">'
        + departures.slice(0, 5).map(d => {
            const depDate = formatDate(d.departure_date);
            const retDate = formatDate(d.return_date);
            const depPrice = formatPrice(d.price || tour.price);
            const avail = (d.total_seats || 0) - (d.booked_seats || 0);
            return '<div class="departure-row">'
              + '<div><strong>' + depDate + '</strong>' + (retDate ? ' - ' + retDate : '') + '</div>'
              + '<div>' + depPrice + '</div>'
              + '<div>' + avail + ' ' + t('availableSeats') + '</div>'
            + '</div>';
          }).join('')
        + '</div>'
      + '</div>';
    }

    container.innerHTML = ''
      + '<div>'
        + '<div class="description-card glass-card">'
          + '<h2>' + t('aboutTour') + '</h2>'
          + '<p>' + escapeHtml(description) + '</p>'
        + '</div>'
        + departuresHtml
      + '</div>'
      + '<div class="tour-details-sidebar">'
        + '<div class="sidebar-card glass-card">'
          + '<div class="price-display">' + formatPrice(price) + '</div>'
          + '<div class="price-label">' + t('fromPrice') + '</div>'
          + '<div class="info-row"><span>' + t('fieldDate') + '</span><span>' + formatDate(date) + '</span></div>'
          + (categoryName ? '<div class="info-row"><span>' + t('Category') + '</span><span>' + escapeHtml(categoryName) + '</span></div>' : '')
          + (totalSeats ? '<div class="info-row"><span>' + t('totalSeats') + '</span><span>' + totalSeats + '</span></div>' : '')
          + (availableSeats !== null ? '<div class="info-row"><span>' + t('availableSeats') + '</span><span>' + availableSeats + '</span></div>' : '')
          + '<button class="btn btn-primary" style="margin-top: 18px; width: 100%;" onclick="window.location.href=\'booking.html?tourId=' + tour.id + '\'">' + t('bookNow') + '</button>'
        + '</div>'
        + '<div class="sidebar-card glass-card">'
          + '<h3>' + t('contactInfo') + '</h3>'
          + '<a class="btn btn-whatsapp" href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank" rel="noreferrer" style="width: 100%; margin-top: 10px;">' + t('bookViaWhatsapp') + '</a>'
        + '</div>'
      + '</div>';
  }

  function getAvailableSeats(tour, departures) {
    if (departures && departures.length) {
      const total = departures.reduce((sum, d) => sum + (d.total_seats || 0), 0);
      const booked = departures.reduce((sum, d) => sum + (d.booked_seats || 0), 0);
      return total - booked;
    }
    if (tour.total_seats != null && tour.booked_seats != null) {
      return tour.total_seats - tour.booked_seats;
    }
    return null;
  }

  function getCategoryName(category) {
    return category?.name || '';
  }

  function formatPrice(val) {
    return '$' + Number(val || 0).toLocaleString();
  }

  function formatDate(val) {
    if (!val) return '';
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
  }

  function escapeHtml(val) {
    return String(val || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  }

  function t(key) {
    const locale = document.documentElement.lang || 'en';
    const map = {
      aboutTour: { ky: 'Тур жөнүндө', ru: 'Об этом туре', en: 'About this tour', kk: 'Тур туралы', tr: 'Tur hakkında' },
      fromPrice: { ky: 'Баасы', ru: 'Цена', en: 'Price', kk: 'Бағасы', tr: 'Fiyat' },
      fieldDate: { ky: 'Дата', ru: 'Дата', en: 'Date', kk: 'Күні', tr: 'Tarih' },
      Category: { ky: 'Категория', ru: 'Категория', en: 'Category', kk: 'Категория', tr: 'Kategori' },
      totalSeats: { ky: 'Жалпы орун', ru: 'Всего мест', en: 'Total seats', kk: 'Барлығы орын', tr: 'Toplam yer' },
      availableSeats: { ky: 'Бош орун', ru: 'Свободно мест', en: 'Available seats', kk: 'Бос орын', tr: 'Boş yer' },
      bookNow: { ky: 'Брондоо', ru: 'Забронировать', en: 'Book Now', kk: 'Брондау', tr: 'Rezervasyon' },
      bookViaWhatsapp: { ky: 'WhatsApp аркылуу брондоо', ru: 'Забронировать в WhatsApp', en: 'Book on WhatsApp', kk: 'WhatsApp арқылы брондау', tr: 'WhatsApp\'tan rezervasyon' },
      departures: { ky: 'Чыгуу даталары', ru: 'Даты выезда', en: 'Departures', kk: 'Шығу күндері', tr: 'Kalkış tarihleri' },
      contactInfo: { ky: 'Байланыш', ru: 'Контакты', en: 'Contact', kk: 'Байланыс', tr: 'İletişim' },
    };
    const lang = locale === 'ky' ? 'ky' : locale;
    return map[key]?.[lang] ?? map[key]?.en ?? key;
  }

  loadTourDetails();
})();
