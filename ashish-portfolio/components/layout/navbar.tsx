"use client";

import { motion } from "framer-motion";
import MobileNav from "./mobile-nav";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="
        fixed
        top-0
        w-full
        z-50
        backdrop-blur-md
        border-b
        border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <a
          href="#top"
          className="
            font-bold
            text-xl
            md:text-2xl
            tracking-tight
            cursor-pointer
            hover:text-indigo-300
            transition-colors
          "
        >
          Ashish Ranjan
          <span className="text-indigo-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <MobileNav />
        </div>

      </div>
    </motion.nav>
  );
}
