# InsightIT.kz

Премиум, тёмный, двуязычный (RU/KZ) сайт IT-агентства InsightIT с моушн-дизайном.

## Стек
- **Next.js 16** (App Router) + React 19 + TypeScript
- **Tailwind CSS v4** (CSS-first `@theme`, тёмная тема)
- **Motion** (Framer Motion) — анимации
- **lucide-react** — иконки
- Деплой: **Vercel**

## Запуск
```bash
npm install
npm run dev      # http://localhost:3000 → /ru
npm run build
npm run start
```

## Структура
- `src/app/[locale]/` — страницы (ru/kz): `/`, `/services`, `/crm`, `/cases`, `/about`, `/contacts`
- `src/proxy.ts` — определение языка + редирект на `/ru` или `/kz`
- `src/app/globals.css` — тёмная дизайн-система (токены `@theme`)
- `src/content/ru.ts` + `kz.ts` — все UI-тексты (RU — канон, KZ типобезопасно синхронизирован)
- `src/content/data/*` — данные (услуги, кейсы, тарифы, отзывы, партнёры, контакты)
- `src/components/` — `layout/`, `motion/`, `shared/`, `forms/`, `sections/`

## Язык
`/ru` (по умолчанию) и `/kz`. Переключатель в шапке сохраняет путь и пишет cookie `NEXT_LOCALE`.
Чтобы изменить тексты — правьте `src/content/ru.ts` и `src/content/kz.ts` (ключи должны совпадать, иначе ошибка сборки).

## ✅ Уже интегрировано (реальные данные)
- **Логотипы клиентов** (27 шт.) — `public/clients/`, данные в `src/content/data/clients.ts`.
  Показаны на главной (маркиза «НАМ ДОВЕРЯЮТ · 50+») и на `/cases` (сетка). Нормализованы в белый (`brightness-0 invert`).
- **Сертификат amoCRM** — `public/brand/amocrm-certificate.jpg`, на странице `/about`.

## ⚠️ Заменить реальными данными (сейчас — заглушки)
1. **Логотип InsightIT** — `src/components/shared/Logo.tsx` (SVG-плейсхолдер). Присланные файлы оказались логотипами Mereketoi, не InsightIT. Нужен реальный логотип InsightIT → `public/brand/`.
2. **Названия/порядок клиентов** в `clients.ts` — проставлены по доменам, проверьте (alt/title).
3. **Логотипы тех-партнёров** (Bitrix24, amoCRM, 1С, Wazzup…) — пока текстовые чипы (`LogoChip`) в `PartnersMarquee`.
4. **Фото основателя** — `AboutFounder.tsx` (сейчас инициалы «АА»). Фото → `public/team/`.
4. **Отзывы** — `src/content/data/testimonials.ts` — тексты составлены по смыслу, **подтвердите/замените дословными**.
5. **Telegram** — `src/content/data/contacts.ts`, поле `telegram: "insightitkz"` — подтверждено клиентом.
6. **Кейсы** — метрики в `src/content/data/cases.ts` (Etasa +40%, Dveriline ×2 и т.д.) — проверьте.
7. **Цвета бренда** — токены в `src/app/globals.css` (`@theme`). Если есть фирменные цвета — подставьте.

## Деплой на Vercel
```bash
vercel               # связать проект
vercel --prod        # прод
```
Подключите домен `insightit.kz` в настройках проекта Vercel.

## Контакты (источник правды)
`src/content/data/contacts.ts` — телефон, email, адрес, соцсети, готовые тексты для WhatsApp.

## Как добавить новый видеоотзыв

1. **Видео** — вертикальное 9:16. Два варианта:
   - свой файл: положите `.mp4` (кодек H.264, желательно до 20–30 МБ) в `public/media/reviews/`, например `public/media/reviews/etasa.mp4`;
   - ссылка: YouTube (включая Shorts), Instagram Reels или VK — файл класть не нужно.
2. **Обложка** — картинка 9:16 (например 720×1280, `.webp` или `.jpg`) в `public/media/reviews/`. Обязательна и для видео по ссылке.
3. **Субтитры** (по желанию, только для своего mp4) — файл `.vtt` туда же. У YouTube субтитры берутся из самого ролика.
4. **Запись** — добавьте объект в массив `videoReviews` в файле `src/content/data/videoReviews.ts`:

| Поле | Что писать |
|---|---|
| `id` | уникальное имя латиницей: `"etasa"` |
| `name` | имя клиента |
| `role` | должность |
| `company` | компания |
| `niche` | ниша бизнеса |
| `quote` | короткая цитата, 1–2 предложения (дословно, с согласия клиента) |
| `video` | `"/media/reviews/etasa.mp4"` или ссылка |
| `poster` | `"/media/reviews/etasa.webp"` |
| `subtitles` | `"/media/reviews/etasa.vtt"` (необязательно) |
| `products` | что внедряли: `["Bitrix24", "МойСклад"]` |
| `result` | результат одной фразой |
| `date` | дата публикации `"2026-12-31"` (необязательно, нужна поисковикам) |
| `draft` | `true` — черновик, на сайте не виден |

   Поля `role`, `niche`, `quote`, `result`, `subtitles` можно задать одной строкой (она пойдёт и в RU, и в KZ) или парой `{ ru: "…", kz: "…" }`.
5. Соберите сайт (`npm run build`) и загрузите содержимое папки `out/` в `httpdocs` на хостинге.

Раздел «Отзывы клиентов» на главной и пункт меню «Отзывы» появляются сами, как только есть хотя бы один отзыв без `draft: true`.
