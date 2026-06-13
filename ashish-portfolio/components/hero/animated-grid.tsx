"use client";

import { motion } from "framer-motion";

export default function AnimatedGrid() {
  return (
    <motion.div
      animate={{
        backgroundPosition: [
          "0px 0px",
          "100px 100px",
        ],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
      absolute
      inset-0
      opacity-10
      "
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
      }}
    />
  );
}