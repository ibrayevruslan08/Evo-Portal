const fs = require('fs'), path = require('path'), dir = path.join(__dirname, 'texts') + '/';
const K = require('./keys.json');
const T = {en:{}, tr:{}, pl:{}, de:{}}; let cur = null; const errs = [];
for (const f of fs.readdirSync(dir).sort()) {
  for (const line of fs.readFileSync(dir + f, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('@ ')) {cur = line.slice(2); continue}
    const m = line.match(/^(en|tr|pl|de) (.*)$/); if (!m) {errs.push('bad line ' + f + ': ' + line); continue}
    if (T[m[1]][cur] != null && T[m[1]][cur] !== m[2]) errs.push('dup differs ' + m[1] + ': ' + cur);
    T[m[1]][cur] = m[2];
  }
}
const need = [...K.ui, ...K.data];
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(',');
for (const k of need) for (const l of ['en', 'tr', 'pl', 'de']) {
  const v = T[l][k];
  if (v == null) {errs.push('missing ' + l + ': ' + k); continue}
  if (ph(v) !== ph(k)) errs.push('placeholders ' + l + ': ' + k + ' => ' + v);
  if (/[А-Яа-яЁё]/.test(v)) errs.push('cyrillic ' + l + ': ' + v);
  if ((k.match(/<br>/g) || []).length !== (v.match(/<br>/g) || []).length) errs.push('br ' + l + ': ' + k);
}
const extra = Object.keys(T.en).filter(k => !need.includes(k));
const PLURAL = {
  ru:{'платёж':['платёж', 'платежа', 'платежей'], 'свободная квартира':['свободная квартира', 'свободные квартиры', 'свободных квартир'], 'юнит':['юнит', 'юнита', 'юнитов'], 'строка':['строка', 'строки', 'строк'], 'объект':['объект', 'объекта', 'объектов'], 'предложение':['предложение', 'предложения', 'предложений'], 'вход':['вход', 'входа', 'входов'], 'объекта':['объекта', 'объектов', 'объектов']},
  en:{'платёж':['payment', 'payments'], 'свободная квартира':['available apartment', 'available apartments'], 'юнит':['unit', 'units'], 'строка':['row', 'rows'], 'объект':['property', 'properties'], 'предложение':['proposal', 'proposals'], 'вход':['login', 'logins'], 'объекта':['property', 'properties']},
  tr:{'платёж':['ödeme'], 'свободная квартира':['müsait daire'], 'юнит':['daire'], 'строка':['satır'], 'объект':['daire'], 'предложение':['teklif'], 'вход':['giriş'], 'объекта':['daireden']},
  pl:{'платёж':['rata', 'raty', 'rat'], 'свободная квартира':['wolne mieszkanie', 'wolne mieszkania', 'wolnych mieszkań'], 'юнит':['lokal', 'lokale', 'lokali'], 'строка':['wiersz', 'wiersze', 'wierszy'], 'объект':['obiekt', 'obiekty', 'obiektów'], 'предложение':['oferta', 'oferty', 'ofert'], 'вход':['logowanie', 'logowania', 'logowań'], 'объекта':['obiektu', 'obiektów', 'obiektów']},
  de:{'платёж':['Zahlung', 'Zahlungen'], 'свободная квартира':['verfügbare Wohnung', 'verfügbare Wohnungen'], 'юнит':['Einheit', 'Einheiten'], 'строка':['Zeile', 'Zeilen'], 'объект':['Objekt', 'Objekte'], 'предложение':['Angebot', 'Angebote'], 'вход':['Anmeldung', 'Anmeldungen'], 'объекта':['Objekt', 'Objekten']}
};
for (const k of K.plural) for (const l in PLURAL) if (!PLURAL[l][k]) errs.push('plural missing ' + l + ': ' + k);
const out = {}; for (const l in T) {out[l] = {}; for (const k of need) if (T[l][k] != null) out[l][k] = T[l][k]}
const js = '/* EVO portal translations: EN, TR, PL, DE keyed by the Russian source text (built from build/i18n/*.txt). */\n' +
  'window.EVO_DICT = ' + JSON.stringify(out) + ';\nwindow.EVO_PLURAL = ' + JSON.stringify(PLURAL) + ';\n';
fs.writeFileSync(path.join(__dirname, '../../lang.js'), js);
console.log('keys', need.length, 'errors', errs.length, 'extra', extra.length, 'bytes', js.length);
errs.slice(0, 40).forEach(e => console.log(e)); extra.forEach(e => console.log('extra:', e));
