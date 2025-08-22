"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, Eye } from "lucide-react";
import { ButtonLink } from "@/common/button";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution built with Next.js, TypeScript, and Stripe integration. Features include user authentication, product management, shopping cart, and payment processing.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL", "Prisma"],
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "/placeholder.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
    liveUrl: "https://taskmanager-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/task-manager",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "A responsive weather dashboard that displays current weather conditions, forecasts, and interactive maps using weather APIs.",
    image: "/placeholder.jpg",
    technologies: ["React", "TypeScript", "Chart.js", "Weather API", "Tailwind CSS"],
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    featured: false,
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description:
      "A comprehensive analytics dashboard for social media metrics with data visualization and reporting features.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "D3.js", "PostgreSQL", "Redis", "Docker"],
    liveUrl: "https://analytics-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/social-analytics",
    featured: false,
  },
  {
    id: 5,
    title: "Blog Platform",
    description:
      "A modern blog platform with markdown support, SEO optimization, and content management system.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "Vercel", "TypeScript"],
    liveUrl: "https://blog-platform-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/blog-platform",
    featured: false,
  },
  {
    id: 6,
    title: "Real Estate Platform",
    description:
      "A comprehensive real estate platform with property listings, search filters, and virtual tour integration.",
    image: "/placeholder.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Mapbox", "Cloudinary"],
    liveUrl: "https://realestate-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/real-estate",
    featured: false,
  },
];

export function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section className="bg-[--surface-primary] py-20 dark:bg-[--dark-surface-primary]">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group transform overflow-hidden rounded-xl bg-[--surface-secondary] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:bg-[--dark-surface-secondary]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute right-4 top-4 flex space-x-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ButtonLink
                    href={project.liveUrl}
                    target="_blank"
                    className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
                    aria-label="View Live Demo"
                  >
                    <ExternalLink size={16} className="text-white" />
                  </ButtonLink>
                  <ButtonLink
                    href={project.githubUrl}
                    target="_blank"
                    className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition-colors hover:bg-white/30"
                    aria-label="View Source Code"
                  >
                    <Github size={16} className="text-white" />
                  </ButtonLink>
                </div>
              </div>

              <div className="p-6">
                <h3 className="mb-3 text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                  {project.title}
                </h3>
                <p className="mb-4 leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                  {project.description}
                </p>

                <div className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-blue-600/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <ButtonLink
                    href={project.liveUrl}
                    target="_blank"
                    className="flex items-center space-x-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg"
                  >
                    <Eye size={16} />
                    <span>Live Demo</span>
                  </ButtonLink>
                  <ButtonLink
                    href={project.githubUrl}
                    target="_blank"
                    className="flex items-center space-x-2 rounded-lg border border-[--border] px-4 py-2 text-sm font-medium transition-all duration-300 hover:bg-[--surface-tertiary] dark:border-[--dark-border] dark:hover:bg-[--dark-surface-tertiary]"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="mb-8 text-center text-2xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
            Other Notable Projects
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
              className="group transform rounded-xl bg-[--surface-secondary] p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-[--dark-surface-secondary]"
            >
              <div className="mb-4 flex items-start justify-between">
                <h4 className="text-lg font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                  {project.title}
                </h4>
                <div className="flex space-x-2">
                  <ButtonLink
                    href={project.liveUrl}
                    target="_blank"
                    className="p-1 transition-colors hover:text-blue-600"
                    aria-label="View Live Demo"
                  >
                    <ExternalLink size={16} />
                  </ButtonLink>
                  <ButtonLink
                    href={project.githubUrl}
                    target="_blank"
                    className="p-1 transition-colors hover:text-blue-600"
                    aria-label="View Source Code"
                  >
                    <Github size={16} />
                  </ButtonLink>
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-1 text-xs font-medium text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                    +{project.technologies.length - 3} more
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-center"
        >
          <ButtonLink
            href="/projects"
            className="inline-flex transform items-center space-x-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span>View All Projects</span>
            <ExternalLink size={16} />
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
