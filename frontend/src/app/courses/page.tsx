"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Course {
  id: string;
  title: string;
  slug: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  students: number;
  price: string;
  description: string;
}

const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Python Programming Basics",
    slug: "python-programming-basics",
    level: "Beginner",
    duration: "6 weeks",
    rating: 4.8,
    students: 200,
    price: "Free",
    description: "Learn Python fundamentals including variables, control structures, functions, and object-oriented programming.",
  },
  {
    id: "2",
    title: "Python Web Development with Flask",
    slug: "python-web-development-flask",
    level: "Intermediate",
    duration: "8 weeks",
    rating: 4.7,
    students: 150,
    price: "₹8,999",
    description: "Build dynamic web applications using Flask framework, APIs, and database integration.",
  },
  {
    id: "3",
    title: "Data Science with Python",
    slug: "data-science-with-python",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.9,
    students: 180,
    price: "₹12,999",
    description: "Data analysis, visualization, machine learning, and pandas for data science projects.",
  },
  {
    id: "4",
    title: "Python Automation & Scripting",
    slug: "python-automation-scripting",
    level: "Beginner",
    duration: "4 weeks",
    rating: 4.6,
    students: 120,
    price: "₹5,999",
    description: "Automate repetitive tasks, file handling, web scraping, and system administration.",
  },
  {
    id: "5",
    title: "Advanced Django Framework",
    slug: "advanced-django-framework",
    level: "Advanced",
    duration: "10 weeks",
    rating: 4.8,
    students: 100,
    price: "₹14,999",
    description: "Build robust web applications with Django ORM, authentication, REST APIs, and deployment.",
  },
  {
    id: "6",
    title: "Python for Machine Learning",
    slug: "python-for-machine-learning",
    level: "Advanced",
    duration: "12 weeks",
    rating: 4.9,
    students: 80,
    price: "₹16,999",
    description: "Scikit-learn, model training, evaluation, and deployment of ML models.",
  },
];

export default function CoursesPage() {
  const [filterLevel, setFilterLevel] = useState<"Beginner" | "Intermediate" | "Advanced" | "all">(
    "all"
  );

  const filteredCourses = filterLevel === "all"
    ? MOCK_COURSES
    : MOCK_COURSES.filter((course) => course.level === filterLevel);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Our Courses</h1>
            <p className="text-lg text-gray-500">Explore our comprehensive Python course catalog designed for all skill levels.</p>
          </div>

          <div className="flex gap-2">
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target as unknown as "Beginner" | "Intermediate" | "Advanced" | "all")}
              className="rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function CourseCard({ course }: { course: Course }) {
  return (
    <motion.div
      className="group rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="aspect-w-16 aspect-h-9 bg-gray-100">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-medium text-gray-900 line-clamp-2">{course.title}</h3>

        <p className="mt-3 text-sm text-gray-500 line-clamp-2">
          {course.description}
        </p>
      </div>

      <div className="p-5 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500">{course.level}</span>
            <svg className="w-3 h-3 fill-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19v2m0 0L7 9m0 5l7-7m0 0L17 15m0 0l-7 7m0-7h2" />
            </svg>
            <span>{course.duration}</span>
          </div>

          <div className="flex items-center gap-1">
            <Rating rating={course.rating} />
            <span className="text-xs text-gray-400">{course.students} students</span>
          </div>
        </div>

        <div className="mt-4">
          <span className={cn(
            "px-3 py-1 rounded text-xs font-medium",
            course.price === "Free" ? "bg-green-100 text-green-800" : "bg-primary text-primary-foreground",
          )}>
            {course.price}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function Rating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex items-center gap-0.5">
      {Array(fullStars)
        .fill(null)
        .map((_, i) => (
          <svg
            key={i}
            className="w-3 h-3 fill-current text-amber-500"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
          </svg>
        ))}

      {hasHalfStar && (
        <svg
          key="half"
          className="w-3 h-3 fill-current text-amber-500"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
        </svg>
      )}

      {Array(emptyStars)
        .fill(null)
        .map((_, i) => (
          <svg
            key={`empty-${i}`}
            className="w-3 h-3 fill-current opacity-30"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z" />
          </svg>
        ))}
    </div>
  );
}