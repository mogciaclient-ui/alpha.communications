import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/recruit/new-graduate", destination: "/recruit/interviews", permanent: true },
      { source: "/recruit/mid-career", destination: "/recruit/interviews", permanent: true },
      { source: "/services/business-phone", destination: "/service/detail/business-phone", permanent: true },
      { source: "/services/multifunction-printer", destination: "/service/detail/multifunction-printer", permanent: true },
      { source: "/services/oa-equipment", destination: "/service/detail/oa-equipment", permanent: true },
      { source: "/services/network", destination: "/service/detail/network", permanent: true },
      { source: "/services/security", destination: "/service/detail/network-security", permanent: true },
      { source: "/services/security-camera", destination: "/service/detail/security-camera", permanent: true },
      { source: "/service/after-sales", destination: "/service/detail/after-sales", permanent: true },
      { source: "/service/oasys", destination: "/service/axcel", permanent: true },
    ];
  },
};

export default nextConfig;
