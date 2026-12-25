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
- **Логотипы клиентов** (50 шт.) — `public/clients/`, данные в `src/content/data/clients.ts`.
  Показаны на главной (маркиза «НАМ ДОВЕРЯЮТ · 50+») и на `/cases` (сетка). Нормализованы в белый (`brightness-0 invert`).
- **Сертификаты партнёра** — сканы в `public/brand/certificates/`, подписи и порядок в `src/content/data/certificates.ts`. Карусель на `/about` и на главной.

## ⚠️ Заменить реальными данными (сейчас — заглушки)
1. **Логотип InsightIT** — `src/components/shared/Logo.tsx` (SVG-плейсхолдер). Присланные файлы оказались логотипами Mereketoi, не InsightIT. Нужен реальный логотип InsightIT → `public/brand/`.
2. **Названия/порядок клиентов** в `clients.ts` — проставлены по доменам, проверьте (alt/title).
3. **Логотипы тех-партнёров** (Bitrix24, amoCRM, 1С, Wazzup…) — пока текстовые чипы (`LogoChip`) в `PartnersMarquee`.
4. **Фото основателя** — `AboutFounder.tsx` (сейчас инициалы «АА»). Фото → `public/team/`.
4. **Отзывы** — `src/content/reviews.json` — тексты составлены по смыслу, **подтвердите/замените дословными**.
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

## Отзывы

Все отзывы — в `src/content/reviews.json`, три списка: `video`, `text`, `letter`. Скопируйте пример `{ … }`, поставьте запятую между записями, заполните поля. Порядок в файле = порядок на сайте. Ошибка в услуге, дате или ссылке остановит сборку с понятным сообщением.

Общие поля: `company`; `role` (строка или `{ "ru": "…", "kz": "…" }`); `service` — `bitrix24`, `amocrm`, `1c`, `moysklad`, `wazzup`, `binotel`, `telephony`, `web`, `support`, `""` или несколько сразу: `["bitrix24", "support"]`. Отзывы сами появляются на странице своей услуги: `bitrix24` — `/crm/`, `amocrm` — `/amocrm/`, `moysklad`, `wazzup`, `binotel` — на одноимённых. На `/sipuni/` — отзывы по Битрикс24 без клиентов с другой телефонией (`binotel`, `telephony`).
Необязательные: `"hidden": true` — запись не видна; `"placeholder": true` — пометка «Пример» (у реальных отзывов строку удалите).

**Текстовый отзыв** (`text`): `firstName`, `lastName`, `text` (строка или ru/kz), `date` (`ГГГГ-ММ-ДД`), `logo` — файл из `public/reviews/logos/`, путь `"/reviews/logos/имя.webp"`.

**Видео** (`video`): `name`; `duration` (`"1:24"`); `orientation` — `"vertical"` или `"horizontal"`; `poster` — обложка webp, `"/reviews/video/имя.webp"` (720×1280 или 1280×720); без неё карточка показывает `logo` (например `"/clients/имя.webp"`)  (белому логотипу нужна строка `"logoOnDark": true`) или название компании; `video` — одно из:
- `"/reviews/video/имя.mp4"` — свой файл (H.264, до 20–30 МБ), играет на сайте;
- ссылка YouTube / Shorts или VK — играет на сайте;
- ссылка Instagram (Reels или из кнопки «Поделиться») — по нажатию открывается Instagram.

К своему mp4 можно добавить `"instagram"` — ссылку на тот же Reels (появится под видео) и `"subtitles": "/reviews/video/имя.vtt"`.

**Рекомендательное письмо** (`letter`): `signer` (ФИО), `date`, `file` — скан webp/jpg/png/pdf, `"/reviews/letters/имя.webp"`; `preview` — уменьшенная картинка (около 600 px по ширине). Картинка откроется на весь экран, PDF — в новой вкладке. Для PDF без `preview` показывается значок.

## Цены лицензий и акции

Всё в `src/content/pricing.json`:
- `bitrix24.tiers` — `monthly` (помесячно), `yearlyPerMonth` (за месяц при оплате за год без акции), `yearlyPromoPerMonth` (то же по акции);
- `bitrix24box` — коробочная версия: `price` (за год), `promoPrice` (по акции), `null` — «Цена по запросу»; `renewalPercent` — продление со 2-го года. Ссылка `/crm/#bitrix24-box` открывает страницу сразу на коробке;
- `amocrm.tiers[].pricePerUserMonth` — цена за пользователя в месяц; если `null`, на сайте «Цена по запросу»;
- `amocrm.terms` — сроки: `payMonths` — за сколько месяцев клиент платит, `totalMonths` — сколько пользуется. Разница показывается как подарок и от даты акции не зависит;
- `moysklad`, `wazzup`, `binotel` — цены вендоров для страниц `/moysklad/`, `/wazzup/`, `/binotel/`; пояснения — в строках `_readme`. У Sipuni цен в тенге нет, на странице «Цена по запросу»;
- `promo.endsAt` у каждой системы — последний день акции. На следующий день (по времени Казахстана) акционные цены и половина баннера про эту систему скрываются сами, без пересборки.

Процент в баннере и на кнопке — `bitrix24.promo.discountPercent`; сами цены он не пересчитывает.

Цены наших услуг (внедрение, сайты, 1С, поддержка) на сайте не показываем — везде «По запросу».

## Страницы сервисов

Тексты `/moysklad/`, `/sipuni/`, `/wazzup/`, `/binotel/` — в `src/content/vendors/` (ru и kz рядом), общий шаблон — `src/components/sections/service/VendorPage.tsx`. Пункты меню «Сервисы» — массив `SERVICES` в `Header.tsx` и `Footer.tsx`.

## Заявки и Битрикс24

`public/api/lead.php` создаёт контакт (или находит по телефону) и сделку в воронке «Входящие заявки» (категория 23). `public/api/b24-deal-hook.php` принимает исходящий вебхук `ONCRMDEALADD` и переносит пометку из WhatsApp («(реклама Google)» и т. д.) в источник и UTM сделки Wazzup. Общие функции и константы — `b24-client.php`.

Ключи — на сервере в `secrets/b24-webhook.php` рядом с `httpdocs`, образец в `secrets/b24-webhook.php.example`. Там же журналы: `leads-failed.log` — заявки, которые не попали в Битрикс24 (внести вручную), `b24.log` — работа обработчика.

## Аналитика и реклама

GTM `GTM-MZMDFQCQ`, GA4 `G-BX6Z6416PR`, Метрика `112712468`, пиксель Meta. Конверсии отправляет `trackConversion` из `src/lib/track.ts`: `lead_form` (в GA4 — `generate_lead`), `whatsapp_click`, `phone_click`, `calc_lead`. Старые цели `wa_click`, `tel_click`, `lead_form_submit` сохранены для истории: в рекламе используйте только новые, иначе одно действие посчитается дважды.

GA4 пишет в свою очередь `gaLayer`, GTM — в `dataLayer`. Не объединяйте: одноимённые события GA4 запускали бы триггеры GTM второй раз. GA4 и Метрику внутрь GTM не добавляйте — они уже стоят в коде.

Пометка источника в WhatsApp — `src/lib/adSource.ts`.

## Фото директора

`public/team/aslan.jpg` (вертикальное 4:5, например 880×1100) — страница «О нас» и плашка у бесплатного аудита.

## Публикация

`npm run build`, затем содержимое папки `out/` загрузить в `httpdocs` на хостинге.
