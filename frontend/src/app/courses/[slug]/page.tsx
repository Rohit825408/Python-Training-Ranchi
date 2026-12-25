"use client";

import Link from "next/link";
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
  syllabus: string[];
  prerequisites: string[];
  outcomes: string[];
  instructor: {
    name: string;
    bio: string;
  };
}

const MOCK_COURSES: Record<string, Course> = {
  "python-programming-basics": {
    id: "1",
    title: "Python Programming Basics",
    slug: "python-programming-basics",
    level: "Beginner",
    duration: "6 weeks",
    rating: 4.8,
    students: 200,
    price: "Free",
    description: "Learn Python fundamentals including variables, control structures, functions, and object-oriented programming.",
    syllabus: [
      "Introduction to Python and setup",
      "Variables and data types",
      "Control structures (if, else, loops)",
      "Functions and modules",
      "Object-oriented programming basics",
      "File handling and error handling",
    ],
    prerequisites: ["No prior programming experience needed"],
    outcomes: [
      "Write Python scripts independently",
      "Understand core programming concepts",
      "Build basic automation scripts",
    ],
    instructor: {
      name: "Rohit Sharma",
      bio: "Full-stack Python developer with 5 years of experience",
    },
  },
  "python-web-development-flask": {
    id: "2",
    title: "Python Web Development with Flask",
    slug: "python-web-development-flask",
    level: "Intermediate",
    duration: "8 weeks",
    rating: 4.7,
    students: 150,
    price: "₹8,999",
    description: "Build dynamic web applications using Flask framework, APIs, and database integration.",
    syllabus: [
      "Flask fundamentals and routing",
      "Templates with Jinja2",
      "Form handling and validation",
      "Database integration with SQLite",
      "User authentication and authorization",
      "API development and deployment",
    ],
    prerequisites: ["Basic Python knowledge"],
    outcomes: [
      "Build and deploy Flask web applications",
      "Create and manage databases",
      "Implement user authentication",
    ],
    instructor: {
      name: "Priya Singh",
      bio: "Full-stack developer specializing in Flask",
    },
  },
  "data-science-with-python": {
    id: "3",
    title: "Data Science with Python",
    slug: "data-science-with-python",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.9,
    students: 180,
    price: "₹12,999",
    description: "Data analysis, visualization, machine learning, and pandas for data science projects.",
    syllabus: [
      "NumPy and Pandas fundamentals",
      "Data visualization with Matplotlib and Seaborn",
      "Exploratory data analysis",
      "Machine learning basics",
      "Model training and evaluation",
      "Project: Predictive analytics dashboard",
    ],
    prerequisites: ["Basic Python knowledge"],
    outcomes: [
      "Perform data analysis and visualization",
      "Build and evaluate machine learning models",
      "Create data science projects",
    ],
    instructor: {
      name: "Amit Patel",
      bio: "Data scientist with 4 years of experience",
    },
  },
  "python-automation-scripting": {
    id: "4",
    title: "Python Automation & Scripting",
    slug: "python-automation-scripting",
    level: "Beginner",
    duration: "4 weeks",
    rating: 4.6,
    students: 120,
    price: "₹5,999",
    description: "Automate repetitive tasks, file handling, web scraping, and system administration.",
    syllabus: [
      "Introduction to automation",
      "File system automation",
      "Web scraping with BeautifulSoup",
      "Working with APIs",
      "Task scheduling and cron jobs",
      "Project: Automated report generator",
    ],
    prerequisites: ["Basic Python knowledge"],
    outcomes: [
      "Automate daily repetitive tasks",
      "Build web scrapers",
      "Create automated reporting systems",
    ],
    instructor: {
      name: "Neha Roy",
      bio: "DevOps engineer and Python automation specialist",
    },
  },
  "advanced-django-framework": {
    id: "5",
    title: "Advanced Django Framework",
    slug: "advanced-django-framework",
    level: "Advanced",
    duration: "10 weeks",
    rating: 4.8,
    students: 100,
    price: "₹14,999",
    description: "Build robust web applications with Django ORM, authentication, REST APIs, and deployment.",
    syllabus: [
      "Advanced Django ORM and queries",
      "Class-based views and mixins",
      "REST API with Django REST Framework",
      "Authentication and permissions",
      "Deployment and Docker",
      "Project: Complete CMS application",
    ],
    prerequisites: ["Intermediate Python and Django knowledge"],
    outcomes: [
      "Build production-ready Django applications",
      "Create and consume REST APIs",
      "Deploy applications with Docker",
    ],
    instructor: {
      name: "Rohit Sharma",
      bio: "Senior Django developer with 7 years of experience",
    },
  },
  "python-for-machine-learning": {
    id: "6",
    title: "Python for Machine Learning",
    slug: "python-for-machine-learning",
    level: "Advanced",
    duration: "12 weeks",
    rating: 4.9,
    students: 80,
    price: "₹16,999",
    description: "Scikit-learn, model training, evaluation, and deployment of ML models.",
    syllabus: [
      "Python for data science setup",
      "Exploratory data analysis",
      "Supervised learning algorithms",
      "Unsupervised learning algorithms",
      "Model evaluation and tuning",
      "Project: ML model deployment",
    ],
    prerequisites: ["Intermediate Python and statistics"],
    outcomes: [
      "Build and deploy ML models",
      "Evaluate model performance",
      "Deploy models using Flask or FastAPI",
    ],
    instructor: {
      name: "Dr. Singh",
      bio: "Machine learning researcher and educator",
    },
  },
};

export default function CourseDetailsPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const course = MOCK_COURSES[slug] ?? null;

  if (!course) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-xl text-gray-600">Loading course details...</h2>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <nav className="flex flex-col md:flex-row mb-8" aria-label="breadcrumb">
          <ol className="flex flex-col md:flex-row gap-2 px-2">
            <li>
              <Link
                href="/"
                className="text-sm text-gray-500 hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <span className="text-sm text-gray-400">/</span>
            </li>
            <li>
              <Link
                href="/courses"
                className="text-sm text-gray-500 hover:text-primary transition-colors">
                Courses
              </Link>
            </li>
            <li>
              <span className="text-sm text-gray-400">/</span>
            </li>
            <li>
              <span className="text-sm font-medium text-gray-900">{course.title}</span>
            </li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent"></div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-6">{course.title}</h2>

              <div className="flex items-center gap-2 mt-4">
                <span className={cn(
                  "text-sm font-medium",
                  "bg-primary/10 text-primary",
                )}>
                  {course.level}
                </span>

                <div className="flex gap-1">
                  {Array(5)
                    .fill(null)
                    .map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3 h-3 fill-current ${
                          i < course.rating ? "text-amber-400" : "text-gray-300"
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l5.86-1.05L22 9.27l-5.94 2.12L12 5.24l-5.86 1.05L12 4.2l1.18-6.88L2 9.24l6.92-1.56L12 2z"
                        />
                      </svg>
                    ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8l-1 3-1-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 21h8l-1-3-1 3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 14h.01M18 14h.01M8 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6l-2-2l-2-4l-3-6l-2 2l+2+2l+2+4l+3-6l-2-2l-2+2l-2+4" />
                </svg>
                <span className="text-sm text-gray-500">{course.students} students</span>
              </div>

              <div className="mt-6 text-sm text-gray-500">
                <span>{course.duration}</span>
              </div>

              <div className="mt-8 p-4 bg-primary/5 rounded-border">
                <h4 className="font-medium text-primary mb-2">Price</h4>
                <p className="text-lg font-medium">{course.price}</p>
              </div>

              <button
                onClick={() => {
                  // TODO: Implement enrollment
                }}
                className="mt-6 w-full rounded-md bg-primary px-4 py-2 text-white font-medium hover:bg-primary/90 transition-colors">
                Enroll Now
              </button>
            </div>
          </div>

          <div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Course Syllabus</h3>

              <ol className="space-y-3">
                {course.syllabus.map((topic, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 bg-primary/10">
                      <span className="text-sm font-medium text-primary">{i + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{topic}</p>
                      <p className="text-xs text-gray-500">{course.prerequisites[i] || ""}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <details className="mt-6 pt-6 border-t border-gray-100">
                <summary className="cursor-pointer text-sm text-gray-500">
                  View prerequisites
                </summary>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-500">
                  {course.prerequisites.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </details>
            </div>

            <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Outcomes</h3>

              <ul className="space-y-3">
                {course.outcomes.map((outcome, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l13-13l-13-13l3.5 3.5L5 3l13.38 13.38L5 13z"
                      />
                    </svg>
                    <span className="font-medium text-gray-900">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}