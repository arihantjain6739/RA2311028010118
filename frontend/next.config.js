/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Transpile the shared logger workspace package (TypeScript source)
  transpilePackages: ['@app/logger'],
};

module.exports = nextConfig;
