/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Cover artwork is procedural; no remote image hosts to allowlist yet.
  // When real artwork is introduced, add remotePatterns here per
  // https://nextjs.org/docs/app/api-reference/components/image#remotepatterns
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
