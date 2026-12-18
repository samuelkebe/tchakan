"use client";

import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/context/CartContext";
import { IdentityRotationProvider } from "@/context/IdentityRotation";
import { CatalogProvider, type CatalogValue } from "@/context/CatalogContext";

export function Providers({ catalog, children }: { catalog: CatalogValue; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CatalogProvider value={catalog}>
        <CartProvider>
          <IdentityRotationProvider>{children}</IdentityRotationProvider>
        </CartProvider>
      </CatalogProvider>
    </MotionConfig>
  );
}
