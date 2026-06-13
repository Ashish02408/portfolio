export default function CurrentFocus() {
  const items = [
    "Google Secret Manager",
    "Hazelcast Distributed Cache",
    "Archival Framework",
  ];

  return (
    <section className="-mt-8 pb-6">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className="
            glass
            rounded-2xl
            py-5
            px-6
            text-center
          "
        >
          <p
            className="
              text-sm
              text-gray-400
              mb-4
              uppercase
              tracking-[0.15em]
            "
          >
            Current Platform Initiatives
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {items.map((item) => (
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
        </div>
      </div>
    </section>
  );
}