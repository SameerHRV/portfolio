"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "Tech Innovations Inc.",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "Working with this developer was an absolute pleasure. They delivered exceptional quality work on time and exceeded our expectations. Their attention to detail and technical expertise is outstanding.",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CTO",
    company: "StartupXYZ",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "One of the most talented developers I've worked with. They have a deep understanding of modern web technologies and always deliver clean, maintainable code. Highly recommended!",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Design Director",
    company: "Creative Agency",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "The collaboration was seamless. They perfectly translated our designs into pixel-perfect, responsive web applications. Their communication skills and technical abilities are top-notch.",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Founder",
    company: "E-commerce Solutions",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "They built our entire e-commerce platform from scratch. The result was a fast, secure, and user-friendly application that significantly boosted our sales. Exceptional work!",
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Marketing Director",
    company: "Digital Marketing Pro",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "The website they created for us not only looks amazing but also performs incredibly well. Our conversion rates increased by 40% after the launch. Professional and reliable!",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Operations Manager",
    company: "LogiTech Solutions",
    image: "/placeholder-user.jpg",
    rating: 5,
    content:
      "They developed a complex dashboard application for our operations team. The intuitive interface and robust functionality have streamlined our processes significantly.",
  },
];

export function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? "fill-current text-yellow-400" : "text-gray-300 dark:text-gray-600"
        }`}
      />
    ));
  };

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
            Client Testimonials
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[--text-secondary] dark:text-[--dark-text-secondary]">
            What my clients say about working with me
          </p>
        </motion.div>

        {/* Featured Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mb-16 max-w-4xl"
        >
          <div className="relative rounded-2xl bg-[--surface-secondary] p-8 shadow-lg dark:bg-[--dark-surface-secondary] md:p-12">
            <Quote
              className="absolute left-6 top-6 text-blue-600/20 dark:text-blue-400/20"
              size={48}
            />

            <div className="relative z-10">
              <div className="mb-6 flex">{renderStars(testimonials[currentIndex].rating)}</div>

              <blockquote className="mb-8 text-lg leading-relaxed text-[--text-primary] dark:text-[--dark-text-primary] md:text-xl">
                "{testimonials[currentIndex].content}"
              </blockquote>

              <div className="flex items-center">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  width={60}
                  height={60}
                  className="mr-4 rounded-full"
                />
                <div>
                  <div className="font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-[--text-secondary] dark:text-[--dark-text-secondary]">
                    {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="mt-6 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-blue-600 to-purple-600"
                    : "bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              className="transform rounded-xl bg-[--surface-secondary] p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-[--dark-surface-secondary]"
            >
              <div className="mb-4 flex">{renderStars(testimonial.rating)}</div>

              <blockquote className="mb-4 leading-relaxed text-[--text-secondary] dark:text-[--dark-text-secondary]">
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={40}
                  height={40}
                  className="mr-3 rounded-full"
                />
                <div>
                  <div className="text-sm font-semibold text-[--text-primary] dark:text-[--dark-text-primary]">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-[--text-tertiary] dark:text-[--dark-text-tertiary]">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <div className="mb-2 text-3xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Client Satisfaction
              </div>
            </div>
            <div>
              <div className="mb-2 text-3xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Projects Delivered
              </div>
            </div>
            <div>
              <div className="mb-2 text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                Support Available
              </div>
            </div>
            <div>
              <div className="mb-2 text-3xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-[--text-secondary] dark:text-[--dark-text-secondary]">
                On-Time Delivery
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
