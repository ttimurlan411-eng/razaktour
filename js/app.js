const WHATSAPP_NUMBER = '996776660062';

const state = {
  locale: 'kg',
  tours: [],
  categories: [],
  departures: [],
  activeCategory: 'all',
  selectedTour: null,
};

const translations = {
  kg: {
    brandTag: 'Премиум туристтик студия',
    menuTours: 'Турлар',
    menuDestinations: 'Багыттар',
    menuAbout: 'Биз жөнүндө',
    menuContact: 'Байланыш',
    whatsappNow: 'WhatsApp',
    heroEyebrow: 'Кыргызстан боюнча премиум саякаттар',
    heroTitle: 'Кыргызстан боюнча премиум кинематографиялык саякаттар.',
    heroDescription: 'Тоолор, көлдөр жана өзгөчө маршруттар эл аралык люкс саякат брендинин деңгээлинде сунушталат.',
    bookViaWhatsapp: 'WhatsApp аркылуу брондоо',
    exploreTours: 'Турларды көрүү',
    statTours: 'Премиум тур',
    statDestinations: 'Багыт',
    statBookings: 'Иштелген бронь',
    toursEyebrow: 'Тандалган коллекция',
    toursTitle: 'Кинематографиялык маанайдагы люкс турлар',
    toursDescription: 'Каталогдогу турлар тез, таза жана премиум тажрыйба менен көрсөтүлөт.',
    destinationsEyebrow: 'Атмосфералуу жерлер',
    destinationsTitle: 'Жөн гана жер эмес, маанай тартуулаган багыттар',
    destinationsDescription: 'Категориялардан жүктөлгөн минималдуу премиум карточкалар.',
    aboutEyebrow: 'Эмне үчүн Razak Travel',
    aboutTitle: 'Биринчи көрүнүштөн акыркы брондоого чейин премиум таасир',
    aboutDescription: 'Кинематографиялык визуал, ишенимдүү жергиликтүү тажрыйба жана жылмакай тейлөө менен эл аралык деңгээлдеги саякат образын түзөбүз.',
    aboutPointOneTitle: 'WhatsApp биринчи орунда',
    aboutPointOneBody: 'Суроо, брондоо, VIP өтүнүч жана жеке маршрут бир эле ыңгайлуу байланышка бириктирилген.',
    aboutPointTwoTitle: 'Көп тилдүү түшүнүктүүлүк',
    aboutPointTwoBody: 'Кыргызча, Русский, English жана Қазақша интерфейстери кардарга ишеним жана ыңгайлуулук берет.',
    aboutPointThreeTitle: 'Динамикалык каталог',
    aboutPointThreeBody: 'Турлар, категориялар жана брондоолор Supabase базаңыз менен түз иштейт.',
    contactEyebrow: 'Байланыш',
    contactTitle: 'Таза, түз жана ишенимдүү',
    contactDescription: 'Кардарлар чындап колдонгон негизги каналдар гана калтырылды.',
    contactWhatsapp: 'WhatsApp',
    contactInstagram: 'Instagram',
    contactCall: 'Чалуу',
    branchOne: 'Филиал 1',
    branchTwo: 'Филиал 2',
    footerTag: 'Кыргызстан боюнча люкс туристтик студия.',
    bookingEyebrow: 'Саякатыңызды брондоңуз',
    bookingTitle: 'Премиум тур брондоо',
    fieldName: 'Атыңыз',
    fieldPhone: 'Телефон / WhatsApp',
    fieldDate: 'Каалаган дата',
    fieldSeats: 'Конок саны',
    fieldNotes: 'Эскертүү',
    submitBooking: 'Бронь жөнөтүү',
    bookNow: 'Брондоо',
    quickBook: 'Тур брондоо',
    quickQuestion: 'Суроо берүү',
    quickVip: 'VIP тур',
    quickCustom: 'Жеке маршрут',
    allCategories: 'Баары',
    fromPrice: 'Баасы',
    noTours: 'Азырынча турлар табылган жок.',
    noCategories: 'Категориялар жүктөлгөн жок.',
    selectedTour: 'Тандалган тур',
    bookingSuccess: 'Брондоо жиберилди. Биз жакында байланышабыз.',
    bookingError: 'Брондоо жиберилген жок. Кайра аракет кылыңыз же WhatsApp жазыңыз.',
    loadingError: 'Маалымат жүктөөдө ката кетти. Кийинчерээк кайра кириңиз.',
    destinationFallback: 'Кыргызстан',
    testimonialsTitle: 'Кардарлар эмне дейт',
    readMore: 'Толук окуу',
    bookTour: 'Турду брондоо',
    loadingTours: 'Турлар жүктөлүүдө...',
    availableSeats: 'Бош орун',
    bookViaWhatsapp: 'WhatsApp аркылуу брондоо',
    duration: 'Узактыгы',
    toursPageTitle: 'Биздин Турлар',
    toursPageDescription: 'Кыргызстандын эң укмуштуу жерлерине биздин эң мыкты турларды табыңыз.',
    searchPlaceholder: 'Турларды издөө...',
    breadcrumbHome: 'Башкы',
    breadcrumbTourDetails: 'Тур тууралуу',
    categoriesPageTitle: 'Багыттар',
    categoriesPageDescription: 'Кыргызстандагы премиум багыттарды изилдеңиз.',
    bookingPageTitle: 'Тур брондөө',
    bookingPageDescription: 'Төмөндөгү маалыматтарды толтуруңуз, биз WhatsApp аркылуу бир нече мүнөт ичинде жооп беребиз.',
    faqTitle: 'Көп берилүүчү суроолор',
    faqQuestion1: 'Кантип тур брондой алам?',
    faqAnswer1: 'Жогорудагы форманы толтуруңуз же бизге WhatsApp аркылуу түз кайрылыңыз.',
    faqQuestion2: 'Кандай төлөм ыкмаларын кабыл аласыздар?',
    faqAnswer2: 'Биз банктык котормолорду, мобилдик акчаны жана накталай төлөмдөрдү кабыл алабыз.',
    faqQuestion3: 'Брондомду жокко чыгаруу же өзгөртүү мүмкүнбү?',
    faqAnswer3: 'Ооба, сиз турга 48 саат калганга чейин жокко чыгаруу же өзгөртүү мүмкүн.',
    faqQuestion4: 'Транспорт камтылганбы?',
    faqAnswer4: 'Көпчүлүк турларга турак жайыңыздан алып кетүү жана жеткирүү кирет.',
    contactPageTitle: 'Байланыш',
    contactPageDescription: 'Биз жардам берүүгө даярбыз. Өзүңүзгө ыңгайлуу канал аркылуу кайрылыңыз.',
  },
  ru: {
    brandTag: 'Премиальная туристическая студия',
    menuTours: 'Туры',
    menuDestinations: 'Направления',
    menuAbout: 'О нас',
    menuContact: 'Контакты',
    whatsappNow: 'WhatsApp',
    heroEyebrow: 'Премиальные путешествия по Кыргызстану',
    heroTitle: 'Премиальные кинематографичные путешествия по Кыргызстану.',
    heroDescription: 'Горы, озера и индивидуальные маршруты подаются как продукт международного luxury-бренда.',
    bookViaWhatsapp: 'Забронировать в WhatsApp',
    exploreTours: 'Смотреть туры',
    statTours: 'Премиум-туров',
    statDestinations: 'Направлений',
    statBookings: 'Обработано броней',
    toursEyebrow: 'Фирменная коллекция',
    toursTitle: 'Luxury-туры с кинематографичной атмосферой',
    toursDescription: 'Туры из каталога в быстром, чистом и премиальном интерфейсе.',
    destinationsEyebrow: 'Выверенные направления',
    destinationsTitle: 'Места с атмосферой, а не с шумом',
    destinationsDescription: 'Минималистичные премиальные карточки из таблицы категорий.',
    aboutEyebrow: 'Почему Razak Travel',
    aboutTitle: 'Премиальное впечатление от первого экрана до финального бронирования',
    aboutDescription: 'Кинематографичная подача, сильная локальная экспертиза и уверенный сервис создают ощущение международного бренда.',
    aboutPointOneTitle: 'Удобство через WhatsApp',
    aboutPointOneBody: 'Быстрые заявки, бронь, VIP-запросы и индивидуальные маршруты в одном канале.',
    aboutPointTwoTitle: 'Ясность на четырех языках',
    aboutPointTwoBody: 'Кыргызча, Русский, English и Қазақша помогают говорить с клиентом понятнее и увереннее.',
    aboutPointThreeTitle: 'Динамический каталог',
    aboutPointThreeBody: 'Туры, категории и бронирования подключены к вашему текущему Supabase-бэкенду.',
    contactEyebrow: 'Контакты',
    contactTitle: 'Чисто, премиально и надежно',
    contactDescription: 'Только те каналы связи, которые реально нужны клиенту.',
    contactWhatsapp: 'WhatsApp',
    contactInstagram: 'Instagram',
    contactCall: 'Позвонить',
    branchOne: 'Филиал 1',
    branchTwo: 'Филиал 2',
    footerTag: 'Luxury travel studio по Кыргызстану.',
    bookingEyebrow: 'Забронируйте путешествие',
    bookingTitle: 'Забронировать премиальный тур',
    fieldName: 'Ваше имя',
    fieldPhone: 'Телефон / WhatsApp',
    fieldDate: 'Желаемая дата',
    fieldSeats: 'Гостей',
    fieldNotes: 'Комментарий',
    submitBooking: 'Отправить бронь',
    bookNow: 'Забронировать',
    quickBook: 'Забронировать тур',
    quickQuestion: 'Задать вопрос',
    quickVip: 'VIP тур',
    quickCustom: 'Индивидуальный маршрут',
    allCategories: 'Все',
    fromPrice: 'Цена',
    noTours: 'Пока туры не найдены.',
    noCategories: 'Категории не загружены.',
    selectedTour: 'Выбранный тур',
    bookingSuccess: 'Бронь отправлена. Мы скоро свяжемся с вами.',
    bookingError: 'Не удалось отправить бронь. Попробуйте снова или напишите в WhatsApp.',
    loadingError: 'Не удалось загрузить данные. Попробуйте позже.',
    destinationFallback: 'Кыргызстан',
    testimonialsTitle: 'Что говорят клиенты',
    readMore: 'Читать далее',
    bookTour: 'Забронировать тур',
    loadingTours: 'Загрузка туров...',
    availableSeats: 'Свободно мест',
    bookViaWhatsapp: 'Забронировать в WhatsApp',
    duration: 'Длительность',
    toursPageTitle: 'Наши Туры',
    toursPageDescription: 'Откройте для себя лучшие туры по самым захватывающим местам Кыргызстана.',
    searchPlaceholder: 'Поиск туров...',
    breadcrumbHome: 'Главная',
    breadcrumbTourDetails: 'О туре',
    categoriesPageTitle: 'Направления',
    categoriesPageDescription: 'Исследуйте премиальные направления по Кыргызстану.',
    bookingPageTitle: 'Забронировать тур',
    bookingPageDescription: 'Заполните форму ниже, и мы ответим вам в течение нескольких минут через WhatsApp.',
    faqTitle: 'Часто задаваемые вопросы',
    faqQuestion1: 'Как забронировать тур?',
    faqAnswer1: 'Заполните форму выше или свяжитесь с нами напрямую в WhatsApp.',
    faqQuestion2: 'Какие способы оплаты вы принимаете?',
    faqAnswer2: 'Мы принимаем банковские переводы, мобильные деньги и наличные.',
    faqQuestion3: 'Можно ли отменить или перенести бронь?',
    faqAnswer3: 'Да, вы можете отменить или перенести бронь за 48 часов до тура.',
    faqQuestion4: 'Транспорт включен?',
    faqAnswer4: 'Большинство туров включает трансфер из вашего отеля.',
    contactPageTitle: 'Контакты',
    contactPageDescription: 'Мы готовы помочь. Свяжитесь с нами через удобный для вас канал.',
  },
  en: {
    brandTag: 'Luxury tourism studio',
    menuTours: 'Tours',
    menuDestinations: 'Destinations',
    menuAbout: 'About',
    menuContact: 'Contact',
    whatsappNow: 'WhatsApp',
    heroEyebrow: 'Premium Kyrgyzstan journeys',
    heroTitle: 'Premium cinematic journeys across Kyrgyzstan.',
    heroDescription: 'Discover mountain escapes, lake horizons, and tailored luxury routes crafted with the calm confidence of an international travel brand.',
    bookViaWhatsapp: 'Book on WhatsApp',
    exploreTours: 'Explore Tours',
    statTours: 'Premium tours',
    statDestinations: 'Destinations',
    statBookings: 'Bookings handled',
    toursEyebrow: 'Signature collection',
    toursTitle: 'Luxury tours with cinematic energy',
    toursDescription: 'Dynamic tours from your catalog, presented with a premium, fast, mobile-first experience.',
    destinationsEyebrow: 'Refined destinations',
    destinationsTitle: 'Places with atmosphere, not noise',
    destinationsDescription: 'Minimal destination cards generated from your categories table.',
    aboutEyebrow: 'Why Razak Travel',
    aboutTitle: 'Designed to feel premium from first glance to final booking',
    aboutDescription: 'We combine cinematic storytelling, trusted local knowledge, and polished service to create a travel brand that feels international, elegant, and effortless.',
    aboutPointOneTitle: 'WhatsApp-first convenience',
    aboutPointOneBody: 'Quick inquiry, booking support, VIP requests, and custom itinerary planning in one premium flow.',
    aboutPointTwoTitle: 'Multi-language clarity',
    aboutPointTwoBody: 'Кыргызча, Русский, English, and Қазақша interfaces for easier communication and stronger trust.',
    aboutPointThreeTitle: 'Dynamic catalog',
    aboutPointThreeBody: 'Tours, categories, and bookings sync with your existing Supabase backend without complicated architecture.',
    contactEyebrow: 'Contact',
    contactTitle: 'Clean, direct, and trustworthy',
    contactDescription: 'Reach Razak Travel through the channels your clients actually want to use.',
    contactWhatsapp: 'WhatsApp',
    contactInstagram: 'Instagram',
    contactCall: 'Call',
    branchOne: 'Branch 1',
    branchTwo: 'Branch 2',
    footerTag: 'Luxury tourism studio across Kyrgyzstan.',
    bookingEyebrow: 'Reserve your journey',
    bookingTitle: 'Book a premium tour',
    fieldName: 'Name',
    fieldPhone: 'Phone / WhatsApp',
    fieldDate: 'Preferred date',
    fieldSeats: 'Guests',
    fieldNotes: 'Notes',
    submitBooking: 'Send booking',
    bookNow: 'Book Now',
    quickBook: 'Book Tour',
    quickQuestion: 'Ask Question',
    quickVip: 'VIP Tour',
    quickCustom: 'Custom Trip',
    allCategories: 'All',
    fromPrice: 'Price',
    noTours: 'No tours available yet.',
    noCategories: 'No categories loaded.',
    selectedTour: 'Selected tour',
    bookingSuccess: 'Booking sent. We will contact you soon.',
    bookingError: 'Booking could not be sent. Please try again or message us on WhatsApp.',
    loadingError: 'We could not load the data. Please try again later.',
    destinationFallback: 'Kyrgyzstan',
    testimonialsTitle: 'What clients say',
    readMore: 'Read more',
    bookTour: 'Book Tour',
    loadingTours: 'Loading tours...',
    availableSeats: 'Available seats',
    bookViaWhatsapp: 'Book on WhatsApp',
    duration: 'Duration',
    toursPageTitle: 'Our Tours',
    toursPageDescription: 'Discover our hand-picked selection of premium tours across Kyrgyzstan\'s most breathtaking destinations.',
    searchPlaceholder: 'Search tours...',
    breadcrumbHome: 'Home',
    breadcrumbTourDetails: 'Tour Details',
    categoriesPageTitle: 'Destinations',
    categoriesPageDescription: 'Explore our premium destinations across Kyrgyzstan.',
    bookingPageTitle: 'Book a Tour',
    bookingPageDescription: 'Fill in the details below and we will get back to you within minutes via WhatsApp.',
    faqTitle: 'FAQ',
    faqQuestion1: 'How do I book a tour?',
    faqAnswer1: 'Fill out the booking form above or contact us directly on WhatsApp.',
    faqQuestion2: 'What payment methods do you accept?',
    faqAnswer2: 'We accept bank transfers, mobile money, and cash payments.',
    faqQuestion3: 'Can I cancel or reschedule my booking?',
    faqAnswer3: 'Yes, you can cancel or reschedule up to 48 hours before the tour.',
    faqQuestion4: 'Is transportation included?',
    faqAnswer4: 'Most of our tours include pickup and drop-off from your accommodation.',
    contactPageTitle: 'Contact Us',
    contactPageDescription: 'We are here to help. Reach out through your preferred channel.',
  },
  kk: {
    brandTag: 'Премиум туристік студия',
    menuTours: 'Турлар',
    menuDestinations: 'Бағыттар',
    menuAbout: 'Біз туралы',
    menuContact: 'Байланыс',
    whatsappNow: 'WhatsApp',
    heroEyebrow: 'Қырғызстан бойынша премиум саяхаттар',
    heroTitle: 'Қырғызстан бойынша премиум кинематографиялық саяхаттар.',
    heroDescription: 'Таулар, көлдер және жеке маршруттар халықаралық luxury бренд деңгейінде ұсынылады.',
    bookViaWhatsapp: 'WhatsApp арқылы брондау',
    exploreTours: 'Турларды көру',
    statTours: 'Премиум тур',
    statDestinations: 'Бағыт',
    statBookings: 'Өңделген бронь',
    toursEyebrow: 'Арнайы топтама',
    toursTitle: 'Кинематографиялық көңіл күйдегі luxury турлар',
    toursDescription: 'Каталогтағы турлар жылдам, таза және премиум интерфейспен көрсетіледі.',
    destinationsEyebrow: 'Таңдалған бағыттар',
    destinationsTitle: 'Шуы емес, атмосферасы бар жерлер',
    destinationsDescription: 'Категориялар кестесінен жүктелетін минимал премиум карточкалар.',
    aboutEyebrow: 'Неге Razak Travel',
    aboutTitle: 'Алғашқы әсерден соңғы броньға дейін премиум сезім',
    aboutDescription: 'Кинематографиялық стиль, сенімді жергілікті тәжірибе және ұқыпты сервис халықаралық бренд әсерін береді.',
    aboutPointOneTitle: 'WhatsApp арқылы ыңғайлылық',
    aboutPointOneBody: 'Сұраныс, бронь, VIP өтініш және жеке маршрут бір арнада шешіледі.',
    aboutPointTwoTitle: 'Төрт тілдегі түсініктілік',
    aboutPointTwoBody: 'Кыргызча, Русский, English және Қазақша интерфейстері сенімді күшейтеді.',
    aboutPointThreeTitle: 'Динамикалық каталог',
    aboutPointThreeBody: 'Турлар, категориялар және броньдар Supabase базаңызбен тікелей жұмыс істейді.',
    contactEyebrow: 'Байланыс',
    contactTitle: 'Таза, премиум және сенімді',
    contactDescription: 'Клиентке шынымен керек негізгі байланыс арналарын ғана қалдырдық.',
    contactWhatsapp: 'WhatsApp',
    contactInstagram: 'Instagram',
    contactCall: 'Қоңырау',
    branchOne: 'Филиал 1',
    branchTwo: 'Филиал 2',
    footerTag: 'Қырғызстан бойынша luxury tourism studio.',
    bookingEyebrow: 'Саяхатыңызды брондаңыз',
    bookingTitle: 'Премиум турға бронь жасау',
    fieldName: 'Атыңыз',
    fieldPhone: 'Телефон / WhatsApp',
    fieldDate: 'Қалаған күн',
    fieldSeats: 'Қонақ саны',
    fieldNotes: 'Ескертпе',
    submitBooking: 'Бронь жіберу',
    bookNow: 'Брондау',
    quickBook: 'Тур брондау',
    quickQuestion: 'Сұрақ қою',
    quickVip: 'VIP тур',
    quickCustom: 'Жеке маршрут',
    allCategories: 'Барлығы',
    fromPrice: 'Бағасы',
    noTours: 'Әзірге турлар табылмады.',
    noCategories: 'Категориялар жүктелмеді.',
    selectedTour: 'Таңдалған тур',
    bookingSuccess: 'Бронь жіберілді. Жақын арада хабарласамыз.',
    bookingError: 'Бронь жіберілмеді. Қайта көріңіз немесе WhatsApp жазыңыз.',
    loadingError: 'Деректерді жүктеу мүмкін болмады. Кейінірек қайталап көріңіз.',
    destinationFallback: 'Қырғызстан',
    testimonialsTitle: 'Клиенттер не дейді',
    readMore: 'Толық оқу',
    bookTour: 'Турды брондау',
    loadingTours: 'Турлар жүктелуде...',
    availableSeats: 'Бос орын',
    bookViaWhatsapp: 'WhatsApp арқылы брондау',
    duration: 'Ұзақтығы',
    toursPageTitle: 'Біздің Турлар',
    toursPageDescription: 'Кырғызстанның ең әдемі жерлеріне біздің үздік турларымызды табыңыз.',
    searchPlaceholder: 'Турларды іздеу...',
    breadcrumbHome: 'Басты бет',
    breadcrumbTourDetails: 'Тур туралы',
    categoriesPageTitle: 'Бағыттар',
    categoriesPageDescription: 'Кырғызстан бойынша премиум бағыттарды зерттеңіз.',
    bookingPageTitle: 'Турды брондау',
    bookingPageDescription: 'Төмендегі мәліметтерді толтырыңыз, біз WhatsApp арқылы бірнеше минут ішінде жауап береміз.',
    faqTitle: 'Жиі қойылатын сұрақтар',
    faqQuestion1: 'Турды қалай брондауға болады?',
    faqAnswer1: 'Жоғарыдағы форманы толтырыңыз немесе WhatsApp арқылы хабарласыңыз.',
    faqQuestion2: 'Қандай төлем әдістерін қабылдайсыздар?',
    faqAnswer2: 'Біз банк аударымдарын, мобильді ақшаны және қолма-қол ақшаны қабылдаймыз.',
    faqQuestion3: 'Броньды болдырмау немесе өзгерту мүмкін бе?',
    faqAnswer3: 'Иә, турға 48 сағат қалғанға дейін болдырмауға немесе өзгертуге болады.',
    faqQuestion4: 'Көлік қамтылған ба?',
    faqAnswer4: 'Көптеген турлар тұрақ орныңыздан алып кетуді және жеткізуді қамтиды.',
    contactPageTitle: 'Байланыс',
    contactPageDescription: 'Біз көмектесуге дайынбыз. Өзіңізге ыңғайлы арна арқылы хабарласыңыз.',
  },
  tr: {
    brandTag: 'Lüks turizm stüdyosu',
    menuTours: 'Turlar',
    menuDestinations: 'Destinasyonlar',
    menuAbout: 'Hakkımızda',
    menuContact: 'İletişim',
    whatsappNow: 'WhatsApp',
    heroEyebrow: 'Kırgızistan\'da premium seyahatler',
    heroTitle: 'Kırgızistan\'da premium sinematik seyahatler.',
    heroDescription: 'Dağlar, göller ve uluslararası bir lüks seyahat markasının sunduğu özel rotalar.',
    bookViaWhatsapp: 'WhatsApp\'tan rezervasyon',
    exploreTours: 'Turları Keşfet',
    statTours: 'Premium tur',
    statDestinations: 'Destinasyon',
    statBookings: 'İşlenen rezervasyonlar',
    toursEyebrow: 'Özel koleksiyon',
    toursTitle: 'Sinematik enerjili lüks turlar',
    toursDescription: 'Katalogdaki turlar premium, hızlı ve mobil öncelikli deneyimle sunulur.',
    destinationsEyebrow: 'Seçkin destinasyonlar',
    destinationsTitle: 'Gürültü değil, atmosferi olan yerler',
    destinationsDescription: 'Kategori tablosundan oluşturulan minimal destinasyon kartları.',
    aboutEyebrow: 'Neden Razak Travel',
    aboutTitle: 'İlk bakıştan son rezervasyona kadar premium hissi',
    aboutDescription: 'Sinematik hikaye anlatımı, güvenilir yerel bilgi ve kusursuz hizmetle uluslararası, zarif ve zahmetsiz bir seyahat markası oluşturuyoruz.',
    aboutPointOneTitle: 'WhatsApp öncelikli kolaylık',
    aboutPointOneBody: 'Hızlı sorgulama, rezervasyon desteği, VIP talepler ve özel güzergah planlaması tek bir premium akışta.',
    aboutPointTwoTitle: 'Çok dilli netlik',
    aboutPointTwoBody: 'Кыргызча, Русский, English, Қазақşa arayüzleri kolay iletişim ve yüksek güven için.',
    aboutPointThreeTitle: 'Dinamik katalog',
    aboutPointThreeBody: 'Turlar, kategoriler ve rezervasyonlar mevcut Supabase arka uç ile senkronize olur.',
    contactEyebrow: 'İletişim',
    contactTitle: 'Temiz, doğrudan ve güvenilir',
    contactDescription: 'Müşterilerinizin gerçekten kullanmak istediği kanallar aracılığıyla Razak Travel\'e ulaşın.',
    contactWhatsapp: 'WhatsApp',
    contactInstagram: 'Instagram',
    contactCall: 'Ara',
    branchOne: 'Şube 1',
    branchTwo: 'Şube 2',
    footerTag: 'Kırgızistan\'da lüks turizm stüdyosu.',
    bookingEyebrow: 'Seyahatinizi rezerve edin',
    bookingTitle: 'Premium tur rezervasyonu',
    fieldName: 'Adınız',
    fieldPhone: 'Telefon / WhatsApp',
    fieldDate: 'Tercih edilen tarih',
    fieldSeats: 'Misafirler',
    fieldNotes: 'Notlar',
    submitBooking: 'Rezervasyon gönder',
    bookNow: 'Rezervasyon',
    quickBook: 'Tur Rezervasyonu',
    quickQuestion: 'Soru Sor',
    quickVip: 'VIP Tur',
    quickCustom: 'Özel Seyahat',
    allCategories: 'Tümü',
    fromPrice: 'Fiyat',
    noTours: 'Henüz tur bulunamadı.',
    noCategories: 'Kategoriler yüklenmedi.',
    selectedTour: 'Seçilen tur',
    bookingSuccess: 'Rezervasyon gönderildi. Yakında sizinle iletişime geçeceğiz.',
    bookingError: 'Rezervasyon gönderilemedi. Tekrar deneyin veya WhatsApp yazın.',
    loadingError: 'Veriler yüklenemedi. Daha sonra tekrar deneyin.',
    destinationFallback: 'Kırgızistan',
    testimonialsTitle: 'Müşteriler ne diyor',
    readMore: 'Devamını oku',
    bookTour: 'Tur Rezervasyonu',
    loadingTours: 'Turlar yükleniyor...',
    availableSeats: 'Boş yer',
    bookViaWhatsapp: 'WhatsApp\'tan rezervasyon',
    duration: 'Süre',
    toursPageTitle: 'Turlarımız',
    toursPageDescription: 'Kırgızistan\'ın en nefes kesici yerlerinde özenle seçilmiş premium turlarımızı keşfedin.',
    searchPlaceholder: 'Tur ara...',
    breadcrumbHome: 'Ana Sayfa',
    breadcrumbTourDetails: 'Tur Detayları',
    categoriesPageTitle: 'Destinasyonlar',
    categoriesPageDescription: 'Kırgızistan\'daki premium destinasyonlarımızı keşfedin.',
    bookingPageTitle: 'Tur Rezervasyonu',
    bookingPageDescription: 'Aşağıdaki bilgileri doldurun, WhatsApp üzerinden birkaç dakika içinde size dönüş yapacağız.',
    faqTitle: 'SSS',
    faqQuestion1: 'Tur nasıl rezerve edilir?',
    faqAnswer1: 'Yukarıdaki formu doldurun veya doğrudan WhatsApp\'tan bize ulaşın.',
    faqQuestion2: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
    faqAnswer2: 'Banka havaleleri, mobil para ve nakit ödemeleri kabul ediyoruz.',
    faqQuestion3: 'Rezervasyonumu iptal edebilir veya yeniden planlayabilir miyim?',
    faqAnswer3: 'Evet, turdan 48 saat öncesine kadar iptal edebilir veya yeniden planlayabilirsiniz.',
    faqQuestion4: 'Ulaşım dahil mi?',
    faqAnswer4: 'Çoğu turumuz konaklama yerinizden alım ve bırakımı içerir.',
    contactPageTitle: 'İletişim',
    contactPageDescription: 'Yardım etmek için buradayız. Tercih ettiğiniz kanaldan bize ulaşın.',
  },
};

function getLocalizedTitle(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj); } catch (e) { return obj; }
  }
  return obj[state.locale] || obj['kg'] || obj['ru'] || obj['en'] || obj['kk'] || obj['tr'] || '';
}

function t(key) {
  return translations[state.locale]?.[key] ?? translations.kg[key] ?? key;
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function trimText(value, limit) {
  if (!value || value.length <= limit) return value || '';
  return value.slice(0, limit).trimEnd() + '...';
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const localeMap = { kg: 'ky-KG', ru: 'ru-RU', en: 'en-US', kk: 'kk-KZ', tr: 'tr-TR' };
  return new Intl.DateTimeFormat(localeMap[state.locale] || 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function formatPrice(price) {
  return '$' + Number(price || 0).toLocaleString();
}

function getTourImage(tour) {
  if (tour.image_url) return tour.image_url;
  return '';
}

function getCategoryName(category) {
  return category?.name || t('destinationFallback');
}

function getCategoryImage(category) {
  return category?.image_url || '';
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
}

function setupLanguageSwitcher() {
  const container = document.getElementById('languageSwitcher');
  if (!container) return;
  const languages = [
    { code: 'kg', label: 'Кыргызча' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
    { code: 'kk', label: 'Қазақша' },
    { code: 'tr', label: 'Türkçe' },
  ];
  container.innerHTML = languages
    .map(lang => '<button class="lang-btn ' + (lang.code === state.locale ? 'is-active' : '') + '" type="button" data-language="' + lang.code + '">' + lang.label + '</button>')
    .join('');

  container.onclick = event => {
    const btn = event.target.closest('[data-language]');
    if (!btn) return;
    state.locale = btn.dataset.language;
    document.documentElement.lang = state.locale === 'kg' ? 'ky' : state.locale;
    setupLanguageSwitcher();
    applyTranslations();
    if (typeof renderCategories === 'function') renderCategories();
    if (typeof renderTours === 'function') renderTours();
    if (typeof renderDestinations === 'function') renderDestinations();
    if (typeof renderCategoryPageGrid === 'function') renderCategoryPageGrid();
  };
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { threshold: 0.16 }
  );
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));
}

function setupMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const panel = document.getElementById('navPanel');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  panel.addEventListener('click', event => {
    if (event.target.tagName === 'A') {
      panel.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function setupScrollToTop() {
  const btn = document.getElementById('scrollToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function setupFloatingWhatsapp() {
  const toggle = document.getElementById('floatingWhatsappToggle');
  const panel = document.getElementById('floatingWhatsappPanel');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => {
    panel.classList.toggle('is-open');
  });

  panel.addEventListener('click', event => {
    const link = event.target.closest('[data-whatsapp-action]');
    if (!link) return;
    event.preventDefault();
    const messages = {
      book: 'Салам Razak Travel, мен тур брондоону каалайм.',
      question: 'Салам Razak Travel, турлар тууралуу суроом бар.',
      vip: 'Салам Razak Travel, мен VIP турга заказ бергим келет.',
      custom: 'Салам Razak Travel, мага ыңгайлаштырылган маршрут керек.',
    };
    const msg = encodeURIComponent(messages[link.dataset.whatsappAction] || messages.book);
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg, '_blank', 'noopener');
  });
}

function setupBookingModal() {
  document.addEventListener('click', event => {
    if (event.target.matches('[data-close-modal]')) closeBookingModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeBookingModal();
      const fp = document.getElementById('floatingWhatsappPanel');
      if (fp) fp.classList.remove('is-open');
    }
  });
}

function openBookingModal(tour, category) {
  state.selectedTour = { tour, category };
  const modal = document.getElementById('bookingModal');
  if (!modal) return;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');

  const statusEl = document.getElementById('formStatus');
  if (statusEl) statusEl.textContent = '';

  const tourId = document.getElementById('tourId');
  const tourName = document.getElementById('tourName');
  const tourPrice = document.getElementById('tourPrice');
  const categoryId = document.getElementById('categoryId');
  const categoryName = document.getElementById('categoryName');
  const selectedLabel = document.getElementById('selectedTourLabel');

  if (tourId) tourId.value = tour.id || '';
  if (tourName) tourName.value = tour.title || '';
  if (tourPrice) tourPrice.value = Number(tour.price || 0);
  if (categoryId) categoryId.value = category?.id || tour.category_id || '';
  if (categoryName) categoryName.value = getCategoryName(category);
  if (selectedLabel) selectedLabel.textContent = t('selectedTour') + ': ' + (getLocalizedTitle(tour.title) || '');

  const depDate = document.getElementById('departureDate');
  const seatCount = document.getElementById('seatCount');
  const notes = document.getElementById('pickupNotes');
  const userName = document.getElementById('userName');
  if (depDate) depDate.value = '';
  if (seatCount) seatCount.value = '1';
  if (notes) notes.value = '';
  if (userName) userName.focus();
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

function setupBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  form.addEventListener('submit', submitBooking);
}

async function submitBooking(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);

  const categoryName = form.get('categoryName')?.toString().trim() || '';
  const tourName = form.get('tourName')?.toString().trim() || '';

  let resolvedCategoryName = categoryName;
  if (!resolvedCategoryName) {
    const catId = form.get('categoryId')?.toString() || '';
    const cat = state.categories.find(c => String(c.id) === String(catId));
    if (cat) resolvedCategoryName = cat.name || '';
  }

  console.log('CATEGORY:', resolvedCategoryName);
  console.log('TOUR:', tourName);

  const payload = {
    customer_name: form.get('userName')?.toString().trim() || '',
    phone: form.get('phoneNumber')?.toString().trim() || '',
    tour_id: form.get('tourId')?.toString() || '',
    tour_name: tourName,
    category_name: resolvedCategoryName,
    departure_date: form.get('departureDate') || null,
    seats: Number(form.get('seatCount') || 1),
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
    event.currentTarget.reset();
    setTimeout(() => {
      const waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
      window.open(waUrl, '_blank', 'noopener');
    }, 800);
    setTimeout(closeBookingModal, 2000);
  } catch (err) {
    console.error('Booking insert failed:', err);
    if (statusEl) {
      statusEl.textContent = t('bookingError');
      statusEl.style.color = '#ef4444';
    }
  }
}

function renderLoadingState() {
  const tourGrid = document.getElementById('tourGrid');
  const destGrid = document.getElementById('destinationGrid');
  const catPageGrid = document.getElementById('categoryPageGrid');
  const skeletons = '<div class="loading-grid">' + Array(3).fill('<div class="skeleton-card"></div>').join('') + '</div>';
  if (tourGrid) tourGrid.innerHTML = skeletons;
  if (destGrid) destGrid.innerHTML = skeletons;
  if (catPageGrid) catPageGrid.innerHTML = skeletons;
}

async function loadData() {
  renderLoadingState();

  try {
    const [toursRes, categoriesRes] = await Promise.allSettled([
      apiFetchTours(),
      apiFetchCategories(),
    ]);

    state.tours = toursRes.status === 'fulfilled' && Array.isArray(toursRes.value) ? toursRes.value : [];
    state.categories = categoriesRes.status === 'fulfilled' && Array.isArray(categoriesRes.value) ? categoriesRes.value : [];

    if (!state.tours.length && !state.categories.length) {
      throw new Error('No data loaded from Supabase');
    }

    updateStats();
    applyHeroMedia();
    renderCategories();
    renderTours();
    renderDestinations();
    renderCategoryPageGrid();
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
}

function updateStats() {
  const tourCount = document.getElementById('tourCount');
  const categoryCount = document.getElementById('categoryCount');
  if (tourCount) tourCount.textContent = String(state.tours.length);
  if (categoryCount) categoryCount.textContent = String(state.categories.length);
}

function renderCategories() {
  const container = document.getElementById('categoryFilters');
  if (!container) return;

  const items = [
    { id: 'all', name: t('allCategories') },
    ...state.categories.map(c => ({ id: c.id, name: c.name })),
  ];

  container.innerHTML = items
    .map(cat => '<button class="category-filter ' + (String(cat.id) === state.activeCategory ? 'is-active' : '') + '" type="button" data-category="' + cat.id + '">' + escapeHtml(cat.name || t('destinationFallback')) + '</button>')
    .join('');

  container.onclick = event => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategories();
    renderTours();
  };
}

function renderTours() {
  const container = document.getElementById('tourGrid');
  if (!container) return;

  const filtered = state.tours.filter(tour => {
    if (state.activeCategory === 'all') return true;
    return String(tour.category_id || '') === state.activeCategory;
  });

  if (!filtered.length) {
    container.innerHTML = '<article class="glass-card empty-state">' + t('noTours') + '</article>';
    return;
  }

  container.innerHTML = filtered.map(tour => {
    const category = state.categories.find(c => String(c.id) === String(tour.category_id));
    const title = getLocalizedTitle(tour.title) || 'Razak Travel';
    const description = tour.description || '';
    const location = getCategoryName(category);
    const price = Number(tour.price || 0);
    const image = getTourImage(tour);

    return '<article class="tour-card glass-card reveal">'
      + '<div class="tour-image" style="background-image: linear-gradient(180deg, rgba(3, 8, 12, 0.03), rgba(3, 8, 12, 0.74)), url(\'' + image + '\');" loading="lazy"></div>'
      + '<div class="tour-badges">'
        + '<span class="tour-badge tour-price-badge">' + t('fromPrice') + ' ' + formatPrice(price) + '</span>'
        + '<span class="tour-badge">' + escapeHtml(location) + '</span>'
      + '</div>'
      + '<div class="tour-body">'
        + '<span class="tour-category-badge">' + escapeHtml(getCategoryName(category)) + '</span>'
        + '<h3>' + escapeHtml(title) + '</h3>'
        + '<p class="tour-description">' + escapeHtml(trimText(description, 128)) + '</p>'
        + '<div class="tour-footer">'
          + '<span class="tour-date">' + formatDate(tour.date) + '</span>'
          + '<a href="tour-details.html?id=' + tour.id + '" class="btn btn-card">' + t('bookNow') + '</a>'
        + '</div>'
      + '</div>'
    + '</article>';
  }).join('');

  setupRevealAnimations();
}

function renderDestinations() {
  const container = document.getElementById('destinationGrid');
  if (!container) return;

  if (!state.categories.length) {
    container.innerHTML = '<article class="glass-card empty-state">' + t('noCategories') + '</article>';
    return;
  }

  container.innerHTML = state.categories
    .map(cat => {
      const name = cat.name || t('destinationFallback');
      const description = '';
      const image = getCategoryImage(cat);
      return '<article class="destination-card glass-card reveal" style="--destination-image: linear-gradient(180deg, rgba(4, 10, 14, 0.22), rgba(4, 10, 14, 0.88)), url(\'' + image + '\')">'
        + '<span class="eyebrow">' + escapeHtml(name) + '</span>'
        + '<h3>' + escapeHtml(name) + '</h3>'
        + '<p>' + escapeHtml(description) + '</p>'
      + '</article>';
    })
    .join('');

  setupRevealAnimations();
}

function renderCategoryPageGrid() {
  const container = document.getElementById('categoryPageGrid');
  if (!container) return;

  if (!state.categories.length) {
    container.innerHTML = '<article class="glass-card empty-state">' + t('noCategories') + '</article>';
    return;
  }

  container.innerHTML = state.categories
    .map(cat => {
      const name = cat.name || t('destinationFallback');
      const image = getCategoryImage(cat);
      const tourCount = state.tours.filter(t => String(t.category_id) === String(cat.id)).length;
      return '<a href="tours.html?category=' + cat.id + '" class="category-page-card glass-card reveal" style="--cat-image: linear-gradient(180deg, rgba(4, 10, 14, 0.15), rgba(4, 10, 14, 0.9)), url(\'' + image + '\')">'
        + '<h2>' + escapeHtml(name) + '</h2>'
        + '<span class="eyebrow" style="align-self: flex-start;">' + tourCount + ' ' + t('statTours') + '</span>'
      + '</a>';
    })
    .join('');

  setupRevealAnimations();
}

function applyHeroMedia() {
  const heroMedia = document.getElementById('heroMedia');
  if (!heroMedia) return;
  const featured = state.tours.find(t => getTourImage(t)) || state.tours[0];
  const image = featured ? getTourImage(featured) : '';
  if (image) {
    heroMedia.style.backgroundImage = "linear-gradient(180deg, rgba(3, 8, 12, 0.24), rgba(3, 8, 12, 0.82)), url('" + image + "')";
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  setupLanguageSwitcher();
  setupRevealAnimations();
  setupMobileMenu();
  setupScrollToTop();
  setupFloatingWhatsapp();
  setupBookingModal();
  setupBookingForm();
  applyTranslations();

  try {
    const loaded = await loadData();
    if (!loaded) {
      const tourGrid = document.getElementById('tourGrid');
      const destGrid = document.getElementById('destinationGrid');
      if (tourGrid) tourGrid.innerHTML = '<article class="glass-card empty-state">' + t('loadingError') + '</article>';
      if (destGrid) destGrid.innerHTML = '<article class="glass-card empty-state">' + t('loadingError') + '</article>';
    }
  } catch (err) {
    console.error(err);
  }
});
