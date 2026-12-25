import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Anciennes adresses des offres : redirection définitive vers les nouvelles,
  // pour que Google transfère leur référencement (et que les vieux liens marchent).
  async redirects() {
    return [
      { source: "/notre-expertise/site-vitrine", destination: "/creation-site-vitrine", permanent: true },
      { source: "/notre-expertise/site-ecommerce", destination: "/creation-site-e-commerce", permanent: true },
      { source: "/notre-expertise/seo", destination: "/referencement-naturel", permanent: true },
      // /notre-expertise, et les anciennes pages web-design et developpement-web
      { source: "/notre-expertise/:path*", destination: "/offres", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
