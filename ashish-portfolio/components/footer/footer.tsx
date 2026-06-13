import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col items-center text-center gap-4">

          <div className="flex gap-6">
            <a
              href="https://github.com/Ashish02408"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/ashish-ranjan-39474a17a"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="https://leetcode.com/u/ashish02408/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-orange-400 transition-colors"
            >
              <SiLeetcode size={18} />
            </a>
          </div>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Ashish Ranjan
          </p>

          <p className="text-gray-500">
            Software Engineer II @ UKG
          </p>

          <p
            className="
              text-gray-600
              text-sm
              max-w-2xl
            "
          >
            Designing distributed systems, platform services,
            and cloud-native infrastructure for enterprise SaaS.
          </p>

        </div>
      </div>
    </footer>
  );
}