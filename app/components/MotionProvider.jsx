"use client";

import { MotionConfig } from "framer-motion";

export default function MotionProvider({ children }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 110, damping: 20, mass: 0.7 }}
    >
      {children}
    </MotionConfig>
  );
}
