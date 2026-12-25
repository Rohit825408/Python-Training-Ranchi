"use client";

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
];

interface BlogDetailsPageProps {
  params: { slug: string };
}

export default function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { slug } = params;
  const post = MOCK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-xl text-gray-600">Loading blog post...</h2>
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
                href="/blog"
                className="text-sm text-gray-500 hover:text-primary transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <span className="text-sm text-gray-400">/</span>
            </li>
            <li>
              <span className="text-sm font-medium text-gray-900">{post.title}</span>
            </li>
          </ol>
        </nav>

        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="aspect-w-16 aspect-h-9 rounded-md overflow-hidden mb-6">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-gray-500">{post.category}</span>
            <span className="text-sm text-gray-400 ml-auto">{post.readingTime}</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

          <div className="text-sm text-gray-500 mb-6">
            <span>Author: {post.author}</span>
            <span className="ml-4">on {post.date}</span>
          </div>

          <div className="prose max-w-none">
            {post.content}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-primary/5 px-3 py-1 text-xs text-primary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}