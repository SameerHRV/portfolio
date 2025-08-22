"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/common/button";

const experiences = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    location: "San Francisco, CA",
    period: "2022 - Present",
    type: "Full-time",
    description:
      "Lead development of scalable web applications using React, Next.js, and Node.js. Mentored junior developers and implemented best practices for code quality and performance optimization.",
    achievements: [
      "Increased application performance by 40% through optimization techniques",
      "Led a team of 5 developers on multiple high-impact projects",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Architected microservices infrastructure serving 100K+ users",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "AWS", "Docker"],
    companyUrl: "https://techinnovations.com",
  },
  {
    id: 2,
    title: "Full-Stack Developer",
    company: "Digital Solutions Ltd.",
    location: "New York, NY",
    period: "2020 - 2022",
    type: "Full-time",
    description:
      "Developed and maintained multiple client projects using modern web technologies. Collaborated with design teams to create responsive and user-friendly interfaces.",
    achievements: [
      "Built 15+ responsive web applications from scratch",
      "Reduced page load times by 50% through performance optimization",
      "Implemented automated testing increasing code coverage to 90%",
      "Collaborated with UX/UI teams to improve user experience",
    ],
    technologies: ["React", "Vue.js", "Express.js", "MongoDB", "PostgreSQL"],
    companyUrl: "https://digitalsolutions.com",
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "StartupXYZ",
    location: "Austin, TX",
    period: "2019 - 2020",
    type: "Full-time",
    description:
      "Focused on creating engaging user interfaces and improving user experience. Worked closely with the product team to implement new features and optimize existing ones.",
    achievements: [
      "Developed responsive web applications using React and Redux",
      "Improved user engagement by 35% through UI/UX enhancements",
      "Integrated third-party APIs and payment systems",
      "Maintained 99.9% uptime for production applications",
    ],
    technologies: ["React", "Redux", "JavaScript", "Sass", "REST APIs"],
    companyUrl: "https://startupxyz.com",
  },
  {
    id: 4,
    title: "Junior Web Developer",
    company: "WebDev Agency",
    location: "Remote",
    period: "2018 - 2019",
    type: "Full-time",
    description:
      "Started my professional journey building websites and web applications for various clients. Gained experience in multiple technologies and development methodologies.",
    achievements: [
      "Delivered 20+ client projects on time and within budget",
      "Learned and implemented modern web development practices",
      "Contributed to open-source projects and community initiatives",
      "Achieved 100% client satisfaction rating",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
    companyUrl: "https://webdevagency.com",
  },
];

export function Experience() {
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
            Work Experience
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            My professional journey and the experiences that shaped my career
          </p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-0 left-8 top-0 hidden w-0.5 bg-gradient-to-b from-blue-600 to-purple-600 md:block" />

            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative mb-12 md:mb-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 hidden h-4 w-4 rounded-full border-4 border-[--surface-secondary] bg-gradient-to-r from-blue-600 to-purple-600 dark:border-[--dark-surface-secondary] md:block" />

                <div className="rounded-xl bg-[--surface-primary] p-6 shadow-lg transition-all duration-300 hover:shadow-xl dark:bg-[--dark-surface-primary] md:ml-20">
                  <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="mb-1 text-xl font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                        {experience.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-[--text-secondary] dark:text-[--dark-text-secondary]">
                        <ButtonLink
                          href={experience.companyUrl}
                          target="_blank"
                          className="flex items-center space-x-1 transition-colors hover:text-blue-600"
                        >
                          <span className="font-medium">{experience.company}</span>
                          <ExternalLink size={14} />
                        </ButtonLink>
                        <div className="flex items-center space-x-1">
                          <MapPin size={14} />
                          <span className="text-sm">{experience.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center space-x-2 md:mt-0">
                      <Calendar
                        size={16}
                        className="text-[--text-tertiary] dark:text-[--dark-text-tertiary]"
                      />
                      <span className="text-sm font-medium text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                        {experience.period}
                      </span>
                      <span className="rounded-full bg-blue-600/10 px-2 py-1 text-xs text-blue-600 dark:text-blue-400">
                        {experience.type}
                      </span>
                    </div>
                  </div>

                  <p className="mb-4 leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    {experience.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="mb-2 text-sm font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li
                          key={achievementIndex}
                          className="flex items-start text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]"
                        >
                          <span className="mr-2 mt-1 text-blue-600">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-blue-600/20 bg-gradient-to-r from-blue-600/10 to-purple-600/10 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-center"
        >
          <ButtonLink
            href="/resume.pdf"
            target="_blank"
            className="inline-flex transform items-center space-x-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span>Download Resume</span>
            <ExternalLink size={16} />
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
