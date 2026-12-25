"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  date: string;
  readingTime: string;
  category: string;
}

const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Python Trends to Watch in 2024",
    slug: "python-trends-2024",
    excerpt: "Discover the latest Python trends and technologies that will shape the development landscape this year, from type hints to AI integration.",
    coverImage: "/placeholder-blog-1.jpg",
    author: "Priya Singh",
    date: "February 15, 2024",
    readingTime: "8 min read",
    category: "Development",
  },
  {
    id: "2",
    title: "Building Your First Flask API",
    slug: "building-first-flask-api",
    excerpt: "A step-by-step guide to creating a RESTful API with Flask, from project setup to deployment on PythonAnywhere.",
    coverImage: "/placeholder-blog-2.jpg",
    author: "Rohit Sharma",
    date: "January 20, 2024",
    readingTime: "12 min read",
    category: "Web Development",
  },
  {
    id: "3",
    title: "Python Data Visualization Handbook",
    slug: "python-data-visualization-handbook",
    excerpt: "Master data visualization with Python using Matplotlib, Seaborn, and Plotly. Create stunning charts and interactive dashboards.",
    coverImage: "/placeholder-blog-3.jpg",
    author: "Amit Patel",
    date: "December 10, 2023",
    readingTime: "15 min read",
    category: "Data Science",
  },
  {
    id: "4",
    title: "Automating Routine Tasks with Python",
    slug: "automating-routine-tasks",
    excerpt: "Learn how to automate repetitive daily tasks using Python scripts. From file management to web scraping, boost your productivity.",
    coverImage: "/placeholder-blog-4.jpg",
    author: "Neha Roy",
    date: "November 2, 2023",
    readingTime: "6 min read",
    category: "Productivity",
  },
  {
    id: "5",
    title: "Introduction to Machine Learning with Scikit-Learn",
    slug: "machine-learning-scikit-learn",
    excerpt: "Get started with machine learning in Python using Scikit-Learn. From data preprocessing to model evaluation and deployment.",
    coverImage: "/placeholder-blog-5.jpg",
    author: "Dr. Singh",
    date: "October 18, 2023",
    readingTime: "20 min read",
    category: "Machine Learning",
  },
  {
    id: "6",
    title: "Python Best Practices and Patterns",
    slug: "python-best-practices",
    excerpt: "Writing clean, maintainable, and Pythonic code. Learn the best practices and design patterns every Python developer should know.",
    coverImage: "/placeholder-blog-6.jpg",
    author: "Priya Singh",
    date: "September 5, 2023",
    readingTime: "10 min read",
    category: "Development",
  },
];

export default function BlogPage() {
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const filteredPosts = filterCategory === null
    ? MOCK_BLOG_POSTS
    : MOCK_BLOG_POSTS.filter((post) => post.category === filterCategory);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Blog</h1>
            <p className="text-lg text-gray-500">Read our latest articles about Python programming, tutorials, and industry insights.</p>
          </div>

          <div className="flex gap-2">
            <select
              value={filterCategory ?? "null"}
              onChange={(e) =>
                setFilterCategory(e.target.value === "null" ? null : e.target.value)
              }
              className="rounded-lg border bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="null">All Categories</option>
              <option value="Development">Development</option>
              <option value="Data Science">Data Science</option>
              <option value="Web Development">Web Development</option>
              <option value="Productivity">Productivity</option>
              <option value="Machine Learning">Machine Learning</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              className="group rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300"
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
            >
              <div className="aspect-w-16 aspect-h-9 relative overflow-hidden bg-gray-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2 py-1 bg-primary/90 text-xs text-primary-foreground rounded">
                  {post.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900 line-clamp-2">{post.title}</h3>
                <p className="mt-3 text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
              </div>

              <div className="p-5 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium">{post.author.charAt(0)}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">{post.author}</span>
                    <span className="text-sm text-gray-400 ml-2">{post.date}</span>
                  </div>
                  <span className="text-sm text-gray-400 ml-auto">{post.readingTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}