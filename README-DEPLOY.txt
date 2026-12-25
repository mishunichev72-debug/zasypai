ЗАСЫПАЙ (zasypai.ru) — выкладка на GitHub Pages
=================================================

Файлы:
  index.html   — сайт целиком (стили, звуки, 16 языков, PWA-манифест вшит)
  sw.js        — офлайн-режим (кэш quiet-hour-v2)
  robots.txt   — для поисковиков
  sitemap.xml  — карта сайта
  CNAME        — привязка домена zasypai.ru к GitHub Pages (не удалять!)

Шаги (подробно в переписке с Алисой):
1. Создать репозиторий zasypai на GitHub.
2. Загрузить все 5 файлов в корень репозитория.
3. Settings → Pages → Branch: main, / (root) → Save.
4. Дождаться URL вида username.github.io/zasypai — проверить, что сайт открывается.
5. Settings → Pages → Custom domain: ввести zasypai.ru → Save.
6. В reg.ru: A-записи домена → 185.199.108.153 / 109.153 / 110.153 / 111.153;
   www → CNAME username.github.io.
7. В GitHub Pages: Enforce HTTPS (появится после того, как DNS обновится).
8. Яндекс Вебмастер: добавить сайт, подтвердить meta-тегом, добавить sitemap.
9. После любой правки index.html — bump CACHE в sw.js (v2 → v3 → ...).
