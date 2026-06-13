"use client";

import { motion } from "framer-motion";

const nodes = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  left: (i * 17) % 100,
  top: (i * 29) % 100,
}));

export default function NetworkBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: 4 + (node.id % 5),
            repeat: Infinity,
          }}
          className="absolute h-2 w-2 rounded-full bg-cyan-400"
          style={{
            left: `${node.left}%`,
            top: `${node.top}%`,
          }}
        />
      ))}
    </div>
  );
}