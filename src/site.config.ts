import type { Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const profile = {
  name: 'Xilang Chen',
  nickname: 'Simon',
  university: 'Shanghai Jiao Tong University',
  universityUrl: 'https://en.sjtu.edu.cn/',
  major: 'Software Engineering',
  email: 's33long33@gmail.com',
  github: 'https://github.com/S1mon-Chen'
}

// Personal site configuration adapted from Astro Theme Pure.
export const theme = {
  title: profile.name,
  author: profile.name,
  description: `${profile.name} (${profile.nickname}) studies ${profile.major} at ${profile.university}. Explore projects in computer vision, distributed systems, and programming languages.`,
  favicon: '/favicon.svg',
  locale: { lang: 'en-US', attrs: 'en_US', dateLocale: 'en-US' },
  logo: { src: '/src/assets/signature.png', alt: profile.nickname },
  titleDelimiter: '·',
  prerender: true,
  header: {
    menu: [
      { title: 'Home', link: '/' },
      { title: 'Projects', link: '/projects/' },
      { title: 'Coursework', link: '/coursework/' },
      { title: 'CV', link: '/cv/' }
    ]
  },
  footer: {
    year: `© ${new Date().getFullYear()}`,
    credits: true,
    social: [
      { icon: 'github', label: 'GitHub', href: profile.github },
      { icon: 'email', label: 'Email', href: `mailto:${profile.email}` }
    ]
  },
  content: {
    externalLinks: { content: ' ↗', properties: { 'aria-hidden': 'true' } },
    share: []
  }
} satisfies ThemeUserConfig

export const integ = {
  pagefind: true,
  typography: { class: 'prose text-base', blockquoteStyle: 'normal', inlineCodeBlockStyle: 'modern' },
  mediumZoom: { enable: false },
  waline: { enable: false },
  quote: { server: '', target: '' },
  links: { logbook: [], applyTip: [] }
} satisfies IntegrationUserConfig

export default { ...theme, integ } satisfies Config
