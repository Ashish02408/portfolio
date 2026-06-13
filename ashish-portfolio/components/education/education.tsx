import { education } from "@/data/education";

export default function Education() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-14">
          Education
        </h2>

        <div
          className="
            glass
            glow-card
            rounded-3xl
            p-10
            w-full
          "
        >
          <h3 className="text-3xl font-semibold">
            {education.university}
          </h3>

          <p className="text-gray-400 mt-4">
            {education.degree}
          </p>

          <p className="text-gray-400">
            {education.specialization}
          </p>

          <p className="text-cyan-400 mt-4">
            {education.duration}
          </p>
        </div>
      </div>
    </section>
  );
}
