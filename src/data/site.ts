// Единый источник фактов и контактов. Любая цифра на страницах - только отсюда.
// Канон фактов и подачи: стратегия практики на Google Диске, «(A2-01) Стратегия / 02 Обо мне».

// Длительности задаются только здесь. Страницы и лендинги читают эти числа:
// в текстах страниц цифр минут быть не должно, иначе они снова разойдутся.
const OFFICE_STREET = 'Волков переулок, 4';
const OFFICE_NAME = 'Хорошее место';
const INTRO_MIN = 15; // бесплатное знакомство, русская версия
const INTRO_MIN_EN = 15; // бесплатное знакомство, английская версия
const SESSION_MIN = 50; // стандартная сессия (как на Зигмунде)
const LATE_WAIT_MIN = 15; // сколько жду при опоздании, RU и EN

export const site = {
  name: 'Валерий Карасаев',
  nameEn: 'Valeriy Karasaev',
  tagline: 'Психолог · Гештальт-терапевт · Супервизор',
  taglineEn: 'Psychologist · Gestalt Therapist · Executive Coach',
  heroBio: '17 лет в международном бизнесе.\nСпециализируюсь на кризисах и переходах.',
  description:
    'Психолог, гештальт-терапевт, супервизор. Специализируюсь на кризисах и переходах. Практика с 2014 года.',

  domain: 'https://karasaev.com',

  // Контакты (Р1: телефон канонический)
  telegram: 'https://t.me/vkarasaev',
  telegramHandle: '@vkarasaev',
  // Бесплатное знакомство: число минут для кнопок, текстов и сообщения в Telegram
  intro: { minutes: INTRO_MIN },
  telegramFreeCall:
    'https://t.me/vkarasaev?text=' +
    encodeURIComponent(`Привет, хочу записаться на бесплатную ${INTRO_MIN}-минутную встречу`),
  email: 'karasaev.valery@gmail.com',
  phone: '+7 (915) 310-71-78',
  phoneHref: 'tel:+79153107178',

  // Формат и цена (D4: курс 85, на RU - рубли, на EN - евро)
  session: {
    minutes: SESSION_MIN,
    lateWaitMinutes: LATE_WAIT_MIN,
    duration: `${SESSION_MIN} минут, онлайн / очно`,
    durationShort: `${SESSION_MIN} минут`,
    platforms: 'Google Meet / Яндекс.Телемост',
    platformsProse: 'Google Meet или Яндекс Телемосте',
    offline: 'Москва, м. Краснопресненская', // Р2
    // Очный адрес (решение 19.11.2026)
    office: {
      street: OFFICE_STREET,
      name: OFFICE_NAME,
      entrance: 'Во двор через арку. Подъезд 1, этаж 2.',
      map: 'https://yandex.ru/maps/213/moscow/house/volkov_pereulok_4/Z04YcwBkT0cDQFtvfXt3cHRjYg%3D%3D/',
    },
    offlineAddress: OFFICE_STREET + ', пространство «' + OFFICE_NAME + '», м.\u00a0«Краснопресненская»',
    // Отмена и перенос без оплаты: не позже чем за столько часов
    cancelHours: 24,
    schedule: 'Пн-Чт, 11:00-21:00 МСК',
    payment: 'Карта · PayPal · IBAN',
    priceRub: '5 000 ₽',
    priceEur: '60 €',
    // Длинная сессия одна: 80 минут (решение 19.11.2026; 100 и 110 минут сняты)
    extended: [{ duration: '80 минут', minutes: 80, priceRub: '8 000 ₽', priceEur: '85 €' }],
    paymentMethodsLong:
      'переводом на российскую или зарубежную карту, через IBAN, PayPal или наличными при очной встрече',
    priceReview: {
      minimumPeriod: 'год',
      maximumAnnualIncrease: '15%',
    },
  },
  support: { blockSize: 5, blocks: 2 },
  eurRate: 85,

  // Группы: дата старта задаётся здесь и подставляется в каталог и на страницу группы
  groups: {
    seredina: { href: '/groups/seredina-puti/', open: true, priceRub: 3500, priceEur: 40 },
    vernutsya: { start: 'Февраль 2027', startIn: 'в феврале 2027' },
  },

  // Запись на сессию (основной CTA по решению 2026-07-09)
  telegramSession:
    'https://t.me/vkarasaev?text=' + encodeURIComponent('Привет, хочу записаться на сессию'),

  // Супервизия и развитие практики: цена и своё сообщение, чтобы обращение коллеги
  // отличалось от заявки на терапию. Длительность та же, что у сессии (SESSION_MIN).
  supervision: { priceRub: '4 000 ₽', priceEur: '50 €' },
  telegramSupervision:
    'https://t.me/vkarasaev?text=' + encodeURIComponent('Здравствуйте! Хочу обсудить супервизию'),

  // Анкета для клиентов после первой сессии. Ссылка не используется как публичный CTA.
  intakeForm: 'https://forms.gle/4ozhujNFjWZrsBia9',

  // EN-версия живет сама по себе: префиллы на английском, расписание в CET,
  // телефон не показываем (задача от 2026-07-12). Интро-звонок: INTRO_MIN_EN выше.
  en: {
    introCallMinutes: INTRO_MIN_EN,
    telegramFreeCall:
      'https://t.me/vkarasaev?text=' +
      encodeURIComponent(`Hi! I would like to book a free ${INTRO_MIN_EN}-minute intro call`),
    telegramSession:
      'https://t.me/vkarasaev?text=' + encodeURIComponent('Hi! I would like to book a session'),
    telegramQuestion:
      'https://t.me/vkarasaev?text=' + encodeURIComponent('Hi! I have a question'),
    // «Правки-6» п.17: WhatsApp - основной канал для EN-аудитории (Германия).
    // Номер не позиционируем как мобильный и не предлагаем звонить - только сообщения.
    whatsapp: '+49 151 140 37 118',
    whatsappHref: 'https://wa.me/4915114037118',
    // «Правки-6» п.17: часы расширены до 21:00, чтобы не отсекать обращения после рабочего дня.
    schedule: 'Mon-Thu · 9:00-21:00 CET',
  },

  // Соцсети пиктограммами (главная, контакты)
  socials: [
    { id: 'telegram', label: 'Telegram', url: 'https://t.me/valera_outloud' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/karasaev.psy' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@vkarasaev' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/valery.karasaev' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/karasaev/' },
    { id: 'vk', label: 'ВКонтакте', url: 'https://vk.com/vkarasaev' },
    { id: 'threads', label: 'Threads', url: 'https://www.threads.com/@karasaev.psy' },
  ],

  // Статистика главной (Р5: практика с 2014; Р4: 3 языка)
  stats: [
    { num: "с 2014", label: "в практике" },
    { num: '2500+', label: 'часов подготовки' },
    { num: '17', label: 'лет в бизнесе' },
    { num: '3', label: 'языка работы' },
  ],

  // Основные внешние каналы русской версии
  channels: [
    { label: 'Telegram · «Валера. Вслух»', url: 'https://t.me/valera_outloud' },
    { label: 'Instagram', url: 'https://www.instagram.com/karasaev.psy' },
    { label: 'YouTube', url: 'https://www.youtube.com/@vkarasaev' },
    { label: '«Топ-топ» · Camino', url: 'https://dzen.ru/valera_toptop' },
  ],

  // Измерение посещений и обращений (W08). Номер счётчика и коды подтверждения живут только здесь.
  // Пока metrikaId равен 0, код Метрики и плашка согласия на страницы не попадают.
  analytics: {
    metrikaId: 115037450, // номер счётчика Яндекс Метрики
    webvisor: false, // запись действий на странице (вебвизор); выключен по решению 12.12.2026
    // Кого спрашивать о согласии до загрузки счётчика:
    // 'eu' - посетителей из Европы (по часовому поясу браузера, VPN на него не влияет),
    // 'en' - только на английских страницах, 'all' - всех, 'none' - никого.
    consent: 'eu' as 'eu' | 'en' | 'all' | 'none',
    // Коды подтверждения сайта в кабинетах вебмастеров (значение content из метатега).
    verification: {
      yandex: '07f41a12fca6b971', // Яндекс Вебмастер
      google: 'yWjUu4nsrwLZRguLCZaJ-6s0CGg1KVq6SUNqS27xnmM', // Google Search Console
      bing: '7DDE5A44A4EB334AA4BDB3F1B83C1D93', // Bing Webmaster Tools
    },
  },
};

// Для шапки и краткой карточки на главной учитываем только группы с открытой записью.
export const openGroups = Object.values(site.groups).filter(
  (g): g is typeof site.groups.seredina => 'open' in g && g.open
);
