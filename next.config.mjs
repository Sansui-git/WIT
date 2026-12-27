/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Old addresses that should land on the right new page. The landing page
  // below is from the older seniorsafetysolutions.ca site, for the day that
  // address is forwarded here.
  async redirects() {
    return [
      {
        source: "/wit-page163166-3492",
        destination: "/walk-in-bathtubs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
