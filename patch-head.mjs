// Запуск из корня репозитория: node patch-head.mjs
// Вставляет теги иконок и og:image в <head> шаблона build.mjs (повторный запуск безопасен).
import fs from 'node:fs';
const file = 'build.mjs';
let src = fs.readFileSync(file, 'utf8');
const SITE = 'https://zoo-rus.ru';

const icons = `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">`;
const og = `<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Зоо-Месягутово: справочник по ветеринарии Месягутово и Дуванского района">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og-image.jpg">`;

let block = '';
if (!/apple-touch-icon/.test(src)) block += icons + '\n'; else console.log('Иконки уже есть в build.mjs, пропускаю.');
if (!/og:image/.test(src)) block += og + '\n'; else console.log('ВНИМАНИЕ: og:image уже есть в build.mjs. Проверьте вручную, чтобы он указывал на /og-image.jpg.');

if (!block) process.exit(0);
const i = src.indexOf('</head>');
if (i === -1) { console.error('Не нашёл </head> в build.mjs. Вставьте теги из ЧИТАЙ-МЕНЯ.md вручную.'); process.exit(1); }
fs.copyFileSync(file, file + '.bak');
src = src.slice(0, i) + block + src.slice(i);
fs.writeFileSync(file, src);
console.log('Готово. Резервная копия: build.mjs.bak');
