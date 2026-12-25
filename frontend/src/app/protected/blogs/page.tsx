"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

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
  content: string;
  tags: string[];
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
    content: "# Python Trends to Watch in 2024\n\nPython continues to dominate the programming world, and 2024 is no exception.",
    tags: ["Python", "Trends", "2024"],
  },
  {
    id: "2",
    title: "Building Your First Flask API",
    slug: "building-first-flask-api",
    excerpt: "A step-by-step guide to creating a RESTful API with Flask, from project setup to deployment.",
    coverImage: "/placeholder-blog-2.jpg",
    author: "Rohit Sharma",
    date: "January 20, 2024",
    readingTime: "12 min read",
    category: "Web Development",
    content: "# Building Your First Flask API\n\nA step-by-step guide...",
    tags: ["Flask", "API", "Python"],
  },
];

const categories = ["Development", "Data Science", "Web Development", "Productivity", "Machine Learning"];

export default function AdminBlogsPage() {
  const [posts, setPosts] = useState<BlogPost[]>(MOCK_BLOG_POSTS);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    coverImage: "",
    author: "",
    category: categories[0],
    content: "",
    tags: [] as string[],
    readingTime: "",
  });

  const handleDelete = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    setShowModal(false);
  };

  return (
    <main className="p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>

          <Button
            asChild
            className="flex items-center gap-2"
          >
            <Link
              href="/admin/blogs/create"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors">
              Add Blog
            </Link>
          </Button>
        </div>

        <Card className="mb-6">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-medium text-gray-900">All Blog Posts</h2>
            <span className="text-sm text-gray-500">{posts.length} posts</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full rounded-md">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Title</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Category</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Author</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Date</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b transition-colors hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-900">{post.title}</td>
                    <td className="p-3">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        "bg-gray-100 text-gray-700",
                      )}>
                        {post.category}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-500">{post.author}</td>
                    <td className="p-3 text-sm text-gray-500">{post.date}</td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-500"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80 ml-2"
                        onClick={() => {
                          setEditing(post);
                          setShowModal(true);
                        }}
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
                {editing ? "Edit Blog Post" : "Add New Blog Post"}
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <Input
                  placeholder="Post title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Slug (e.g. python-trends-2024)"
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: e.target.value })
                  }
                  required
                />

                <Input
                  placeholder="Excerpt"
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />

                <Input
                  placeholder="Cover Image URL"
                  value={form.coverImage}
                  onChange={(e) =>
                    setForm({ ...form, coverImage: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Input
                  placeholder="Author name"
                  value={form.author}
                  onChange={(e) =>
                    setForm({ ...form, author: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <Textarea
                  placeholder="Content"
                  rows={5}
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />

                <Input
                  placeholder="Tags (comma-separated)"
                  value={form.tags.join(", ")}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tags: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter((t) => t),
                    })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />

                <Input
                  placeholder="Reading time (e.g. 5 min read)"
                  value={form.readingTime}
                  onChange={(e) =>
                    setForm({ ...form, readingTime: e.target.value })
                  }
                  className="mt-2 block w-full rounded-md border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <Button
                  type="submit"
                  className="w-full mt-6"
                >
                  {editing ? "Update Post" : "Add Post"}
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </div>
    </main>
  );
}