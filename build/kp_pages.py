"""Writes kp-ru.html … kp-de.html: the page a client opens from the link in the agent's message.
Neutral title and icon (no developer brand, so it also works for proposals under the agency's brand).
Run after changing index.html (script versions are copied from it): python3 build/kp_pages.py"""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
index = (root / 'index.html').read_text(encoding='utf-8')
head_links = '\n'.join(l for l in index.splitlines() if 'fonts.g' in l or 'style.css' in l)
scripts = '\n'.join(l for l in index.splitlines() if l.startswith('<script src=') and 'i18n/' not in l and '"kp.js' not in l)  # the client page has no offer panel
T = {
  'ru': ('Коммерческое предложение', 'Откройте, чтобы посмотреть подборку и скачать PDF.'),
  'en': ('Property proposal', 'Open to view the selection and download the PDF.'),
  'tr': ('Satış teklifi', 'Seçkiyi görmek ve PDF dosyasını indirmek için açın.'),
  'pl': ('Oferta handlowa', 'Otwórz, aby zobaczyć zestawienie i pobrać PDF.'),
  'de': ('Kaufangebot', 'Öffnen, um die Auswahl anzusehen und das PDF herunterzuladen.'),
}
icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' fill='%23B8923F'/%3E%3Cpath d='M14 2v6h6' fill='%23E9D7AE'/%3E%3C/svg%3E"
for lang, (title, desc) in T.items():
    html = f'''<!DOCTYPE html>
<html lang="{lang}" data-view="kp" data-fixlang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta name="robots" content="noindex">
<link rel="icon" href="{icon}">
{head_links}
</head>
<body class="kvb">
<div id="app"></div>
<dialog class="dlg" id="dlg"><button class="x" data-act="dclose" aria-label="Close">×</button><div class="dbody"></div></dialog>
<div class="toast" id="toast" hidden></div>
{scripts}
</body>
</html>
'''
    (root / f'kp-{lang}.html').write_text(html, encoding='utf-8')
    print('kp-' + lang + '.html')
