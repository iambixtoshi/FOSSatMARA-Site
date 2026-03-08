import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'FOSSatMARA',
  tagline: 'Empowering innovation through open source. ',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'FOSSatMARA', // Usually your GitHub org/user name.
  projectName: 'FOSSatMARAsite', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          // Use require.resolve so the preset reliably finds and bundles
          // the custom CSS file during dev and production builds.
          customCss: require.resolve('./src/css/custom.css'),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
  colorMode: {
  defaultMode: 'light',
  disableSwitch: true,
  respectPrefersColorScheme: false,
},
navbar: {
  title: '',
  logo: {
    alt: 'MARA',
    // updated to use the FOSS logo in the header
    src: 'img/foss-logo.svg',
    // dark mode variant so the logo text/icons remain visible in dark theme
    srcDark: 'img/foss-logo-dark.svg',
  },
  items: [
  { to: '/about', label: 'About', position: 'right' },
  // Point the Blog navbar item to the project's Substack
  { href: 'https://substack.com/@fossatmara', label: 'Blog', position: 'right' },
    {
      href: 'https://github.com/fossatmara',
      label: 'GitHub',
      position: 'right',
    },
    { to: '/contact', label: 'Contact', position: 'right' },
    {
  to: '/contributing',
  label: 'Get Started',
  position: 'right',
  className: 'navbar__cta',
},
  ],
},
footer: {
  style: 'light',
  links: [
    {
      // no title on purpose
      items: [
        { label: 'Open Source Policy', to: '/open-source-policy' },
        { label: 'Terms of Use', to: '/terms' },
        { label: 'Disclaimer', to: '/disclaimer' },
        { label: 'Trademark Policy', to: '/trademarks' },
        { label: 'Licenses', to: '/licenses' },
      ],
    },
  ],
  copyright: `Copyright © ${new Date().getFullYear()} MARA.`,
},
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
