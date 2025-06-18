/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        pathname: '/api/portraits/**',
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'unbounce.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lokalise.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 's3-alpha.figma.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dribbble.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'kinsta.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;