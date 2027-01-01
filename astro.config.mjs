import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readdirSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sidebar, starlightSidebar } from './src/sidebar.mjs';
import { locales } from './src/locales.mjs';

function verifySidebar() {
  const docsRoot = fileURLToPath(new URL('./src/content/docs/', import.meta.url));
  const flatten = (items) => items.flatMap((item) => [item, ...(item.slug || item.autogenerate ? [] : flatten(item.items ?? []))]);
  const entries = flatten(sidebar.flatMap(({ items }) => items));
  const headerSlugs = new Set(entries.flatMap((item) => item.slug ? [item.slug] : []));
  const indexedDirectories = entries.flatMap((item) =>
    item.items?.flatMap((child) => child.autogenerate ? [child.autogenerate.directory] : []) ?? [],
  );
  const ignored = new Set(['index', '404', ...Object.keys(locales).filter((name) => name !== 'root')]);
  const missing = readdirSync(docsRoot, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name))
    .map((entry) => relative(docsRoot, `${entry.parentPath}/${entry.name}`)
      .replaceAll('\\', '/').replace(/\.mdx?$/, '').replace(/\/index$/, ''))
    .filter((slug) => !ignored.has(slug.split('/')[0]))
    .filter((slug) => !headerSlugs.has(slug) && !indexedDirectories.some((directory) => slug.startsWith(directory + '/')));
  if (missing.length) {
    throw new Error(`Add these Persian guides to the documentation sidebar: ${missing.join(', ')}`);
  }
}

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  vite: { build: { chunkSizeWarningLimit: 700 } },
  integrations: [
    { name: 'tunnelsaz-documentation-navigation', hooks: { 'astro:build:start': verifySidebar } },
    starlight({
      title: { fa: 'تانل‌ساز', en: 'TunnelSaz', 'zh-CN': 'TunnelSaz', ru: 'TunnelSaz', tr: 'TunnelSaz', es: 'TunnelSaz', ar: 'TunnelSaz' },
      favicon: '/brand/tunnelsaz-logo.svg',
      locales,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/azavaxhuman/TunnelSaz' },
        { icon: 'telegram', label: 'Telegram @TunnelSaz', href: 'https://t.me/TunnelSaz' },
      ],
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        LanguageSelect: './src/components/LangMenu.astro',
        ThemeSelect: './src/components/ThemeMenu.astro',
        Pagination: './src/components/Pagination.astro',
        PageTitle: './src/components/PageTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        SocialIcons: './src/components/SocialLinks.astro',
      },
      customCss: ['./src/docs.css', './src/theme-light.css', './src/sidebar.css', './src/motion.css'],
      sidebar: starlightSidebar,
    }),
  ],
});
