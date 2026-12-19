const fs = require('fs'), acorn = require('acorn'), walk = require('acorn-walk');
const path = require('path'), site = path.join(__dirname, '../../');
const ui = new Set(), pl = new Set();
for (const f of ['app.js', 'pdf.js', 'i18n.js']) {
  const ast = acorn.parse(fs.readFileSync(site + f, 'utf8'), {ecmaVersion:'latest'});
  walk.simple(ast, {CallExpression(n){
    if (n.callee.type !== 'Identifier') return;
    const lits = a => {const r = []; walk.simple(a, {Literal(x){if (typeof x.value === 'string') r.push(x.value)}}); if (a.type === 'Literal') r.push(a.value); return r};
    if (n.callee.name === 'L' && n.arguments[0]) {const a = n.arguments[0]; if (a.type === 'Literal' || a.type === 'ConditionalExpression') lits(a).forEach(s => /[А-Яа-яЁё№]/.test(s) && ui.add(s))}
    if (n.callee.name === 'P' && n.arguments[1] && n.arguments[1].type === 'Literal') pl.add(n.arguments[1].value);
  }});
}
global.window = {}; eval(fs.readFileSync(site + 'data.js', 'utf8'));
const data = new Set(); const scr = s => s.replace(/EVO( Construction)?/g, 'застройщика');
JSON.stringify(window.EVO, (k, v) => {if (typeof v === 'string' && (/[А-Яа-яЁё]/.test(v) || /^£\d/.test(v))) {data.add(v); if (/EVO/.test(v)) data.add(scr(v))} return v});
data.add('застройщика');
const dataOnly = [...data].filter(s => !ui.has(s));
fs.writeFileSync(path.join(__dirname, 'keys.json'), JSON.stringify({ui:[...ui], data:dataOnly, plural:[...pl]}, null, 1));
console.log('ui', ui.size, 'data', dataOnly.length, 'plural', pl.size, [...pl].join(' | '));
