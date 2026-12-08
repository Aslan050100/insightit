import type { Localized } from "@/lib/i18n";

export interface PricingTier {
  id: string;
  name: Localized;
  price: Localized;
  /** Numeric "from" price in tenge, for computed totals and JSON-LD Offer
   * (see CODEX_TASKS P1-4/P1-6). Omitted for "по запросу" tiers. */
  priceValue?: number;
  tagline: Localized;
  features: Localized[];
  highlighted?: boolean;
}

/** The one public price for CRM implementation, in tenge. */
export const IMPLEMENTATION_PRICE = 150000;

/** Website development packages (with timeline in the tagline). */
export const websiteTiers: PricingTier[] = [
  {
    id: "landing",
    name: { ru: "Лендинг", kz: "Лендинг" },
    price: { ru: "от 100 000 ₸", kz: "100 000 ₸-ден" },
    priceValue: 100000,
    tagline: { ru: "5–10 дней · одна страница", kz: "5–10 күн · бір бет" },
    features: [
      { ru: "Одностраничный сайт под рекламу", kz: "Жарнамаға арналған бір беттік сайт" },
      { ru: "Адаптив под все устройства", kz: "Барлық құрылғыға бейім" },
      { ru: "Форма заявки и интеграция с CRM", kz: "Өтінім формасы мен CRM интеграциясы" },
      { ru: "Базовая аналитика и пиксели", kz: "Базалық аналитика мен пиксельдер" },
    ],
  },
  {
    id: "corporate",
    name: { ru: "Корпоративный сайт", kz: "Корпоративтік сайт" },
    price: { ru: "от 250 000 ₸", kz: "250 000 ₸-ден" },
    tagline: { ru: "10–20 дней · до 10 страниц", kz: "10–20 күн · 10 бетке дейін" },
    highlighted: true,
    features: [
      { ru: "Многостраничный сайт о компании", kz: "Компания туралы көп беттік сайт" },
      { ru: "Уникальный дизайн под бренд", kz: "Брендке сай бірегей дизайн" },
      { ru: "SEO-база и быстрая загрузка", kz: "SEO-негіз бен жылдам жүктелу" },
      { ru: "Блог, услуги и мессенджеры", kz: "Блог, қызметтер мен мессенджерлер" },
    ],
  },
  {
    id: "ecommerce",
    name: { ru: "Интернет-магазин", kz: "Интернет-дүкен" },
    price: { ru: "от 400 000 ₸", kz: "400 000 ₸-ден" },
    tagline: { ru: "14–30 дней · каталог и оплата", kz: "14–30 күн · каталог пен төлем" },
    features: [
      { ru: "Каталог, корзина и онлайн-оплата", kz: "Каталог, себет және онлайн-төлем" },
      { ru: "Личный кабинет и доставка", kz: "Жеке кабинет пен жеткізу" },
      { ru: "Интеграция с 1С и складом", kz: "1С пен қоймамен интеграция" },
      { ru: "CRM, аналитика и автоворонки", kz: "CRM, аналитика мен автоворонкалар" },
    ],
  },
];

/** 1C ↔ Bitrix24 integration packages. */
export const oneCTiers: PricingTier[] = [
  {
    id: "onec-basic",
    name: { ru: "Базовый", kz: "Базалық" },
    price: { ru: "от 350 000 ₸", kz: "350 000 ₸-ден" },
    priceValue: 350000,
    tagline: { ru: "Односторонний обмен", kz: "Бір жақты алмасу" },
    features: [
      { ru: "Выгрузка товаров и заказов из 1С", kz: "1С-тен тауар мен тапсырыс жүктеу" },
      { ru: "Синхронизация остатков", kz: "Қалдықтарды синхрондау" },
      { ru: "Базовая настройка обмена", kz: "Алмасудың базалық баптауы" },
      { ru: "Обучение + 1 месяц поддержки", kz: "Оқыту + 1 ай қолдау" },
    ],
  },
  {
    id: "onec-business",
    name: { ru: "Бизнес", kz: "Бизнес" },
    price: { ru: "от 600 000 ₸", kz: "600 000 ₸-ден" },
    tagline: { ru: "Двусторонний обмен", kz: "Екі жақты алмасу" },
    highlighted: true,
    features: [
      { ru: "Полная двусторонняя автоматизация", kz: "Толық екі жақты автоматтандыру" },
      { ru: "Интеграция с сайтом", kz: "Сайтпен интеграция" },
      { ru: "Документы и оплаты", kz: "Құжаттар мен төлемдер" },
      { ru: "Обучение + 1 месяц поддержки", kz: "Оқыту + 1 ай қолдау" },
    ],
  },
  {
    id: "onec-custom",
    name: { ru: "Индивидуальный", kz: "Жеке" },
    price: { ru: "по запросу", kz: "сұраныс бойынша" },
    tagline: { ru: "Сложные проекты", kz: "Күрделі жобалар" },
    features: [
      { ru: "Несколько систем и баз", kz: "Бірнеше жүйе мен база" },
      { ru: "Нестандартные сценарии", kz: "Стандартты емес сценарийлер" },
      { ru: "Выделенный специалист", kz: "Бөлінген маман" },
    ],
  },
];

/** Technical support subscription tiers (monthly). */
export const supportTiers: PricingTier[] = [
  {
    id: "sup-basic",
    name: { ru: "Базовый", kz: "Базалық" },
    price: { ru: "от 100 000 ₸/мес", kz: "100 000 ₸/ай-дан" },
    priceValue: 100000,
    tagline: { ru: "До 10 часов в месяц", kz: "Айына 10 сағатқа дейін" },
    features: [
      { ru: "Стандартные задачи и правки", kz: "Стандартты тапсырмалар мен түзетулер" },
      { ru: "Консультации сотрудников", kz: "Қызметкерлерге кеңес" },
      { ru: "Поддержка по email и мессенджеру", kz: "Email мен мессенджер арқылы қолдау" },
    ],
  },
  {
    id: "sup-business",
    name: { ru: "Бизнес", kz: "Бизнес" },
    price: { ru: "от 200 000 ₸/мес", kz: "200 000 ₸/ай-дан" },
    tagline: { ru: "До 20 часов в месяц", kz: "Айына 20 сағатқа дейін" },
    highlighted: true,
    features: [
      { ru: "Приоритетная обработка заявок", kz: "Өтінімдерді басым өңдеу" },
      { ru: "Доработки и интеграции", kz: "Жетілдірулер мен интеграциялар" },
      { ru: "Персональный менеджер", kz: "Жеке менеджер" },
    ],
  },
  {
    id: "sup-enterprise",
    name: { ru: "Enterprise", kz: "Enterprise" },
    price: { ru: "по запросу", kz: "сұраныс бойынша" },
    tagline: { ru: "SLA и крупная инфраструктура", kz: "SLA мен ірі инфрақұрылым" },
    features: [
      { ru: "SLA с гарантией времени реакции", kz: "Реакция уақытына кепілдік SLA" },
      { ru: "Выделенный специалист", kz: "Бөлінген маман" },
      { ru: "Индивидуальные условия", kz: "Жеке шарттар" },
    ],
  },
];

export interface LicenseTier {
  id: string;
  name: Localized;
  /** Discounted monthly price (when paid for a year). */
  price: Localized;
  /** Same value as `price`, in tenge — for computed totals (CODEX_TASKS P1-4). */
  priceValue: number;
  /** Regular month-to-month price, shown struck-through. */
  priceOld: Localized;
  users: Localized;
}

/** Bitrix24 license tiers (paid separately). Prices show the −20% annual deal. */
export const licenseTiers: LicenseTier[] = [
  {
    id: "basic",
    name: { ru: "Базовый", kz: "Базалық" },
    price: { ru: "10 400 ₸/мес", kz: "10 400 ₸/ай" },
    priceValue: 10400,
    priceOld: { ru: "13 000 ₸/мес", kz: "13 000 ₸/ай" },
    users: { ru: "до 5 пользователей", kz: "5 пайдаланушыға дейін" },
  },
  {
    id: "standard",
    name: { ru: "Стандартный", kz: "Стандартты" },
    price: { ru: "30 400 ₸/мес", kz: "30 400 ₸/ай" },
    priceValue: 30400,
    priceOld: { ru: "38 000 ₸/мес", kz: "38 000 ₸/ай" },
    users: { ru: "до 50 пользователей", kz: "50 пайдаланушыға дейін" },
  },
  {
    id: "pro",
    name: { ru: "Профессиональный", kz: "Кәсіби" },
    price: { ru: "60 800 ₸/мес", kz: "60 800 ₸/ай" },
    priceValue: 60800,
    priceOld: { ru: "76 000 ₸/мес", kz: "76 000 ₸/ай" },
    users: { ru: "до 100 пользователей", kz: "100 пайдаланушыға дейін" },
  },
];
