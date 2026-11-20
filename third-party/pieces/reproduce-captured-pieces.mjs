import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const pieces = new URL('./', import.meta.url);
const captured = new URL('captured/', pieces);
mkdirSync(captured, { recursive: true });
for (const type of ['P', 'N', 'B', 'R', 'Q', 'K']) {
  const original = readFileSync(new URL(`b${type}.svg`, pieces), 'utf8');
  const outlined = original.replace(/(<svg\b[^>]*>)([\s\S]*)(<\/svg>)/, (_, start, body, end) => {
    const outline = body.replace(/stroke-width="[^"]*"/g, 'stroke-width="4.5"')
      .replace(/stroke="#[^"]*"/g, 'stroke="#c9d6c7"')
      .replace(/fill="#[^"]*"/g, 'fill="#c9d6c7"');
    return `${start}<g fill="#c9d6c7" stroke="#c9d6c7" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${outline}</g>${body}${end}`;
  });
  if (outlined === original) throw Error(`Missing SVG body: b${type}`);
  writeFileSync(new URL(`b${type}.svg`, captured), outlined);
}
console.log('Captured pieces: six black SVG silhouettes with a light vector contour.');
