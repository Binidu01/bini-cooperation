import React from 'react'
import './globals.css'

const SITE_URL = 'https://binicooperations.dpdns.org'
const TITLE = 'Bini Cooperations'
const DESCRIPTION =
  'Bini Cooperations designs and builds custom software, web applications, business systems, and digital products around real operational needs.'
const KEYWORDS = [
  'Bini Cooperations',
  'Bini Cooperation',
  'Bini',
  'custom software',
  'software development',
  'web applications',
  'business systems',
  'digital products',
  'custom software development',
  'enterprise software',
  'web app development',
  'business software',
  'operational systems',
  'software consultancy',
  'software agency',
  'product engineering',
  'full-stack development',
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Tailwind CSS',
  'Rust',
  'cloud applications',
  'web development',
  'application development',
  'Binidu Ranasinghe',
]
const OG_IMAGE = `${SITE_URL}/og-image.png`

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  name: 'Bini Cooperations',
  alternateName: 'Bini',
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: 'en',
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}#organization`,
  name: 'Bini Cooperations',
  alternateName: 'Bini Cooperation',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description: DESCRIPTION,
  email: 'binicooperations@gmail.com',
  sameAs: [
    'https://www.linkedin.com/company/bini-cooperation/',
    'https://github.com/Binidu01',
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [websiteJsonLd, orgJsonLd],
}

const themeScript = `
  (function() {
    try {
      var theme = localStorage.getItem('bini-theme');
      var isDark = false;

      if (theme === 'dark') {
        isDark = true;
      } else if (theme === 'light') {
        isDark = false;
      } else {
        // Default to system
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      if (isDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
        document.documentElement.style.backgroundColor = '#000000';
        if (document.body) {
          document.body.style.backgroundColor = '#000000';
        }
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
        document.documentElement.style.backgroundColor = '#ffffff';
        if (document.body) {
          document.body.style.backgroundColor = '#ffffff';
        }
      }
    } catch (e) {}
  })();
`

export const head = {
  title: TITLE,

  meta: [
    // Core
    { name: 'description', content: DESCRIPTION },
    { name: 'keywords', content: KEYWORDS.join(', ') },
    { name: 'author', content: 'Bini Cooperations' },
    { name: 'theme-color', content: '#000000' },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },

    // Open Graph
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Bini Cooperations' },
    { property: 'og:url', content: SITE_URL },
    { property: 'og:title', content: TITLE },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: OG_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Bini Cooperations' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: TITLE },
    { name: 'twitter:description', content: DESCRIPTION },
    { name: 'twitter:creator', content: '@binidu01' },
    { name: 'twitter:image', content: OG_IMAGE },
    { name: 'twitter:image:alt', content: 'Bini Cooperations' },
  ],

  link: [
    { rel: 'canonical', href: SITE_URL },
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],

  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd),
    },
    {
      innerHTML: themeScript,
    },
  ],
}

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode
  modal?: React.ReactNode
}) {
  return (
    <React.Fragment>
      {children}
      {modal}
    </React.Fragment>
  )
}