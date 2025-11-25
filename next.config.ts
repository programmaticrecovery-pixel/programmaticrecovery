import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.licdn.com",
        port: "",
        pathname: "/dms/image/v2/**",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/img/about-img.png",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/img/review/2.jpg",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/About/img/about-img.png",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/About/img/hero2.jpg",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/img/process-line.png",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/img/review/3.jpg",
      },
      {
        protocol: "https",
        hostname: "www.louismaynardsecurities.com",
        port: "",
        pathname: "/img/review/1.jpg",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "",
        pathname: "/photos/844124/pexels-photo-844124.jpeg",
      }
    ],
  }
};

export default nextConfig;
