import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image Docker : sortie autonome (server.js + dépendances tracées). Activée seulement
  // par le Dockerfile, pour ne rien changer au build Vercel ni au build local Windows.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  // Développement : autorise l'ouverture du site depuis un autre appareil du réseau local
  // (téléphone, autre PC) via l'IP de la machine, ex. http://192.168.30.16:3000.
  // Sans effet en production.
  allowedDevOrigins: ["192.168.30.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // Photos produits envoyées par le back-office (Cloudinary).
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  experimental: {
    // Envoi des photos produits par le back-office (8 Mo par photo, vérifié dans l'action).
    serverActions: { bodySizeLimit: "10mb" },
  },
};

export default nextConfig;
