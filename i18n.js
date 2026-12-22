/* EVO portal · languages. Russian is the source text; lang.js holds EN, TR, PL, DE keyed by the Russian string.
   L('Текст {x}', {x}) translates and fills placeholders, P(n, 'слово') picks the plural form for n.
   Project texts in data.js are translated in place at load, so the rest of the code just reads window.EVO. */
(() => {
'use strict';
const LANGS = [['ru', 'Русский', 'RU'], ['en', 'English', 'EN'], ['tr', 'Türkçe', 'TR'], ['pl', 'Polski', 'PL'], ['de', 'Deutsch', 'DE']];
const LOCALE = {ru:'ru-RU', en:'en-GB', tr:'tr-TR', pl:'pl-PL', de:'de-DE'};
const RU_LIKE = ['ru', 'uk', 'be', 'kk', 'ky', 'uz', 'az', 'hy', 'ka', 'tg', 'tk'];
const FIX = document.documentElement.dataset.fixlang || '';
function pick(){
  if (LOCALE[FIX]) return FIX;
  let l = '';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && LOCALE[q]) {l = q; localStorage.setItem('evo-lang', q); const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + u.hash)}
    else l = localStorage.getItem('evo-lang') || '';
  } catch (e) {}
  if (LOCALE[l]) return l;
  const nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(x => String(x).slice(0, 2).toLowerCase());
  for (const n of nav) {if (LOCALE[n]) return n; if (RU_LIKE.includes(n)) return 'ru'}
  return 'en';
}
const LANG = pick(), LOC = LOCALE[LANG];
const DICT = LANG === 'ru' ? null : ((window.EVO_DICT || {})[LANG] || {});
const PLF = (window.EVO_PLURAL || {})[LANG] || {};
const MISS = new Set();
function L(s, v){
  let t = s;
  if (DICT) {const x = DICT[s]; if (x != null) t = x; else if (/[А-Яа-яЁё]/.test(s)) MISS.add(s)}
  if (v) t = t.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? v[k] : m);
  return t;
}
let PR = null; try {PR = new Intl.PluralRules(LOC)} catch (e) {}
const RU3 = n => {n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? 2 : d > 1 && d < 5 ? 1 : d === 1 ? 0 : 2};
function P(n, key){
  const f = PLF[key]; if (!f) {if (LANG !== 'ru') MISS.add('P:' + key); return key}
  let i;
  if (!PR) i = LANG === 'ru' || LANG === 'pl' ? RU3(n) : n === 1 ? 0 : 1;
  else i = {one:0, few:1, many:2, other:1, two:1, zero:2}[PR.select(n)];
  if (LANG === 'pl' && PR && PR.select(n) === 'other') i = 1;
  return f[Math.min(i, f.length - 1)];
}
const nf = new Intl.NumberFormat(LOC, {maximumFractionDigits:2});
const num = n => nf.format(+n || 0);
const cf = LANG === 'ru' ? null : (() => {
  const o = {style:'currency', currency:'GBP', minimumFractionDigits:0, maximumFractionDigits:0};
  try {return new Intl.NumberFormat(LOC, {...o, currencyDisplay:'narrowSymbol'})} catch (e) {return new Intl.NumberFormat(LOC, o)}
})();
const money = n => {n = Math.round(n || 0); return cf ? cf.format(n) : '£\u202f' + n.toLocaleString('ru-RU')};
const m2 = n => n ? num(n) + '\u202f' + (LANG === 'ru' ? 'м²' : 'm²') : '';
const PHONE = {ru:'+7 900 123 45 67', en:'+44 7700 900123', tr:'+90 532 123 45 67', pl:'+48 600 123 456', de:'+49 151 2345 6789'};

/* project texts: translate every Russian string in window.EVO; keep white-label variants for texts that name EVO */
const SCRUB = {};
const scrubRu = s => s.replace(/EVO( Construction)?/g, 'застройщика');
function walk(o){
  if (Array.isArray(o)) {for (let i = 0; i < o.length; i++) o[i] = tx(o[i]); return o}
  if (o && typeof o === 'object') {for (const k in o) o[k] = tx(o[k]); return o}
  return o;
}
function tx(v){
  if (typeof v !== 'string') return walk(v);
  if (!/[А-Яа-яЁё]/.test(v)) return DICT && DICT[v] != null ? DICT[v] : v;
  const t = L(v);
  if (/EVO/.test(v)) SCRUB[t] = L(scrubRu(v));
  return t;
}
if (window.EVO) {
  if (DICT) walk(window.EVO);
  else JSON.stringify(window.EVO, (k, v) => {if (typeof v === 'string' && /EVO/.test(v) && /[А-Яа-яЁё]/.test(v)) SCRUB[v] = scrubRu(v); return v});
}
const scrub = s => SCRUB[s] || s.replace(/EVO( Construction)?/g, L('застройщика'));

function select(cls = '', full){
  return '<select class="langsel' + (cls ? ' ls-' + cls : '') + '" aria-label="Language">' + LANGS.map(([k, n, c]) => '<option value="' + k + '"' + (k === LANG ? ' selected' : '') + '>' + (full ? n : c) + '</option>').join('') + '</select>';
}
function set(l){if (!LOCALE[l] || l === LANG) return; if (FIX) {location.href = location.pathname.replace(/kp-\w+\.html$/, 'kp-' + l + '.html') + location.hash; return} try {localStorage.setItem('evo-lang', l)} catch (e) {} location.reload()}
document.addEventListener('change', e => {if (e.target.classList && e.target.classList.contains('langsel')) set(e.target.value)});
document.documentElement.lang = LANG;

window.L = L; window.P = P;
window.I18N = {lang:LANG, locale:LOC, langs:LANGS, money, num, m2, ds:LANG === 'en' ? '/' : '.', phoneEx:PHONE[LANG], scrub, select, set, missing:() => [...MISS]};
})();
