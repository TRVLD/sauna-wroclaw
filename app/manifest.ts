import type { MetadataRoute } from 'next'

// Wymagane przy output: 'export', aby manifest został wygenerowany statycznie.
export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sauny Wrocław — przewodnik po saunariach i ceremoniach',
    short_name: 'Sauny Wrocław',
    description:
      'Znajdź i porównaj saunaria we Wrocławiu, sprawdź jakie mają sauny i zobacz na żywo, kiedy odbywają się ceremonie zapachowe i seanse.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f7f1ea',
    theme_color: '#9c5a36',
    lang: 'pl',
    categories: ['lifestyle', 'health', 'travel'],
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
