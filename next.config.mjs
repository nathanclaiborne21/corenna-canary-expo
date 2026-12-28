/** @type {import('next').NextConfig} */
const nextConfig = {
  // Corenna's one change to v0's own config: a phone app has no server, so
  // Next.js writes a static site to out/.
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
