import { readFileSync } from 'node:fs';

const css = ['src/docs.css', 'src/theme-light.css', 'src/home.css'].map((f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8')).join('\n');

function block(selector) {
  const head = '\n' + selector + ' {';
  const at = ('\n' + css).indexOf(head);
  if (at < 0) throw new Error('missing block ' + selector);
  const body = css.slice(at, css.indexOf('}', at));
  return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}

const dark = block(':root,\n:root[data-theme]');
const themes = { dark, light: { ...dark, ...block(':root[data-theme="light"]') }, home: { ...dark, ...block('.ts-land') } };
themes.homeLight = { ...themes.light, ...block('.ts-land'), ...block(':root[data-theme="light"] .ts-land') };

function resolve(vars, value) {
  for (let i = 0; i < 10 && value.startsWith('var('); i++) value = vars[value.slice(4, -1)];
  if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error('not a plain color: ' + value);
  return value;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const text = 4.5;
const line = 3;
const pairs = {
  dark: [
    ['--ts-text', '--ts-base', text], ['--sl-color-text', '--ts-base', text], ['--ts-muted', '--ts-base', text], ['--ts-muted', '--ts-elevated', text],
    ['--sl-color-gray-2', '--ts-base', text], ['--sl-color-gray-4', '--ts-base', text], ['--ts-accent', '--ts-base', text], ['--ts-accent', '--ts-elevated', text],
    ['--ts-accent', '--sl-color-accent-low', text], ['--ts-on-brand', '--ts-brand', text], ['--sl-color-text-invert', '--sl-color-bg-accent', text],
    ['--ts-text', '--sl-color-bg-nav', text], ['--sl-color-gray-2', '--sl-color-bg-sidebar', text],
    ['--ts-control-line', '--ts-base', line], ['--ts-control-line', '--ts-elevated', line],
    ['--ts-down', '--ts-base', text], ['--ts-down', '--ts-elevated', text],
  ],
  light: [
    ['--ts-text', '--ts-base', text], ['--sl-color-text', '--ts-base', text], ['--sl-color-text', '--ts-elevated', text], ['--ts-muted', '--ts-base', text],
    ['--ts-muted', '--ts-elevated', text], ['--sl-color-gray-2', '--sl-color-bg-sidebar', text], ['--sl-color-gray-4', '--ts-elevated', text],
    ['--ts-accent', '--ts-base', text], ['--ts-accent', '--ts-elevated', text], ['--ts-accent', '--sl-color-accent-low', text], ['--ts-accent', '--sl-color-bg-sidebar', text],
    ['--ts-on-brand', '--ts-brand', text], ['--sl-color-text-invert', '--sl-color-bg-accent', text],
    ['--ts-control-line', '--ts-base', line], ['--ts-control-line', '--ts-elevated', line], ['--ts-control-line', '--sl-color-bg-sidebar', line],
    ['--ts-down', '--ts-base', text], ['--ts-down', '--ts-elevated', text],
  ],
  home: [
    ['--hero-text', '--hero-bg', text], ['--hero-muted', '--hero-bg', text], ['--hero-brand', '--hero-bg', text], ['--ts-on-brand', '--hero-brand', text],
    ['--hero-text', '--hero-raised', text], ['--hero-muted', '--hero-raised', text], ['--hero-line', '--hero-bg', line],
    ['--hero-brand-text', '--hero-raised', text], ['--down-text', '--hero-raised', text], ['--hero-brand-text', '--hero-bg', text],
  ],
  homeLight: [
    ['--hero-text', '--hero-bg', text], ['--hero-muted', '--hero-bg', text], ['--hero-brand-text', '--hero-bg', text], ['--ts-on-brand', '--hero-brand', text],
    ['--hero-text', '--hero-raised', text], ['--hero-muted', '--hero-raised', text], ['--hero-brand-text', '--hero-raised', text],
    ['--down-text', '--hero-raised', text], ['--hero-line', '--hero-bg', line], ['--hero-line', '--hero-raised', line],
  ],
};

let failed = 0;
for (const [name, list] of Object.entries(pairs)) {
  for (const [fg, bg, need] of list) {
    const value = ratio(resolve(themes[name], themes[name][fg]), resolve(themes[name], themes[name][bg]));
    const ok = value >= need;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(9)} ${fg} on ${bg}: ${value.toFixed(2)} (needs ${need})`);
  }
}

const light = themes.light;
if (resolve(light, light['--ts-brand']).toLowerCase() !== '#0edb7b') { failed++; console.log('FAIL the brand green must stay #0edb7b'); }
if (resolve(light, light['--sl-color-text-accent']).toLowerCase() === '#0edb7b') { failed++; console.log('FAIL light text accent must not be the brand green'); }
if (failed) { console.log(`${failed} pair(s) below the limit`); process.exit(1); }
console.log('every pair passes');
