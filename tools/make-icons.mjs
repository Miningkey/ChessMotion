// Generates the evaluation icon set: round badge + round-stroked white glyph.
// Usage: node tools/make-icons.mjs icons
import { writeFileSync } from 'fs';
const S = 'stroke="#fff" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const excl = (x, s = 1) => `<g transform="translate(${x} 0)"><line x1="0" y1="27" x2="0" y2="57" ${S} stroke-width="${11 * s}"/><circle cx="0" cy="73" r="${6.5 * s}" fill="#fff"/></g>`;
const q = (x, s = 1) => `<g transform="translate(${x} 50) scale(${s}) translate(-50 -50)"><path d="M37 38C37 21 63 21 63 37C63 48 50 47 50 58" ${S} stroke-width="11"/><circle cx="50" cy="73" r="6.5" fill="#fff"/></g>`;
const star = (() => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 11.5 : 27, a = -Math.PI / 2 + i * Math.PI / 5; p.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(52 + r * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`; })();
const glyphs = {
  brilliant: excl(38, 0.95) + excl(62, 0.95),
  great: excl(50),
  best: star,
  excellent: `<polyline points="33,50 50,34 67,50" ${S} stroke-width="10"/><polyline points="33,68 50,52 67,68" ${S} stroke-width="10"/>`,
  good: `<polyline points="32,52 45,65 69,38" ${S} stroke-width="11"/>`,
  book: `<path d="M50 37C43 31 33 31 27 34V67C33 64 43 64 50 70ZM50 37C57 31 67 31 73 34V67C67 64 57 64 50 70Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><line x1="50" y1="38" x2="50" y2="68" stroke="currentColor" stroke-width="3"/>`,
  forced: `<line x1="29" y1="50" x2="67" y2="50" ${S} stroke-width="11"/><polyline points="53,35 68,50 53,65" ${S} stroke-width="11"/>`,
  inaccuracy: q(40, 0.95) + excl(64, 0.95),
  mistake: q(50),
  blunder: q(35, 0.8) + q(65, 0.8),
  miss: `<line x1="36" y1="36" x2="64" y2="64" ${S} stroke-width="11"/><line x1="64" y1="36" x2="36" y2="64" ${S} stroke-width="11"/>`,
};
const colors = { brilliant: '#26c2a3', great: '#749bbf', best: '#81b64c', excellent: '#81b64c', good: '#95b776', book: '#d5a47d', forced: '#81b64c', inaccuracy: '#f7c631', mistake: '#ffa459', blunder: '#fa412d', miss: '#ff7769' };
for (const [name, g] of Object.entries(glyphs)) {
  const c = colors[name];
  writeFileSync(`${process.argv[2]}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" color="${c}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<circle cx="50" cy="50" r="45" fill="${c}" stroke="#fff" stroke-width="5"/>
<circle cx="50" cy="50" r="41" fill="url(#g)"/>
${g}
</svg>
`);
}
