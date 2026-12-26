// Evo only: the switch «Ссылка вместо файла» of the offer panel, the client page (kp-xx.html) behind the link, the language of the offer and the portal.
const {chromium} = require('playwright'); const fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8766/', API = process.env.API || 'http://localhost:8790/', OUT = process.env.OUT || '/tmp/shots';
const data = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8').replace(/api: *'[^']*'/, "api: '" + API + "'"); fs.mkdirSync(OUT, {recursive:true});
let fails = 0; const ok = (c, m) => {if (!c) fails++; console.log((c ? 'OK  ' : 'FAIL') + ' ' + m)};
(async () => {
  const b = await chromium.launch();
  const ctx = async o => {const c = await b.newContext({locale:'ru-RU', ...o}); await c.route('**/data.js*', r => r.fulfill({body:data, contentType:'application/javascript'})); await c.route(/currency-api/, r => r.fulfill({json:{date:'2026-12-23', gbp:{eur:1.19, usd:1.27, try:65, kzt:590}}})); await c.route('https://accounts.google.com/**', r => r.abort()); await c.route(/t\.me|whatsapp\.com|web\.telegram|mail\.google/, r => r.fulfill({body:'app', contentType:'text/html'})); return c};
  const errs = [], page = async c => {const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); return p};
  /* what the client sees; a phone without the agent's account */
  const client = async (url, name) => {
    const c = await ctx({viewport:{width:390, height:844}, isMobile:true, hasTouch:true}), p = await page(c); await p.goto(url.replace(/^.*\/(kp-\w+\.html)/, B + '$1')); await p.waitForSelector('#kvp img', {timeout:60000}); await p.waitForTimeout(300);
    const r = {text:(await p.textContent('.kpv')).replace(/\s+/g, ' '), pages:await p.$$eval('#kvp img', x => x.length), wa:await p.getAttribute('.kv-a .btn.wa', 'href'), wide:await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)}; await p.screenshot({path:`${OUT}/link-${name}.png`});
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-act=kpdl]')]); r.file = d.suggestedFilename(); await c.close(); return r;
  };
  const c = await ctx({viewport:{width:1440, height:900}, acceptDownloads:true}); await c.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await page(c), wait = ms => p.waitForTimeout(ms), calls = []; p.on('request', r => {if (r.url().startsWith(API) && r.method() === 'POST') calls.push(JSON.parse(r.postData()))});
  const me = '+90533' + String(Date.now()).slice(-7);
  await p.goto(B + '#/register'); await wait(500); for (const [k, v] of Object.entries({fn:'Анна', ln:'Ким', agency:'Sun Realty', email:'anna@example.com', phone:me, pass:'secret12'})) await p.fill(`[name=${k}]`, v);
  await p.click('#authf button.gold'); await p.waitForSelector('.uc'); await p.click('.uc [data-act=add] >> nth=0'); await wait(500);
  const link = async ch => {await p.click(`.drw [data-ch=${ch}]`); await p.waitForSelector('.snd-u a'); return p.getAttribute('.snd-u a', 'href')};
  ok(!(await p.isChecked('[data-kp=link]')), 'a file by default'); await p.click('.sw:has([data-kp=link])');
  const u1 = await link('whatsapp'), h1 = decodeURIComponent(await p.getAttribute('[data-act=kp-link]', 'href')); ok(/kp-ru\.html#[A-Za-z0-9]{10}$/.test(u1) && h1.startsWith('https://web.whatsapp.com/send?text=') && h1.includes(u1), 'WhatsApp: the text with a short link'); await p.screenshot({path:OUT + '/link-send.png'});
  ok(!calls.some(x => x.action === 'logSend'), 'nothing in the register before the app is opened'); await Promise.all([c.waitForEvent('page'), p.click('.snd .btn.go[data-act=kp-link]')]); await p.waitForSelector('.snd-ok'); ok(!/прикрепить/.test(await p.textContent('.sndd')), 'nothing to attach'); await wait(1500); ok(calls.some(x => x.action === 'logSend' && x.send.channel === 'whatsapp'), 'the send is in the register'); await p.click('.snd [data-act=dclose]');
  const r1 = await client(u1, 'agent'); ok(r1.text.includes('Анна Ким') && r1.wa.endsWith(me.slice(1)) && r1.pages >= 5 && /\.pdf$/.test(r1.file) && !r1.wide, 'client page: agent, pages ' + r1.pages + ', PDF ' + r1.file);
  // another phone, tenge, no project page: the link shows the offer as it was sent
  await p.click('[data-act=kp-edit]'); await p.fill('[data-kpme=phone]', '+7 701 111 22 33'); await p.press('[data-kpme=phone]', 'Tab'); await p.click('[data-act=kp-edit]'); await p.click('[data-fxc=KZT]'); await p.click('.sw:has([data-kp=project])'); await wait(300);
  const u2 = await link('telegram'); ok(u2 !== u1 && decodeURIComponent(decodeURIComponent(await p.getAttribute('.snd .btn.go[data-act=kp-link]', 'href'))).includes(u2), 'Telegram: a new link'); await p.click('[data-act=dclose]');
  const r2 = await client(u2, 'tenge'); ok(r2.wa.endsWith('77011112233') && r2.pages < r1.pages, 'client page: the phone from the offer, pages ' + r2.pages); ok((await client(u1, 'again')).pages === r1.pages, 'the first link has not changed');
  // only the developer's contacts
  await p.click('.sw:has([data-kp=mine])'); await wait(300); const u3 = await link('email'); await p.click('[data-act=dclose]'); const r3 = await client(u3, 'developer'); ok(!/Анна|Ким|Sun Realty/.test(r3.text) && !/7011112233|533/.test(r3.wa), 'client page without the agent: ' + r3.wa);
  // the language is common for the offer and the portal; the panel stays open
  await p.click('.kplang [data-l=en]'); await wait(1500); ok(await p.evaluate(() => document.documentElement.lang === 'en' && document.querySelector('#drw').classList.contains('on')), 'English: the panel is open again'); ok(await p.isChecked('[data-kp=link]'), 'the switch is remembered');
  const u4 = await link('viber'); ok(/kp-en\.html#/.test(u4), 'link to the English page'); const t = await p.textContent('.sndd'); ok(!/[А-Яа-я]/.test(t.replace(/Анна|Ким/g, '')), 'send window in English'); await p.click('[data-act=dclose]');
  // the server is off: the whole offer travels inside the link
  await c.route(API + '**', r => r.abort()); const u5 = await link('whatsapp'); await c.unroute(API + '**'); ok(/kp-en\.html#[zj]/.test(u5) && u5.length > 200, 'no server: a long link'); const r5 = await client(u5, 'long'); ok(r5.pages === r3.pages && !/Анна/.test(r5.text), 'and it opens too'); await p.click('[data-act=dclose]');
  await p.click('.sw:has([data-kp=link])'); await wait(200); const [d] = await Promise.all([p.waitForEvent('download'), p.click('.drw [data-ch=whatsapp]')]); ok(/\.pdf$/.test(d.suggestedFilename()) && !(await p.textContent('.snd pre')).includes('http'), 'switch off: a file again');
  ok(!errs.length, 'no errors ' + errs.join(' | ')); console.log(fails ? fails + ' FAILED' : 'ALL OK'); await b.close(); process.exit(fails ? 1 : 0);
})().catch(e => {console.log('CRASH ' + e.message.slice(0, 700)); process.exit(1)});
