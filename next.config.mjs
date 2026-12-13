// Keep in step with SITE_INDEXABLE in src/lib/site.ts: while the site shows demo content it stays out of search engines.
const SITE_INDEXABLE = false;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  // Old URLs that have a new home since the rebuild from the design mock.
  async redirects() {
    return [
      { source: '/bouw/opbouw', destination: '/bouw/aanbouw-uitbouw', permanent: true },
      { source: '/bouw/stucwerk', destination: '/bouw/afbouw', permanent: true },
      { source: '/interieur/maatwerk-interieurbouw', destination: '/interieur/complete-interieurs', permanent: true },
      { source: '/interieur/interieur-op-maat', destination: '/interieur/complete-interieurs', permanent: true },
      { source: '/nieuwbouw/traject-samenstellen', destination: '/nieuwbouw', permanent: true },
      { source: '/diensten', destination: '/', permanent: true },
      { source: '/diensten/:path*', destination: '/', permanent: true },
    ];
  },
  async headers() {
    if (SITE_INDEXABLE) return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
