import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const hasCustomDomain = fs.existsSync('./public/CNAME');
const base = hasCustomDomain ? '/' : '/angeliquewages.com';
const target = (p) => (base === '/' ? p : `${base}${p}`);

export default defineConfig({
  site: hasCustomDomain ? 'https://angeliquewages.com' : 'https://fcatuhe.github.io',
  base,
  trailingSlash: 'always',
  output: 'static',
  redirects: {
    '/THE-LOVE-LABEL-1': target('/mini/'),
    '/LEGO': target('/lego/'),
    '/I-M-IN-CHARGE-1': target('/ioniq/'),
    '/MAKE-IT-EZ': target('/first-edition/make-it-ez/'),
    '/SONIC-3': target('/sonic/'),
    '/FREE-THE-LION': target('/free-the-lion/'),
    '/205-STORIES': target('/205/'),
    '/BORN-TO-RISE-1': target('/genesis/'),
    '/EVERYBODY-WINS': target('/mcdo-x-panini/'),
    '/ABOUT-2': target('/info/'),
    '/This-ad-makes-you-sleep': target('/zomnia/'),
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/first-edition/'),
    }),
  ],
});
