"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

interface Props {
  value: number;
  suffix: string;
  label: string;
}

export default function MetricCard({
  value,
  suffix,
  label,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className="
        glass
        glow-card
        rounded-3xl
        p-8
        text-center
        relative
        overflow-hidden
        group
        transition-all
        duration-300
        hover:-translate-y-1
      "
    >
      {/* Gradient Hover Layer */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-300
          bg-gradient-to-r
          from-blue-500/10
          via-indigo-500/10
          to-purple-500/10
        "
      />

      <div className="relative z-10">
        <div
          className="
            text-5xl
            md:text-6xl
            font-bold
            gradient-text
          "
        >
          {inView && (
            <CountUp
              end={value}
              duration={2}
              decimals={value % 1 ? 1 : 0}
            />
          )}
          {suffix}
        </div>

        <p
          className="
            mt-5
            text-gray-500
            text-xs
            md:text-sm
            uppercase
            tracking-[0.15em]
            font-medium
          "
        >
          {label}
        </p>
      </div>
    </div>
  );
}