import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Développement : autorise l'ouverture du site depuis un autre appareil du réseau local
  // (téléphone, autre PC) via l'IP de la machine, ex. http://192.168.30.16:3000.
  // Sans effet en production.
  allowedDevOrigins: ["192.168.30.*"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
