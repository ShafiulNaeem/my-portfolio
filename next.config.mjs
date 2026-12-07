/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: every page is pre-rendered to plain HTML in /out (best for SEO + Netlify)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
