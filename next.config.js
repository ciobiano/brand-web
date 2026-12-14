/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{
      source: "/flyer/flyer-carousel.md",
      headers: [
        { key: "Content-Disposition", value: 'attachment; filename="flyer-carousel.md"' },
        { key: "Content-Type", value: "text/markdown; charset=utf-8" },
      ],
    }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
      },
      {
        protocol: "https",
        hostname: "tailwindui.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
}

module.exports = nextConfig
