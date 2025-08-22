"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { ButtonLink } from "@/common/button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-[--surface-primary] to-[--surface-secondary] dark:from-[--dark-surface-primary] dark:to-[--dark-surface-secondary]">
      <div className="container mx-auto px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
              Hi, I'm Your Name
            </h1>
            <div className="mb-8 text-2xl text-[--text-secondary] dark:text-[--dark-text-secondary] md:text-3xl">
              <TypeAnimation
                sequence={[
                  "Full-Stack Developer",
                  2000,
                  "React Specialist",
                  2000,
                  "UI/UX Enthusiast",
                  2000,
                  "Problem Solver",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[--text-tertiary] dark:text-[--dark-text-tertiary] md:text-xl">
              I create modern, responsive web applications with clean code and exceptional user
              experiences. Passionate about turning ideas into digital reality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <ButtonLink
              href="/projects"
              className="transform rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              View My Work
            </ButtonLink>
            <ButtonLink
              href="/contact"
              className="rounded-full border-2 border-[--border] px-8 py-3 font-semibold transition-all duration-300 hover:bg-[--surface-secondary] dark:border-[--dark-border] dark:hover:bg-[--dark-surface-secondary]"
            >
              Get In Touch
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16 flex justify-center space-x-6"
          >
            <ButtonLink
              href="https://github.com/yourusername"
              target="_blank"
              className="transform rounded-full bg-[--surface-secondary] p-3 transition-all duration-300 hover:scale-110 hover:bg-[--surface-tertiary] dark:bg-[--dark-surface-secondary] dark:hover:bg-[--dark-surface-tertiary]"
              aria-label="GitHub"
            >
              <Github size={24} />
            </ButtonLink>
            <ButtonLink
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="transform rounded-full bg-[--surface-secondary] p-3 transition-all duration-300 hover:scale-110 hover:bg-[--surface-tertiary] dark:bg-[--dark-surface-secondary] dark:hover:bg-[--dark-surface-tertiary]"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </ButtonLink>
            <ButtonLink
              href="mailto:your.email@example.com"
              className="transform rounded-full bg-[--surface-secondary] p-3 transition-all duration-300 hover:scale-110 hover:bg-[--surface-tertiary] dark:bg-[--dark-surface-secondary] dark:hover:bg-[--dark-surface-tertiary]"
              aria-label="Email"
            >
              <Mail size={24} />
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center text-[--text-tertiary] dark:text-[--dark-text-tertiary]"
            >
              <span className="mb-2 text-sm">Scroll to explore</span>
              <ArrowDown size={20} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
