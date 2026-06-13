"use client";

import { motion } from "framer-motion";

const lines = [
  "$ java --version",
  "OpenJDK 21",

  "",

  "$ kubectl get pods",

  "kafka-broker-01    Running",
  "hazelcast-cluster  Running",
  "platform-api       Running",

  "",

  "$ kafka-topics.sh --list",

  "tenant-events",
  "user-lifecycle",
  "platform-notifications",

  "",

  "$ terraform plan",

  "Plan: 4 to add, 0 to destroy",

  "",

  "$ git log --oneline",

  "Kafka Framework",
  "Hazelcast Cache",
  "Secret Manager",
];

export default function Terminal() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-14">
          Tech Stack
        </h2>

        <div
          className="
            glass
            rounded-3xl
            overflow-hidden
          "
        >
          <div
            className="
              bg-white/5
              border-b
              border-white/10
              px-5
              py-3
              flex gap-2
            "
          >
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>

          <div
            className="
              p-8
              font-mono
              text-green-400
              space-y-2
            "
          >
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                }}
                whileInView={{
                  opacity: 1,
                }}
                transition={{
                  delay: i * 0.08,
                }}
              >
                {line}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}