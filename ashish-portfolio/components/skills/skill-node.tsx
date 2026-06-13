"use client";

import { motion } from "framer-motion";

export default function SkillNode({
  skill,
}: {
  skill: string;
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.08,
        y: -4,
      }}
      className="
        relative
        glass
        px-4
        py-3
        rounded-xl
        overflow-hidden
        group
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-blue-500/0
          via-indigo-500/10
          to-purple-500/0
          opacity-0
          group-hover:opacity-100
          transition
        "
      />

      <div className="flex items-center gap-3 relative">
        <div
          className="
            h-2
            w-2
            rounded-full
            bg-cyan-400
            animate-pulse
          "
        />

        <span>{skill}</span>
      </div>
    </motion.div>
  );
}