import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Back-office", template: "%s · Back-office TCHAKAN" },
  robots: { index: false, follow: false },
};

/** Le back-office n'a pas l'habillage du site (navbar, panier…) : voir (espace)/layout.tsx. */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
