ROMAN GRANGE FAN PAGE — локальный прототип

Запуск:
1. Распакуйте архив.
2. Откройте index.html в браузере (лучше Chrome, Firefox или Safari).
3. Интернет нужен только для загрузки Google Fonts; без него сайт тоже работает с запасными шрифтами.

Что уже работает:
- Навигация между всеми разделами.
- Адаптивная вёрстка для компьютера и телефона.
- Локальный ROMAN AI с короткими вариативными демонстрационными ответами и псевдоинтеллектуальным характером.
- Форум: создание тем, категории, сортировка, лайки и ответы.
- Галерея: добавление и удаление изображений до 1 МБ.
- Архив цитат, список рекомендаций, обращения и заявки в фан-клуб.
- Данные сохраняются в localStorage текущего браузера.

Важно:
- Форум пока не общий: данные хранятся только в браузере и на устройстве, где их создали.
- ROMAN AI — локальный демонстрационный персонаж с шаблонными ответами, а не настоящая языковая модель и не сам Роман.
- Не добавляйте в публичные материалы личную информацию или фотографии без разрешения.
- Для общего форума и настоящей AI-интеграции понадобятся backend, база данных и серверная защита API-ключа.


PHOTO UPDATE
The supplied Roman photos are included in the assets/ folder and used in the homepage scrapbook, Roman AI avatar, and Gallery. Keep the assets folder alongside index.html, style.css, and app.js when publishing.

BATCH UPDATE (PHOTO / WALLPAPER EDITION)
- Added a dedicated WALLPAPERS page with phone and desktop layouts.
- Wallpaper download buttons create image files in the browser.
- Gallery photos can be tapped to open a full-screen lightbox; tap outside or press Escape to close.
- Added a search field to FAN FORUM to filter topics by title, message, or nickname.
- Added WALLPAPERS to the navigation and home quick links.

To publish this update, upload the complete updated roman_grange_fan_page folder (or this ZIP containing that folder) to your hosting provider. Keep the assets folder next to index.html, style.css, and app.js.


BIG UPDATE: added five more supplied photos, Random Roman photo shuffle, visitor Guestbook, local community XP rankings, and printable-style fan membership cards. All visitor-generated content remains local to the current browser until a shared database is connected.


BIG UPDATE #6 — DISCography & FINAL SHOWCASE
--------------------------------------------
New additions:
- ROMAN DISCOGRAPHY page with five original fan-made album-cover designs.
- Each album opens a jewel-case style detail window with a fictional tracklist.
- PLAY PREVIEW creates a short synthesized retro sound (not an original recording).
- Two newly supplied Roman photos added to the gallery.
- WELCOME TO ROMAN'S WORLD intro screen (shown once per browser).
- Secret keyboard easter egg: type ROMAN.
- Responsive layout for the album cards and pop-up window.

Important:
- Album names, years and tracklists are fictional fan-site content.
- AI chat is still a local scripted demo, not a real AI.
- Forum, guestbook, likes, membership and uploads still save only in the
  current browser using localStorage. They are NOT shared between visitors.
- To make the site public, upload the entire unzipped folder to a static
  hosting service such as Netlify. Keep the assets folder next to index.html.
- The site is a fan-made project. Make sure you have permission to publish
  photos of people shown on a public website.


ROMAN AI PERSONA v2
-------------------
В комплект добавлен ROMAN_AI_PERSONA.txt — подробная спецификация характера ROMAN AI.
Важно: текущий чат на сайте пока использует локальные демонстрационные ответы. Этот файл
задаёт характер для подключения настоящей языковой модели через защищённый сервер.
Не помещайте API-ключ в index.html или app.js.


ROMAN AI UPDATE — PERSONA v3
- Характер уточнён: Роман не настоящий интеллектуал, а человек, который хочет таким казаться.
- Ответы по умолчанию короткие (обычно 2–5 предложений), с редкими более длинными рассуждениями.
- Добавлены тематические варианты реплик о панк/рок-музыке, TikTok-песнях и фильмах.
- Появился индикатор «Роман печатает…» и время сообщений.
- Это всё ещё локальный scripted demo, не подключённая языковая модель.
