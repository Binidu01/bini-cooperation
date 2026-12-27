import React from 'react'
import './globals.css'

const SITE_URL = 'https://binicooperations.dpdns.org'
const TITLE = 'Bini Cooperation'
const DESCRIPTION =
  'Bini Cooperation is a business consulting company. We plan your marketing, run your campaigns and build the digital tools to help you grow.'
const KEYWORDS = [
  'Bini Cooperation',
  'business consulting',
  'business consultancy',
  'marketing strategy',
  'social media marketing',
  'marketing campaigns',
  'digital marketing',
  'digital solutions',
  'business growth',
  'marketing agency',
  'consulting company Sri Lanka',
  'marketing Sri Lanka',
  'Binidu Ranasinghe',
]
const OG_IMAGE = `${SITE_URL}/og-image.png`

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  name: TITLE,
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: 'en',
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}#organization`,
  name: TITLE,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description: DESCRIPTION,
  email: 'binicooperations@gmail.com',
  telephone: '+94787296686',
  knowsAbout: [
    'Business Consulting',
    'Marketing Strategy',
    'Social Media Marketing',
    'Marketing Campaigns',
    'Digital Solutions',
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
    { name: 'author', content: TITLE },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },

    // Open Graph
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: TITLE },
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