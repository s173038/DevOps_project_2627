// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'DevOps Project 2026 -2027',
  tagline: 'Documentatie van mijn self-hosted server',
  url: process.env.SITE_URL || 'http://localhost:3000',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'nl', locales: ['nl'] },
  markdown: { format: 'detect', mermaid: true },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    ['classic', /** @type {import('@docusaurus/preset-classic').Options} */ ({
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
      blog: false,
      theme: { customCss: './src/css/custom.css' },
    })],
  ],
  themeConfig: /** @type {import('@docusaurus/preset-classic').ThemeConfig} */ ({
    navbar: { title: 'DevOps Project 2026 -2027' },
  }),
};
module.exports = config;
