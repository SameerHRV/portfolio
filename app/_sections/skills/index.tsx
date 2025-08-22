"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Database, Globe, Smartphone, Palette, Zap, Server, GitBranch } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Code,
    technologies: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "JavaScript", level: 95 },
      { name: "HTML/CSS", level: 98 },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    technologies: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 80 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "GraphQL", level: 70 },
      { name: "Prisma", level: 78 },
    ],
  },
  {
    category: "Database",
    icon: Database,
    technologies: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Redis", level: 70 },
      { name: "Supabase", level: 82 },
      { name: "Firebase", level: 75 },
      { name: "MySQL", level: 78 },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: GitBranch,
    technologies: [
      { name: "Git", level: 95 },
      { name: "Docker", level: 75 },
      { name: "AWS", level: 70 },
      { name: "Vercel", level: 90 },
      { name: "GitHub Actions", level: 80 },
      { name: "Linux", level: 85 },
    ],
  },
];

export function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="bg-[--surface-secondary] py-20 dark:bg-[--dark-surface-secondary]">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Skills & Technologies
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            I work with modern technologies to build scalable and efficient applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skillCategory, categoryIndex) => {
            const IconComponent = skillCategory.icon;
            return (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                className="transform rounded-xl bg-[--surface-primary] p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-[--dark-surface-primary]"
              >
                <div className="mb-6 flex items-center">
                  <div className="mr-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-3">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                    {skillCategory.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {skillCategory.technologies.map((tech, techIndex) => (
                    <div key={tech.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-[--text-secondary] dark:text-[--dark-text-secondary]">
                          {tech.name}
                        </span>
                        <span className="text-sm text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                          {tech.level}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[--surface-tertiary] dark:bg-[--dark-surface-tertiary]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${tech.level}%` } : {}}
                          transition={{
                            duration: 1.5,
                            delay: categoryIndex * 0.1 + techIndex * 0.1,
                            ease: "easeOut",
                          }}
                          className="h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-blue-600">50+</div>
              <div className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-purple-600">3+</div>
              <div className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-blue-600">20+</div>
              <div className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Happy Clients
              </div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-3xl font-bold text-purple-600">100%</div>
              <div className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Client Satisfaction
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
