/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.STATIC_EXPORT ? { output: 'export', images: { unoptimized: true } } : {
    async headers() {
      return [{ source: '/connect', headers: [{ key: 'Cache-Control', value: 'no-store' }, { key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'X-Robots-Tag', value: 'noindex' }] }, { source: '/ugc/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] }];
    },
    async redirects() {
      return [{ source: '/audit', destination: '/', permanent: false }];
    },
    async rewrites() {
      return {
        beforeFiles: [{ source: '/', destination: '/rkv-home.html' }, { source: '/connect', destination: '/connect.html' }, { source: '/privacy', destination: '/privacy.html' }, { source: '/terms', destination: '/terms.html' }],
        afterFiles: [],
        fallback: []
      };
    }
  })
};
export default nextConfig;
