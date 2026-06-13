"use client";

import { motion } from "framer-motion";

export default function EventStream() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: ["0%", "100%"],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
          absolute
          h-[2px]
          bg-gradient-to-r
          from-cyan-500
          to-indigo-500
          "
          style={{
            width: "300px",
            top: `${i * 8}%`,
          }}
        />
      ))}
    </div>
  );
}