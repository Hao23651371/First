import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Bing Images (các source chính từ database)
      {
        protocol: 'https',
        hostname: 'tse1.mm.bing.net',
      },
      {
        protocol: 'https',
        hostname: 'tse2.mm.bing.net',
      },
      {
        protocol: 'https',
        hostname: 'tse3.mm.bing.net',
      },
      {
        protocol: 'https',
        hostname: 'tse4.mm.bing.net',
      },
      // Fresco (Vietnam local fruits supplier)
      {
        protocol: 'https',
        hostname: 'fresco.vn',
      },
      // Thế Giới Di Động (Vietnam local supplier)
      {
        protocol: 'https',
        hostname: 'cdn.tgdd.vn',
      },
      // Cloudinary (integrated CDN)
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      // Stock photos fallback
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'fastly.picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
};

export default nextConfig;
