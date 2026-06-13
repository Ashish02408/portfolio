import SkillNode from "./skill-node";

export default function SkillCategory({
  category,
  skills,
}: {
  category: string;
  skills: string[];
}) {
  return (
    <div className="glass rounded-3xl p-8">
      <h3 className="text-2xl font-semibold mb-6">
        {category}
      </h3>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillNode
            key={skill}
            skill={skill}
          />
        ))}
      </div>
    </div>
  );
}