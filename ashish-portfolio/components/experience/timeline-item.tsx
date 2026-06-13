"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TimelineItem({
  item,
}: any) {
  const logo =
    item.company === "UKG"
      ? "/logos/ukg.png"
      : "/logos/cognizant.png";

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -40,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative pl-10 pb-16"
    >
      {/* Timeline Dot */}
      <div
        className="
          absolute
          left-0
          top-4
          h-4
          w-4
          rounded-full
          bg-indigo-500
          shadow-[0_0_20px_rgba(99,102,241,0.9)]
        "
      />

      {/* Experience Card */}
      <div
        className="
          glass
          glow-card
          rounded-3xl
          p-10
          transition-all
          duration-300
          hover:-translate-y-1
        "
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
          <div className="flex items-center gap-4">
            <Image
              src={logo}
              alt={item.company}
              width={48}
              height={48}
              className="rounded-lg"
            />

            <div>
              <h3
                className="
                  text-3xl
                  font-bold
                  tracking-tight
                "
              >
                {item.company}
              </h3>

              <p
                className="
                  text-indigo-400
                  text-sm
                  mt-1
                "
              >
                {item.role}
              </p>
            </div>
          </div>

          <div
            className="
              text-gray-400
              text-sm
              mt-4
              md:mt-0
              whitespace-nowrap
            "
          >
            {item.duration}
          </div>
        </div>

        {/* Description */}
        <p
          className="
            text-gray-400
            mt-8
            leading-relaxed
            max-w-4xl
          "
        >
          {item.description}
        </p>

        {/* Achievements */}
        <ul className="mt-8 space-y-4">
          {item.achievements.map(
            (achievement: string) => (
              <li
                key={achievement}
                className="
                  flex
                  items-start
                  gap-3
                  leading-relaxed
                "
              >
                <span
                  className="
                    text-cyan-400
                    mt-1
                  "
                >
                  •
                </span>

                <span className="text-gray-200">
                  {achievement}
                </span>
              </li>
            )
          )}
        </ul>

        {/* Technologies */}
        <div
          className="
            mt-8
            flex
            flex-wrap
            gap-2
          "
        >
          {item.technologies
            .split(",")
            .map((tech: string) => (
              <span
                key={tech}
                className="
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-medium
                  text-cyan-400/80
                  border
                  border-cyan-500/15
                  bg-cyan-500/[0.03]
                  transition-colors
                  duration-200
                  hover:border-cyan-500/30
                "
              >
                {tech.trim()}
              </span>
            ))}
        </div>
      </div>
    </motion.div>
  );
}