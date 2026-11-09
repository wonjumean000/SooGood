/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for the multi-stage Docker image used by Render.
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
};
export default nextConfig;
