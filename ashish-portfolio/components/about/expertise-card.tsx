"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Server,
  Workflow,
  Cpu,
  Database,
  Shield,
} from "lucide-react";

const icons = {
  cloud: Cloud,
  server: Server,
  workflow: Workflow,
  cpu: Cpu,
  database: Database,
  shield: Shield,
};

export type IconName = keyof typeof icons;

interface Props {
  title: string;
  description: string;
  icon: IconName;
}

export default function ExpertiseCard({
  title,
  description,
  icon,
}: Props) {
  const Icon = icons[icon];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="
        glass
        rounded-3xl
        p-6
        flex
        flex-col
        items-start
        gap-5
        h-full
        transition-all
        duration-300
      "
    >
      <Icon
        size={32}
        className="text-cyan-400"
      />

      <div>
        <h3
          className="
            text-xl
            font-semibold
            mb-3
          "
        >
          {title}
        </h3>

        <p
          className="
            text-gray-400
            leading-relaxed
            text-sm
          "
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}