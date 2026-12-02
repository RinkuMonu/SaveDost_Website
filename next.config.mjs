/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "*.googleusercontent.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/instant-loan/:product(home-loan|personal-loan|car-loan|business-loan|construction-equipment-loan)",
        destination: "/loan/:product",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
