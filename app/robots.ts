import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const noIndex = process.env.NEXT_PUBLIC_NO_INDEX === 'true';
  
  if (noIndex) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://kinggenministries.org/sitemap.xml',
  };
}
