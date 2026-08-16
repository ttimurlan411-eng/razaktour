(function () {
  const urlParams = new URLSearchParams(window.location.search);
  const prefillTourId = urlParams.get('tourId');
  let categories = [];

  async function loadBookingPage() {
    try {
      if (!prefillTourId) return;

      const [toursRes, categoriesRes] = await Promise.allSettled([
        apiFetchSingleTour(prefillTourId),
        apiFetchCategories(),
      ]);

      const tours = toursRes.status === 'fulfilled' ? toursRes.value : [];
      categories = categoriesRes.status === 'fulfilled' ? categoriesRes.value : [];

      const tour = Array.isArray(tours) ? tours[0] : null;
      if (!tour) return;

      const category = categories.find(c => String(c.id) === String(tour.category_id));

      const tourIdInput = document.getElementById('tourId');
      const tourNameInput = document.getElementById('tourName');
      const tourPriceInput = document.getElementById('tourPrice');
      const categoryIdInput = document.getElementById('categoryId');
      const categoryNameInput = document.getElementById('categoryName');
      const selectedLabel = document.getElementById('selectedTourLabel');

      if (tourIdInput) tourIdInput.value = tour.id;
      if (tourNameInput) tourNameInput.value = getLocalizedTitle(tour.title) || '';
      if (tourPriceInput) tourPriceInput.value = tour.price || 0;
      if (categoryIdInput) categoryIdInput.value = category?.id || '';
      if (categoryNameInput) categoryNameInput.value = category?.name || '';
      if (selectedLabel) selectedLabel.textContent = t('selectedTour') + ': ' + (getLocalizedTitle(tour.title) || '');
    } catch (err) {
      console.error('Booking page init error:', err);
    }
  }

  function t(key) {
    const locale = document.documentElement.lang || 'en';
    const map = {
      selectedTour: { ky: 'Тандалган тур', ru: 'Выбранный тур', en: 'Selected tour', kk: 'Таңдалған тур', tr: 'Seçilen tur' },
      bookingSuccess: { ky: 'Брондоо жиберилди. Биз жакында байланышабыз.', ru: 'Бронь отправлена. Мы скоро свяжемся.', en: 'Booking sent. We will contact you soon.', kk: 'Бронь жіберілді. Біз жақында хабарласамыз.', tr: 'Rezervasyon gönderildi. Yakında sizinle iletişime geçeceğiz.' },
      bookingError: { ky: 'Брондоо жиберилген жок. Кайра аракет кылыңыз.', ru: 'Не удалось отправить бронь.', en: 'Booking could not be sent.', kk: 'Бронь жіберілмеді.', tr: 'Rezervasyon gönderilemedi.' },
    };
    const lang = locale === 'ky' ? 'ky' : locale;
    return map[key]?.[lang] ?? map[key]?.en ?? key;
  }

  loadBookingPage();

  const form = document.querySelector('.full-booking-page #bookingForm') || document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const formData = new FormData(this);

      const categoryName = formData.get('categoryName')?.toString().trim() || '';
      const tourName = formData.get('tourName')?.toString().trim() || '';

      let resolvedCategoryName = categoryName;
      if (!resolvedCategoryName) {
        const catId = formData.get('categoryId')?.toString() || '';
        const cat = categories.find(c => String(c.id) === String(catId));
        if (cat) resolvedCategoryName = cat.name || '';
      }

      console.log('CATEGORY:', resolvedCategoryName);
      console.log('TOUR:', tourName);

      const payload = {
        customer_name: formData.get('userName')?.toString().trim() || '',
        phone: formData.get('phoneNumber')?.toString().trim() || '',
        tour_id: formData.get('tourId')?.toString() || '',
        tour_name: tourName,
        category_name: resolvedCategoryName,
        departure_date: formData.get('departureDate') || null,
        seats: Number(formData.get('seatCount') || 1),
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      console.log('BOOKING PAYLOAD:', payload);

      const statusEl = document.getElementById('formStatus');
      if (statusEl) {
        statusEl.textContent = '...';
        statusEl.style.color = '';
      }

      const message = 'Жаңы бронь'
        + '\nКатегория: ' + resolvedCategoryName
        + '\nТур: ' + tourName
        + '\nАты: ' + payload.customer_name
        + '\nТел: ' + payload.phone
        + '\nДата: ' + (payload.departure_date || 'Көрсөтүлгөн эмес')
        + '\nКоноктор: ' + payload.seats;

      try {
        const result = await apiInsertBooking(payload);
        console.log('Booking inserted:', result);
        if (statusEl) {
          statusEl.textContent = t('bookingSuccess');
          statusEl.style.color = 'var(--teal)';
        }
        this.reset();
      } catch (err) {
        console.error('Booking insert failed:', err);
        if (statusEl) {
          statusEl.textContent = t('bookingError');
          statusEl.style.color = '#ef4444';
        }
        return;
      }

      try {
        setTimeout(() => {
          const waUrl = 'https://wa.me/996776660062?text=' + encodeURIComponent(message);
          window.open(waUrl, '_blank', 'noopener');
        }, 800);
      } catch (err) {
        console.error('Post-booking action failed:', err);
      }
    });
  }
})();
