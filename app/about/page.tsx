"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Download, MapPin, Calendar, Award, Code, Heart } from "lucide-react";
import { ButtonLink } from "@/common/button";
import Image from "next/image";

export default function AboutPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Code,
      title: "Clean Code",
      description:
        "I believe in writing maintainable, scalable, and well-documented code that stands the test of time.",
    },
    {
      icon: Heart,
      title: "User-Centric",
      description:
        "Every decision I make is driven by creating the best possible experience for end users.",
    },
    {
      icon: Award,
      title: "Continuous Learning",
      description:
        "Technology evolves rapidly, and I'm committed to staying current with the latest trends and best practices.",
    },
  ];

  const timeline = [
    {
      year: "2024",
      title: "Senior Full-Stack Developer",
      description:
        "Leading development teams and architecting scalable solutions for enterprise clients.",
    },
    {
      year: "2022",
      title: "Full-Stack Developer",
      description:
        "Expanded expertise in modern frameworks and cloud technologies while delivering high-impact projects.",
    },
    {
      year: "2020",
      title: "Frontend Developer",
      description:
        "Specialized in React and modern JavaScript, creating responsive and interactive user interfaces.",
    },
    {
      year: "2018",
      title: "Started Web Development Journey",
      description:
        "Began learning web development and discovered my passion for creating digital experiences.",
    },
  ];

  return (
    <div className="min-h-screen bg-[--surface-primary] dark:bg-[--dark-surface-primary]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[--surface-primary] to-[--surface-secondary] py-20 dark:from-[--dark-surface-primary] dark:to-[--dark-surface-secondary]">
        <div className="container mx-auto px-6">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-8">
              <Image
                src="/placeholder-user.jpg"
                alt="Profile"
                width={200}
                height={200}
                className="mx-auto mb-8 rounded-full shadow-lg"
              />
            </div>
            <h1 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
              About Me
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
              I'm a passionate full-stack developer with over 5 years of experience creating digital
              solutions that make a difference. I love turning complex problems into simple,
              beautiful, and intuitive designs.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink
                href="/resume.pdf"
                target="_blank"
                className="flex transform items-center space-x-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <Download size={20} />
                <span>Download Resume</span>
              </ButtonLink>
              <ButtonLink
                href="/contact"
                className="rounded-full border-2 border-[--border] px-8 py-3 font-semibold transition-all duration-300 hover:bg-[--surface-secondary] dark:border-[--dark-border] dark:hover:bg-[--dark-surface-secondary]"
              >
                Get In Touch
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Personal Info */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="mb-6 text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">
                My Story
              </h2>
              <div className="space-y-4 leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                <p>
                  My journey into web development started during college when I built my first
                  website. What began as curiosity quickly turned into a passion for creating
                  digital experiences that solve real-world problems.
                </p>
                <p>
                  Over the years, I've had the privilege of working with startups, agencies, and
                  enterprise companies, helping them bring their visions to life through code. I
                  specialize in modern web technologies and have a keen eye for design and user
                  experience.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing to
                  open-source projects, or sharing knowledge with the developer community through
                  blog posts and mentoring.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="rounded-2xl bg-[--surface-secondary] p-8 dark:bg-[--dark-surface-secondary]"
            >
              <h3 className="mb-6 text-2xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                Quick Facts
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="text-blue-600" size={20} />
                  <span className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    Based in San Francisco, CA
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="text-blue-600" size={20} />
                  <span className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    5+ years of experience
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="text-blue-600" size={20} />
                  <span className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    50+ projects completed
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Code className="text-blue-600" size={20} />
                  <span className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    Full-stack specialist
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[--surface-secondary] py-20 dark:bg-[--dark-surface-secondary]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-6 text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary] md:text-4xl">
              My Values
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
              These principles guide my work and shape how I approach every project
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                  className="transform rounded-xl bg-[--surface-primary] p-8 text-center shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-[--dark-surface-primary]"
                >
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
                    <IconComponent size={32} className="text-white" />
                  </div>
                  <h3 className="mb-4 text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-6 text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary] md:text-4xl">
              My Journey
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
              Key milestones in my development career
            </p>
          </motion.div>

          <div className="mx-auto max-w-3xl">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute bottom-0 left-8 top-0 hidden w-0.5 bg-gradient-to-b from-blue-600 to-purple-600 md:block" />

              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 1.2 + index * 0.2 }}
                  className="relative mb-12 md:mb-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 hidden h-4 w-4 rounded-full border-4 border-[--surface-primary] bg-gradient-to-r from-blue-600 to-purple-600 dark:border-[--dark-surface-primary] md:block" />

                  <div className="rounded-xl bg-[--surface-secondary] p-6 shadow-lg dark:bg-[--dark-surface-secondary] md:ml-20">
                    <div className="mb-2 flex items-center">
                      <span className="mr-4 text-2xl font-bold text-blue-600">{item.year}</span>
                      <h3 className="text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
