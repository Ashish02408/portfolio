import { certifications } from "@/data/certifications";

function AwsBadge() {
  return (
    <div
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        bg-orange-500/10
        border
        border-orange-500/20
        px-3
        py-1
        text-sm
        text-orange-400
      "
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6 16.5C8.5 18 12.5 18.2 16 16.8"
          stroke="#FF9900"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M16.5 17.2L18.8 16.7L17.9 18.8"
          stroke="#FF9900"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <text
          x="3"
          y="11"
          fill="white"
          fontSize="8"
          fontWeight="bold"
        >
          AWS
        </text>
      </svg>

      AWS Certified
    </div>
  );
}

export default function Certifications() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-14">
          Certifications
        </h2>

        <div className="max-w-2xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="
                glass
                glow-card
                rounded-3xl
                p-8
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >
              <AwsBadge />

              <h3 className="text-2xl font-semibold mt-6">
                {cert.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {cert.issuer}
              </p>

              <div
                className="
                  mt-6
                  inline-flex
                  rounded-full
                  bg-cyan-500/10
                  border
                  border-cyan-500/20
                  px-3
                  py-1
                  text-sm
                  text-cyan-400
                "
              >
                Issued: {cert.issued}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
