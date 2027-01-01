import * as lucide from 'lucide-static';

const outline = (paths: string) =>
  `<svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const extra: Record<string, string> = {
  Github: outline(
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />',
  ),
};

/** `draw` lets the lines of the icon be drawn one after another (motion.css). */
export function iconSvg(name: string, className: string, size: number, draw = false): string {
  const svg = extra[name] ?? (lucide as Record<string, string>)[name] ?? lucide.FileText;
  if (!(name in extra) && !(name in lucide)) throw new Error(`No icon is called ${name}`);
  return (draw ? svg.replace(/<(path|line|rect|circle|polyline|polygon|ellipse) /g, '<$1 pathLength="1" ') : svg)
    .replace('<svg', '<svg aria-hidden="true" focusable="false"')
    .replace(/\swidth="24"/, ` width="${size}"`)
    .replace(/\sheight="24"/, ` height="${size}"`)
    .replace('class="lucide', `class="${className}${draw ? ' ts-draw' : ''} lucide`);
}
