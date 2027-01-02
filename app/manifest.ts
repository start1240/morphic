import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VECTRON-AI',
    short_name: 'VECTRON-AI',
    description:
      'A fully open-source AI-powered answer engine with a generative UI.',
    start_url: '/',
    display: 'standalone',
    // Black, like the mark: the app launches without a white flash in the
    // dark theme.
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      // The mark as is, its circle with transparent margins, for where the
      // icon is shown whole.
      { src: '/icon.jpg', sizes: 'any', type: 'image/jpeg' },
      { src: '/icon.jpg', sizes: 'any', type: 'image/jpeg' },
      // Launchers cut an opaque icon to their own shape, which stands in for
      // the mark's circle: black to the edges, with only the eyes drawn.
      {
        src: '/icon.jpg',
        sizes: 'any',
        type: 'image/jpeg',
        purpose: 'maskable'
      },
      {
        src: '/icon.jpg',
        sizes: 'any',
        type: 'image/jpeg',
        purpose: 'maskable'
      }
    ]
  }
}
