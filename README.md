# Xync Network

`corepack yarn install --frozen-lockfile`, затем `npm run dev`. Проверка статической сборки — `npm run build` и
`python3 -m http.server 3000 --directory out`. Пуш в main публикует out на xync.net через GitHub Pages.

- Карточки, русские и английские описания, инструкции и ссылки — `templates/Network/projects.ts`.
  Порядок в объекте определяет порядок карточек. При добавлении проекта обновить `public/sitemap.xml`.
- Главная и страницы проектов используют `templates/Network/index.tsx` и `styles/network.css`.
  Значок — индекс в сетке 3 × 3 файла `public/network/services.webp`.
- Сборка `NEXT_PUBLIC_PAY_SITE=1 npm run build` генерирует XyncPay в корне с абсолютными ссылками на сеть.
  Её собирает GitLab CI в xync/pay из закреплённой версии сайта. Для публикации изменений на pay.xync.net
  обновить версию в xync/pay. Адрес самого приложения — https://app.xync.net.
- /mail/ остаётся лендингом, /tech/ ведёт на материалы XyncNet. Старые ссылки на PDF, документы и политику
  расширения в public сохраняются.
