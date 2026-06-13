import { experiences } from "@/data/experience";
import TimelineItem from "./timeline-item";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-5xl font-bold">
            Experience
          </h2>

          <p
            className="
              mt-4
              text-gray-400
              max-w-3xl
              leading-relaxed
            "
          >
            Building enterprise-scale platforms, distributed systems,
            and cloud-native services powering mission-critical applications.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div
            className="
              absolute
              left-2
              top-0
              bottom-0
              w-px
              bg-gradient-to-b
              from-blue-500/40
              via-purple-500/20
              to-transparent
            "
          />

          {experiences.map((item) => (
            <TimelineItem
              key={item.company}
              item={item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}