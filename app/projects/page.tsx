"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { ExternalLink, Github, Eye, Filter } from "lucide-react";
import { ButtonLink } from "@/common/button";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A comprehensive e-commerce solution built with Next.js, featuring user authentication, product management, shopping cart, payment processing with Stripe, and admin dashboard. Includes inventory management, order tracking, and customer support features.",
    image: "/placeholder.jpg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
    category: "Full-Stack",
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    featured: true,
    year: "2024",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, drag-and-drop functionality, team collaboration features, time tracking, and reporting. Built with modern technologies for optimal performance.",
    image: "/placeholder.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "JWT"],
    category: "Full-Stack",
    liveUrl: "https://taskmanager-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/task-manager",
    featured: true,
    year: "2024",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "A responsive weather application that displays current conditions, 7-day forecasts, interactive maps, and weather alerts. Features location-based services and data visualization.",
    image: "/placeholder.jpg",
    technologies: ["React", "TypeScript", "Chart.js", "Weather API", "Tailwind CSS"],
    category: "Frontend",
    liveUrl: "https://weather-dashboard-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    featured: false,
    year: "2023",
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description:
      "A comprehensive analytics dashboard for social media metrics with advanced data visualization, reporting features, and real-time monitoring capabilities.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "D3.js", "PostgreSQL", "Redis", "Docker", "AWS"],
    category: "Full-Stack",
    liveUrl: "https://analytics-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/social-analytics",
    featured: false,
    year: "2023",
  },
  {
    id: 5,
    title: "Blog Platform",
    description:
      "A modern blog platform with markdown support, SEO optimization, content management system, and comment functionality. Built for performance and scalability.",
    image: "/placeholder.jpg",
    technologies: ["Next.js", "MDX", "Tailwind CSS", "Vercel", "TypeScript"],
    category: "Frontend",
    liveUrl: "https://blog-platform-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/blog-platform",
    featured: false,
    year: "2023",
  },
  {
    id: 6,
    title: "Real Estate Platform",
    description:
      "A comprehensive real estate platform with property listings, advanced search filters, virtual tour integration, and agent management system.",
    image: "/placeholder.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Mapbox", "Cloudinary", "Express"],
    category: "Full-Stack",
    liveUrl: "https://realestate-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/real-estate",
    featured: false,
    year: "2022",
  },
  {
    id: 7,
    title: "Fitness Tracker",
    description:
      "A mobile-responsive fitness tracking application with workout logging, progress tracking, and social features for fitness enthusiasts.",
    image: "/placeholder.jpg",
    technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
    category: "Mobile",
    liveUrl: "https://fitness-tracker-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/fitness-tracker",
    featured: false,
    year: "2022",
  },
  {
    id: 8,
    title: "Recipe Sharing App",
    description:
      "A community-driven recipe sharing platform with user-generated content, ratings, reviews, and meal planning features.",
    image: "/placeholder.jpg",
    technologies: ["Vue.js", "Laravel", "MySQL", "Cloudinary"],
    category: "Full-Stack",
    liveUrl: "https://recipes-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/recipe-app",
    featured: false,
    year: "2022",
  },
];

const categories = ["All", "Full-Stack", "Frontend", "Mobile"];

export default function ProjectsPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState(projects);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((project) => project.category === category));
    }
  };

  return (
    <div className="min-h-screen bg-[--surface-primary] pt-20 dark:bg-[--dark-surface-primary]">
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
            <h1 className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
              My Projects
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
              A collection of projects that showcase my skills, creativity, and passion for building
              exceptional digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-[--surface-secondary] py-8 dark:bg-[--dark-surface-secondary]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="mb-4 flex items-center space-x-2">
              <Filter
                size={20}
                className="text-[--text-secondary] dark:text-[--dark-text-secondary]"
              />
              <span className="font-medium text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Filter by category:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-4 py-2 font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                      : "bg-[--surface-primary] text-[--text-secondary] hover:bg-[--surface-tertiary] dark:bg-[--dark-surface-primary] dark:text-[--dark-text-secondary] dark:hover:bg-[--dark-surface-tertiary]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                className="group transform overflow-hidden rounded-xl bg-[--surface-secondary] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl dark:bg-[--dark-surface-secondary]"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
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
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-white/20 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-3 flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                      {project.title}
                    </h3>
                    <span className="rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-blue-600/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 px-2 py-1 text-xs font-medium text-blue-600 dark:text-blue-400"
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

                  <div className="flex space-x-3">
                    <ButtonLink
                      href={project.liveUrl}
                      target="_blank"
                      className="flex flex-1 items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg"
                    >
                      <Eye size={14} />
                      <span>Live Demo</span>
                    </ButtonLink>
                    <ButtonLink
                      href={project.githubUrl}
                      target="_blank"
                      className="flex flex-1 items-center justify-center space-x-2 rounded-lg border border-[--border] px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-[--surface-tertiary] dark:border-[--dark-border] dark:hover:bg-[--dark-surface-tertiary]"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </ButtonLink>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <p className="text-xl text-[--text-secondary] dark:text-[--dark-text-secondary]">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[--surface-secondary] py-20 dark:bg-[--dark-surface-secondary]">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-[--text-primary] dark:text-[--dark-text-primary]">
              Interested in Working Together?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
              I'm always excited to take on new challenges and create amazing digital experiences.
              Let's discuss your next project!
            </p>
            <ButtonLink
              href="/contact"
              className="inline-flex transform items-center space-x-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <span>Start a Project</span>
              <ExternalLink size={16} />
            </ButtonLink>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
