"use client";

import { motion } from "framer-motion";

export default function BrutalSection({
  children,
  className = "",
  id,
  pad = "py-24 sm:py-32",
  inverse = false,
}) {
  return (
    <section
      id={id}
      className={`relative brutal-section ${pad} ${
        inverse ? "bg-black text-white" : "bg-[#0a0a0a] text-[#eaeaea]"
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {children}
      </motion.div>
    </section>
  );
}
