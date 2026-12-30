import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import path from 'path';

const config: Config = {
  title: 'Frenglish',
  tagline: 'Set up once, Continuous Translations Forever',
  favicon: '/favicon.ico',

  url: 'https://docs.frenglish.ai',
  baseUrl: '/',

  organizationName: 'viv-cheung',
  projectName: 'frenglish-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Google picks its search result icon from these; it needs one of at least 48x48
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon/android-chrome-192x192.png' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'apple-touch-icon', href: '/favicon/apple-touch-icon.png' },
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'es', 'de', 'ja'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./i18n/en/docusaurus-plugin-content-docs/current/sidebars.ts'),
          path: 'i18n/en/docusaurus-plugin-content-docs/current',
          editLocalizedFiles: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: '/assets/logo_no_bg.png',
    navbar: {
      title: 'Frenglish',
      logo: {
        alt: 'Frenglish',
        src: '/assets/logo_no_bg.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/viv-cheung/frenglish-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Tutorial',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/viv-cheung/frenglish-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Frenglish. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,

  plugins: [
    path.resolve(__dirname, 'custom-webpack-plugin'),
    path.resolve(__dirname, 'redirect-plugin'),
  ],
};

export default config;
