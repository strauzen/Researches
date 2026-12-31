// Builds ../index.html, one self-contained file: template + data + fonts. Run: node build.mjs
import {readFileSync as rd, writeFileSync} from 'node:fs';
import assert from 'node:assert';
const at = p => new URL(p, import.meta.url), data = rd(at('data.js'), 'utf8');
const {U, raw, Zraw, N, S, B, C} = new Function(data + ';return{U,raw,Zraw,N,S,B,C}')();

// data checks: the page itself checks the scoring rules when it loads
const short = raw.map(a => a[1]);
assert.equal(new Set(short).size, short.length, 'duplicate short name');
for (const a of raw) {
  assert(['WA', 'W', 'A'].includes(a[2]), `${a[0]}: role`);
  assert(!a[8] || U[a[9]], `${a[0]}: sales figure without a source`);
  assert(Zraw.some(z => z[3].includes(a[1])), `${a[0]}: no series`);
}
for (const z of Zraw) {
  assert(!z[4] || U[z[5]], `${z[0]}: sales figure without a source`);
  for (const n of z[3]) assert(short.includes(n), `${z[0]}: unknown author ${n}`);
}
for (const [t, p] of Object.entries(B)) {
  assert(Zraw.some(z => z[0] === t), `Bedetheque link for unknown series ${t}`);
  assert(/^\d+-BD-[\w-]+$/.test(p), `${t}: odd Bedetheque page name`);
}
const isbn = s => { // check digit, so a typo can't show another book's cover
  const n = [...s].map(c => c === 'X' ? 10 : +c);
  return n.length === 10 ? n.reduce((t, x, i) => t + x * (10 - i), 0) % 11 === 0 : n.length === 13 && n.reduce((t, x, i) => t + x * (i % 2 ? 3 : 1), 0) % 10 === 0;
};
for (const [t, k] of Object.entries(C)) {
  assert([...Zraw, ...N].some(z => z[0] === t), `cover for unknown series ${t}`);
  assert(/^OL\d+M$/.test(k) || isbn(k), `${t}: bad edition id or ISBN ${k}`);
}

const font = (family, file, weight, range) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${rd(at('../../assets/fonts/' + file)).toString('base64')}) format("woff2");unicode-range:${range}}`;
const LATIN = 'U+0-FF,U+131,U+152-153,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2212', EXT = 'U+100-130,U+132-151,U+154-24F';
const fonts = [
  font('Lilita One', 'lilita-one-latin-400-normal.woff2', 400, LATIN),
  font('Nunito Sans', 'nunito-sans-latin-wght-normal.woff2', '200 1000', LATIN),
  font('Nunito Sans', 'nunito-sans-latin-ext-wght-normal.woff2', '200 1000', EXT),
].join('\n');

// plain list for readers and crawlers without JavaScript
const role = {WA: 'writer-artist', W: 'writer', A: 'artist'}, dec = y => y < 1900 ? '1800s' : Math.floor(y / 10) * 10 + 's';
const by = Object.groupBy([...raw].sort((a, b) => a[4] - b[4]), a => dec(a[4]));
const list = Object.entries(by).map(([d, l]) => `<h2>${d}</h2><ul>${l.map(a => `<li>${a[0]}, ${role[a[2]]}: ${a[5]}${a[14] ? ' (unverified)' : ''}</li>`).join('')}</ul>`).join('');

const put = (s, mark, text) => { assert.equal(s.split(mark).length, 2, mark); return s.replace(mark, () => text); };
let html = rd(at('template.html'), 'utf8');
html = put(html, '/*FONTS*/', fonts);
html = put(html, '<!--LIST-->', list);
html = put(html, '/*DATA*/', data);
writeFileSync(at('../index.html'), html);
console.log(`${raw.length} authors, ${Zraw.length} series, ${N.length} provisional works, ${Object.keys(B).length} Bedetheque links, ${Object.keys(C).length} covers, ${Math.round(html.length / 1024)} KB`);
