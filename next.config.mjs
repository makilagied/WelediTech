/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    // Branded 404 for unmatched URLs (app/global-not-found.tsx); needed because the
    // English and Swahili sites each have their own root layout.
    globalNotFound: true,
  },
}

export default nextConfig
