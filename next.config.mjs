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
  // one address per page: /, /realisations, /osmose-inverse
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/realisations.html', destination: '/realisations', permanent: true },
      { source: '/osmose-inverse.html', destination: '/osmose-inverse', permanent: true },
    ];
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
