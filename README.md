# EVO Construction · портал агента

Статический сайт (GitHub Pages): витрина для агентов, подбор квартир E-Volve, Evo Garden и Evo Park, калькулятор рассрочки и КП в PDF (с логотипом EVO или под брендом агентства).

- `data.js` — собирается скриптом `build/build_data.py` из `build/data.tpl.js` (тексты) и `build/units.json` (юниты из прайс-листов EVO, декабрь 2026).
- `app.js` — интерфейс, `pdf.js` — сборка PDF в браузере без библиотек, `style.css` — стили.
- `backend/` — Google Apps Script + Google Таблица для общих аккаунтов агентов и КП (см. `backend/SETUP.md`). Пока `api` в `data.js` пустой, аккаунты и КП хранятся в браузере.

Обновить цены: поправить статусы и цены в `build/units.json`, запустить `python3 build/build_data.py`.
