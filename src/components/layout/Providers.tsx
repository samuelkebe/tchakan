"use client";

import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/context/CartContext";
import { IdentityRotationProvider } from "@/context/IdentityRotation";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <IdentityRotationProvider>{children}</IdentityRotationProvider>
      </CartProvider>
    </MotionConfig>
  );
}
