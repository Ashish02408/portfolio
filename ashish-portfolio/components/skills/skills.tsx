import { skillGroups } from "@/data/skills";
import SkillCategory from "./skill-category";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl font-bold">
            Technical Expertise
          </h2>

          <p
            className="
              mt-4
              text-gray-400
              max-w-3xl
              leading-relaxed
            "
          >
            Technologies and platforms used to build
            distributed systems, cloud-native services,
            and enterprise SaaS infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group) => (
            <SkillCategory
              key={group.category}
              {...group}
            />
          ))}
        </div>
      </div>
    </section>
  );
}