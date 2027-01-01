# Third-party code and data

Everything below is shipped inside the built site (`dist/`). Tools that only build it and never reach the reader are not listed.

| Name | Version | License | Where it is used |
| --- | --- | --- | --- |
| Astro | 7.4.13 | MIT | Site generator; its client runtime is in every page |
| Starlight (`@astrojs/starlight`) | 0.43.2 | MIT | Documentation theme, search and components |
| Lucide (`lucide-static`) | 1.59.0 | ISC (parts from Feather, MIT) | Icons of the documentation sidebar, read as SVG text at build time; no script ships to the browser |
| three.js (`three`) | 0.186.1 | MIT | The globe on the Persian home page, loaded as its own chunk after the page opens |
| topojson-client | 3.1.0 | ISC | Turns the world map into land outlines for the globe |
| Lenis (`lenis`) | 1.3.30 | MIT | Smooth scrolling on the home and features pages (`src/land/scroll.ts`) |
| world-atlas (`countries-110m.json`) | 2.0.2 | ISC | World map for the globe; its geometry comes from Natural Earth, which is in the public domain |
| Vazir font | as in `public/fonts` | OFL-1.1 | Persian text; license text in `public/fonts/OFL-Vazir.txt` |
| Inter font | as in `public/fonts` | OFL-1.1 | Text on the English, Russian, Turkish and Spanish pages (latin, latin-ext and cyrillic slices of Fontsource `@fontsource-variable/inter` 5.3.0, unmodified); license text in `public/fonts/OFL-Inter.txt` |

The globe code in `src/globe/` is TunnelSaz's own code, drawn as a demo scene with no panel data.
