/**
 * tour-detail.js
 * Single tour detail page — gallery, itinerary, booking widget, similar tours.
 * Uses Supabase REST via api.js (select-only, no service_role).
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '996776660062';
  var urlParams = new URLSearchParams(window.location.search);
  var tourId = urlParams.get('id');

  // Localised UI strings (Kyrgyz-first, fallback to English)
  var STR = {
    ky: {
      aboutTour: 'Тур жөнүндө',
      itinerary: 'Күндөн-күнгө маршрут',
      incExc: 'Эмне кирет / кирбейт',
      guests: 'Коноктор',
      perPerson: 'адам башына',
      total: 'Жалпы баа',
      bookNow: 'Брондоо',
      bookWhatsapp: 'WhatsApp аркылуу',
      bookFormTitle: 'Брондоо',
      submitBooking: 'Бронь жөнөтүү',
      bookingSuccess: 'Брондоо жиберилди. Биз жакында байланышабыз.',
      bookingError: 'Брондоо жиберилген жок. Кайра аракет кылыңыз.',
      noTour: 'Тур табылган жок',
      noItinerary: 'Маршрут али кошула элек.',
      noIncExc: 'Маалымат даярдалууда.',
      similarTours: 'Окшош турлар',
      noSimilar: 'Окшош турлар жок.',
      available: 'Бош орун',
      lowSeats: 'Аз калды',
      noSeats: 'Орун жок',
      seats: 'Орун',
      duration: 'Узактыгы',
      days: 'күн',
      difficulty: 'Татаалдык',
      languages: 'Тилдер',
      lightboxOf: ' / ',
      errorTitle: 'Ката кетти',
      errorMsg: 'Маалыматты жүктөө мүмкүн болгон жок.',
      emptyTitle: 'Тур табылган жок',
      emptyMsg: 'Сураныч, URL дарегин текшерип көрүңүз.',
      dayShort: 'Күн',
    },
    ru: {
      aboutTour: 'О туре',
      itinerary: 'Маршрут по дням',
      incExc: 'Что входит / не входит',
      guests: 'Гостей',
      perPerson: 'за человека',
      total: 'Итого',
      bookNow: 'Забронировать',
      bookWhatsapp: 'Забронировать в WhatsApp',
      bookFormTitle: 'Бронирование',
      submitBooking: 'Отправить бронь',
      bookingSuccess: 'Бронь отправлена. Мы скоро свяжемся.',
      bookingError: 'Не удалось отправить бронь.',
      noTour: 'Тур не найден',
      noItinerary: 'Маршрут ещё не добавлен.',
      noIncExc: 'Информация готовится.',
      similarTours: 'Похожие туры',
      noSimilar: 'Похожих туров нет.',
      available: 'Свободно мест',
      lowSeats: 'Мало мест',
      noSeats: 'Нет мест',
      seats: 'Мест',
      duration: 'Длительность',
      days: 'дней',
      difficulty: 'Сложность',
      languages: 'Языки',
      lightboxOf: ' / ',
      errorTitle: 'Ошибка',
      errorMsg: 'Не удалось загрузить данные.',
      emptyTitle: 'Тур не найден',
      emptyMsg: 'Пожалуйста, проверьте URL.',
      dayShort: 'День',
    },
    en: {
      aboutTour: 'About this tour',
      itinerary: 'Day-by-day itinerary',
      incExc: 'What\'s included / excluded',
      guests: 'Guests',
      perPerson: 'per person',
      total: 'Total',
      bookNow: 'Book Now',
      bookWhatsapp: 'Book on WhatsApp',
      bookFormTitle: 'Booking',
      submitBooking: 'Send booking',
      bookingSuccess: 'Booking sent. We will contact you soon.',
      bookingError: 'Booking could not be sent.',
      noTour: 'Tour not found',
      noItinerary: 'Itinerary not yet available.',
      noIncExc: 'Details are being prepared.',
      similarTours: 'Similar tours',
      noSimilar: 'No similar tours found.',
      available: 'Available seats',
      lowSeats: 'Low availability',
      noSeats: 'Sold out',
      seats: 'seats',
      duration: 'Duration',
      days: 'days',
      difficulty: 'Difficulty',
      languages: 'Languages',
      lightboxOf: ' / ',
      errorTitle: 'Error',
      errorMsg: 'Could not load tour data.',
      emptyTitle: 'Tour not found',
      emptyMsg: 'Please check the URL.',
      dayShort: 'Day',
    },
  };

  var locale = 'ky';
  function s(key) {
    return (STR[locale] && STR[locale][key]) || STR.en[key] || key;
  }

  // State
  var currentTour = null;
  var currentCategory = null;
  var similarTours = [];
  var galleryImages = [];
  var galleryIndex = 0;
  var guestCount = 1;

  // ============================================================
  // Helpers
  // ============================================================
  function esc(val) {
    return String(val || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLocalizedTitle(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') {
      try { obj = JSON.parse(obj); } catch (e) { return obj; }
    }
    return obj[locale] || obj.kg || obj.ru || obj.en || '';
  }

  function formatPrice(val) {
    return '$' + Number(val || 0).toLocaleString();
  }

  function formatDate(val) {
    if (!val) return '';
    var d = new Date(val);
    if (isNaN(d.getTime())) return '';
    var localeMap = { ky: 'ky-KG', ru: 'ru-RU', en: 'en-US' };
    return new Intl.DateTimeFormat(localeMap[locale] || 'en-US', {
      day: '2-digit', month: 'short', year: 'numeric',
    }).format(d);
  }

  function getAvailableSeats(tour) {
    if (tour.total_seats != null) {
      var total = Number(tour.total_seats) || 0;
      var booked = Number(tour.booked_seats) || 0;
      var reserved = Number(tour.reserved_seats) || 0;
      return total - booked - reserved;
    }
    return null;
  }

  function renderStars(rating) {
    var r = Math.round(Number(rating) || 0);
    var full = '&#9733;'.repeat(r);
    var empty = '&#9734;'.repeat(Math.max(0, 5 - r));
    return full + empty;
  }

  // ============================================================
  // Loading / Error / Empty states
  // ============================================================
  function showLoading() {
    var header = document.getElementById('tourHeader');
    if (header) {
      header.innerHTML =
        '<div class="skeleton skeleton-title"></div>' +
        '<div class="skeleton skeleton-text" style="width:40%"></div>' +
        '<div class="skeleton skeleton-text" style="width:60%"></div>';
    }
    var desc = document.getElementById('tourDescription');
    if (desc) {
      desc.innerHTML =
        '<div class="skeleton skeleton-text"></div>' +
        '<div class="skeleton skeleton-text" style="width:90%"></div>' +
        '<div class="skeleton skeleton-text" style="width:75%"></div>' +
        '<div class="skeleton skeleton-text" style="width:85%"></div>';
    }
  }

  function showError() {
    var main = document.querySelector('main');
    if (!main) return;
    main.innerHTML =
      '<div class="container" style="padding:80px 0;">' +
        '<div class="empty-state error-state">' +
          '<div class="empty-icon">&#9888;</div>' +
          '<h3>' + s('errorTitle') + '</h3>' +
          '<p>' + s('errorMsg') + '</p>' +
          '<a href="tours.html" class="btn btn-outline" style="margin-top:20px;">Турларга кайтуу</a>' +
        '</div>' +
      '</div>';
  }

  function showEmpty() {
    var main = document.querySelector('main');
    if (!main) return;
    main.innerHTML =
      '<div class="container" style="padding:80px 0;">' +
        '<div class="empty-state">' +
          '<div class="empty-icon">&#128269;</div>' +
          '<h3>' + s('emptyTitle') + '</h3>' +
          '<p>' + s('emptyMsg') + '</p>' +
          '<a href="tours.html" class="btn btn-outline" style="margin-top:20px;">Турларга кайтуу</a>' +
        '</div>' +
      '</div>';
  }

  // ============================================================
  // Gallery
  // ============================================================
  function buildGalleryImages(tour) {
    var images = [];
    if (Array.isArray(tour.gallery) && tour.gallery.length) {
      images = tour.gallery.filter(function (u) { return !!u; });
    }
    if (!images.length && tour.image_url) {
      images = [tour.image_url];
    }
    return images;
  }

  function renderGallery() {
    var mainImg = document.getElementById('galleryMainImg');
    var badge = document.getElementById('galleryBadge');
    var thumbs = document.getElementById('galleryThumbs');
    var mainContainer = document.getElementById('galleryMain');

    if (!galleryImages.length) {
      mainContainer.style.display = 'none';
      return;
    }

    // Main image
    mainImg.src = galleryImages[0];
    mainImg.alt = getLocalizedTitle(currentTour.title) || 'Razak Tour';

    // Badge
    if (galleryImages.length > 1) {
      badge.textContent = galleryImages.length + ' ' + s('seats');
      badge.style.display = '';
    } else {
      badge.style.display = 'none';
    }

    // Thumbnails
    if (galleryImages.length > 1) {
      thumbs.innerHTML = galleryImages.map(function (url, i) {
        return '<div class="gallery-thumb' + (i === 0 ? ' is-active' : '') + '" role="option" aria-selected="' + (i === 0) + '" data-index="' + i + '">' +
          '<img src="' + esc(url) + '" alt="Сүрөт ' + (i + 1) + '" loading="lazy" />' +
        '</div>';
      }).join('');
    } else {
      thumbs.innerHTML = '';
    }
  }

  function setGalleryImage(index) {
    if (index < 0 || index >= galleryImages.length) return;
    galleryIndex = index;

    var mainImg = document.getElementById('galleryMainImg');
    if (mainImg) {
      mainImg.src = galleryImages[index];
    }

    // Update active thumbnail
    var thumbs = document.querySelectorAll('.gallery-thumb');
    for (var i = 0; i < thumbs.length; i++) {
      var isActive = i === index;
      thumbs[i].classList.toggle('is-active', isActive);
      thumbs[i].setAttribute('aria-selected', String(isActive));
    }
  }

  // ============================================================
  // Lightbox
  // ============================================================
  function openLightbox(index) {
    if (!galleryImages.length) return;
    galleryIndex = index || 0;

    var lb = document.getElementById('lightbox');
    var img = document.getElementById('lightboxImg');
    var counter = document.getElementById('lightboxCounter');

    img.src = galleryImages[galleryIndex];
    img.alt = getLocalizedTitle(currentTour.title) + ' — ' + (galleryIndex + 1);
    counter.textContent = (galleryIndex + 1) + s('lightboxOf') + galleryImages.length;

    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function lightboxPrev() {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    var img = document.getElementById('lightboxImg');
    var counter = document.getElementById('lightboxCounter');
    img.src = galleryImages[galleryIndex];
    counter.textContent = (galleryIndex + 1) + s('lightboxOf') + galleryImages.length;
  }

  function lightboxNext() {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    var img = document.getElementById('lightboxImg');
    var counter = document.getElementById('lightboxCounter');
    img.src = galleryImages[galleryIndex];
    counter.textContent = (galleryIndex + 1) + s('lightboxOf') + galleryImages.length;
  }

  // ============================================================
  // Tour Header
  // ============================================================
  function renderTourHeader() {
    var el = document.getElementById('tourHeader');
    if (!el || !currentTour) return;

    var title = getLocalizedTitle(currentTour.title) || 'Razak Tour';
    var catName = currentCategory ? (currentCategory.name || '') : '';
    var rating = Number(currentTour.rating) || 0;
    var reviewCount = Number(currentTour.review_count) || 0;
    var price = Number(currentTour.price) || 0;
    var location = currentTour.location || catName || '';
    var duration = currentTour.duration_days || '';
    var difficulty = currentTour.difficulty || '';
    var languages = Array.isArray(currentTour.languages) ? currentTour.languages : [];
    var seats = getAvailableSeats(currentTour);

    // Seats badge
    var seatsHtml = '';
    if (seats !== null) {
      var seatClass = 'seats-available';
      var seatText = seats + ' ' + s('seats');
      if (seats === 0) {
        seatClass = 'seats-none';
        seatText = s('noSeats');
      } else if (seats <= 3) {
        seatClass = 'seats-low';
        seatText = seats + ' ' + s('lowSeats');
      }
      seatsHtml = '<span class="tour-seats-badge ' + seatClass + '">' + seatText + '</span>';
    }

    var metaItems = '';
    if (location) {
      metaItems += '<span class="meta-item"><span class="meta-icon" aria-hidden="true">&#128205;</span> ' + esc(location) + '</span>';
    }
    if (duration) {
      metaItems += '<span class="meta-item"><span class="meta-icon" aria-hidden="true">&#128197;</span> ' + duration + ' ' + s('days') + '</span>';
    }
    if (difficulty) {
      metaItems += '<span class="meta-item"><span class="meta-icon" aria-hidden="true">&#9968;</span> ' + esc(difficulty) + '</span>';
    }
    if (languages.length) {
      metaItems += '<span class="meta-item"><span class="meta-icon" aria-hidden="true">&#127760;</span> ' + esc(languages.join(', ')) + '</span>';
    }

    el.innerHTML =
      // Category pill
      (catName ? '<span class="tour-category-pill">' + esc(catName) + '</span>' : '') +
      // Rating
      (rating ? '<span class="tour-rating"><span class="stars">' + renderStars(rating) + '</span> ' + rating.toFixed(1) +
        (reviewCount ? ' <span class="tour-review-count">(' + reviewCount + ')</span>' : '') +
      '</span>' : '') +
      // Title
      '<h1 class="tour-title">' + esc(title) + '</h1>' +
      // Meta row
      (metaItems ? '<div class="tour-meta-row">' + metaItems + '</div>' : '') +
      // Price row
      '<div class="tour-price-row">' +
        '<span class="tour-price">' + formatPrice(price) + '</span>' +
        '<span class="tour-price-label">' + s('perPerson') + '</span>' +
        seatsHtml +
      '</div>';

    // Update breadcrumb
    var bc = document.getElementById('bcTourName');
    if (bc) bc.textContent = title;
  }

  // ============================================================
  // Description
  // ============================================================
  function renderDescription() {
    var el = document.getElementById('tourDescription');
    if (!el || !currentTour) return;
    var desc = currentTour.description || '';
    el.textContent = desc || s('noItinerary');
  }

  // ============================================================
  // Itinerary
  // ============================================================
  function renderItinerary() {
    var card = document.getElementById('itineraryCard');
    var list = document.getElementById('itineraryList');
    if (!card || !list || !currentTour) return;

    var itinerary = currentTour.itinerary;
    if (!Array.isArray(itinerary) || !itinerary.length) {
      card.style.display = 'none';
      return;
    }

    card.style.display = '';
    card.querySelector('h2').textContent = s('itinerary');

    list.innerHTML = itinerary.map(function (item, i) {
      var dayNum = item.day || (i + 1);
      var title = item.title || (s('dayShort') + ' ' + dayNum);
      var desc = item.description || '';
      var meals = item.meals || '';
      var accommodation = item.accommodation || '';

      var tags = '';
      if (meals) tags += '<span class="itinerary-tag">&#127860; ' + esc(meals) + '</span>';
      if (accommodation) tags += '<span class="itinerary-tag">&#127968; ' + esc(accommodation) + '</span>';

      return '<div class="itinerary-item">' +
        '<div class="itinerary-timeline">' +
          '<div class="itinerary-dot">' + dayNum + '</div>' +
          '<div class="itinerary-line"></div>' +
        '</div>' +
        '<div class="itinerary-body">' +
          '<h4>' + esc(title) + '</h4>' +
          (desc ? '<p>' + esc(desc) + '</p>' : '') +
          (tags ? '<div class="itinerary-tags">' + tags + '</div>' : '') +
        '</div>' +
      '</div>';
    }).join('');
  }

  // ============================================================
  // Included / Excluded
  // ============================================================
  function renderIncExc() {
    var card = document.getElementById('incExcCard');
    var grid = document.getElementById('incExcGrid');
    if (!card || !grid || !currentTour) return;

    var included = Array.isArray(currentTour.included_items) ? currentTour.included_items : [];
    var excluded = Array.isArray(currentTour.excluded_items) ? currentTour.excluded_items : [];

    if (!included.length && !excluded.length) {
      card.style.display = 'none';
      return;
    }

    card.style.display = '';
    card.querySelector('h2').textContent = s('incExc');

    var html = '';

    if (included.length) {
      html += '<div><h3 style="font-family:Fraunces,serif;font-size:1.05rem;font-weight:600;margin-bottom:10px;color:var(--success);">&#10003; Кирет:</h3>';
      html += '<div class="inc-exc-list">';
      html += included.map(function (item) {
        return '<div class="inc-exc-item included">' +
          '<span class="check-icon">&#10003;</span>' +
          '<span>' + esc(item) + '</span>' +
        '</div>';
      }).join('');
      html += '</div></div>';
    }

    if (excluded.length) {
      html += '<div><h3 style="font-family:Fraunces,serif;font-size:1.05rem;font-weight:600;margin-bottom:10px;color:var(--error);">&#10007; Кирбейт:</h3>';
      html += '<div class="inc-exc-list">';
      html += excluded.map(function (item) {
        return '<div class="inc-exc-item excluded">' +
          '<span class="check-icon">&#10007;</span>' +
          '<span>' + esc(item) + '</span>' +
        '</div>';
      }).join('');
      html += '</div></div>';
    }

    grid.innerHTML = html;
  }

  // ============================================================
  // Booking Widget
  // ============================================================
  function renderBookingWidget() {
    if (!currentTour) return;

    var price = Number(currentTour.price) || 0;
    var seats = getAvailableSeats(currentTour);
    var location = currentTour.location || (currentCategory ? currentCategory.name : '') || '';
    var duration = currentTour.duration_days || '';

    // Price per person
    var widgetPrice = document.getElementById('widgetPrice');
    if (widgetPrice) widgetPrice.textContent = formatPrice(price);

    // Info rows
    var info = document.getElementById('widgetInfo');
    if (info) {
      var rows = '';
      if (location) rows += '<div class="widget-info-row"><span class="info-label">Локация</span><span class="info-value">' + esc(location) + '</span></div>';
      if (duration) rows += '<div class="widget-info-row"><span class="info-label">' + s('duration') + '</span><span class="info-value">' + duration + ' ' + s('days') + '</span></div>';
      if (seats !== null) {
        var seatLabel = seats > 0 ? seats + ' ' + s('seats') : s('noSeats');
        rows += '<div class="widget-info-row"><span class="info-label">' + s('available') + '</span><span class="info-value">' + seatLabel + '</span></div>';
      }
      info.innerHTML = rows;
    }

    // Disable booking if no seats
    var bookBtn = document.getElementById('bookBtn');
    var whatsappBtn = document.getElementById('whatsappBtn');
    var guestPlus = document.getElementById('guestPlus');
    if (seats !== null && seats <= 0) {
      if (bookBtn) { bookBtn.disabled = true; bookBtn.textContent = s('noSeats'); }
      if (whatsappBtn) whatsappBtn.disabled = true;
      if (guestPlus) guestPlus.disabled = true;
    }

    updateTotalPrice();
  }

  function updateTotalPrice() {
    if (!currentTour) return;
    var price = Number(currentTour.price) || 0;
    var total = price * guestCount;
    var totalEl = document.getElementById('totalPrice');
    if (totalEl) totalEl.textContent = formatPrice(total);
  }

  // ============================================================
  // Similar Tours
  // ============================================================
  function renderSimilarTours() {
    var section = document.getElementById('similarSection');
    var grid = document.getElementById('similarGrid');
    if (!section || !grid) return;

    if (!similarTours.length) {
      section.style.display = 'none';
      return;
    }

    section.style.display = '';
    grid.innerHTML = similarTours.map(function (tour) {
      var title = getLocalizedTitle(tour.title) || 'Razak Tour';
      var price = Number(tour.price) || 0;
      var image = tour.image_url || '';
      var location = tour.location || '';
      var duration = tour.duration_days || '';

      return '<a href="tour-detail.html?id=' + tour.id + '" class="similar-card">' +
        '<div class="similar-card-image" style="background-image: url(\'' + esc(image) + '\')"></div>' +
        '<div class="similar-card-body">' +
          '<h3>' + esc(title) + '</h3>' +
          '<span class="similar-price">' + formatPrice(price) + '</span>' +
          '<div class="similar-meta">' +
            (location ? '<span>&#128205; ' + esc(location) + '</span>' : '') +
            (duration ? '<span>&#128197; ' + duration + ' күн</span>' : '') +
          '</div>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  // ============================================================
  // Booking Form (Modal)
  // ============================================================
  function openBookingModal() {
    if (!currentTour) return;
    var modal = document.getElementById('bookingModal');
    if (!modal) return;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var tourIdEl = document.getElementById('tourId');
    var tourNameEl = document.getElementById('tourName');
    var tourPriceEl = document.getElementById('tourPrice');
    var catIdEl = document.getElementById('categoryId');
    var catNameEl = document.getElementById('categoryName');
    var label = document.getElementById('selectedTourLabel');
    var statusEl = document.getElementById('formStatus');
    var seatCountEl = document.querySelector('[name="seatCount"]');

    if (tourIdEl) tourIdEl.value = currentTour.id || '';
    if (tourNameEl) tourNameEl.value = getLocalizedTitle(currentTour.title);
    if (tourPriceEl) tourPriceEl.value = currentTour.price || 0;
    if (catIdEl) catIdEl.value = currentTour.category_id || '';
    if (catNameEl) catNameEl.value = currentCategory ? currentCategory.name : '';
    if (label) label.textContent = getLocalizedTitle(currentTour.title);
    if (statusEl) {
      statusEl.textContent = '';
      statusEl.style.color = '';
    }
    if (seatCountEl) seatCountEl.value = guestCount;

    var userName = document.getElementById('userName');
    if (userName) userName.focus();
  }

  function closeBookingModal() {
    var modal = document.getElementById('bookingModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    var statusEl = document.getElementById('formStatus');
    if (statusEl) {
      statusEl.textContent = '';
      statusEl.style.color = '';
    }
  }

  async function submitBooking(e) {
    e.preventDefault();
    var form = new FormData(e.currentTarget);
    var statusEl = document.getElementById('formStatus');

    var payload = {
      customer_name: (form.get('userName') || '').toString().trim(),
      phone: (form.get('phoneNumber') || '').toString().trim(),
      tour_id: form.get('tourId') || '',
      tour_name: form.get('tourName') || '',
      category_name: form.get('categoryName') || '',
      departure_date: form.get('departureDate') || null,
      seats: Number(form.get('seatCount') || 1),
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    if (statusEl) {
      statusEl.textContent = '...';
      statusEl.style.color = '';
    }

    var message = 'Жаңы бронь' +
      '\nТур: ' + payload.tour_name +
      '\nАты: ' + payload.customer_name +
      '\nТел: ' + payload.phone +
      '\nДата: ' + (payload.departure_date || 'Көрсөтүлгөн эмес') +
      '\nКоноктор: ' + payload.seats;

    try {
      await apiInsertBooking(payload);
      if (statusEl) {
        statusEl.textContent = s('bookingSuccess');
        statusEl.style.color = 'var(--success)';
      }
      e.currentTarget.reset();
    } catch (err) {
      console.error('Booking failed:', err);
      if (statusEl) {
        statusEl.textContent = s('bookingError');
        statusEl.style.color = 'var(--error)';
      }
      return;
    }

    try {
      setTimeout(function () {
        var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
        window.open(waUrl, '_blank', 'noopener');
      }, 800);
      setTimeout(closeBookingModal, 2500);
    } catch (err) {
      console.error('Post-booking action failed:', err);
    }
  }

  // ============================================================
  // WhatsApp Quick Actions
  // ============================================================
  function setupWhatsapp() {
    var toggle = document.getElementById('floatingWhatsappToggle');
    var panel = document.getElementById('floatingWhatsappPanel');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', function () {
      panel.classList.toggle('is-open');
    });

    panel.addEventListener('click', function (e) {
      var link = e.target.closest('[data-whatsapp-action]');
      if (!link) return;
      e.preventDefault();
      var msgs = {
        book: 'Салам Razak Tour, мен тур брондоону каалайм.',
        question: 'Салам Razak Tour, турлар тууралуу суроом бар.',
        vip: 'Салам Razak Tour, VIP тур тууралуу маалымат алгым келет.',
        custom: 'Салам Razak Tour, мага ыңгайлаштырылган маршрут керек.',
      };
      var msg = encodeURIComponent(msgs[link.dataset.whatsappAction] || msgs.book);
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg, '_blank', 'noopener');
      panel.classList.remove('is-open');
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && !toggle.contains(e.target)) {
        panel.classList.remove('is-open');
      }
    });
  }

  // ============================================================
  // Scroll to top
  // ============================================================
  function setupScrollToTop() {
    var btn = document.getElementById('scrollToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-visible', window.scrollY > 400);
    });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // Mobile menu
  // ============================================================
  function setupMobileMenu() {
    var toggle = document.querySelector('.mobile-menu-toggle');
    var panel = document.getElementById('navPanel');
    if (!toggle || !panel) return;

    toggle.addEventListener('click', function () {
      var isOpen = panel.classList.toggle('is-open');
      toggle.classList.toggle('is-active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    panel.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        panel.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ============================================================
  // Gallery interactions
  // ============================================================
  function setupGalleryInteractions() {
    // Click main image → lightbox
    var mainEl = document.getElementById('galleryMain');
    if (mainEl) {
      mainEl.addEventListener('click', function () {
        openLightbox(galleryIndex);
      });
      mainEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(galleryIndex);
        }
      });
    }

    // Thumbnail clicks
    var thumbs = document.getElementById('galleryThumbs');
    if (thumbs) {
      thumbs.addEventListener('click', function (e) {
        var thumb = e.target.closest('.gallery-thumb');
        if (!thumb) return;
        var idx = parseInt(thumb.dataset.index, 10);
        if (!isNaN(idx)) setGalleryImage(idx);
      });
    }

    // Lightbox controls
    var lbClose = document.getElementById('lightboxClose');
    var lbPrev = document.getElementById('lightboxPrev');
    var lbNext = document.getElementById('lightboxNext');
    var lb = document.getElementById('lightbox');

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', lightboxPrev);
    if (lbNext) lbNext.addEventListener('click', lightboxNext);

    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLightbox();
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!lb || !lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    });
  }

  // ============================================================
  // Guest counter
  // ============================================================
  function setupGuestCounter() {
    var minus = document.getElementById('guestMinus');
    var plus = document.getElementById('guestPlus');
    var display = document.getElementById('guestCount');

    if (minus) {
      minus.addEventListener('click', function () {
        if (guestCount > 1) {
          guestCount--;
          if (display) display.textContent = guestCount;
          minus.disabled = guestCount <= 1;
          updateTotalPrice();
        }
      });
    }

    if (plus) {
      plus.addEventListener('click', function () {
        var seats = getAvailableSeats(currentTour);
        var max = seats !== null ? seats : 50;
        if (guestCount < max) {
          guestCount++;
          if (display) display.textContent = guestCount;
          minus.disabled = false;
          plus.disabled = guestCount >= max;
          updateTotalPrice();
        }
      });
    }
  }

  // ============================================================
  // Booking button & WhatsApp button in widget
  // ============================================================
  function setupWidgetButtons() {
    var bookBtn = document.getElementById('bookBtn');
    var whatsappBtn = document.getElementById('whatsappBtn');

    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        openBookingModal();
      });
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function () {
        var title = getLocalizedTitle(currentTour.title) || 'Тур';
        var price = Number(currentTour.price) || 0;
        var total = price * guestCount;
        var msg = encodeURIComponent(
          'Салам Razak Tour!\n' +
          'Тур: ' + title + '\n' +
          'Коноктор: ' + guestCount + '\n' +
          'Жалпы баа: ' + formatPrice(total) + '\n' +
          'Брондоону каалайм.'
        );
        window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg, '_blank', 'noopener');
      });
    }
  }

  // ============================================================
  // Booking modal close
  // ============================================================
  function setupBookingModalClose() {
    document.addEventListener('click', function (e) {
      if (e.target.matches('[data-close-modal]')) closeBookingModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeBookingModal();
    });
  }

  // ============================================================
  // Booking form
  // ============================================================
  function setupBookingForm() {
    var form = document.getElementById('bookingForm');
    if (form) form.addEventListener('submit', submitBooking);
  }

  // ============================================================
  // Init
  // ============================================================
  async function init() {
    setupMobileMenu();
    setupScrollToTop();
    setupWhatsapp();
    setupGalleryInteractions();
    setupGuestCounter();
    setupWidgetButtons();
    setupBookingModalClose();
    setupBookingForm();

    if (!tourId) {
      showEmpty();
      return;
    }

    showLoading();

    try {
      // Fetch tour + categories in parallel
      var results = await Promise.allSettled([
        apiFetchSingleTour(tourId),
        apiFetchCategories(),
      ]);

      var tours = results[0].status === 'fulfilled' ? results[0].value : [];
      var categories = results[1].status === 'fulfilled' ? results[1].value : [];

      currentTour = Array.isArray(tours) ? tours[0] : null;
      if (!currentTour) {
        showEmpty();
        return;
      }

      currentCategory = categories.find(function (c) {
        return String(c.id) === String(currentTour.category_id);
      });

      // Build gallery images
      galleryImages = buildGalleryImages(currentTour);

      // Render all sections
      renderGallery();
      renderTourHeader();
      renderDescription();
      renderItinerary();
      renderIncExc();
      renderBookingWidget();

      // Fetch similar tours (same category, exclude current)
      try {
        var similarRes = await apiFetch(
          'tours',
          'select=*&category_id=eq.' + currentTour.category_id +
          '&id=neq.' + tourId +
          '&order=created_at.desc' +
          '&limit=3'
        );
        similarTours = Array.isArray(similarRes) ? similarRes.slice(0, 3) : [];
      } catch (e) {
        similarTours = [];
      }

      renderSimilarTours();

    } catch (err) {
      console.error('Failed to load tour:', err);
      showError();
    }
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
