"use client";

import ExpertiseCard from "./expertise-card";
import { expertise } from "@/data/expertise";

export default function About() {
  return (
    <section
      id="about"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="max-w-3xl">
          <h2 className="text-5xl font-bold">
            About Me
          </h2>

          <p
            className="
              mt-3
              text-cyan-400
              text-sm
              uppercase
              tracking-[0.15em]
            "
          >
            Platform Engineering • Distributed Systems • Cloud-Native Architecture
          </p>

          <p
            className="
              text-gray-400
              mt-8
              text-lg
              leading-relaxed
            "
          >
            I build distributed backend platforms that power enterprise SaaS
            products at scale.
            <br />
            <br />
            My work focuses on event-driven architecture, distributed caching,
            secure secret management, and multi-tenant platform services used by
            1,000+ enterprise customers.
            <br />
            <br />
            I enjoy designing systems that are reliable, observable, and capable
            of handling large-scale workloads with minimal operational overhead.
          </p>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-3 mt-10">
          {[
            "Kafka Messaging Platform",
            "Distributed Cache Framework",
            "Secret Manager Integration",
            "Enterprise Archival Framework",
          ].map((item) => (
            <span
              key={item}
              className="
                px-4
                py-2
                rounded-full
                border
                border-cyan-500/20
                text-cyan-300
                text-sm
              "
            >
              {item}
            </span>
          ))}
        </div>

        {/* Expertise Cards */}
        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            mt-16
          "
        >
          {expertise.map((item) => (
            <ExpertiseCard
              key={item.title}
              {...item}
            />
          ))}
        </div>

      </div>
    </section>
  );
}