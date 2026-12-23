import source from "@/content/reviews.json";
import { parseVideo, type VideoSource } from "@/lib/video";
import { REVIEW_SERVICES, type ReviewService } from "@/lib/reviewServices";
import { pick, type Locale, type Localized } from "@/lib/i18n";

/** Данные лежат в src/content/reviews.json — здесь только типы и проверка. */
export type ReviewType = "video" | "text" | "letter";

/** Обычная строка = один и тот же текст для RU и KZ. */
type Text = string | Localized;

interface SourceBase {
  hidden?: boolean;
  placeholder?: boolean;
  company: string;
  role: Text;
  /** Одна услуга или список. */
  service?: string | string[];
}
interface SourceVideo extends SourceBase {
  name: string;
  video: string;
  /** Необязательно: ссылка на тот же ролик в Instagram под видео. */
  instagram?: string;
  /** Без обложки карточка показывает логотип или название компании. */
  poster?: string;
  logo?: string;
  /** Белый логотип: показать без светлой плашки. */
  logoOnDark?: boolean;
  orientation: string;
  duration?: string;
  /** Необязательно: .vtt для своих mp4. */
  subtitles?: string;
}
interface SourceText extends SourceBase {
  firstName: string;
  lastName?: string;
  logo?: string;
  text: Text;
  date?: string;
}
interface SourceLetter extends SourceBase {
  /** Пусто, если в письме подпись без расшифровки. */
  signer?: string;
  date?: string;
  file: string;
  preview?: string;
}

interface Base {
  id: string;
  placeholder: boolean;
  company: string;
  role: string;
  services: ReviewService[];
}
export interface VideoReview extends Base {
  name: string;
  video: VideoSource;
  /** Address of the same video in Instagram. */
  instagram?: string;
  poster?: string;
  logo?: string;
  /** Белый логотип: показать без светлой плашки. */
  logoOnDark?: boolean;
  vertical: boolean;
  duration?: string;
  subtitles?: string;
}
export interface TextReview extends Base {
  name: string;
  logo?: string;
  text: string;
  date?: string;
}
export interface LetterReview extends Base {
  signer?: string;
  date?: string;
  file: string;
  isPdf: boolean;
  preview?: string;
}
export interface Reviews {
  video: VideoReview[];
  text: TextReview[];
  letter: LetterReview[];
}

const data = source as unknown as {
  video: SourceVideo[];
  text: SourceText[];
  letter: SourceLetter[];
};

const localize = (value: Text, locale: Locale) =>
  typeof value === "string" ? value : pick(value, locale);

/** Errors name the entry, so a typo in the JSON fails the build, not the site. */
function base(item: SourceBase, type: ReviewType, index: number, locale: Locale): Base {
  const where = `reviews.json → ${type}, запись ${index + 1} (${item.company || "без компании"})`;
  if (!item.company) throw new Error(`${where}: не заполнено поле company`);
  const services = [item.service ?? []].flat().filter(Boolean);
  const unknown = services.find((s) => !(REVIEW_SERVICES as readonly string[]).includes(s));
  if (unknown) {
    throw new Error(
      `${where}: service "${unknown}" — допустимо только ${REVIEW_SERVICES.join(", ")}`,
    );
  }
  return {
    id: `${type}-${index}`,
    placeholder: Boolean(item.placeholder),
    company: item.company,
    role: localize(item.role, locale),
    services: services as ReviewService[],
  };
}

/** "2026-12-01" → "01.12.2026" */
function formatDate(date?: string): string | undefined {
  if (!date) return undefined;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`reviews.json: дата "${date}" должна быть в виде ГГГГ-ММ-ДД`);
  }
  return date.split("-").reverse().join(".");
}

function visible<S extends SourceBase, R>(items: S[], map: (item: S, index: number) => R): R[] {
  return items.flatMap((item, index) => (item.hidden ? [] : [map(item, index)]));
}

export function getReviews(locale: Locale): Reviews {
  return {
    video: visible(data.video, (item, i) => {
      const video = parseVideo(item.video, locale);
      const instagram = item.instagram ? parseVideo(item.instagram, locale) : video;
      if (item.orientation !== "vertical" && item.orientation !== "horizontal") {
        throw new Error(
          `reviews.json → video, запись ${i + 1}: orientation должно быть vertical или horizontal`,
        );
      }
      return {
        ...base(item, "video", i, locale),
        name: item.name,
        video,
        instagram: instagram.kind === "instagram" ? instagram.src : undefined,
        poster: item.poster || undefined,
        logo: item.logo || undefined,
        logoOnDark: item.logoOnDark,
        vertical: item.orientation === "vertical",
        duration: item.duration || undefined,
        subtitles: item.subtitles || undefined,
      };
    }),
    text: visible(data.text, (item, i) => ({
      ...base(item, "text", i, locale),
      name: [item.firstName, item.lastName].filter(Boolean).join(" "),
      logo: item.logo || undefined,
      text: localize(item.text, locale),
      date: formatDate(item.date),
    })),
    letter: visible(data.letter, (item, i) => {
      const isPdf = /\.pdf$/i.test(item.file);
      return {
        ...base(item, "letter", i, locale),
        signer: item.signer || undefined,
        date: formatDate(item.date),
        file: item.file,
        isPdf,
        preview: item.preview || (isPdf ? undefined : item.file),
      };
    }),
  };
}
