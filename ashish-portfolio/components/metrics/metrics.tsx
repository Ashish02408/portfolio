import MetricCard from "./metric-card";
import { metrics } from "@/data/metrics";

export default function Metrics() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Engineering Impact
          </h2>

          <p
            className="
              mt-4
              text-gray-400
              max-w-2xl
              mx-auto
            "
          >
            Real-world outcomes delivered through
            distributed systems, platform engineering,
            and cloud-native architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.label}
              {...metric}
            />
          ))}
        </div>
      </div>
    </section>
  );
}