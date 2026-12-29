import React from 'react'
import './globals.css'

const SITE_URL = 'https://binicooperations.dpdns.org'
const SITE_NAME = 'Bini Cooperation'
const TITLE = 'Bini Cooperation'
const DESCRIPTION =
  'Bini Cooperation is a software company that also consults and markets. We plan your strategy, build your digital tools and run your campaigns.'
const KEYWORDS = [
  'Bini Cooperation',
  'software company Sri Lanka',
  'software development',
  'web development',
  'web applications',
  'business software',
  'business automation',
  'digital transformation',
  'business consulting',
  'social media marketing',
  'digital marketing',
  'marketing campaigns',
  'Binidu Ranasinghe',
]
const OG_IMAGE = `${SITE_URL}/og-image.png`

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: 'en',
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description: DESCRIPTION,
  email: 'binicooperations@gmail.com',
  telephone: '+94787296686',
  knowsAbout: [
    'Software Engineering',
    'Web Development',
    'Digital Transformation',
    'Business Consulting',
    'Social Media Marketing',
    'Marketing Strategy',
  ],
  sameAs: [
    'https://www.linkedin.com/company/bini-cooperation/',
    'https://github.com/Binidu01',
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [websiteJsonLd, orgJsonLd],
}

export const head = {
  title: TITLE,

  meta: [
    // Core
    { name: 'description', content: DESCRIPTION },
    { name: 'keywords', content: KEYWORDS.join(', ') },
    { name: 'author', content: SITE_NAME },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },

    // Open Graph
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:url', content: SITE_URL },
    { property: 'og:title', content: TITLE },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: OG_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: TITLE },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: TITLE },
    { name: 'twitter:description', content: DESCRIPTION },
    { name: 'twitter:creator', content: '@binidu01' },
    { name: 'twitter:image', content: OG_IMAGE },
    { name: 'twitter:image:alt', content: TITLE },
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