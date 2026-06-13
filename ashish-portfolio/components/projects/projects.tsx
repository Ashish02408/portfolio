import { projects } from "@/data/projects";
import ProjectCard from "./project-card";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <h2 className="text-5xl font-bold">
            Platform Engineering Initiatives
          </h2>

          <p
            className="
              mt-4
              text-gray-400
              max-w-3xl
              leading-relaxed
            "
          >
            Enterprise-scale platform initiatives focused on security,
            distributed caching, event-driven messaging, and lifecycle
            management across multi-tenant SaaS systems.
          </p>
        </div>

        {/* Impact Highlights */}
        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-4
            mb-12
          "
        >
          <Metric value="1000+" label="Enterprise Tenants" />
          <Metric value="30%" label="DB Load Reduction" />
          <Metric value="4" label="Platform Initiatives" />
          <Metric value="10K+" label="Concurrent Requests" />
        </div>

        <div className="grid xl:grid-cols-2 gap-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Metric({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div
      className="
        glass
        glow-card
        rounded-2xl
        p-4
        text-center
      "
    >
      <div className="text-2xl font-bold text-cyan-400">
        {value}
      </div>

      <div
        className="
          text-xs
          uppercase
          tracking-wider
          text-gray-500
          mt-1
        "
      >
        {label}
      </div>
    </div>
  );
}