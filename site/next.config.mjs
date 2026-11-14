/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // 記事(.md)は実行時に fs で読むため、サーバーレス関数に同梱する
    outputFileTracingIncludes: {
      '/articles': ['./content/articles/**/*'],
      '/articles/[slug]': ['./content/articles/**/*'],
    },
  },
};

export default nextConfig;
