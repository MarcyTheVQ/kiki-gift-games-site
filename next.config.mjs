/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/kiki-gift-games-site",
  assetPrefix: "/kiki-gift-games-site/",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
