/** @type {import('next').NextConfig} */
const supabaseHosts = [
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_LEGACY_SUPABASE_URL,
]
  .filter(Boolean)
  .map((url) => new URL(url).hostname);

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        port: "",
        pathname: "/**",
      },
      ...supabaseHosts.map((hostname) => ({
        protocol: "https",
        hostname,
        port: "",
        pathname: "/**",
      })),
    ],
  },
};

module.exports = nextConfig;

// https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500
