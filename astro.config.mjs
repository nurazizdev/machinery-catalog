// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with your production domain before deploying (needed for sitemap + canonical/OG URLs)
  site: 'https://radians-catalog.example.com',

  // Static output — deploys as-is to Vercel or Netlify with no adapter required.
  output: 'static',

  i18n: {
    defaultLocale: 'uz',
    locales: ['uz', 'ru'],
    routing: {
      prefixDefaultLocale: false, // uz lives at "/", ru lives at "/ru/"
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'uz',
        locales: {
          uz: 'uz-UZ',
          ru: 'ru-RU',
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
