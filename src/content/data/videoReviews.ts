import type { Localized } from "@/lib/i18n";

/** Текст на двух языках. Обычная строка = один и тот же текст для RU и KZ. */
export type ReviewText = string | Localized;

export interface VideoReview {
  /** Уникальный идентификатор латиницей, например "etasa". */
  id: string;
  /** true — черновик: на сайт не попадает. */
  draft?: boolean;
  /** Имя клиента. */
  name: string;
  /** Должность. */
  role: ReviewText;
  company: string;
  /** Ниша бизнеса. */
  niche: ReviewText;
  /** Короткая цитата, 1–2 предложения. */
  quote: ReviewText;
  /** Файл "/media/reviews/….mp4" или ссылка на YouTube, Instagram Reels, VK. */
  video: string;
  /** Обложка 9:16, например "/media/reviews/etasa.webp". */
  poster: string;
  /** Субтитры .vtt (только для своих mp4-файлов). */
  subtitles?: ReviewText;
  /** Что внедряли: "Bitrix24", "amoCRM", "МойСклад"… */
  products: string[];
  /** Результат одной фразой. */
  result: ReviewText;
  /** Дата публикации ГГГГ-ММ-ДД (для поисковиков). */
  date?: string;
}

/**
 * Как добавить отзыв — см. README, раздел «Как добавить новый видеоотзыв».
 * Пока здесь нет ни одной записи без `draft: true`, раздел «Отзывы клиентов»
 * и пункт меню «Отзывы» на сайте не показываются.
 */
export const videoReviews: VideoReview[] = [
  {
    id: "example",
    draft: true,
    name: "Имя Фамилия",
    role: { ru: "Должность", kz: "Лауазымы" },
    company: "Название компании",
    niche: { ru: "Ниша бизнеса", kz: "Бизнес саласы" },
    quote: {
      ru: "Короткая цитата клиента в одно-два предложения.",
      kz: "Клиенттің бір-екі сөйлемдік қысқа пікірі.",
    },
    video: "/media/reviews/example.mp4",
    poster: "/media/reviews/example.webp",
    subtitles: "/media/reviews/example.vtt",
    products: ["Bitrix24"],
    result: { ru: "Результат одной фразой", kz: "Бір сөйлеммен нәтиже" },
    date: "2026-01-01",
  },
];

export const publishedReviews = videoReviews.filter((review) => !review.draft);
