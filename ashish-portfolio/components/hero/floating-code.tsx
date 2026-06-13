"use client";

import { motion } from "framer-motion";

const snippets = [
  "KafkaProducer.send()",
  "Hazelcast Cluster",
  "Secret Manager",
];

const positions = [
  { top: "28%", left: "5%" },
  { top: "42%", left: "14%" },
  { top: "70%", left: "78%" },
  { top: "28%", left: "80%" },
  { top: "70%", left: "8%" },
];

export default function FloatingCode() {
  return (
    <>
      {snippets.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10 + index * 2,
          }}
          className="
          absolute
          glass
          rounded-lg
          px-3
          py-1.5
          text-[11px]
          text-cyan-400/80
          border
          border-cyan-500/10
          "
          style={{
            top: positions[index].top,
            left: positions[index].left,
          }}
        >
          {item}
        </motion.div>
      ))}
    </>
  );
}