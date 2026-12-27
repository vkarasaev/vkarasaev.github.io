import {readFileSync} from 'node:fs';
import {contentDates} from '../src/data/contentDates.mjs';

// Проверяет результат сборки. Аргументы необязательны, например /career/=2026-12-27
const root = new URL('../dist/', import.meta.url);
const xml = file => readFileSync(new URL(file, root),'utf8');
const parts = [...xml('sitemap-index.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname.slice(1));
if (!parts.length) throw Error('Нет карт сайта');
const urls = new Map();
for (const part of parts) {
  for (const [entry] of xml(part).matchAll(/<url>[\s\S]*?<\/url>/g)) {
    const key = decodeURIComponent(new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname);
    if (urls.has(key)) throw Error('Повтор адреса ' + key);
    urls.set(key,entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.split('T')[0]);
  }
}
if (!urls.size) throw Error('Пустая карта');
const now = new Date();
const today = new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
for (const [key,date] of Object.entries(contentDates)) {
  const d = new Date(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(+d) || d.toISOString().slice(0,10)!==date || date>today)
    throw Error('Проверить дату ' + key + ' ' + date);
  if (!urls.has(key)) throw Error('Адрес с датой отсутствует в карте ' + key);
}
for (const [key,date] of urls) {
  if (date!==contentDates[key]) throw Error('Карта не совпадает с реестром ' + key);
}
for (const pair of process.argv.slice(2)) {
  const [key,date] = pair.split('=');
  if (!date || urls.get(key)!==date) throw Error('Не подтверждена дата релиза ' + pair);
}
console.log('Проверено URL',urls.size,'с датой',Object.keys(contentDates).length,'из списка релиза',process.argv.length-2);
