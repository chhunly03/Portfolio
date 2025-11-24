/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // ← ADD THIS LINE
  images: {
    unoptimized: true, // ← ADD THIS if you have image issues
  },
  // Your existing config...
}

module.exports = nextConfig