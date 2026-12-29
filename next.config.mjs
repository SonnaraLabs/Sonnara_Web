/** @type {import('next').NextConfig} */
// Served from the root of sonnaralabs.com. Set BASE_PATH only when hosting in a subfolder.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
