// @ts-check

const config = {
  title: 'Belajar Python',
  tagline: 'Dokumentasi modul Python by Sandy',

  url: 'https://ihksanghazi.github.io',
  baseUrl: '/belajar_python/',

  organizationName: 'ihksanghazi',
  projectName: 'belajar_python',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig: ({
    navbar: {
      title: 'Belajar Python',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Dokumentasi',
        },
        {
          href: 'https://github.com/ihksanghazi/belajar_python',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Repo',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/ihksanghazi/belajar_python',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Sandy`,
    },
  }),
};

module.exports = config;
