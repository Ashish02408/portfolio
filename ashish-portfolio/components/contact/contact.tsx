import {
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import ContactForm from "./contact-form";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-6xl font-bold">
            Let's Build Reliable Systems
          </h2>

          <p
            className="
              text-lg
              text-gray-400
              max-w-2xl
              mx-auto
              mt-6
              leading-relaxed
            "
          >
            Open to discussions around platform engineering,
            distributed systems, cloud-native architecture,
            and senior backend opportunities.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-8">
            <a
              href="https://github.com/ashishranjan"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://linkedin.com/in/ashish-ranjan"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="https://leetcode.com/u/ashish02408/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-orange-400 transition-colors"
            >
              <SiLeetcode size={22} />
            </a>

            <a
              href="mailto:ashish02408@gmail.com"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          <div>
            <div className="glass rounded-3xl p-8">

              {/* Availability */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold mb-4">
                  Currently Interested In
                </h3>

                <div className="space-y-2 text-gray-300">
                  <div>✓ Senior Backend Engineer</div>
                  <div>✓ Platform Engineer</div>
                  <div>✓ Distributed Systems Engineer</div>
                  <div>✓ FullStack Engineer</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-8">
                <div className="space-y-6">

                  <div className="flex gap-4">
                    <Mail />
                    <span>
                      ashish02408@gmail.com
                    </span>
                  </div>

                  <div className="flex gap-4">
                    <MapPin />
                    <span>Noida, India</span>
                  </div>

                  <div className="flex gap-4">
                    <FaLinkedin />
                    <a
                      href="https://linkedin.com/in/ashish-ranjan-39474a17a"
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-300 hover:text-cyan-400 hover:underline transition-colors"
                    >
                      linkedin.com/in/ashish-ranjan-39474a17a
                    </a>
                  </div>

                  <div className="flex gap-4">
                    <FaGithub />
                    <a
                      href="https://github.com/Ashish02408"
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-300 hover:text-cyan-400 hover:underline transition-colors"
                    >
                      github.com/Ashish02408
                    </a>
                  </div>

                  <div className="flex gap-4">
                    <SiLeetcode
                      size={20}
                      className="text-orange-400"
                    />
                    <a
                      href="https://leetcode.com/u/ashish02408/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-300 hover:text-orange-400 hover:underline transition-colors"
                    >
                      leetcode.com/u/ashish02408/
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}