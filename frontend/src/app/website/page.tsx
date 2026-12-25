"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface OrbitalParticle {
  id: number;
  radius: number;
  speed: number;
  delay: number;
  opacity: number;
}

const ORBITAL_PARTICLES: OrbitalParticle[] = [
  { id: 1, radius: 40, speed: 0.8, delay: 0, opacity: 0.4 },
  { id: 2, radius: 25, speed: 1.2, delay: 0.2, opacity: 0.3 },
  { id: 3, radius: 50, speed: 0.6, delay: 0.4, opacity: 0.5 },
  { id: 4, radius: 30, speed: 1.5, delay: 0.1, opacity: 0.2 },
];

const PARTICLE_COUNT = 16;

const colors = ["rgba(100, 116, 139, 0.3)", "rgba(147, 197, 253, 0.2)", "rgba(236, 72, 153, 0.2)", "rgba(251, 191, 36, 0.2)"];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <AnimatePresence>
        <div
          key="hero"
          className="relative min-h-[700px] overflow-hidden bg-gradient-to-b from-background via-muted-100 to-white"
        >
          {/* Orbital background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {Array(PARTICLE_COUNT)
              .fill(null)
              .map((_, i) => {
                const particle = ORBITAL_PARTICLES[i % ORBITAL_PARTICLES.length];
                const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
                const radius = 150 + ((i * 37) % 100);
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      width: particle.radius * 2,
                      height: particle.radius * 2,
                      left: `50%`,
                      top: `50%`,
                      transform: `translate(${x}px, ${y}px) rotate(${i * 20}deg)`,
                      borderRadius: "50%",
                      backgroundColor: colors[i % colors.length],
                      opacity: particle.opacity,
                    }}
                    animate={{
                      rotate: [0, 360],
                      transition: {
                        duration: particle.speed,
                        repeat: Infinity,
                        delay: particle.delay,
                      },
                    }}
                  />
                );
              })}
          </div>

          {/* Floating decorative circles */}
          <div className="absolute -bottom-6 -right-6 hidden md:block">
            <motion.div
              className="absolute rounded-full opacity-20"
              style={{
                width: "200px",
                height: "200px",
                backgroundColor: "rgba(147, 197, 253, 0.15)",
              }}
              animate={{
                rotate: [0, 360],
                transition: { duration: 20, repeat: Infinity },
              }}
            />
          </div>

          <div className="relative h-full flex items-center justify-center px-4">
            <div className="max-w-7xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 tracking-tight leading-none mb-4">
                Master Python<br />
                in Ranchi
              </h1>

              <p className="text-2xl md:text-3xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Comprehensive Python programming training from basic syntax to advanced frameworks. Join thousands of students and accelerate your career.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/courses"
                  className={cn(
                    "bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors",
                  )}
                >
                  View Courses
                </Link>
<Link
              href="/about"
              className={cn(
                    "border-2 border-border rounded-full px-8 py-4 text-lg font-medium text-gray-600 hover:bg-gray-50 transition-colors",
                  )}
                >
                  About Us
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="group rounded-lg border border-border p-6 hover:bg-primary/5 transition-colors cursor-pointer">
                  <div className="h-12 flex items-center justify-center group-hover:text-primary transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253a1 1 0 01.897.393l4.548 1.433a1 1 0 01-.305 1.418l-4.548 1.433a1 1 0 01-.795-.05l4.218-4.186a1 1 0 01.102.852l-4.218 4.185a1 1 0 01-.796 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19.05a1 1 0 01-.897-.393l-4.548-1.433a1 1 0 01.305-1.418l4.548-1.433a1 1 0 01.795 0l4.548 1.433a1 1 0 01-.305 1.418l-4.548 1.433zm0 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">Beginner to Advanced</h3>
                  <p className="mt-2 text-sm text-gray-500">Start from scratch or level up your skills</p>
                </div>

                <div className="group rounded-lg border border-border p-6 hover:bg-primary/5 transition-colors cursor-pointer">
                  <div className="h-12 flex items-center justify-center group-hover:text-primary transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0a2 2 0 012 2h2a2 2 0 012-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14m0-7l3 3h9a2 2 0 002-2v-6l-3-3zm-6 3h6m4-6v6m0-6h6m-6 3l-3 3m3-3l3-3"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">Hands-on Projects</h3>
                  <p className="mt-2 text-sm text-gray-500">Build real-world Python projects</p>
                </div>

                <div className="group rounded-lg border border-border p-6 hover:bg-primary/5 transition-colors cursor-pointer">
                  <div className="h-12 flex items-center justify-center group-hover:text-primary transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16l-4 4L7 9m3-3m10 3L21 12m0 0l-4-4m4 4H7m6 4v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v10m5 5a2 2 0 012 2h2m0 0a2 2 0 01-2 2h-2m0 0A2 2 0 019 10a2 2 0 012-2h2m-3-8v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H8a2 2 0 00-2 2v6"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">Job-Ready Skills</h3>
                  <p className="mt-2 text-sm text-gray-500">Skills that employers want</p>
                </div>
              </div>
            </div>

            {/* CTA badge */}
            <motion.div
              className="absolute -inset-2 rounded-3xl opacity-10 blur-2xl"
              animate={{
                scale: [1, 1.05],
                transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </div>
        </div>
      </AnimatePresence>

      {/* Stats section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.1, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">500+</div>
              <div className="text-sm text-gray-500 mt-1">Students Trained</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.2, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">15</div>
              <div className="text-sm text-gray-500 mt-1">Courses Offered</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.3, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">98%</div>
              <div className="text-sm text-gray-500 mt-1">Placement Rate</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.4, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">20+</div>
              <div className="text-sm text-gray-500 mt-1">Experienced Trainers</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses highlights section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Our Courses</h2>
              <p className="text-lg text-gray-500">Explore our comprehensive Python course catalog designed for all skill levels.</p>
            </div>
            <Link
              href="/courses"
              className={cn(
                "bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors",
              )}
            >
              View All Courses
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CourseCard
              title="Python Programming Basics"
              level="Beginner"
              duration="6 weeks"
              rating={4.8}
              students="200+"
              description="Learn Python fundamentals including variables, control structures, functions, and object-oriented programming."
            />
            <CourseCard
              title="Python Web Development with Flask"
              level="Intermediate"
              duration="8 weeks"
              rating={4.7}
              students="150+"
              description="Build dynamic web applications using Flask framework, APIs, and database integration."
            />
            <CourseCard
              title="Data Science with Python"
              level="Intermediate"
              duration="12 weeks"
              rating={4.9}
              students="180+"
              description="Data analysis, visualization, machine learning, and pandas for data science projects."
            />
            <CourseCard
              title="Python Automation & Scripting"
              level="Beginner"
              duration="4 weeks"
              rating={4.6}
              students="120+"
              description="Automate repetitive tasks, file handling, web scraping, and system administration."
            />
            <CourseCard
              title="Advanced Django Framework"
              level="Advanced"
              duration="10 weeks"
              rating={4.8}
              students="100+"
              description="Build robust web applications with Django ORM, authentication, REST APIs, and deployment."
            />
            <CourseCard
              title="Python for Machine Learning"
              level="Advanced"
              duration="12 weeks"
              rating={4.9}
              students="80+"
              description="Scikit-learn, model training, evaluation, and deployment of ML models."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

interface CourseCardProps {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  students: string;
  description: string;
}

function CourseCard({ title, level, duration, rating, students, description }: CourseCardProps) {
  return (
    <motion.div
      className="group rounded-lg border border-border bg-white p-6 hover:bg-gray-50 transition-colors cursor-pointer"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 flex items-center justify-center rounded-md mb-4 group-hover:bg-primary/10 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16l-4 4L7 9m3-3m10 3L21 12m0 0l-4-4m4 4H7m6 4v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v10m5 5a2 2 0 012 2h2m0 0a2 2 0 01-2 2h-2m0 0A2 2 0 019 10a2 2 0 012-2h2m-3-8v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H8a2 2 0 00-2 2v6"
            />
          </svg>
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">{level}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19v2m0 0L7 9m0 5l7-7m0 0L17 15m0 0l-7 7m0-7h2" />
          </svg>
          <span className="text-sm text-gray-400">{duration}</span>
        </div>

        <div className="flex items-center gap-1">
          <Rating rating={rating} />
          <span className="text-xs text-gray-400">{students}</span>
        </div>
      </div>
    </motion.div>
  );
}

function Rating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  const starColor = "bg-amber-200";

  return (
    <div className="flex items-center gap-0.5">
      {Array(fullStars)
        .fill(null)
        .map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 fill-current"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z"
            />
          </svg>
        ))}

      {hasHalfStar && (
        <svg
          key="half"
          className={`w-4 h-4 fill-current ${starColor}`}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z"
          />
        </svg>
      )}

      {Array(emptyStars)
        .fill(null)
        .map((_, i) => (
          <svg
            key={`empty-${i}`}
            className="w-4 h-4 fill-current opacity-30"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z"
            />
          </svg>
        ))}
    </div>
  );
}