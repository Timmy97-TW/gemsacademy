// The first page of the 2026 Frontiers paper as a picture for /research/: run in a folder holding p1.png (the PDF's
// first page, 2121x3000) and boxes.json (word boxes from pdftotext -bbox-layout). Author names in the byline, the
// citation and the copyright line are covered (the corresponding author stays); the affiliation is marked.
import sharp from 'sharp';
import fs from 'node:fs';
const { k, red, hl } = JSON.parse(fs.readFileSync('boxes.json'));
const W = 2121, cropH = Math.round(690 * k);
const r = b => b.map(v => v * k);
const bars = red.map(b => { const [x0, y0, x1, y1] = r(b); return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="${(y1 - y0) / 2.6}" fill="#cfd6d7"/>`; }).join('');
const [hx0, hy0, hx1, hy1] = r(hl);
const over = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="3000">${bars}</svg>`;
const mark = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="3000"><rect x="${hx0}" y="${hy0}" width="${hx1 - hx0}" height="${hy1 - hy0}" rx="6" fill="#8fe0e4"/></svg>`;
const whole = await sharp('p1.png').flatten({ background: '#fff' })
  .composite([{ input: Buffer.from(mark), blend: 'multiply' }, { input: Buffer.from(over) }]).png().toBuffer();
await sharp(whole).extract({ left: 0, top: Math.round(30 * k), width: W, height: cropH - Math.round(30 * k) }).png().toFile('paper-first-page.png');
await sharp('paper-first-page.png').resize(1100).png().toFile('check.png');
