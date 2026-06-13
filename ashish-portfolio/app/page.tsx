import Navbar from "@/components/layout/navbar";
import Hero from "@/components/hero/hero";

import Metrics from "@/components/metrics/metrics";
import About from "@/components/about/about";
import Experience from "@/components/experience/experience";

import Skills from "@/components/skills/skills";
import Terminal from "@/components/terminal/terminal";

import Projects from "@/components/projects/projects";

import Certifications from "@/components/certifications/certifications";
import Education from "@/components/education/education";
import Contact from "@/components/contact/contact";
import Footer from "@/components/footer/footer";
import CurrentFocus from "@/components/CurrentFocus/CurrentFocus";

const Divider = () => (
  <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
);

export default function Home() {
  return (
    <main className="bg-black min-h-screen">

      <Navbar />

      <Hero />

      <CurrentFocus />

      <Divider />

      <Metrics />

      <Divider />

      <About />

      <Divider />

      <Experience />

      <Divider />

      <Skills />

      <Divider />

      <Terminal />

      <Divider />

      <Projects />

      <Divider />

      <Certifications />

      <Divider />

      <Education />

      <Divider />

      <Contact />

      <Footer />
    </main>
  );
}