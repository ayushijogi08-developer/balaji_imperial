"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Architectural Screen Wipe Curtain */}
      <motion.div
        className="fixed inset-0 z-[60] pointer-events-none bg-[#050B14]"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
        style={{ originY: 0 }}
      >
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8924A] shadow-[0_0_12px_rgba(184,146,74,0.6)]" />
      </motion.div>

      {/* Page Content Animation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
