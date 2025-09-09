/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Cloudflare Pages
  // output: 'export',
  trailingSlash: true,
  
  // Image optimization for static export
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
  },
  
  // Disable all experimental features for better compatibility
  experimental: {
    // Remove all experimental features
  },
  
  // Asset optimization
  assetPrefix: '',
  
  // Disable server-side features for static export
  typescript: {
    ignoreBuildErrors: true,
  },
  
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Disable server-side rendering features
  distDir: 'out',
}

module.exports = nextConfig;