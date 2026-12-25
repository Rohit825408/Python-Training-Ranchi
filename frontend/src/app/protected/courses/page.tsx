"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import Link from "next/link";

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
    syllabus: ["Variables", "Control structures", "Functions", "OOP", "File handling"],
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
    syllabus: ["Flask setup", "Routing", "Templates", "Forms", "Database", "API"],
  },
];

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    level: "Beginner" as Course["level"],
    duration: "",
    rating: 0,
    students: 0,
    price: "",
    description: "",
    syllabus: [] as string[],
  });
  const [editing, setEditing] = useState<Course | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id));
    setShowModal(false);
  };

  const handleSave = (course: Course) => {
    const index = courses.findIndex((c) => c.id === course.id);
    if (index !== -1) {
      setCourses([...courses.slice(0, index), course, ...courses.slice(index + 1)]);
    } else {
      setCourses([course, ...courses]);
    }
    setForm({
      title: "",
      slug: "",
      level: "Beginner",
      duration: "",
      rating: 0,
      students: 0,
      price: "",
      description: "",
      syllabus: [],
    });
    setShowModal(false);
  };

  return (
    <main className="p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="flex items-center gap-2 hover:underline"
            >
              <Link
                href="/admin/courses/create"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors">
                Add Course
              </Link>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="ml-3"
              onClick={() => setCourses(MOCK_COURSES)}
            >
              Refresh
            </Button>
          </div>
        </div>

        <Card className="mb-6">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-medium text-gray-900">All Courses</h2>
            <span className="text-sm text-gray-500">{courses.length} courses</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full rounded-md">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Title</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Level</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Duration</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Students</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Rating</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="border-b transition-colors hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-900">{course.title}</td>
                    <td className="p-3">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        "bg-gray-100 text-gray-700",
                      )}>
                        {course.level}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-500">{course.duration}</td>
                    <td className="p-3 text-sm text-gray-500">{course.students}</td>
                    <td className="p-3">
                      <Rating rating={course.rating} className="w-2 h-2" />
                      <span className="text-xs text-gray-400 ml-1">{course.rating}</span>
                    </td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-500"
                        onClick={() => handleDelete(course.id)}
                      >
                        Delete
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80 ml-2"
                        onClick={() => setEditing(course)}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

 {/* Form Modal for Add/Edit */}
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.3 }}
          >
            <Card className="max-w-lg p-6 transform scale-95">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {editing ? "Edit Course" : "Add New Course"}
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editing) {
                    handleSave(editing);
                  } else {
                    const newCourse: Course = {
                      id: Date.now().toString(),
                      ...form,
                    };
                    setCourses([newCourse, ...courses]);
                  }
                  setShowModal(false);
                }}
              >
                <Input
                  placeholder="Course title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Course slug (e.g. python-programming-basics)"
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: e.target.value })
                  }
                  required
                />

                <select
                  value={form.level}
                  onChange={(e) =>
                    setForm({ ...form, level: e.target.value as Course["level"] })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>

                <Input
                  placeholder="Duration (e.g. 6 weeks)"
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Input
                  placeholder="Rating (0-5)"
                  value={form.rating.toString()}
                  onChange={(e) =>
                    setForm({ ...form, rating: Number(e.target.value) })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Input
                  placeholder="Number of students"
                  value={form.students.toString()}
                  onChange={(e) =>
                    setForm({ ...form, students: Number(e.target.value) })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Input
                  placeholder="Price (e.g. Free, ₹8,999)"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Textarea
                  placeholder="Description"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />

                <Input
                  placeholder="Syllabus item (add more below)"
                  value={form.syllabus[0] || ""}
                  onChange={(e) =>
                    setForm({ ...form, syllabus: [e.target.value, ...form.syllabus.slice(1)] })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />

                <Button
                  type="submit"
                  className="w-full mt-6"
                >
                  {editing ? "Update Course" : "Add Course"}
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </div>
    </main>
  );
}

interface RatingProps {
  rating: number;
  className?: string;
}

function Rating({ rating, className }: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex items-center gap-0.5 {className}">
      {Array(fullStars)
        .fill(null)
        .map((_, i) => (
          <svg
            key={i}
            className={`w-2 h-2 fill-current ${className ? className : ""}`}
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
          className={`w-2 h-2 fill-current ${className ? className : ""}`}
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
            className="w-2 h-2 fill-current opacity-30"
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