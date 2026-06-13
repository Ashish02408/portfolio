"use client";

import { motion } from "framer-motion";

function ArchitectureDiagram({
  title,
}: {
  title: string;
}) {
  if (title.includes("Secret Manager")) {
    return (
      <div className="my-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-center justify-center gap-4 text-sm">
          <span>Application</span>
          <span className="text-cyan-400">→</span>
          <span>Secret Manager</span>
          <span className="text-cyan-400">→</span>
          <span>Credentials</span>
        </div>
      </div>
    );
  }

  if (title.includes("Cache")) {
    return (
      <div className="my-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-center justify-center gap-4 text-sm">
          <span>Node 1</span>
          <span className="text-indigo-400">↔</span>
          <span>Node 2</span>
          <span className="text-indigo-400">↔</span>
          <span>Node 3</span>
        </div>
      </div>
    );
  }

  if (title.includes("Kafka")) {
    return (
      <div className="my-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-center justify-center gap-4 text-sm">
          <span>Producer</span>
          <span className="text-cyan-400">→</span>
          <span>Kafka</span>
          <span className="text-cyan-400">→</span>
          <span>Consumer</span>
        </div>
      </div>
    );
  }

  if (title.includes("Archival")) {
    return (
      <div className="my-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-center justify-center gap-4 text-sm">
          <span>Active Data</span>
          <span className="text-purple-400">→</span>
          <span>Archive Job</span>
          <span className="text-purple-400">→</span>
          <span>Archive Store</span>
        </div>
      </div>
    );
  }

  return null;
}

export default function ProjectCard({
  project,
}: any) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="
        glass
        glow-card
        rounded-3xl
        p-8
        relative
        overflow-hidden
        min-h-[460px]
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-blue-500/5
          via-indigo-500/10
          to-purple-500/5
        "
      />

      <div className="relative z-10 h-full flex flex-col">
        <div className="mb-4">
          <span
            className="
              inline-flex
              items-center
              rounded-full
              px-3
              py-1
              text-xs
              font-medium
              bg-cyan-500/10
              text-cyan-400
              border
              border-cyan-500/20
            "
          >
            {project.type}
          </span>
        </div>

        <h3 className="text-3xl font-bold">
          {project.title}
        </h3>

        <p className="text-gray-400 mt-4 leading-relaxed">
          {project.overview}
        </p>

        <ArchitectureDiagram title={project.title} />

        <ul className="space-y-3 text-sm">
          {project.features.map((feature: string) => (
            <li
              key={feature}
              className="flex gap-2"
            >
              <span className="text-cyan-400">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div
            className="
              mt-8
              text-cyan-300
              font-semibold
              text-lg
              leading-relaxed
            "
          >
            {project.impact}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies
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
                  "
                >
                  {tech.trim()}
                </span>
              ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}