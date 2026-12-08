import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old Colombo-named pages
      { source: "/edexcel-tuition-colombo", destination: "/edexcel-london", permanent: true },
      { source: "/cambridge-tuition-colombo", destination: "/cambridge", permanent: true },
      // Old booking and class routes
      { source: "/book", destination: "/book-free-trial", permanent: true },
      { source: "/thank-you", destination: "/book-free-trial", permanent: true },
      { source: "/booked", destination: "/book-free-trial", permanent: true },
      { source: "/classes", destination: "/", permanent: true },
      { source: "/classes/:slug*", destination: "/", permanent: true },
      // Dropped study guide (online vs in-person)
      { source: "/resources/online-vs-in-person-tuition", destination: "/resources", permanent: true },
    ];
  },
};

export default nextConfig;
