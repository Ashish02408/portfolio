"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import AnimatedGrid from "./animated-grid";
import EventStream from "./event-stream";
import NetworkBackground from "./network-background";
import FloatingCode from "./floating-code";

export default function Hero() {
  return (
    <section
      id="top"
      className="
        relative
        min-h-[85vh]
        flex
        items-center
        justify-center
        overflow-hidden
        pt-12
        md:pt-16
      "
    >
      {/* Background Layers */}
      <AnimatedGrid />
      <EventStream />
      <NetworkBackground />
      <FloatingCode />

      {/* Gradient Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-transparent
          via-black/20
          to-black
        "
      />

      {/* Content */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_60%)]
        "
      />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            text-5xl
            md:text-7xl
            font-bold
            tracking-tight
          "
        >
          Ashish Ranjan
        </motion.h1>

        <motion.h2
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="
            mt-6
            text-2xl
            md:text-4xl
            font-semibold
            gradient-text
          "
        >
          Building Distributed Systems
          <br />
          at Enterprise Scale
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.4,
          }}
          className="
            mt-8
            max-w-3xl
            mx-auto
            text-lg
            text-gray-400
            leading-relaxed
          "
        >
          Software Engineer II at UKG specializing in
          Kafka-based event platforms, distributed caching,
          cloud-native architecture, and multi-tenant SaaS
          systems serving 1,000+ enterprise customers.
        </motion.p>

        <div
          className="
            mt-6
            text-sm
            text-gray-500
            tracking-wide
          "
        >
          Kafka • Hazelcast • GCP • Kubernetes • Multi-Tenant SaaS
        </div>

        {/* CTA Buttons */}
        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-4
            mt-12
          "
        >
          <a
            href="#projects"
            aria-label="View Projects"
            className="
              px-8
              py-4
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-500
              transition-all
              duration-300
            "
          >
            View Projects
          </a>

          <a
            href="/Ashish-Ranjan-Resume.pdf"
            download
            aria-label="Download Resume"
            className="
              glass
              px-8
              py-4
              rounded-xl
              hover:border-cyan-400/40
              transition-all
              duration-300
            "
          >
            Download Resume
          </a>
        </div>

        {/* Quick Impact Metrics */}
        <div
          className="
            mt-12
            flex
            justify-center
            gap-12
            flex-wrap
          "
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-white">
              1000+
            </p>
            <p className="text-xs text-gray-500">
              Enterprise Tenants
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-white">
              30%
            </p>
            <p className="text-xs text-gray-500">
              DB Load Reduction
            </p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-white">
               10,000+
            </p>
            <p className="text-xs text-gray-500">
               Concurrent Requests
            </p>
           </div>
        </div>
      </div>
    </section>
  );
}
