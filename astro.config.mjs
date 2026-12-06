// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import oldProjects from './scripts/redirects.json' with { type: 'json' };

// Eski Framer adresleri yeni adreslere yönlenir (Google'daki linkler kırılmasın diye).
const redirects = {
  '/video': '/produksiyon',
  '/design': '/tasarim',
  '/hakkımızda': '/hakkimizda',
  '/contact': '/iletisim',
  '/career': '/kariyer',
};
for (const [from, to] of Object.entries(oldProjects)) redirects[decodeURIComponent(from)] = to;

export default defineConfig({
  site: 'https://www.kaltfilm.com',
  trailingSlash: 'ignore',
  redirects,
  integrations: [sitemap({ filter: (page) => !page.includes('/deneme') && !Object.keys(redirects).some((r) => page.endsWith(encodeURI(r)) || page.endsWith(encodeURI(r) + '/')) })],
  image: { responsiveStyles: true },
});
