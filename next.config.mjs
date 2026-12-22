/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.STATIC_EXPORT ? { output: 'export', images: { unoptimized: true } } : {
    async redirects() {
      return [{ source: '/audit', destination: '/', permanent: false }];
    },
    async rewrites() {
      return {
        beforeFiles: [{ source: '/', destination: '/rkv-home.html' }],
        afterFiles: [],
        fallback: []
      };
    }
  })
};
export default nextConfig;
