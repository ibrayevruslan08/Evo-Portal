/* EVO Construction · agent portal */
(() => {
'use strict';
const D = window.EVO;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const num = v => {const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
/* currency of the offer: fx.js */
const FX = window.KPFX || {init(){}, box:() => '', attr:() => '', wa:s => s, on:() => false};
const money = I18N.money, m2 = I18N.m2, fnum = I18N.num;
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const fdate = s => {if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return (d ? d + I18N.ds : '') + m + I18N.ds + y};
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const img = (n, s) => n ? (n.includes('/') ? n : 'img/' + n + (s ? '-s' : '') + '.jpg') : '';
const store = {
  get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
  set(k, v) {try {localStorage.setItem(k, JSON.stringify(v)); return true} catch (e) {return false}},
  del(k) {try {localStorage.removeItem(k)} catch (e) {}}
};
const toast = (s, ms = 2600) => {const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)};
const IC = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15v3"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download:'<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>', tour:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  send:'<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M10 13l11-10"/>', link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';

/* ---------- data ---------- */
const PJ = Object.fromEntries(D.projects.map(p => [p.id, p]));
const TY = {}; D.projects.forEach(p => p.types.forEach(t => TY[p.id + ':' + t.id] = t));
D.projects.forEach(p => p.units.forEach(u => u.st0 = u.st));
const UNITS = D.projects.flatMap(p => p.units.map(u => ({...u, pid:p.id, key:p.id + ':' + u.id})));
const UK = Object.fromEntries(UNITS.map(u => [u.key, u]));
const typeOf = u => TY[u.pid + ':' + u.t] || {name:'', cat:'', ext:[], int:[], plans:[], feat:[]};
const ulabel = u => (u.label || L('№ {n}', {n:u.id}));
const uname = u => {const t = typeOf(u); return t.name + ' · ' + ulabel(u)};
const kindOf = u => u.kind || typeOf(u).cat;
const cover = u => {const t = typeOf(u); if (t.real && t.real[0] && u.st === 'a' && realFor(u)) return t.real[0]; const n = parseInt(String(u.id).replace(/\D+/g, '')) || 0; return t.ext.length ? t.ext[n % t.ext.length] : PJ[u.pid].hero};
const realFor = u => !!(typeOf(u).real && typeOf(u).real.length);
const ST = {a:L('Свободен'), r:L('Резерв'), s:L('Продан'), n:L('Скоро в продаже')};
const CAT = [['all', L('Все')], ['1+1', '1+1'], [L('Студия'), L('Студии')], ['2+1', '2+1']];
const avail = p => p.units.filter(u => u.st === 'a');
const fromPrice = us => us.length ? L('от {sum}', {sum:money(minPrice(us))}) : L('Распродан');
const plansOf = pid => ((PJ[pid] && PJ[pid].plans) || D.plans.map(x => x.id)).map(id => PLANS[id]).filter(Boolean);
const minPrice = us => {const p = us.map(u => u.price).filter(Boolean); return p.length ? Math.min(...p) : 0};

/* ---------- payment calculator ---------- */
const PLANS = Object.fromEntries(D.plans.map(p => [p.id, p]));
const addM = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));
const dmy = d => pad(d.getDate()) + I18N.ds + pad(d.getMonth() + 1) + I18N.ds + d.getFullYear();
const monthsBetween = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
function defPlan(id){const P = PLANS[id] || D.plans[0]; const p = {...P.p, id:P.id, disc:0, start:today()}; if (p.keys && !p.keysDate) {const k = addM(new Date(), 12); p.keysDate = k.getFullYear() + '-' + pad(k.getMonth() + 1)} return p}
const planFor = u => defPlan((plansOf(u.pid)[0] || D.plans[0]).id);
function schedule(price, p){
  p = p || defPlan(); price = Math.max(0, num(price));
  const disc = Math.min(price, Math.max(0, num(p.disc))), net = price - disc;
  const start = p.start ? new Date(p.start + 'T12:00:00') : new Date();
  const rows = [];
  const dep = Math.min(net, Math.max(0, num(p.dep)));
  const downPct = Math.min(100, Math.max(0, num(p.down)));
  const downTotal = Math.max(dep, net * downPct / 100);
  if (dep > 0) rows.push({d:start, l:L('Депозит (бронирование)'), a:dep, k:'dep'});
  const downD = addM(start, Math.max(0, num(p.downIn)));
  const downN = downPct >= 100 ? 1 : Math.max(1, Math.round(num(p.downN) || 1));
  if (downTotal - dep > 0.5) {
    if (downN > 1) for (let i = 0; i < downN; i++) rows.push({d:addM(downD, i), l:L('Первый взнос, часть {i} из {n}', {i:i + 1, n:downN}), a:(downTotal - dep) / downN, k:'down'});
    else rows.push({d:downD, l:downPct >= 100 ? L('Оплата остатка') : L('Первый взнос до {p}%', {p:downPct}), a:downTotal - dep, k:'down'});
  }
  const base = addM(downD, downN - 1);
  let rest = net - downTotal; const every = Math.max(1, num(p.every) || 1);
  const mk = Math.max(0, num(p.mk)); const markup = rest * mk / 100; rest += markup;
  let keysD = null, n1 = 0, n2 = 0;
  if (rest > 0.5) {
    if (p.keys && p.keysDate) {
      keysD = new Date(p.keysDate + '-15T12:00:00');
      const pre = Math.min(rest, (net + markup) * Math.max(0, num(p.keysShare)) / 100); const post = rest - pre;
      n1 = Math.max(1, Math.floor(monthsBetween(base, keysD) / every));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(base, i * every), l:L('Взнос {i} из {n} до ключей', {i, n:n1}), a:pre / n1, k:'pre'});
      n2 = Math.max(post > 0.5 ? 1 : 0, Math.round(num(p.after)));
      for (let i = 1; i <= n2; i++) rows.push({d:addM(keysD, i * every), l:L('Взнос {i} из {n} после ключей', {i, n:n2}), a:post / n2, k:'post'});
    } else {
      n1 = Math.max(1, Math.round(num(p.n)));
      for (let i = 1; i <= n1; i++) rows.push({d:addM(base, i * every), l:L('Взнос {i} из {n}', {i, n:n1}), a:rest / n1, k:'inst'});
    }
  }
  rows.sort((a, b) => a.d - b.d);
  let cum = 0; const total = net + markup;
  rows.forEach(r => {cum += r.a; r.cum = cum; r.left = Math.max(0, total - cum); r.pct = total ? cum / total * 100 : 0});
  const inst = rows.filter(r => ['inst', 'pre', 'post'].includes(r.k));
  const last = rows.length ? rows[rows.length - 1].d : start;
  return {price, disc, net, markup, total, dep, downTotal, downPct, downN, rows, inst, perInst:inst.length ? inst[0].a : 0, n:inst.length, every, keysD, n1, n2, start, end:last, months:monthsBetween(start, last), p};
}
const everyName = e => ({1:L('ежемесячно'), 2:L('раз в 2 месяца'), 3:L('раз в квартал'), 6:L('раз в полгода'), 12:L('раз в год')})[e] || L('раз в {n} мес.', {n:e});
const instText = s => {if (!s.n) return ''; if (s.n1 && s.n2) {const a = s.inst[0].a, b = s.inst[s.inst.length - 1].a; if (Math.abs(a - b) > 1) return s.n1 + ' × ' + money(a) + ' + ' + s.n2 + ' × ' + money(b)} return s.n + ' × ' + money(s.perInst)};
function planSummary(s){
  if (!s.inst.length) return L('Полная оплата: {sum}', {sum:money(s.total)});
  return L('Первый взнос {sum} ({p}%{parts}), затем {n} {payments} {every}', {sum:money(s.downTotal), p:Math.round(s.downTotal / s.total * 100), parts:s.downN > 1 ? L(', {n} частями помесячно', {n:s.downN}) : '', n:s.inst.length, payments:P(s.inst.length, 'платёж'), every:everyName(s.every)}) + (s.markup ? '' : ' ' + L('без процентов'));
}
function extrasFor(pid, price, tid){
  return D.extras.filter(e => (!e.only || e.only.includes(pid)) && (!e.types || !tid || e.types.includes(tid))).map(e => ({...e, amt:e.pct ? price * e.pct / 100 : e.gbp || 0}));
}

/* ---------- auth & storage ---------- */
let ME = store.get('evo-me', null);
let OFFERS = [];
const blankOffer = () => ({id:uid('KP'), title:'', items:[], brand:'evo', show:{project:true, real:true, plans:true, extras:true, schedule:true}, note:'', status:'draft', created:today(), updated:today()});
let OFFER = null;
const okey = () => 'evo-offers-' + (ME ? ME.phone : '');
function loadMine(){OFFERS = store.get(okey(), []); OFFER = store.get('evo-draft-' + (ME ? ME.phone : ''), null) || blankOffer()}
const saveDraft = () => {if (ME) store.set('evo-draft-' + ME.phone, OFFER)};
const saveOffers = () => store.set(okey(), OFFERS);
const normPhone = s => String(s || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
async function sha(s){
  try {const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('evo:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')}
  catch (e) {let h = 0; for (const c of 'evo:' + s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h}
}
const API_ERR = {
  net:L('Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.'), server:L('Сервер временно недоступен. Попробуйте через минуту.'),
  exists:L('Этот номер уже зарегистрирован. Нажмите «Войти» и введите пароль.'), not_found:L('Агент с таким номером не найден. Проверьте номер или зарегистрируйтесь.'),
  password:L('Неверный пароль. Если забыли его, напишите администратору — он сбросит пароль.'), blocked:L('Доступ к порталу приостановлен. Свяжитесь с администратором.'),
  phone:L('Укажите телефон полностью, с кодом страны.'), fields:L('Заполните имя и агентство.'), auth:L('Сессия устарела. Войдите ещё раз.')
};
async function api(action, body = {}, tries = 2){
  if (!D.api) return null;
  for (let t = 0; t < tries; t++) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await fetch(D.api, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body}), signal:ctl.signal, redirect:'follow'});
      clearTimeout(timer);
      const j = await r.json(); if (j && j.error === 'server' && t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return j;
    } catch (e) {clearTimeout(timer); if (t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return {ok:false, error:'net'}}
  }
}
const phoneKey = p => {let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d};
const errText = r => API_ERR[r && r.error] || API_ERR.server;
function mergeOffers(phone, list){if (!Array.isArray(list)) return; const k = 'evo-offers-' + phone, loc = store.get(k, []), ids = new Set(loc.map(o => o.id)); store.set(k, [...loc, ...list.filter(o => o && !ids.has(o.id))])}
async function register(f){
  const phone = '+' + phoneKey(f.phone), hash = await sha(phoneKey(f.phone) + ':' + f.pass);
  const prof = {fn:f.fn.trim(), ln:(f.ln || '').trim(), agency:f.agency.trim(), city:(f.city || '').trim(), email:(f.email || '').trim(), phone, created:today()};
  if (D.api) {
    const r = await api('register', {agent:prof, hash});
    if (!r || !r.ok) return errText(r);
    ME = {...prof, ...r.agent, phone}; store.set('evo-me', ME); if (r.units) applyStatus(r.units); return '';
  }
  const users = store.get('evo-users', {});
  if (users[phone]) return API_ERR.exists;
  users[phone] = {hash, prof}; store.set('evo-users', users);
  ME = prof; store.set('evo-me', ME); return '';
}
async function login(phoneIn, pass){
  const phone = '+' + phoneKey(phoneIn), hash = await sha(phoneKey(phoneIn) + ':' + pass);
  if (D.api) {
    const r = await api('login', {phone, hash});
    if (!r || !r.ok) return errText(r);
    ME = {...r.agent, phone}; store.set('evo-me', ME); mergeOffers(phone, r.offers); if (r.units) applyStatus(r.units);
    return '';
  }
  const u = store.get('evo-users', {})[phone];
  if (!u) return API_ERR.not_found;
  if (u.hash !== hash) return L('Неверный пароль.');
  ME = u.prof; store.set('evo-me', ME); return '';
}
/* unit statuses set by the admin override the price list */
let STATUS = store.get('evo-status', {});
function applyStatus(map){
  if (!map || typeof map !== 'object') return false; let ch = false;
  STATUS = map; store.set('evo-status', map);
  UNITS.forEach(u => {const st = map[u.key] || u.st0; if (u.st !== st) {u.st = st; ch = true}});
  D.projects.forEach(p => p.units.forEach(u => {const st = map[p.id + ':' + u.id] || u.st0; if (st) u.st = st}));
  return ch;
}
async function syncServer(){
  if (!D.api) return;
  if (ME && ME.token) {
    const r = await api('me', {phone:ME.phone, token:ME.token}, 1);
    if (r && r.ok) {ME = {...ME, ...r.agent, logo:r.agent.logo || ME.logo}; store.set('evo-me', ME); mergeOffers(ME.phone, r.offers); OFFERS = store.get(okey(), []); if (applyStatus(r.units) || true) rerender()}
    else if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}
  } else {
    const r = await api('status', {}, 1); if (r && r.ok && applyStatus(r.units)) rerender();
  }
}
function rerender(){if (route().v === 'admin') return; const y = scrollY; render(); scrollTo(0, y)}
function logout(){ME = null; store.del('evo-me'); location.hash = '#/'; render()}
function saveProfile(p){
  ME = {...ME, ...p}; store.set('evo-me', ME);
  const users = store.get('evo-users', {}); if (users[ME.phone]) {users[ME.phone].prof = ME; store.set('evo-users', users)}
  api('profile', {agent:ME, phone:ME.phone, token:ME.token});
}

/* ---------- offer ---------- */
const inOffer = key => OFFER.items.some(i => i.key === key);
function addToOffer(key, plan){
  if (inOffer(key)) return;
  const u = UK[key]; if (!u) return;
  OFFER.items.push({key, price:u.price || 0, plan:plan ? {...plan} : planFor(u)}); OFFER.updated = today(); saveDraft(); navBadge();
  toast(L('{name} добавлен в КП', {name:uname(u)}));
}
function removeFromOffer(key){OFFER.items = OFFER.items.filter(i => i.key !== key); saveDraft(); navBadge()}
const offerTotal = o => (o.items || []).reduce((s, i) => s + schedule(i.price, i.plan).total, 0);
const offerName = o => o.title || (o.items || []).map(i => UK[i.key] ? typeOf(UK[i.key]).name + ' ' + ulabel(UK[i.key]) : '').filter(Boolean).join(', ') || L('Без названия');
function storeOffer(status){
  if (!OFFER.items.length) {toast(L('Добавьте в КП хотя бы один юнит')); return false}
  OFFER.updated = today(); if (status) OFFER.status = status;
  const i = OFFERS.findIndex(o => o.id === OFFER.id); const copy = JSON.parse(JSON.stringify(OFFER));
  if (i >= 0) OFFERS[i] = copy; else OFFERS.unshift(copy);
  saveOffers(); saveDraft();
  api('saveOffer', {agentId:ME && ME.id, phone:ME && ME.phone, token:ME && ME.token, offer:copy, summary:{name:offerName(copy), total:offerTotal(copy), units:copy.items.map(x => x.key).join(', ')}}).then(r => {if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}});
  return true;
}

/* ---------- render: landing ---------- */
const brandHtml = light => '<a class="brand' + (light ? ' light' : '') + '" href="#/"><img src="img/' + (light ? 'evo-logo-w' : 'evo-logo') + '.png" alt="EVO Construction"><span>' + L('Портал <br>агента') + '</span></a>';
function landing(){
  const all = UNITS.filter(u => u.st === 'a'), ev = PJ.ev;
  return `<div class="pub">
  <header class="nav" id="nav"><div class="wrap">${brandHtml(true)}
    <nav class="links"><a href="#projects">${L('Проекты')}</a><a href="#evolve">E-Volve</a><a href="#how">${L('Как это работает')}</a><a href="#contacts">${L('Контакты')}</a></nav>
    <div class="nav-r">${I18N.select('nav')}${ME ? `<a class="btn sm gold" href="#/units">${L('Мой кабинет')}</a>` : `<button class="btn sm ghost-w" data-act="login">${L('Войти')}</button><button class="btn sm gold" data-act="reg">${L('Регистрация')}</button>`}</div>
  </div></header>
  <section class="hero">
    <div class="hero-bg" style="background-image:url(${img('ev-hero')})"></div>
    <div class="wrap hero-in">
      <div class="eyebrow">${L('EVO Construction · Искеле, Северный Кипр')}</div>
      <h1>${L('Продавайте')}<br><i>${L('проекты EVO')}</i></h1>
      <p>${L('Портал для агентов: свободные квартиры по свежим прайс-листам, калькулятор рассрочки до ключей и коммерческое предложение в PDF за минуту — с логотипом EVO или под брендом вашего агентства.')}</p>
      <div class="cta">${ME ? `<a class="btn gold" href="#/units">${L('Открыть подбор')} ${ic('arrow')}</a>` : `<button class="btn gold" data-act="reg">${L('Стать агентом')} ${ic('arrow')}</button><button class="btn ghost-w" data-act="login">${L('У меня есть аккаунт')}</button>`}</div>
    </div>
    <div class="hero-band"><div class="wrap">
      <div><b>${all.length}</b><span>${L('свободных квартир')}</span></div>
      <div><b>${money(minPrice(all))}</b><span>${L('минимальная цена')}</span></div>
      <div><b>40 / 60</b><span>${L('рассрочка 0% до ключей')}</span></div>
      <div><b>${L('650 м')}</b><span>${L('от E-Volve до моря')}</span></div>
    </div></div>
  </section>
  <section id="projects" class="sec"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">${L('Проекты')}</div><h2>${L('Три адреса EVO')}</h2></div><p>${L('Новый smart-курорт E-Volve, готовый Evo Garden в стиле Алачаты и распроданный Evo Park как пример качества. Цены и наличие — по прайс-листам застройщика.')}</p></div>
    <div class="pcards">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="${ME ? '#/p/' + p.id : '#/login'}" data-pid="${p.id}">
      <div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div>
      <div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p>
      <div class="pc-f"><div><b>${a.length}</b><span>${P(a.length, 'свободная квартира')}</span></div><div><b>${fromPrice(a)}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ') || L('все квартиры проданы')}</span></div></div></div></a>`}).join('')}</div>
  </div></section>
  <section id="evolve" class="sec feat-ev"><div class="wrap fe">
    <div class="fe-ph" style="background-image:url(${img('ev-pool')})"></div>
    <div class="fe-t"><div class="eyebrow dk">${L('Главный проект продаж')}</div><h2>${L('E-Volve: умный дом у моря')}</h2>
      <p>${esc(ev.about[0])}</p>
      <ul class="fe-l">${ev.facts.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ul>
      ${ME ? `<a class="btn gold" href="#/p/ev">${L('Открыть проект')} ${ic('arrow')}</a>` : `<button class="btn gold" data-act="reg">${L('Получить доступ к ценам')} ${ic('arrow')}</button>`}
    </div>
  </div></section>
  <section id="how" class="sec how"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">${L('Как это работает')}</div><h2>${L('КП в два клика')}</h2></div></div>
    <ol class="steps">
      <li><b>${L('Регистрация')}</b><span>${L('Имя, агентство и WhatsApp. Вход по номеру и паролю с любого устройства.')}</span></li>
      <li><b>${L('Подбор квартиры')}</b><span>${L('Фильтры по проекту, типу и бюджету. У каждой квартиры площади, вид, терраса, рендеры и планировки.')}</span></li>
      <li><b>${L('Рассрочка')}</b><span>${L('Планы EVO (40/60 до ключей, 30 месяцев после сдачи) или свой график с датой ключей.')}</span></li>
      <li><b>${L('КП в PDF')}</b><span>${L('С логотипом EVO или без него, под брендом вашего агентства. Без персональных данных клиента.')}</span></li>
    </ol>
  </div></section>
  <footer class="foot" id="contacts"><div class="wrap">
    ${brandHtml(true)}
    <div class="fc"><b>${L('Отдел продаж EVO')}</b>${D.company.phones.map(([p, l]) => `<a href="tel:${p.replace(/\s/g, '')}">${p} <small>${l}</small></a>`).join('')}</div>
    <div class="fc"><b>${L('Почта и офис')}</b>${D.company.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join('')}<span>${esc(D.company.address)}</span></div>
    <div class="fc"><b>${L('Данные')}</b><a href="#/admin">${L('Вход для администратора')}</a><span>${L('Цены и статусы — прайс-листы застройщика: {list}.', {list:D.projects.map(p => p.name + ' ' + p.priceDate).join(', ')})}</span></div>
  </div></footer></div>`;
}

/* ---------- auth modal ---------- */
function authHtml(mode){
  const reg = mode === 'reg';
  return `<div class="auth"><div class="auth-ph" style="background-image:url(${img(reg ? 'ev-pool' : 'gd-hero', 1)})"><div><img src="img/evo-logo-w.png" alt=""><ul><li>${L('Актуальные цены и наличие')}</li><li>${L('Калькулятор рассрочки 0%')}</li><li>${L('КП с логотипом и без')}</li></ul></div></div>
  <form class="auth-f" id="authf" novalidate data-mode="${mode}">
    <div class="auth-lang">${I18N.select('', true)}</div>
    <div class="eyebrow dk">${reg ? L('Регистрация агента') : L('Вход для агентов')}</div>
    <h3>${reg ? L('Создайте кабинет') : L('С возвращением')}</h3>
    ${reg ? `<div class="two"><label class="fl"><span>${L('Имя')}</span><input name="fn" autocomplete="given-name" required></label><label class="fl"><span>${L('Фамилия')}</span><input name="ln" autocomplete="family-name" required></label></div>
    <label class="fl"><span>${L('Агентство')}</span><input name="agency" autocomplete="organization" required></label>
    <div class="two"><label class="fl"><span>${L('Город / страна')}</span><input name="city"></label><label class="fl"><span>Email</span><input name="email" type="email" autocomplete="email"></label></div>` : ''}
    <label class="fl"><span>${L('Телефон / WhatsApp')}</span><input name="phone" type="tel" autocomplete="tel" placeholder="${I18N.phoneEx}" required></label>
    <label class="fl"><span>${reg ? L('Пароль (минимум 6 символов)') : L('Пароль')}</span><span class="pw"><input name="pass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="6" required><button type="button" class="eyeb" data-act="eyepass" aria-label="${L('Показать пароль')}">${ic('eye')}</button></span></label>
    ${reg ? ('<label class="cons"><input type="checkbox" name="ok" checked> ' + L('Согласен на передачу моих контактов застройщику EVO Construction') + '</label>') : ''}
    <div class="err" id="autherr"></div>
    <button class="btn gold wide">${reg ? L('Создать кабинет') : L('Войти')}</button>
    ${reg ? '' : ('<p class="forgot">' + L('Забыли пароль? Напишите администратору портала — он сбросит пароль, и вы войдёте с новым.') + '</p>')}
    <p class="switch">${reg ? (L('Уже есть аккаунт?') + ' <a href="#/login">' + L('Войти') + '</a>') : (L('Нет аккаунта?') + ' <a href="#/register">' + L('Зарегистрироваться') + '</a>')}</p>
  </form></div>`;
}
async function submitAuth(f){
  const fd = Object.fromEntries(new FormData(f)); const err = $('#autherr'); err.textContent = '';
  const reg = f.dataset.mode === 'reg';
  if (phoneKey(fd.phone).length < 9) return err.textContent = L('Укажите телефон полностью, с кодом страны, например {ex}.', {ex:I18N.phoneEx});
  if ((fd.pass || '').length < 6) return err.textContent = L('Пароль — минимум 6 символов.');
  if (reg && fd.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fd.email.trim())) return err.textContent = L('Проверьте email.');
  if (reg && (!fd.fn.trim() || !fd.agency.trim())) return err.textContent = L('Заполните имя и агентство.');
  if (reg && !fd.ok) return err.textContent = L('Нужно согласие на передачу контактов.');
  const b = $('button', f); b.disabled = true; b.textContent = L('Подождите…');
  const e = reg ? await register(fd) : await login(fd.phone, fd.pass);
  b.disabled = false; b.textContent = reg ? L('Создать кабинет') : L('Войти');
  if (e) return err.textContent = e;
  dlgClose(); loadMine(); location.hash = PENDING || '#/units'; PENDING = null; render();
  toast(reg ? L('Кабинет создан. Добро пожаловать!') : L('Здравствуйте, {name}!', {name:ME.fn}));
}

/* ---------- shell ---------- */
const VIEWS = [['units', L('Подбор'), 'grid'], ['projects', L('Проекты'), 'home'], ['offer', L('Конструктор КП'), 'calc'], ['offers', L('Мои КП'), 'doc'], ['docs', L('Материалы'), 'folder'], ['me', L('Профиль'), 'user']];
function shell(view, body){
  return `<div class="app">
  <aside class="side" id="side">${brandHtml(false)}
    <nav>${VIEWS.map(([v, n, i]) => `<a href="#/${v}" class="${view === v ? 'on' : ''}">${ic(i)}<span>${n}</span>${v === 'offer' ? `<em id="kpn"${OFFER.items.length ? '' : ' hidden'}>${OFFER.items.length}</em>` : ''}</a>`).join('')}</nav>
    <div class="side-lang">${I18N.select('side', true)}</div>
    <div class="side-me"><div class="av">${esc(((ME.fn || '')[0] || '') + ((ME.ln || '')[0] || ''))}</div><div><b>${esc(ME.fn + ' ' + (ME.ln || ''))}</b><span>${esc(ME.agency || '')}</span></div><button data-act="logout" title="${L('Выйти')}" aria-label="${L('Выйти')}">${ic('out')}</button></div>
  </aside>
  <div class="main"><div class="topm"><button class="burger" data-act="menu" aria-label="${L('Меню')}">${ic('menu')}</button>${brandHtml(false)}${I18N.select('top')}<a href="#/offer" class="kpbtn">${ic('calc')}<em>${OFFER.items.length}</em></a></div>${body}</div></div>`;
}
function navBadge(){const e = $('#kpn'); if (e) {e.textContent = OFFER.items.length; e.hidden = !OFFER.items.length} const m = $('.kpbtn em'); if (m) m.textContent = OFFER.items.length}
const head = (title, sub, right = '') => `<header class="vh"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;

/* ---------- units view ---------- */
let F = store.get('evo-filter', {p:'all', r:'all', st:'a', max:0, q:'', sort:'price'});
if (!CAT.some(c => c[0] === F.r)) F.r = 'all';
function unitCard(u){
  const t = typeOf(u), p = PJ[u.pid], on = inOffer(u.key);
  return `<article class="uc st-${u.st}">
    <a class="uc-ph" href="#/u/${u.pid}/${encodeURIComponent(u.id)}" style="background-image:url(${img(cover(u), 1)})"><span class="tag">${esc(p.short)}</span>${u.st !== 'a' ? `<span class="tag st st-${u.st}">${ST[u.st]}</span>` : ''}${realFor(u) && u.st === 'a' ? ('<span class="tag real">' + L('Реальные фото') + '</span>') : ''}</a>
    <div class="uc-b">
      <div class="uc-t"><a href="#/u/${u.pid}/${encodeURIComponent(u.id)}"><b>${esc(t.name)}</b> <span>${esc(ulabel(u))}</span></a><em>${esc(u.rooms)}</em></div>
      <div class="uc-k">${esc(kindOf(u))}</div>
      <div class="uc-s">${[m2(u.net), u.land ? L('участок {a}', {a:m2(u.land)}) : '', u.floor].filter(Boolean).map(esc).join(' · ')}</div>
      <div class="uc-out">${esc(u.out || '')}</div>
      <div class="uc-f"><div class="pr">${u.price ? money(u.price) : '—'}</div>
      ${u.st === 'a' ? `<button class="btn sm ${on ? 'on' : 'line'}" data-act="add" data-key="${u.key}">${on ? ic('check') + L('В КП') : ic('plus') + L('В КП')}</button>` : ''}</div>
    </div></article>`;
}
function filtered(){
  const q = (F.q || '').toLowerCase().trim();
  let us = UNITS.filter(u => (F.p === 'all' || u.pid === F.p) && (F.r === 'all' || u.rooms === F.r) && (F.st === 'all' || u.st === F.st || (F.st === 'a' && u.st === 'r' && false)) && (!F.max || (u.price && u.price <= F.max)));
  if (q) us = us.filter(u => (uname(u) + ' ' + PJ[u.pid].name + ' ' + kindOf(u) + ' ' + (u.out || '') + ' ' + u.blk).toLowerCase().includes(q));
  const k = F.sort; us.sort((a, b) => k === 'price' ? (a.price || 9e9) - (b.price || 9e9) : k === 'pricedesc' ? (b.price || 0) - (a.price || 0) : k === 'area' ? (b.net || 0) - (a.net || 0) : 0);
  return us;
}
function unitsView(){
  const us = filtered();
  const maxes = [0, 120000, 150000, 170000, 200000];
  return head(L('Подбор юнитов'), L('{a} свободных из {n} · цены по прайс-листам застройщика', {a:UNITS.filter(u => u.st === 'a').length, n:UNITS.length})) + `
  <div class="flt" id="flt">
    <div class="seg" data-f="p">${[['all', L('Все проекты')], ...D.projects.map(p => [p.id, p.name])].map(([v, n]) => `<button aria-pressed="${F.p === v}" data-v="${v}">${esc(n)}</button>`).join('')}</div>
    <div class="seg" data-f="r">${CAT.map(([v, n]) => `<button aria-pressed="${F.r === v}" data-v="${v}">${n}</button>`).join('')}</div>
    <div class="flt-r">
      <label class="sel"><span>${L('Бюджет до')}</span><select data-f="max">${maxes.map(m => `<option value="${m}"${F.max == m ? ' selected' : ''}>${m ? money(m) : L('любой')}</option>`).join('')}</select></label>
      <label class="sel"><span>${L('Статус')}</span><select data-f="st">${[['a', L('Свободные')], ['all', L('Все')], ['n', L('Скоро в продаже')], ['r', L('Резерв')], ['s', L('Проданные')]].map(([v, n]) => `<option value="${v}"${F.st === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="sel"><span>${L('Сортировка')}</span><select data-f="sort">${[['price', L('Сначала дешевле')], ['pricedesc', L('Сначала дороже')], ['area', L('По площади')]].map(([v, n]) => `<option value="${v}"${F.sort === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="srch">${ic('eye')}<input type="search" placeholder="${L('Поиск: L5, P3, Lavender, крыша…')}" value="${esc(F.q)}" data-f="q"></label>
    </div>
  </div>
  <div class="cnt">${us.length} ${P(us.length, 'юнит')}</div>
  <div class="ugrid" id="ugrid">${us.map(unitCard).join('') || ('<div class="empty">' + L('Ничего не найдено. Измените фильтры.') + '</div>')}</div>`;
}

/* ---------- unit page ---------- */
function specRows(u){
  const t = typeOf(u), p = PJ[u.pid];
  return [
    [L('Проект'), p.name + ' · ' + p.place], [L('Тип'), t.name + ' — ' + kindOf(u)], [L('Номер'), ulabel(u) + (u.old ? ' ' + L('(старый № {n})', {n:u.old}) : '')], [L('Блок'), u.blk],
    [L('Комнат'), u.rooms], [L('Этаж'), u.floor], [L('Закрытая площадь'), m2(u.net)], [L('Общая площадь'), m2(u.gross)], [L('Участок / сад'), m2(u.land)],
    [L('Терраса'), m2(u.ter)], [L('Терраса на крыше'), m2(u.roof)], [L('Балкон'), m2(u.bal)], [L('Сторона света'), u.face], [L('Бассейн'), u.pool], [L('Особенности'), u.out],
    [L('Статус'), ST[u.st]], [L('Сдача'), p.status]
  ].filter(r => r[1]);
}
function gallery(list, cls = ''){
  return `<div class="gal ${cls}">${list.map((g, i) => `<button class="g${i === 0 ? ' big' : ''}" data-act="lb" data-list="${esc(list.join(','))}" data-i="${i}" style="background-image:url(${img(g, i ? 1 : 0)})" aria-label="${L('Фото {n}', {n:i + 1})}"></button>`).join('')}</div>`;
}
let CALC = null;
function unitView(pid, id){
  const u = UK[pid + ':' + id]; if (!u) return head(L('Юнит не найден'), ('<a href="#/units">' + L('Вернуться к подбору') + '</a>'));
  const t = typeOf(u), p = PJ[u.pid];
  const ext = [...(realFor(u) ? t.real || [] : []), ...t.ext].slice(0, 5);
  if (!CALC || CALC.key !== u.key) {const it = OFFER.items.find(i => i.key === u.key); CALC = {key:u.key, price:it ? it.price : u.price, plan:it ? {...it.plan} : planFor(u)}}
  return `<div class="crumbs"><a href="#/units">${ic('back')} ${L('Подбор')}</a> / <a href="#/p/${p.id}">${esc(p.name)}</a> / ${esc(ulabel(u))}</div>
  <div class="uhead"><div><div class="eyebrow dk">${esc(p.name)} · ${esc(p.place)}</div><h1>${esc(t.name)} <span>${esc(ulabel(u))}</span></h1><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}${u.land ? ' · ' + esc(L('участок {a}', {a:m2(u.land)})) : ''}</p></div>
  <div class="uh-r"><div class="pr">${u.price ? money(u.price) : '—'}</div><span class="stb st-${u.st}">${ST[u.st]}</span></div></div>
  ${gallery(ext, 'g5')}
  <div class="ucols">
    <div class="ucol-l">
      <section class="card"><h3>${L('Характеристики')}</h3><dl class="spec">${specRows(u).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${u.rent && u.price ? `<div class="rent">${ic('sun')} ${L('Ожидаемая аренда по оценке застройщика ≈ {r}% в год — около {sum}.', {r:fnum(u.rent), sum:money(u.price * u.rent / 100)})}</div>` : ''}</section>
      <section class="card"><h3>${L('О доме')}</h3><p>${esc(t.desc)}</p>${t.feat.length ? `<ul class="feat">${t.feat.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul>` : ''}</section>
      ${t.plans.length ? `<section class="card"><h3>${L('Планировки')}</h3><div class="plans">${t.plans.map(([s, c], i) => `<figure><button data-act="lb" data-list="${esc(t.plans.map(x => x[0]).join(','))}" data-i="${i}" style="background-image:url(${img(s, 1)})" aria-label="${esc(c)}"></button><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div></section>` : ''}
      ${t.int.length ? `<section class="card"><h3>${L('Интерьеры')}</h3>${gallery(t.int, 'g3')}<p class="muted">${L('3D-визуализация застройщика. Мебель в стоимость не входит, если не оговорено отдельно.')}</p></section>` : ''}
      ${realFor(u) && t.real ? `<section class="card"><h3>${esc(t.realNote || L('Реальные фото'))}</h3>${gallery(t.real, 'g3')}</section>` : ''}
    </div>
    <div class="ucol-r"><section class="card calc" id="calc">${calcHtml(u)}</section></div>
  </div>`;
}
function calcHtml(u){
  const c = CALC, p = c.plan, s = schedule(c.price, p), on = inOffer(u.key);
  const fld = (k, l, v, o = {}) => `<label class="fl sm"><span>${l}</span><input data-c="${k}" type="${o.type || 'number'}" value="${esc(v)}"${o.step ? ' step="' + o.step + '"' : ''}${o.min != null ? ' min="' + o.min + '"' : ''}${o.max != null ? ' max="' + o.max + '"' : ''}></label>`;
  return `<div class="calc-h"><h3>${L('Калькулятор рассрочки')}</h3><span>${esc(PLANS[p.id] ? PLANS[p.id].t : '')}</span></div>
  <div class="presets">${plansOf(u.pid).map(P => `<button aria-pressed="${p.id === P.id}" data-act="preset" data-id="${P.id}">${esc(P.n)}</button>`).join('')}</div>
  <div class="cgrid">
    ${fld('price', L('Цена по прайсу, £'), c.price, {step:1000, min:0})}
    ${fld('disc', L('Скидка, £'), p.disc || 0, {step:1000, min:0})}
    ${fld('dep', L('Депозит, £'), p.dep, {step:500, min:0})}
    <label class="fl sm"><span>${L('Первый взнос:')} <b id="downv">${p.down}%</b></span><input data-c="down" type="range" min="10" max="100" step="5" value="${p.down}"></label>
    ${p.down < 100 ? fld('downN', L('Первый взнос частями, мес.'), p.downN || 1, {min:1, max:12}) : ''}
    ${p.down < 100 ? (p.keys ? `${fld('keysDate', L('Дата ключей'), p.keysDate || '', {type:'month'})}${fld('keysShare', L('До ключей, % цены'), p.keysShare, {min:0, max:90})}${fld('after', L('Платежей после ключей'), p.after, {min:0, max:60})}` : fld('n', L('Количество платежей'), p.n, {min:1, max:120})) : ''}
    ${p.down < 100 ? `<label class="fl sm"><span>${L('Периодичность')}</span><select data-c="every">${[1, 2, 3, 6].map(e => `<option value="${e}"${p.every == e ? ' selected' : ''}>${everyName(e)}</option>`).join('')}</select></label>${fld('mk', L('Наценка за рассрочку, %'), p.mk || 0, {min:0, max:50, step:0.5})}` : ''}
    ${fld('start', L('Дата бронирования'), p.start || today(), {type:'date'})}
  </div>
  <div class="sumbox">
    <div class="big"><span>${L('Итого к оплате')}</span><b>${money(s.total)}</b>${s.disc ? `<small>${L('скидка {sum}', {sum:money(s.disc)})}</small>` : ''}${s.markup ? `<small>${L('с наценкой {sum}', {sum:money(s.markup)})}</small>` : ''}</div>
    <div class="kv"><span>${L('Первый взнос {p}%', {p:s.downPct})}${s.downN > 1 ? ' · ' + s.downN + ' × ' + money((s.downTotal - s.dep) / s.downN) : ''}</span><b>${money(s.downTotal)}</b></div>
    ${s.n ? `<div class="kv"><span>${s.n} ${P(s.n, 'платёж')} ${everyName(s.every)}</span><b>${s.n1 && s.n2 ? money(s.inst[0].a) + ' / ' + money(s.inst[s.inst.length - 1].a) : money(s.perInst)}</b></div>
    <div class="kv"><span>${L('Последний платёж')}</span><b>${dmy(s.end)}</b></div>` : ''}
    ${bar(s)}
  </div>
  <details class="sched" open><summary>${L('График платежей')} · ${s.rows.length} ${P(s.rows.length, 'строка')}</summary>${schedTable(s)}</details>
  <div class="calc-a">${u.st === 'a' ? `<button class="btn gold wide" data-act="addcalc" data-key="${u.key}">${on ? ic('check') + L('Обновить в КП') : ic('plus') + L('Добавить в КП с этим планом')}</button>` : ('<div class="muted">' + L('Юнит не в продаже') + '</div>')}
  ${on ? `<a class="btn line wide" href="#/offer">${L('Открыть конструктор КП')} ${ic('arrow')}</a>` : ''}</div>`;
}
function bar(s){
  const segs = [['dep', L('Депозит'), s.dep], ['down', L('Первый взнос'), s.downTotal - s.dep], ['pre', L('До ключей'), s.rows.filter(r => r.k === 'pre').reduce((a, r) => a + r.a, 0)], ['inst', L('Рассрочка'), s.rows.filter(r => r.k === 'inst').reduce((a, r) => a + r.a, 0)], ['post', L('После ключей'), s.rows.filter(r => r.k === 'post').reduce((a, r) => a + r.a, 0)]].filter(x => x[2] > 0.5);
  return `<div class="bar">${segs.map(([k, , a]) => `<i class="b-${k}" style="flex:${a}"></i>`).join('')}</div><div class="legend">${segs.map(([k, n, a]) => `<span><i class="b-${k}"></i>${n} ${Math.round(a / s.total * 100)}%</span>`).join('')}</div>`;
}
function schedTable(s){
  return `<div class="stw"><table class="st"><thead><tr><th>${L('Дата')}</th><th>${L('Платёж')}</th><th>${L('Сумма')}</th><th>${L('Остаток')}</th></tr></thead><tbody>${s.rows.map(r => `<tr class="k-${r.k}"><td>${dmy(r.d)}</td><td>${esc(r.l)}</td><td>${money(r.a)}</td><td>${money(r.left)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">${L('Итого')}</td><td>${money(s.total)}</td><td></td></tr></tfoot></table></div>`;
}
/* A new periodicity keeps the term in months, so the last payment stays put:
   36 monthly payments become 12 quarterly ones (not 36 quarters), 5 quarterly after keys become 15 monthly. */
function setEvery(P, e){
  const o = Math.max(1, num(P.every) || 1); e = Math.max(1, e || 1);
  if (num(P.after) > 0) {P.afterM = P.afterM || num(P.after) * o; P.after = Math.max(1, Math.round(P.afterM / e))}
  if (num(P.n) > 0) {P.nM = P.nM || num(P.n) * o; P.n = Math.max(1, Math.round(P.nM / e))}
  P.every = e;
}
function calcInput(e){
  const k = e.target.dataset.c; if (!k || !CALC) return;
  const v = e.target.value;
  if (k === 'price') CALC.price = num(v);
  else if (['keysDate', 'start'].includes(k)) CALC.plan[k] = v;
  else if (k === 'every') setEvery(CALC.plan, num(v));
  else {CALC.plan[k] = num(v); if (k === 'after') delete CALC.plan.afterM; if (k === 'n') delete CALC.plan.nM}
  if (k === 'down') {const b = $('#downv'); if (b) b.textContent = v + '%'}
  if (e.type === 'change' || k !== 'down') refreshCalc(e.target);
}
function refreshCalc(focusEl){
  const box = $('#calc'), u = CALC && UK[CALC.key]; if (!box || !u) return;
  const k = focusEl && focusEl.dataset.c, open = $('.sched', box) && $('.sched', box).open;
  box.innerHTML = calcHtml(u); if (open === false && $('.sched', box)) $('.sched', box).open = false;
  if (k) {const el = $('[data-c="' + k + '"]', box); if (el && el.type !== 'range' && el.tagName !== 'SELECT') {el.focus(); try {const l = el.value.length; el.setSelectionRange && el.type === 'text' && el.setSelectionRange(l, l)} catch (x) {}}}
  if (inOffer(CALC.key)) {const it = OFFER.items.find(i => i.key === CALC.key); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft()}
}

/* ---------- projects ---------- */
function projectsView(){
  return head(L('Проекты'), L('Описание, генплан, локация и материалы застройщика')) + `<div class="pcards in">${D.projects.map(p => {const a = avail(p); return `<a class="pcard" href="#/p/${p.id}"><div class="ph" style="background-image:url(${img(p.hero, 1)})"><span class="chip">${esc(p.status)}</span></div><div class="pc-b"><div class="eyebrow dk">${esc(p.place)}</div><h3>${esc(p.name)}</h3><p>${esc(p.lead)}</p><div class="pc-f"><div><b>${a.length}</b><span>${L('свободно')}</span></div><div><b>${fromPrice(a)}</b><span>${[...new Set(a.map(u => u.rooms))].sort().join(' · ')}</span></div></div></div></a>`}).join('')}</div>`;
}
function projectView(pid){
  const p = PJ[pid]; if (!p) return head(L('Проект не найден'), '');
  const a = avail(p);
  const byType = p.types.map(t => ({t, us:UNITS.filter(u => u.pid === p.id && u.t === t.id)})).filter(x => x.us.some(u => u.st === 'a'));
  return `<div class="crumbs"><a href="#/projects">${ic('back')} ${L('Проекты')}</a> / ${esc(p.name)}</div>
  <section class="phero" style="background-image:linear-gradient(180deg,rgba(13,22,38,.05),rgba(13,22,38,.75)),url(${img(p.hero)})"><div><div class="eyebrow">${esc(p.place)} · ${esc(p.status)}</div><h1>${esc(p.name)} <i>${esc(p.sub)}</i></h1><p>${esc(p.lead)}</p>
  <div class="pacts">${p.tour ? `<a class="btn sm ghost-w" href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} ${L('3D-тур 360°')}</a>` : ''}${p.video ? `<a class="btn sm ghost-w" href="${p.video}" target="_blank" rel="noopener">${ic('play')} ${L('Видео')}</a>` : ''}<a class="btn sm ghost-w" href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} ${L('Папка на Drive')}</a></div></div></section>
  <div class="pfacts">${p.facts.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  <div class="pcols"><section class="card"><h3>${L('О проекте')}</h3>${p.about.map(x => `<p>${esc(x)}</p>`).join('')}</section>
  <section class="card"><h3>${L('Почему клиенту стоит купить')}</h3><ul class="inv">${p.inv.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ul></section></div>
  <section class="card"><div class="ch"><h3>${L('Свободные юниты')} · ${a.length}</h3><a href="#/units" data-act="flt" data-p="${p.id}">${L('Открыть в подборе')} ${ic('arrow')}</a></div>
  ${byType.map(({t, us}) => `<div class="tblock"><div class="tb-h"><img src="${img(t.ext[0], 1)}" alt=""><div><b>${esc(t.name)}</b><span>${esc(t.cat)} · ${esc(t.blocks)}</span><p>${esc(t.desc)}</p></div></div>
  <div class="stw"><table class="ut uu"><thead><tr><th>№</th><th>${L('Этаж')}</th><th>${L('Площадь')}</th><th>${L('Участок / терраса')}</th><th>${L('Особенности')}</th><th>${L('Цена')}</th><th></th></tr></thead><tbody>${us.filter(u => u.st !== 's').map(u => `<tr class="st-${u.st}"><td><a href="#/u/${p.id}/${encodeURIComponent(u.id)}">${esc(u.label || u.id)}</a></td><td>${esc(u.floor)}</td><td>${esc(m2(u.net))}${u.gross ? ' / ' + esc(m2(u.gross)) : ''}</td><td>${esc([u.land ? m2(u.land) : '', u.ter ? L('тер. {a}', {a:m2(u.ter)}) : '', u.roof ? L('крыша {a}', {a:m2(u.roof)}) : ''].filter(Boolean).join(' · ') || '—')}</td><td>${esc(u.out || '')}</td><td class="pr${u.st === 'a' ? '' : ' pst'}">${u.st === 'a' ? money(u.price) : ST[u.st]}</td><td>${u.st === 'a' ? `<button class="mini ${inOffer(u.key) ? 'on' : ''}" data-act="add" data-key="${u.key}" title="${L('В КП')}">${ic(inOffer(u.key) ? 'check' : 'plus')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}
  ${a.length ? '' : ('<p>' + L('Свободных квартир сейчас нет. Покажите проект клиенту как пример качества EVO.') + '</p>')}<p class="muted">${L('Прайс-лист застройщика от {d}. Продано: {s} из {n}', {d:esc(p.priceDate), s:p.units.filter(u => u.st === 's').length, n:p.units.length})}${p.units.some(u => u.st === 'n') ? L(', ещё не в продаже: {n}', {n:p.units.filter(u => u.st === 'n').length}) : ''}.</p></section>
  ${p.amen && p.amen.length ? `<section class="card"><h3>${L('Инфраструктура комплекса')}</h3><ul class="amen">${p.amen.map(x => `<li>${ic('check')}${esc(x)}</li>`).join('')}</ul></section>` : ''}
  <section class="card"><h3>${L('Генплан')}</h3><button class="mp" data-act="lb" data-list="${esc([p.masterplan, p.masterplan2].filter(Boolean).join(','))}" data-i="0"><img src="${img(p.masterplan)}" alt="${esc(L('Генплан {name}', {name:p.name}))}"></button><p class="muted">${esc(p.mapNote || '')}</p></section>
  <div class="pcols"><section class="card"><h3>${L('Локация')}</h3><ul class="dist">${p.dist.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ul></section>
  <section class="card"><h3>${L('Галерея')}</h3>${gallery(p.gallery.slice(0, 7), 'g7')}</section></div>`;
}

/* ---------- offer builder ---------- */
function offerView(){
  const o = OFFER;
  if (!o.items.length) return head(L('Конструктор КП'), L('Соберите коммерческое предложение для клиента')) + `<div class="emptybig">${ic('calc')}<h3>${L('В КП пока нет юнитов')}</h3><p>${L('Откройте подбор, выберите юнит и настройте рассрочку — он появится здесь.')}</p><a class="btn gold" href="#/units">${L('Перейти к подбору')} ${ic('arrow')}</a></div>`;
  const tot = offerTotal(o);
  return head(L('Конструктор КП'), L('Без персональных данных клиента: в КП только объекты, цены и график оплаты'), `<div class="vh-a"><button class="btn line" data-act="newkp">${L('Новое КП')}</button></div>`) + `
  <div class="kp"${FX.attr(o)}>
    <div class="kp-l">
      <section class="card"><h3>${L('Оформление')}</h3>
        <div class="brandpick">
          <label class="bp ${o.brand !== 'agent' ? 'on' : ''}"><input type="radio" name="brand" value="evo" ${o.brand !== 'agent' ? 'checked' : ''}><div class="bp-ph ig"><img src="img/evo-logo-w.png" alt=""></div><b>${L('С логотипом EVO')}</b><span>${L('Логотип и контакты отдела продаж застройщика + ваши контакты')}</span></label>
          <label class="bp ${o.brand === 'agent' ? 'on' : ''}"><input type="radio" name="brand" value="agent" ${o.brand === 'agent' ? 'checked' : ''}><div class="bp-ph ag">${ME.logo ? `<img src="${ME.logo}" alt="">` : `<b>${esc(ME.agency || L('Ваше агентство'))}</b>`}</div><b>${L('Без логотипа застройщика')}</b><span>${L('Под брендом вашего агентства, без контактов EVO')}</span></label>
        </div>
        ${o.brand === 'agent' && !ME.logo ? `<p class="hint">${L('Загрузите логотип агентства в {link} — он появится на обложке. Без него на обложке будет название агентства.', {link:'<a href="#/me">' + L('профиле') + '</a>'})}</p>` : ''}
        <label class="fl"><span>${L('Язык КП и портала')}</span>${I18N.select('fs', true)}</label>
        ${FX.box(o)}
        <label class="fl"><span>${L('Название КП (видите только вы)')}</span><input data-o="title" value="${esc(o.title)}" placeholder="${L('Например: лофты E-Volve до £170 000')}"></label>
        <label class="fl"><span>${L('Комментарий для клиента (необязательно)')}</span><textarea data-o="note" rows="3" placeholder="${L('Например: умный дом и код доступа для Airbnb — удобно сдавать в аренду.')}">${esc(o.note)}</textarea></label>
        <div class="checks">${[['project', L('Страница о проекте')], ['plans', L('Планировки')], ['schedule', L('Полный график платежей')], ['extras', L('Дополнительные расходы (НДС, сборы)')]].map(([k, n]) => `<label><input type="checkbox" data-show="${k}" ${o.show[k] ? 'checked' : ''}> ${n}</label>`).join('')}</div>
      </section>
      ${o.items.map((it, i) => kpItem(it, i)).join('')}
    </div>
    <aside class="kp-r"><section class="card sticky">
      <h3>${L('Итого по КП')}</h3>
      <ul class="kpsum">${o.items.map(it => {const u = UK[it.key], s = schedule(it.price, it.plan); return `<li><span>${esc(uname(u))}</span><b>${money(s.total)}</b></li>`}).join('')}</ul>
      <div class="kptot"><span>${o.items.length} ${P(o.items.length, 'объект')}</span><b>${money(tot)}</b></div>
      <button class="btn gold wide" data-act="pdf">${ic('pdf')} ${L('Скачать PDF')}</button>
      <button class="btn line wide" data-act="preview">${ic('eye')} ${L('Предпросмотр')}</button>
      <button class="btn wa wide" data-act="wa">${ic('send')} ${L('Отправить в WhatsApp или Telegram')}</button>
      <button class="btn ghost wide" data-act="savekp">${L('Сохранить в «Мои КП»')}</button>
      <p class="muted">${L('PDF собирается прямо в браузере: {how}.', {how:o.brand !== 'agent' ? L('с логотипом EVO Construction') : L('под брендом {name}', {name:esc(ME.agency || L('агентства'))})})}</p>
    </section></aside>
  </div>
  <div class="kpbar"${FX.attr(o)}><div><span>${o.items.length} ${P(o.items.length, 'объект')}</span><b>${money(tot)}</b></div><button class="btn line" data-act="pdf" aria-label="${L('Скачать PDF')}">${ic('pdf')} PDF</button><button class="btn wa" data-act="wa">${ic('send')} ${L('Отправить')}</button></div>`;
}
function kpItem(it, i){
  const u = UK[it.key]; if (!u) return '';
  const s = schedule(it.price, it.plan), t = typeOf(u);
  return `<section class="card kpi"><div class="kpi-h"><img src="${img(cover(u), 1)}" alt=""><div><div class="eyebrow dk">${esc(PJ[u.pid].name)}</div><h3>${esc(t.name)} ${esc(ulabel(u))}</h3><p>${esc(kindOf(u))} · ${esc(u.rooms)} · ${esc(m2(u.net))}</p></div>
  <div class="kpi-a"><a class="btn sm line" href="#/u/${u.pid}/${encodeURIComponent(u.id)}">${ic('edit')} ${L('Рассрочка')}</a><button class="mini" data-act="rm" data-key="${u.key}" title="${L('Убрать из КП')}">${ic('trash')}</button></div></div>
  <div class="kpi-b"><div><span>${L('Цена')}</span><b>${money(s.price)}</b></div>${s.disc ? `<div><span>${L('Скидка')}</span><b>− ${money(s.disc)}</b></div>` : ''}<div><span>${L('План')}</span><b>${esc((PLANS[it.plan.id] || {}).n || L('Свой'))}</b></div><div><span>${L('Первый взнос')}</span><b>${money(s.downTotal)}</b></div>${s.n ? `<div><span>${L('Платежи')}</span><b>${instText(s)}</b></div>` : ''}</div>
  <p class="muted">${esc(planSummary(s))}${s.n ? L(', до {d}', {d:dmy(s.end)}) : ''}.</p></section>`;
}

/* ---------- my offers ---------- */
function offersView(){
  return head(L('Мои КП'), OFFERS.length ? OFFERS.length + ' ' + P(OFFERS.length, 'предложение') : L('Сохранённые предложения появятся здесь')) +
  (OFFERS.length ? `<div class="olist">${OFFERS.map(o => `<article class="oc"><div class="oc-ph" style="background-image:url(${img(UK[o.items[0] && o.items[0].key] ? cover(UK[o.items[0].key]) : 'ev-hero', 1)})"></div><div class="oc-b"><b>${esc(offerName(o))}</b><span${FX.attr(o)}>${o.items.length} ${P(o.items.length, 'объект')} · ${money(offerTotal(o))} · ${o.brand !== 'agent' ? L('с логотипом') : L('без логотипа')}</span><small>${fdate(o.updated)} · ${o.status === 'sent' ? L('отправлено') : L('черновик')}</small></div>
  <div class="oc-a"><button class="btn sm line" data-act="open" data-id="${o.id}">${ic('edit')} ${L('Открыть')}</button><button class="btn sm line" data-act="dup" data-id="${o.id}">${ic('copy')} ${L('Копия')}</button><button class="mini" data-act="del" data-id="${o.id}" title="${L('Удалить')}">${ic('trash')}</button></div></article>`).join('')}</div>`
  : `<div class="emptybig">${ic('doc')}<h3>${L('Пока нет сохранённых КП')}</h3><p>${L('Соберите первое предложение в конструкторе.')}</p><a class="btn gold" href="#/units">${L('Начать подбор')}</a></div>`);
}

/* ---------- materials & profile ---------- */
function docsView(){
  return head(L('Материалы застройщика'), L('Презентации, прайс-листы, рендеры, планировки и видео стройки на Google Drive EVO')) + `<div class="docs">${D.projects.map(p => `<article class="card dc"><div class="dc-ph" style="background-image:url(${img(p.gallery[1] || p.hero, 1)})"></div><h3>${esc(p.name)}</h3><p>${esc(p.place)}</p>
  <div class="dc-l"><a href="${p.folder}" target="_blank" rel="noopener">${ic('folder')} ${L('Папка проекта на Drive')}</a>${p.tour ? `<a href="${p.tour}" target="_blank" rel="noopener">${ic('tour')} ${L('3D-тур 360°')}</a>` : ''}${p.video ? `<a href="${p.video}" target="_blank" rel="noopener">${ic('play')} ${L('Видео на YouTube')}</a>` : ''}<a href="#/p/${p.id}">${ic('home')} ${L('Страница проекта')}</a></div></article>`).join('')}
  <article class="card dc"><div class="dc-ph" style="background-image:url(${img('ev-drone', 1)})"></div><h3>${L('Весь диск EVO')}</h3><p>${L('Кампании, прайс-листы, видео хода стройки')}</p><div class="dc-l"><a href="${D.company.drive}" target="_blank" rel="noopener">${ic('folder')} ${L('Открыть Google Drive')}</a><a href="${D.company.site}" target="_blank" rel="noopener">${ic('tour')} ${L('Сайт застройщика')}</a></div></article></div>
  <section class="card"><h3>${L('Дополнительные расходы покупателя')}</h3><table class="ut"><thead><tr><th>${L('Платёж')}</th><th>${L('Размер')}</th><th>${L('Когда')}</th></tr></thead><tbody>${D.extras.map(e => `<tr><td>${esc(e.n)}${e.only ? ' <small>(' + e.only.map(x => PJ[x] ? PJ[x].name : x).join(', ') + ')</small>' : ''}</td><td>${e.id === 'title' ? L('{a}% за первую недвижимость, {b}% за вторую', {a:fnum(e.pct), b:fnum(e.pct2)}) : e.pct ? L('{p}% от цены', {p:fnum(e.pct)}) : e.gbp ? (e.from ? L('от {sum}', {sum:money(e.gbp)}) : money(e.gbp)) : esc(e.text)}</td><td>${esc(e.when)}</td></tr>`).join('')}</tbody></table><p class="muted">${L('Ориентировочно, от цены по договору. Титул: {a}% за первую недвижимость, {b}% за вторую (сниженная ставка до {d}); платится по ставке на дату переоформления.', {a:fnum(4), b:fnum(5.5), d:'05.01.2027'})}</p></section>
  <section class="card"><h3>${L('Отдел продаж EVO')}</h3><div class="contacts">${D.company.phones.map(([p, l]) => `<a href="https://wa.me/${p.replace(/\D/g, '')}" target="_blank" rel="noopener">${ic('wa')} ${p} <small>${l}</small></a>`).join('')}${D.company.emails.map(e => `<a href="mailto:${e}">${ic('doc')} ${e}</a>`).join('')}</div></section>`;
}
function meView(){
  return head(L('Профиль'), L('Эти данные попадают в КП как ваши контакты')) + `<section class="card prof"><form id="proff">
  <div class="two"><label class="fl"><span>${L('Имя')}</span><input name="fn" value="${esc(ME.fn)}"></label><label class="fl"><span>${L('Фамилия')}</span><input name="ln" value="${esc(ME.ln)}"></label></div>
  <div class="two"><label class="fl"><span>${L('Агентство')}</span><input name="agency" value="${esc(ME.agency)}"></label><label class="fl"><span>${L('Должность')}</span><input name="role" value="${esc(ME.role || '')}" placeholder="${L('Эксперт по недвижимости')}"></label></div>
  <div class="two"><label class="fl"><span>${L('Телефон / WhatsApp (логин)')}</span><input value="${esc(ME.phone)}" disabled></label><label class="fl"><span>Email</span><input name="email" value="${esc(ME.email || '')}"></label></div>
  <div class="two"><label class="fl"><span>${L('Город / страна')}</span><input name="city" value="${esc(ME.city || '')}"></label><label class="fl"><span>${L('Сайт или Instagram')}</span><input name="web" value="${esc(ME.web || '')}"></label></div>
  <div class="logo-up"><div class="lp">${ME.logo ? `<img src="${ME.logo}" alt="${L('Логотип')}">` : ic('img')}</div><div><b>${L('Логотип агентства')}</b><span>${L('Для КП без логотипа застройщика. PNG или JPG, лучше на прозрачном фоне.')}</span><label class="btn sm line"><input type="file" accept="image/*" id="logof" hidden> ${L('Загрузить')}</label>${ME.logo ? ('<button type="button" class="btn sm ghost" data-act="rmlogo">' + L('Убрать') + '</button>') : ''}</div></div>
  <button class="btn gold">${L('Сохранить')}</button></form></section>`;
}

/* ---------- PDF / share ---------- */
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const latin = s => String(s).replace(/[а-яё]/gi, c => {const l = TR[c.toLowerCase()] || ''; return c === c.toLowerCase() ? l : l.charAt(0).toUpperCase() + l.slice(1)}).replace(/[łŁ]/g, 'l').replace(/ß/g, 'ss').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/№\s*/g, 'No ').replace(/[^\w.\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fname = () => (({ru:'KP', en:'Proposal', tr:'Teklif', pl:'Oferta', de:'Angebot'})[I18N.lang] + ' ' + latin(offerName(OFFER)).slice(0, 60) + ' ' + fdate(today())).trim().replace(/[ \/\\:]/g, m => m === ' ' ? '_' : '-') + '.pdf';
async function buildPdf(){
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, PLANS, img};
  toast(L('Собираю PDF…'), 20000);
  try {const blob = await window.EVOPDF.build(OFFER, ME, ctx); $('#toast').hidden = true; return blob}
  catch (e) {console.error(e); toast(L('Не удалось собрать PDF: {e}', {e:e.message}), 5000); return null}
}
async function download(blob){
  const name = fname();
  if (DL) {try {await DL.save({filename:name, data:blob}); return true} catch (e) {if (e && /declin|cancel|abort/i.test(e.code || e.name || e.message || '')) return false}}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
/* Message for the client. No emoji: WhatsApp links turn them into "�" on some computers.
   o.link adds the client link; o.plain drops the *bold* marks (Telegram); o.top: the link is sent above the text (t.me share). */
function waText(o = {}){
  const ig = OFFER.brand !== 'agent', many = OFFER.items.length > 1, W = [], B = s => o.plain ? s : '*' + s + '*';
  W.push(B(L('Коммерческое предложение')) + (ig ? '\n' + L('EVO Construction · Искеле, Северный Кипр') : ' · ' + L('Северный Кипр')));
  OFFER.items.forEach((it, i) => {
    const u = UK[it.key]; if (!u) return; const s = schedule(it.price, it.plan), p = PJ[u.pid], t = typeOf(u);
    W.push('');
    W.push((many ? (i + 1) + '. ' : '') + B(t.name + ', ' + ulabel(u)));
    W.push(p.name + ' · ' + p.place);
    W.push([kindOf(u) !== t.cat && kindOf(u) !== t.name ? kindOf(u) : '', (t.name + ' ' + kindOf(u)).includes(u.rooms) ? '' : u.rooms, m2(u.net), u.land ? L('участок {a}', {a:m2(u.land)}) : '', u.ter ? L('терраса {a}', {a:m2(u.ter)}) : '', u.roof ? L('крыша {a}', {a:m2(u.roof)}) : ''].filter(Boolean).join(' · '));
    W.push('');
    W.push(L('Цена: {sum}', {sum:B(money(s.total))}) + (s.disc ? ' (' + L('скидка {sum}', {sum:money(s.disc)}) + ')' : ''));
    if (!s.inst.length) {
      const last = dmy(s.rows[s.rows.length - 1].d);
      W.push(s.dep > 0.5 ? L('Оплата: 100% — бронь {dep}, остаток {rest} до {d}', {dep:money(s.dep), rest:money(s.total - s.dep), d:last}) : L('Оплата: 100% — {sum} до {d}', {sum:money(s.total), d:last}));
    } else {
      W.push(s.markup ? L('Рассрочка:') : L('Рассрочка 0%:'));
      if (s.dep > 0.5) W.push('• ' + L('бронь: {sum} — сразу', {sum:money(s.dep)}));
      const dn = s.rows.filter(r => r.k === 'down');
      if (dn.length > 1) W.push('• ' + L('первый взнос {p}%: {n} × {sum} помесячно, {from}–{to}', {p:s.downPct, n:dn.length, sum:money(dn[0].a), from:dmy(dn[0].d).slice(3), to:dmy(dn[dn.length - 1].d).slice(3)}));
      else if (dn.length) W.push('• ' + L('первый взнос: {sum} — до {d}', {sum:money(s.downTotal - s.dep), d:dmy(dn[0].d)}) + ' (' + (s.dep > 0.5 ? L('вместе с бронью {p}%', {p:s.downPct}) : L('{p}%', {p:s.downPct})) + ')');
      const pre = s.rows.filter(r => r.k === 'pre' || r.k === 'inst'), post = s.rows.filter(r => r.k === 'post');
      if (pre.length) W.push('• ' + L('{n} {payments} по {sum} {every}', {n:pre.length, payments:P(pre.length, 'платёж'), sum:money(pre[0].a), every:everyName(s.every)}) + (post.length ? ' ' + L('до ключей') : '') + ', ' + L('с {d}', {d:dmy(pre[0].d).slice(3)}));
      if (post.length) W.push('• ' + L('{n} {payments} по {sum} {every}', {n:post.length, payments:P(post.length, 'платёж'), sum:money(post[0].a), every:everyName(s.every)}) + ' ' + L('после ключей'));
      W.push('• ' + L('последний платёж: {d}', {d:dmy(s.end)}));
    }
  });
  if (many) {W.push(''); W.push(L('Итого по предложению: {sum}', {sum:B(money(offerTotal(OFFER)))}))}
  if (OFFER.note) {W.push(''); W.push(OFFER.note)}
  W.push('');
  if (o.link && o.top) W.push(L('Фото, планировки и полный график платежей — в PDF по ссылке выше.'));
  else if (o.link) {W.push(L('Фото, планировки и полный график платежей — в PDF по ссылке:')); W.push(o.link)}
  else W.push(L('Фото, планировки и полный график платежей — в PDF.'));
  W.push(''); W.push(L('Ваш агент: {name}', {name:B([ME.fn, ME.ln].filter(Boolean).join(' '))}) + (ME.agency ? ', ' + ME.agency : ''));
  W.push(ME.phone);
  const main = [L('Цена: {sum}'), L('Итого по предложению: {sum}')].map(x => x.split('{sum}')[0]);
  return FX.wa(W.join('\n'), OFFER, {plain:true, main:x => main.some(m => x.startsWith(m))});
}

/* ---------- client link ----------
   Short: kp-<lang>.html#<pub>. The portal saves a copy of the offer as sent under a random key (backend action "share");
   the client page reads it back (GET action "kp") with the agent's public card. Later edits of the offer don't change a sent link.
   Fallback if the server has no "share" yet: the whole offer packed into the address (deflate + base64url). */
const MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''));
const b64u = u8 => {let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')};
const unb64u = s => {s = s.replace(/-/g, '+').replace(/_/g, '/'); const b = atob(s + '==='.slice((s.length + 3) % 4)); return Uint8Array.from(b, c => c.charCodeAt(0))};
const zstream = async (u8, Kind) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new Kind('deflate-raw'))).arrayBuffer());
const rid = n => {const A = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'; return [...crypto.getRandomValues(new Uint8Array(n))].map(x => A[x % A.length]).join('')};
const PUBRE = /^[A-Za-z0-9]{8,16}$/;
/* the client sees the offer in the agent's currency at the agent's rate; it travels inside "show", the part the server keeps as is */
const kpShow = o => FX.on(o) ? {...o.show, fx:[o.cur, o.fx, o.fxd]} : o.show;
const kpCur = s => s && Array.isArray(s.fx) && +s.fx[1] > 0 ? {cur:String(s.fx[0]), fx:+s.fx[1], fxd:String(s.fx[2] || '')} : {};
async function kpPack(o){
  const d = {v:1, b:o.brand === 'agent' ? 'a' : 'e', s:kpShow(o), n:o.note || '', d:today(), a:[ME.fn, ME.ln, ME.role, ME.agency, ME.city, ME.phone, ME.email].map(x => x || ''), i:o.items.map(i => [i.key, i.price, i.plan])};
  const raw = new TextEncoder().encode(JSON.stringify(d));
  try {if (window.CompressionStream) return 'z' + b64u(await zstream(raw, CompressionStream))} catch (e) {}
  return 'j' + b64u(raw);
}
async function kpUnpack(h){
  if (PUBRE.test(h)) {
    const j = await (await fetch(D.api + '?action=kp&k=' + h, {redirect:'follow'})).json();
    if (!j || !j.ok) return null;
    const o = j.offer || {}, a = j.agent || {};
    return {b:o.brand === 'agent' ? 'a' : 'e', s:o.show, n:o.note, d:o.date, a:[a.fn, a.ln, a.role, a.agency, a.city, a.phone, a.email], logo:a.logo || '', i:(o.items || []).map(i => [i.key, i.price, i.plan])};
  }
  const t = h.charAt(0), u8 = unb64u(h.slice(1));
  return JSON.parse(new TextDecoder().decode(t === 'z' ? await zstream(u8, DecompressionStream) : u8));
}
const kpBase = () => new URL('kp-' + I18N.lang + '.html', location.href.split('#')[0]).href.split('?')[0];
async function kpLink(o){
  if (D.api && ME && ME.token) {
    const pub = rid(10), snap = {id:o.id, brand:o.brand, show:kpShow(o), note:o.note || '', items:o.items, date:today()};
    const r = await api('share', {phone:ME.phone, token:ME.token, pub, offer:snap});
    if (r && r.ok) return kpBase() + '#' + pub;
  }
  return kpBase() + '#' + await kpPack(o);
}

async function doPdf(){if (!storeOffer()) return; const b = await buildPdf(); if (b && await download(b)) {storeOffer('sent'); toast(L('PDF скачан и сохранён в «Мои КП»'))}}
/* ---------- sending: "PDF as a file" (default) or "PDF as a link" ----------
   A site cannot attach a file in WhatsApp Web or Telegram Web: there the PDF is downloaded and the chat opens with the text.
   Phones (and Windows / macOS with the share menu) attach the PDF itself through navigator.share. */
let WAFILE = null, SEND = null;
const canShareFile = f => {try {return !!(navigator.canShare && navigator.share && navigator.canShare({files:[f]}))} catch (e) {return false}};
async function shareWa(){
  if (!WAFILE) return false;
  try {await navigator.share({files:[WAFILE], text:SEND ? SEND.ft : waText()}); dlgClose(); toast(L('КП отправлено')); return true}
  catch (e) {if (e && e.name === 'AbortError') {toast(L('Отправка отменена')); return true} return false}
}
/* WhatsApp: straight to the final host (a redirect through wa.me breaks non-Latin symbols).
   Telegram: t.me/share opens the app; Telegram Web takes the same share as tg://msg_url in #?tgaddr= and asks for the chat.
   Without a link the whole text goes in "url": every Telegram app accepts that. */
function sendUrls(t, tg, link){
  const enc = encodeURIComponent, q = link ? 'url=' + enc(link) + '&text=' + enc(tg) : 'url=' + enc(tg);
  return {waWeb:'https://web.whatsapp.com/send?text=' + enc(t), waMob:'https://api.whatsapp.com/send?text=' + enc(t), waApp:'whatsapp://send?text=' + enc(t),
    tgApp:'https://t.me/share/url?' + q, tgWeb:'https://web.telegram.org/k/#?tgaddr=' + enc('tg://msg_url?' + q)};
}
const sA = (cls, href, icon, label, act) => `<a class="btn ${cls}" href="${href}" ${/^whatsapp:/.test(href) ? '' : 'target="_blank" rel="noopener"'}${act ? ` data-act="${act}"` : ''}>${ic(icon)} ${label}</a>`;
function filePanel(){
  const ft = SEND.ft, U = sendUrls(ft, waText({plain:true})), share = SEND.share, wait = ' wait';
  if (share && MOB) return `<p>${L('Нажмите «Отправить PDF» и выберите WhatsApp или Telegram — файл прикрепится к сообщению сам.')}</p>
    <div class="snd"><button class="btn gold w2" data-act="sharewa" disabled>${ic('pdf')} <span>${L('Готовлю PDF…')}</span></button>
      <button class="btn line" data-act="copywa">${ic('copy')} ${L('Скопировать текст')}</button><button class="btn line" data-act="fdl">${ic('download')} ${L('Скачать PDF')}</button></div>
    <pre>${esc(ft)}</pre>`;
  return `<p>${L('Сначала скачается PDF, затем откроется чат с текстом. Прикрепите файл в чате: скрепка → «Документ».')}</p>
    <div class="snd">${MOB ? sA('wa' + wait, U.waMob, 'wa', 'WhatsApp', 'fsend') + sA('tg' + wait, U.tgApp, 'send', 'Telegram', 'fsend') : sA('wa' + wait, U.waWeb, 'wa', 'WhatsApp Web', 'fsend') + sA('tg' + wait, U.tgWeb, 'send', 'Telegram Web', 'fsend')}
      ${share ? `<button class="btn line w2" data-act="sharewa" disabled>${ic('pdf')} <span>${L('Готовлю PDF…')}</span></button>` : ''}
      <button class="btn line" data-act="copywa">${ic('copy')} ${L('Скопировать текст')}</button><button class="btn line" data-act="fdl">${ic('download')} ${L('Скачать PDF')}</button></div>
    ${MOB ? '' : `<p class="muted snd-n">${L('Приложение установлено на компьютере?')} <a class="wait" href="${U.waApp}" data-act="fsend">${L('Открыть WhatsApp')}</a> · <a class="wait" href="${U.tgApp}" target="_blank" rel="noopener" data-act="fsend">${L('Открыть Telegram')}</a></p>`}
    <p class="snd-ok" hidden></p>
    <pre>${esc(ft)}</pre>`;
}
function linkPanel(){
  const link = SEND.link;
  if (!link) return `<div class="snd-w"><div class="spin"></div><p>${L('Готовлю ссылку…')}</p></div>`;
  const lt = SEND.lt = waText({link}), U = sendUrls(lt, waText({link, plain:true, top:true}), link);
  return `<p>${L('В сообщении будет ссылка: клиент откроет КП в браузере и скачает PDF. Приложение и регистрация ему не нужны.')}</p>
    <div class="snd">${MOB ? sA('wa', U.waMob, 'wa', 'WhatsApp') + sA('tg', U.tgApp, 'send', 'Telegram') : sA('wa', U.waWeb, 'wa', 'WhatsApp Web') + sA('tg', U.tgWeb, 'send', 'Telegram Web')}
      <button class="btn line" data-act="copywa">${ic('copy')} ${L('Скопировать текст')}</button><button class="btn line" data-act="copylink">${ic('link')} ${L('Скопировать ссылку')}</button></div>
    <p class="muted snd-n">${MOB ? '' : L('Приложение установлено на компьютере?') + ` <a href="${U.waApp}">${L('Открыть WhatsApp')}</a> · <a href="${U.tgApp}" target="_blank" rel="noopener">${L('Открыть Telegram')}</a> · `}<a href="${esc(link)}" target="_blank" rel="noopener">${L('Как клиент увидит ссылку')}</a></p>
    <pre>${esc(lt)}</pre>`;
}
function sendMode(m){
  SEND.mode = m; store.set('evo-sendmode', m);
  $$('.seg [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  const box = $('#sndp'); if (!box) return;
  box.innerHTML = m === 'link' ? linkPanel() : filePanel(); pdfReady();
  if (m === 'link' && !SEND.link && !SEND.linking) {
    SEND.linking = true; const id = SEND.id;
    kpLink(OFFER).catch(e => {console.error(e); return ''}).then(l => {if (!SEND || SEND.id !== id) return; SEND.link = l; SEND.linking = false; if (SEND.mode === 'link' && $('#sndp')) {$('#sndp').innerHTML = l ? linkPanel() : `<p>${L('Не удалось сделать ссылку. Скачайте PDF и прикрепите его к сообщению.')}</p>`}});
  }
}
function pdfReady(){
  if (!WAFILE) return;
  $$('#sndp .wait').forEach(a => a.classList.remove('wait'));
  $$('#sndp [data-act=sharewa]').forEach(b => {b.disabled = false; $('span', b).textContent = MOB ? L('Отправить PDF') : L('Отправить файл через приложение')});
}
async function doWa(){
  if (!storeOffer('sent')) return;
  const id = OFFER.id + Date.now();
  SEND = {id, ft:waText(), link:'', share:canShareFile(new File([''], 'x.pdf', {type:'application/pdf'}))}; WAFILE = null;
  showDlg(`<div class="wad sendd"><h3>${L('Отправить КП клиенту')}</h3>
    <div class="seg"><button data-act="smode" data-m="file">${ic('pdf')} ${L('PDF файлом')}</button><button data-act="smode" data-m="link">${ic('link')} ${L('PDF ссылкой')}</button></div>
    <div id="sndp"></div></div>`, 'narrow');
  sendMode(store.get('evo-sendmode', 'file') === 'link' ? 'link' : 'file');
  const b = await buildPdf(); if (!SEND || SEND.id !== id) return;
  if (b) {WAFILE = new File([b], fname(), {type:'application/pdf'}); pdfReady()}
  else $$('#sndp .wait').forEach(a => a.classList.remove('wait'));
}
async function preview(){
  if (!OFFER.items.length) return;
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, PLANS, img};
  showDlg(('<div class="pv"><div class="pv-h"><b>' + L('Предпросмотр КП') + '</b><span>' + L('Страницы A4 так, как их увидит клиент') + '</span></div><div class="pv-p" id="pvp"><div class="spin"></div></div></div>'), 'wide');
  try {const cs = await window.EVOPDF.pages(OFFER, ME, ctx); const box = $('#pvp'); box.innerHTML = ''; cs.forEach(c => {const i = new Image(); i.src = c.toDataURL('image/jpeg', .8); box.appendChild(i)})}
  catch (e) {console.error(e); $('#pvp').textContent = L('Ошибка: {e}', {e:e.message})}
}

/* ---------- client view: kp-xx.html#<packed offer> renders the proposal and its PDF in the client's browser ---------- */
const VIEW = document.documentElement.dataset.view === 'kp';
const KPV = {blob:null, urls:[]};
async function kpViewer(){
  const app = $('#app');
  app.innerHTML = `<div class="kpv"><div class="kv-load"><div class="spin"></div><p>${L('Готовлю предложение…')}</p></div></div>`;
  let d = null; try {d = await kpUnpack(location.hash.replace(/^#/, ''))} catch (e) {console.error(e)}
  const items = d && Array.isArray(d.i) ? d.i.filter(x => UK[x[0]]).map(([key, price, plan]) => ({key, price, plan})) : [];
  if (!items.length) {document.title = L('Коммерческое предложение'); app.innerHTML = `<div class="kpv"><main class="kv-w kv-main"><h1>${L('Ссылка повреждена')}</h1><p class="kv-sub">${L('Попросите агента прислать предложение ещё раз.')}</p></main></div>`; return}
  const [fn, ln, role, agency, city, phone, email] = d.a || [];
  ME = {fn, ln, role, agency, city, phone, email, logo:/^data:image\/(png|jpeg|webp);base64,/.test(d.logo || '') ? d.logo : ''};
  OFFER = {...blankOffer(), brand:d.b === 'a' ? 'agent' : 'evo', show:{...blankOffer().show, ...(d.s || {})}, note:d.n || '', items, date:d.d, ...kpCur(d.s)};
  const ig = OFFER.brand !== 'agent', who = [[fn, ln].filter(Boolean).join(' '), agency].filter(Boolean).join(', ');
  const title = items.length > 1 ? L('Подборка из {n} {objs}', {n:items.length, objs:P(items.length, 'объекта')}) : uname(UK[items[0].key]);
  const digits = String(phone || '').replace(/\D/g, '');
  document.title = L('Коммерческое предложение') + ' · ' + (ig ? 'EVO Construction' : (agency || who));
  app.innerHTML = `<div class="kpv">
    <header class="kv-top"><div class="kv-w">${ig ? '<img class="kv-logo" src="img/evo-logo.png" alt="EVO Construction">' : ME.logo ? `<img class="kv-logo" src="${esc(ME.logo)}" alt="${esc(agency || who)}">` : `<b class="kv-ag">${esc(agency || who)}</b>`}<span class="kv-sp"></span>${I18N.select('kv')}</div></header>
    <main class="kv-w kv-main">
      <div class="eyebrow dk">${L('Коммерческое предложение')}</div>
      <h1>${esc(title)}</h1>
      <p class="kv-sub">${who ? esc(L('Подготовил: {who}', {who})) + ' · ' : ''}${d.d ? dmy(new Date(d.d + 'T12:00:00')) : ''}</p>
      <div class="kv-a">
        <button class="btn gold" data-act="kpdl" disabled>${ic('pdf')} <span>${L('Готовлю PDF…')}</span></button>
        ${digits ? `<a class="btn wa" href="https://api.whatsapp.com/send?phone=${digits}" target="_blank" rel="noopener">${ic('wa')} ${L('Написать агенту')}</a><a class="btn line" href="tel:+${digits}">${ic('phone')} ${L('Позвонить')}</a>` : ''}
      </div>
      <div class="kv-p" id="kvp"><div class="kv-load"><div class="spin"></div><p>${L('Готовлю предложение…')}</p></div></div>
    </main></div>`;
  const ctx = {D, PJ, UK, typeOf, kindOf, ulabel, realFor, schedule, money, m2, dmy, extrasFor, specRows, planSummary, everyName, PLANS, img};
  try {
    const r = await window.EVOPDF.make(OFFER, ME, ctx);
    KPV.blob = r.blob; KPV.urls.forEach(u => URL.revokeObjectURL(u)); KPV.urls = r.imgs.map(x => URL.createObjectURL(new Blob([x.jpg], {type:'image/jpeg'})));
    $('#kvp').innerHTML = KPV.urls.map((u, i) => `<img src="${u}" alt="${i + 1} / ${KPV.urls.length}" loading="lazy">`).join('');
    const b = $('[data-act=kpdl]'); b.disabled = false; $('span', b).textContent = L('Скачать PDF');
  } catch (e) {console.error(e); $('#kvp').innerHTML = `<p class="kv-sub">${esc(L('Не удалось собрать PDF: {e}', {e:e.message}))}</p>`}
}

/* ---------- dialogs & lightbox ---------- */
const dlg = $('#dlg');
let PENDING = null;
function showDlg(html, cls = ''){$('.dbody', dlg).innerHTML = html; dlg.className = 'dlg ' + cls; if (!dlg.open) dlg.showModal()}
function dlgClose(){if (dlg.open) dlg.close()}
function lightbox(list, i){
  const go = n => {i = (n + list.length) % list.length; $('#lbimg').src = img(list[i]); $('#lbn').textContent = (i + 1) + ' / ' + list.length};
  showDlg(`<div class="lb"><img id="lbimg" alt=""><button class="lbp" data-act="lbp" aria-label="${L('Назад')}">${ic('back')}</button><button class="lbn" data-act="lbn" aria-label="${L('Вперёд')}">${ic('arrow')}</button><span id="lbn"></span></div>`, 'lbd');
  go(i); dlg._lb = go; dlg._i = () => i;
}


/* ---------- admin ---------- */
let ADM = {key:sessionStorage.getItem('evo-admin') || '', tab:'agents', data:null, q:'', p:'ev', busy:false, err:''};
const fdt = v => {if (!v) return '—'; const d = new Date(v); return isNaN(d) ? esc(v) : pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())};
async function adminLoad(){
  ADM.busy = true; ADM.err = ''; if (route().v === 'admin') render();
  const r = await api('admin', {admin:ADM.key});
  ADM.busy = false;
  if (r && r.ok) {ADM.data = r; applyStatus(r.units); sessionStorage.setItem('evo-admin', ADM.key)}
  else {ADM.err = r && r.error === 'admin' ? L('Неверный пароль администратора.') : errText(r); if (r && r.error === 'admin') {ADM.key = ''; sessionStorage.removeItem('evo-admin')}}
  if (route().v === 'admin') render();
}
function adminView(){
  const top = `<header class="adm-top"><div class="wrap">${brandHtml(true)}<b class="adm-title">${L('Админка')}</b>${I18N.select('adm')}${ADM.data ? `<nav>${[['agents', L('Агенты')], ['offers', L('КП')], ['units', L('Объекты')]].map(([k, n]) => `<button aria-pressed="${ADM.tab === k}" data-act="atab" data-k="${k}">${n}</button>`).join('')}</nav><div class="adm-r"><button class="btn sm ghost-w" data-act="aload">${L('Обновить')}</button><button class="btn sm ghost-w" data-act="aout">${L('Выйти')}</button></div>` : ('<div class="adm-r"><a class="btn sm ghost-w" href="#/">' + L('На сайт') + '</a></div>')}</div></header>`;
  if (!D.api) return top + `<main class="wrap adm"><section class="card adm-login"><h3>${L('Сервер ещё не подключён')}</h3><p>${L('Админка работает через Google Таблицу. Подключите её по инструкции')} <b>backend/SETUP.md</b> ${L('в репозитории и вставьте адрес сервера в')} <b>data.js</b>.</p></section></main>`;
  if (!ADM.data) return top + `<main class="wrap adm"><form class="card adm-login" id="admf"><div class="eyebrow dk">${L('EVO Construction · портал агента')}</div><h3>${L('Вход администратора')}</h3><label class="fl"><span>${L('Пароль администратора')}</span><span class="pw"><input name="key" type="password" autocomplete="current-password" value="${esc(ADM.key)}" required><button type="button" class="eyeb" data-act="eyepass" aria-label="${L('Показать пароль')}">${ic('eye')}</button></span></label><div class="err">${esc(ADM.err)}</div><button class="btn gold wide"${ADM.busy ? ' disabled' : ''}>${ADM.busy ? L('Проверяю…') : L('Войти')}</button></form></main>`;
  const d = ADM.data, ag = d.agents || [], of = d.offers || [], wk = Date.now() - 7 * 864e5;
  const sold = UNITS.filter(u => u.st === 's').length, av = UNITS.filter(u => u.st === 'a').length;
  const kpi = `<div class="adm-k"><div><b>${ag.length}</b><span>${L('агентов')}</span></div><div><b>${ag.filter(a => new Date(a.created) > wk).length}</b><span>${L('новых за 7 дней')}</span></div><div><b>${of.length}</b><span>${L('КП собрано')}</span></div><div><b>${av}</b><span>${L('свободно · продано {n}', {n:sold})}</span></div></div>`;
  let body = '';
  const q = ADM.q.toLowerCase();
  if (ADM.tab === 'agents') {
    const list = ag.filter(a => !q || Object.values(a).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.created).localeCompare(String(a.created)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="${L('Поиск: имя, агентство, телефон, email')}" value="${esc(ADM.q)}"></label><button class="btn sm line" data-act="acsv">${ic('copy')} ${L('Скопировать таблицу')}</button></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>${L('Агент')}</th><th>${L('Агентство')}</th><th>${L('Телефон')}</th><th>Email</th><th>${L('Дата регистрации')}</th><th>${L('Последний вход')}</th><th>${L('КП')}</th><th></th></tr></thead><tbody>${list.map(a => {const ph = String(a.phone || '').replace(/\D/g, ''); return `<tr class="${a.blocked ? 'blk' : ''}"><td><b>${esc(a.fn + ' ' + a.ln)}</b>${a.role ? `<small>${esc(a.role)}</small>` : ''}${a.city ? `<small>${esc(a.city)}</small>` : ''}</td><td>${esc(a.agency)}</td><td class="nw"><a href="https://wa.me/${ph}" target="_blank" rel="noopener">${ic('wa')} ${esc(a.phone)}</a></td><td>${a.email ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : '—'}</td><td class="nw">${fdt(a.created)}</td><td class="nw">${fdt(a.lastLogin)}${a.logins ? `<small>${esc(a.logins)} ${P(+a.logins, 'вход')}</small>` : ''}</td><td>${esc(a.offers || 0)}</td><td class="nw"><button class="mini" title="${L('Сбросить пароль')}" data-act="areset" data-id="${esc(a.id)}">${ic('lock')}</button> <button class="mini${a.blocked ? ' on' : ''}" title="${a.blocked ? L('Разблокировать') : L('Заблокировать')}" data-act="ablock" data-id="${esc(a.id)}" data-b="${a.blocked ? 0 : 1}">${ic('x')}</button> <button class="mini" title="${L('Удалить агента')}" data-act="adel" data-id="${esc(a.id)}">${ic('trash')}</button></td></tr>`}).join('') || ('<tr><td colspan="8" class="muted">' + L('Пока никто не зарегистрировался.') + '</td></tr>')}</tbody></table></div>`;
  } else if (ADM.tab === 'offers') {
    const list = of.filter(o => !q || Object.values(o).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="${L('Поиск: агент, объект')}" value="${esc(ADM.q)}"></label></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>${L('Обновлено')}</th><th>${L('Агент')}</th><th>${L('Объекты')}</th><th>${L('Сумма')}</th><th>${L('Оформление')}</th><th>${L('Статус')}</th></tr></thead><tbody>${list.map(o => `<tr><td class="nw">${fdt(o.updated)}</td><td><b>${esc(o.agent)}</b><small>${esc(o.phone)}</small></td><td>${esc(o.units.split(', ').map(k => UK[k] ? uname(UK[k]) + ' (' + PJ[UK[k].pid].name + ')' : k).join('; '))}</td><td class="nw">${money(o.total)}</td><td>${esc(o.brand)}</td><td>${esc(o.status)}</td></tr>`).join('') || ('<tr><td colspan="6" class="muted">' + L('КП пока нет.') + '</td></tr>')}</tbody></table></div>`;
  } else {
    const p = PJ[ADM.p];
    body = `<div class="adm-bar"><div class="seg">${D.projects.map(x => `<button aria-pressed="${ADM.p === x.id}" data-act="aproj" data-p="${x.id}">${esc(x.name)}</button>`).join('')}</div><span class="muted">${L('Статус сразу меняется на сайте у всех агентов. Прайс-лист: {d}.', {d:esc(p.priceDate)})}</span></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>${L('Юнит')}</th><th>${L('Тип')}</th><th>${L('Площадь')}</th><th>${L('Цена')}</th><th>${L('По прайсу')}</th><th>${L('Статус на сайте')}</th></tr></thead><tbody>${UNITS.filter(u => u.pid === p.id).map(u => `<tr class="st-${u.st}"><td><b>${esc(ulabel(u))}</b></td><td>${esc(typeOf(u).name)}<small>${esc(u.rooms)}</small></td><td class="nw">${esc(m2(u.net))}</td><td class="nw">${u.price ? money(u.price) : '—'}</td><td>${ST[u.st0]}</td><td><select class="ast st-${u.st}" data-akey="${u.key}">${['a', 'r', 's', 'n'].map(k => `<option value="${k}"${u.st === k ? ' selected' : ''}>${ST[k]}</option>`).join('')}</select>${STATUS[u.key] && STATUS[u.key] !== u.st0 ? ('<small>' + L('изменено вручную') + '</small>') : ''}</td></tr>`).join('')}</tbody></table></div>`;
  }
  return top + `<main class="wrap adm">${kpi}<section class="card">${body}</section></main>`;
}
function agentsCsv(){
  const ag = (ADM.data && ADM.data.agents) || [];
  return [[L('Имя'), L('Фамилия'), L('Агентство'), L('Город'), L('Телефон'), 'Email', L('Дата регистрации'), L('Последний вход'), L('КП')].join('\t'), ...ag.map(a => [a.fn, a.ln, a.agency, a.city, a.phone, a.email, fdt(a.created), fdt(a.lastLogin), a.offers || 0].join('\t'))].join('\n');
}
async function adminAct(a, t){
  if (a === 'atab') {ADM.tab = t.dataset.k; ADM.q = ''; render(); return}
  if (a === 'aproj') {ADM.p = t.dataset.p; render(); return}
  if (a === 'aload') {adminLoad(); return}
  if (a === 'aout') {ADM = {...ADM, key:'', data:null}; sessionStorage.removeItem('evo-admin'); render(); return}
  if (a === 'acsv') {try {await navigator.clipboard.writeText(agentsCsv()); toast(L('Таблица скопирована — вставьте в Excel или Google Таблицу'))} catch (e) {toast(L('Не удалось скопировать'))} return}
  const ag = ((ADM.data && ADM.data.agents) || []).find(x => x.id === t.dataset.id);
  if (a === 'areset' && ag) {showDlg(`<form class="wad" id="resetf" data-id="${esc(ag.id)}"><h3>${L('Новый пароль')}</h3><p>${L('Для {name}, {phone}. Сообщите агенту новый пароль — он сможет поменять данные в профиле.', {name:esc(ag.fn + ' ' + ag.ln), phone:esc(ag.phone)})}</p><label class="fl"><span>${L('Новый пароль (минимум 6 символов)')}</span><input name="np" minlength="6" required value="${Math.random().toString(36).slice(2, 10)}"></label><div class="err" id="reseterr"></div><div class="wad-a"><button class="btn gold">${L('Сохранить пароль')}</button></div></form>`); return}
  if (a === 'ablock' && ag) {const r = await api('block', {admin:ADM.key, id:ag.id, blocked:t.dataset.b === '1'}); toast(r && r.ok ? (t.dataset.b === '1' ? L('Агент заблокирован') : L('Агент разблокирован')) : errText(r)); adminLoad(); return}
  if (a === 'adel' && ag) {if (!t.classList.contains('sure')) {t.classList.add('sure'); toast(L('Нажмите ещё раз, чтобы удалить агента {name}', {name:ag.fn})); setTimeout(() => t.classList.remove('sure'), 3000); return} const r = await api('deleteAgent', {admin:ADM.key, id:ag.id}); toast(r && r.ok ? L('Агент удалён') : errText(r)); adminLoad(); return}
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/, '');
  const [v, a, b] = h.split('/').map(decodeURIComponent);
  return {v:v || '', a, b};
}
function render(){
  const r = route(), app = $('#app');
  if (r.v === 'admin') {dlgClose(); document.title = L('Админка · EVO'); if (D.api && ADM.key && !ADM.data && !ADM.busy && !ADM.err) {adminLoad(); return} app.innerHTML = adminView(); return}
  document.title = L('EVO Construction · портал агента');
  if (r.v === 'login' || r.v === 'register') {
    if (ME) {location.hash = '#/units'; return}
    app.innerHTML = landing(); showDlg(authHtml(r.v === 'register' ? 'reg' : 'login'), 'authd'); bindNav(); return;
  }
  if (!ME || !r.v) {dlgClose(); app.innerHTML = landing(); bindNav(); if (r.v && !ME) {PENDING = location.hash; showDlg(authHtml('login'), 'authd')} return}
  dlgClose();
  let body = '';
  const view = r.v === 'u' ? 'units' : r.v === 'p' ? 'projects' : r.v;
  if (r.v === 'units') body = unitsView();
  else if (r.v === 'u') body = unitView(r.a, r.b);
  else if (r.v === 'projects') body = projectsView();
  else if (r.v === 'p') body = projectView(r.a);
  else if (r.v === 'offer') body = offerView();
  else if (r.v === 'offers') body = offersView();
  else if (r.v === 'docs') body = docsView();
  else if (r.v === 'me') body = meView();
  else {location.hash = '#/units'; return}
  app.innerHTML = shell(view, `<div class="view v-${r.v}">${body}</div>`);
  if (r.v !== 'u') CALC = null;
  window.scrollTo(0, 0);
}
function bindNav(){const n = $('#nav'); if (!n) return; const f = () => n.classList.toggle('solid', scrollY > 40); f(); window.onscroll = f}
window.addEventListener('hashchange', () => VIEW ? kpViewer() : render());

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-f] button'); if (!t) return;
  if (t.closest('[data-f]') && !t.dataset.act) {const f = t.closest('[data-f]').dataset.f; F[f] = t.dataset.v; store.set('evo-filter', F); rerenderUnits(); return}
  const a = t.dataset.act;
  if (/^a(tab|proj|load|out|csv|reset|block|del)$/.test(a)) return adminAct(a, t);
  if (a === 'login') {location.hash = '#/login'; return}
  if (a === 'reg') {location.hash = '#/register'; return}
  if (a === 'dclose') {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'; return}
  if (a === 'logout') return logout();
  if (a === 'menu') {$('#side').classList.toggle('open'); return}
  if (a === 'add') {const k = t.dataset.key; if (inOffer(k)) removeFromOffer(k); else addToOffer(k); const was = window.scrollY; render(); window.scrollTo(0, was); return}
  if (a === 'addcalc') {const k = t.dataset.key; if (inOffer(k)) {const it = OFFER.items.find(i => i.key === k); it.price = CALC.price; it.plan = {...CALC.plan}; saveDraft(); toast(L('План обновлён в КП'))} else addToOffer(k, CALC.plan), OFFER.items.find(i => i.key === k).price = CALC.price, saveDraft(); refreshCalc(); return}
  if (a === 'preset') {const id = t.dataset.id, keep = {disc:CALC.plan.disc, start:CALC.plan.start}; CALC.plan = {...defPlan(id), ...keep}; refreshCalc(); return}
  if (a === 'rm') {removeFromOffer(t.dataset.key); render(); return}
  if (a === 'lb') {lightbox(t.dataset.list.split(','), +t.dataset.i); return}
  if (a === 'lbp') {dlg._lb(dlg._i() - 1); return}
  if (a === 'lbn') {dlg._lb(dlg._i() + 1); return}
  if (a === 'pdf') {e.preventDefault(); return doPdf()}
  if (a === 'wa') return doWa();
  if (a === 'preview') return preview();
  if (a === 'savekp') {if (storeOffer()) toast(L('Сохранено в «Мои КП»')); return}
  if (a === 'newkp') {if (OFFER.items.length) storeOffer(); OFFER = blankOffer(); saveDraft(); render(); toast(L('Начато новое КП')); return}
  if (a === 'open' || a === 'dup') {const o = OFFERS.find(x => x.id === t.dataset.id); if (!o) return; OFFER = JSON.parse(JSON.stringify(o)); if (a === 'dup') {OFFER.id = uid('KP'); OFFER.title = L('{name} (копия)', {name:o.title || offerName(o)}); OFFER.status = 'draft'; OFFER.created = today()} saveDraft(); location.hash = '#/offer'; return}
  if (a === 'sharewa') {if (!(await shareWa())) {await download(WAFILE); toast(L('Не удалось открыть «Поделиться» — PDF скачан, прикрепите его в WhatsApp'))} return}
  if (a === 'eyepass') {const i = t.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; return}
  if (a === 'smode') {sendMode(t.dataset.m); return}
  if (a === 'fdl') {if (WAFILE) download(WAFILE); else doPdf(); return}
  if (a === 'fsend') {if (t.classList.contains('wait')) {e.preventDefault(); return} if (WAFILE && !SEND.got) {SEND.got = true; download(WAFILE); const ok = $('#sndp .snd-ok'); if (ok) {ok.hidden = false; ok.textContent = L('PDF скачан: {name}. Прикрепите его в чате (скрепка → «Документ») или перетащите из загрузок браузера.', {name:WAFILE.name})}} return}
  if (a === 'copywa' || a === 'copylink') {try {await navigator.clipboard.writeText(a === 'copylink' ? SEND.link : (SEND ? (SEND.mode === 'link' ? SEND.lt : SEND.ft) : waText())); toast(a === 'copylink' ? L('Ссылка скопирована') : L('Текст скопирован'))} catch (x) {toast(L('Не удалось скопировать — выделите текст вручную'))} return}
  if (a === 'kpdl') {if (KPV.blob) download(KPV.blob); return}
  if (a === 'del') {if (t.classList.contains('sure')) api('deleteOffer', {id:t.dataset.id, phone:ME.phone, token:ME.token}); if (!t.classList.contains('sure')) {t.classList.add('sure'); t.title = L('Нажмите ещё раз, чтобы удалить'); toast(L('Нажмите ещё раз, чтобы удалить КП')); setTimeout(() => t.classList.remove('sure'), 3000); return} OFFERS = OFFERS.filter(x => x.id !== t.dataset.id); saveOffers(); render(); return}
  if (a === 'flt') {F.p = t.dataset.p; F.st = 'a'; store.set('evo-filter', F); return}
  if (a === 'rmlogo') {saveProfile({logo:''}); render(); return}
});
function rerenderUnits(){const v = $('.v-units'); if (!v) return; v.innerHTML = unitsView(); const s = $('[data-f="q"]'); if (s && document.activeElement !== s && F.q) {}}
document.addEventListener('input', e => {
  if (e.target.dataset.c) return calcInput(e);
  if (e.target.dataset.adm === 'q') {ADM.q = e.target.value; const pos = e.target.selectionStart; render(); const i = $('[data-adm=q]'); i.focus(); i.setSelectionRange(pos, pos); return}
  if (e.target.dataset.f === 'q') {F.q = e.target.value; store.set('evo-filter', F); const g = $('#ugrid'); const us = filtered(); g.innerHTML = us.map(unitCard).join('') || ('<div class="empty">' + L('Ничего не найдено.') + '</div>'); $('.cnt').textContent = us.length + ' ' + P(us.length, 'юнит'); return}
  if (e.target.dataset.o) {OFFER[e.target.dataset.o] = e.target.value; saveDraft()}
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.c) return calcInput(e);
  if (el.tagName === 'SELECT' && el.dataset.f) {F[el.dataset.f] = el.dataset.f === 'max' ? +el.value : el.value; store.set('evo-filter', F); rerenderUnits(); return}
  if (el.dataset.akey) {const k = el.dataset.akey, v = el.value; el.disabled = true; api('setStatus', {admin:ADM.key, key:k, status:v}).then(r => {if (r && r.ok) {applyStatus(r.units); toast(uname(UK[k]) + ': ' + ST[v])} else toast(errText(r)); render()}); return}
  if (el.name === 'brand') {OFFER.brand = el.value; saveDraft(); render(); return}
  if (el.dataset.show) {OFFER.show[el.dataset.show] = el.checked; saveDraft(); return}
  if (el.id === 'logof' && el.files[0]) {
    const f = el.files[0]; const r = new FileReader();
    r.onload = () => {const i = new Image(); i.onload = () => {let px = 420, d = ''; for (; px >= 120; px -= 60) {const c = document.createElement('canvas'), s = Math.min(1, px / Math.max(i.width, i.height)); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); d = c.toDataURL('image/png'); if (d.length > 46000) d = c.toDataURL('image/webp', .9); if (d.length < 46000) break} saveProfile({logo:d}); render(); toast(L('Логотип сохранён'))}; i.src = r.result};
    r.readAsDataURL(f);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'authf') return submitAuth(e.target);
  if (e.target.id === 'admf') {ADM.key = new FormData(e.target).get('key'); adminLoad(); return}
  if (e.target.id === 'resetf') {const f = e.target, np = new FormData(f).get('np'), ag = ADM.data.agents.find(x => x.id === f.dataset.id); if (String(np).length < 6) {$('#reseterr').textContent = L('Минимум 6 символов.'); return} (async () => {const r = await api('resetPassword', {admin:ADM.key, id:ag.id, hash:await sha(phoneKey(ag.phone) + ':' + np)}); if (r && r.ok) {dlgClose(); toast(L('Пароль изменён: {p}', {p:np}), 8000)} else $('#reseterr').textContent = errText(r)})(); return}
  if (e.target.id === 'proff') {const fd = Object.fromEntries(new FormData(e.target)); saveProfile(fd); toast(L('Профиль сохранён')); render()}
});
dlg.addEventListener('click', e => {if (e.target === dlg) {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'}});
dlg.addEventListener('close', () => {if (/^#\/(login|register)/.test(location.hash) && !ME) history.replaceState(null, '', '#/')});
document.addEventListener('keydown', e => {if (dlg.open && dlg._lb && dlg.classList.contains('lbd')) {if (e.key === 'ArrowLeft') dlg._lb(dlg._i() - 1); if (e.key === 'ArrowRight') dlg._lb(dlg._i() + 1)}});

applyStatus(STATUS);
FX.init({offer:() => OFFER, save:() => saveDraft(), render(){const y = window.scrollY; render(); window.scrollTo(0, y)}, lang:() => I18N.lang, sep:() => (money(1234567).match(/1(\D)234/) || [])[1] || '\u00a0', after:() => /^\d/.test(money(5)), toast});
if (VIEW) kpViewer();
else {if (ME) loadMine(); else OFFER = blankOffer(); render(); syncServer()}
window.EVOAPP = {schedule, defPlan, UNITS, UK};
})();
