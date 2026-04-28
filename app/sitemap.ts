import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://rokda.xochiii.com'
  
  const routes = [
    '',
    '/about',
    '/careers',
    '/docs',
    '/insights',
    '/manifesto',
    '/pricing',
    '/privacy',
    '/product',
    '/signin',
    '/terms',
    '/wishlist',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
