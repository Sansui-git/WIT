/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Old addresses that should land on the right new page. They are
  // from the older seniorsafetysolutions.ca site, for the day that address is
  // forwarded here.
  async redirects() {
    return [
      ["/wit-page163166-3492", "/walk-in-bathtubs"],
      ["/walk-in-tubs", "/walk-in-bathtubs"],
      ["/thank-you", "/request-a-consultation"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
