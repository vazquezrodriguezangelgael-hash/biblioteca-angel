import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        pathname: "/b/**",
      },
    ],
  },
  // Permite que dispositivos en la red local accedan al servidor de desarrollo
  // con HMR completo. Sin esto, Next.js bloquea las conexiones cross-origin al
  // WebSocket de webpack-hmr, lo que puede causar overlays de "conexión perdida"
  // que bloquean interacciones en dispositivos reales.
  allowedDevOrigins: ["192.168.0.21", "192.168.0.21"],
};

export default nextConfig;
