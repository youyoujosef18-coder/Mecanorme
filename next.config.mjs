/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  // The live pages are the prebuilt v32 files in public/. The rewrite of "/" must
  // run before the app router, otherwise src/app/page.tsx answers first.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/index.html' },
        { source: '/realisations', destination: '/realisations.html' },
        { source: '/osmose-inverse', destination: '/osmose-inverse.html' },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/:dir(video|projets)/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ];
  },
};

export default nextConfig;
