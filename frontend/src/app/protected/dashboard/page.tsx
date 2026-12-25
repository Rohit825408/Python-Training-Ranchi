"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function DashboardOverviewPage() {
  const [showWelcome] = useState(true);

  const summaryData = [
    { title: "Total Students", value: "5,243", change: "+12%", icon: "📚" },
    { title: "Active Courses", value: "18", change: "+3", icon: "🎓" },
    { title: "New This Month", value: "47", change: "+8", icon: "🆕" },
    { title: "Blog Posts", value: "12", change: "+2", icon: "📝" },
  ];

  const recentActivities = [
    {
      id: 1,
      title: "New course enrollment",
      description: "John Doe enrolled in Python Programming Basics",
      time: "2 hours ago",
      icon: "📥",
    },
    {
      id: 2,
      title: "Blog post published",
      description: "Python Trends to Watch in 2024 went live",
      time: "5 hours ago",
      icon: "📝",
    },
    {
      id: 3,
      title: "Course updated",
      description: "Advanced Django Framework syllabus updated",
      time: "1 day ago",
      icon: "🔄",
    },
  ];

  return (
    <div className="min-h-screen bg-sidebar">
      <aside
        className="fixed left-0 top-0 h-full w-64 bg-sidebar/95 border-r border-border flex-shrink-0 transition-transform duration-300 sm:translate-x-0 md:translate-x-0"
        style={{ transform: "translateX(0)" }}
      >
        <div className="h-full flex flex-col p-4 pt-6">
          <div className="flex-shrink-0 mb-6">
            <span className="w-10 h-10 rounded-md bg-primary flex items-center justify-center font-medium text-sm">A</span>
            <h2 className="ml-3 text-lg font-bold text-foreground">Dashboard</h2>
          </div>

          <nav className="flex-1 flex flex-col gap-2">
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Dashboard</span>
              </Link>

            <Link
              href="/admin/courses"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Courses</span>
              </Link>

            <Link
              href="/admin/blogs"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Blogs</span>
              </Link>

            <Link
              href="/admin/enquiries"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Enquiries</span>
              </Link>

            <Link
              href="/admin/contacts"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Contacts</span>
              </Link>

            <Link
              href="/admin/settings"
              className={cn(
                "flex items-center rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors",
                "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground",
              )}>
                <span className="flex-1">Settings</span>
              </Link>
          </nav>
        </div>

        <div className="mt-auto pt-4 text-xs text-muted-foreground">
          <span>Version 1.0.0</span>
        </div>
      </aside>

      <div className="ml-64 flex-1 pt-8 px-4">
        <div className="max-w-7xl mx-auto">
          {showWelcome && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-bold text-gray-900">Welcome Back</h1>
              <p className="text-lg text-gray-500">
                Here's an overview of your admin dashboard activity.
              </p>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {summaryData.map((item) => (
              <motion.div
                key={item.title}
                className="rounded-lg border border-border bg-white p-6 shadow-sm"
                animate={{ opacity: [0, 1], y: [20, 0] }}
                transition={{ duration: 0.5, delay: item.title.charCodeAt(0) * 0.05 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59, 130, 246, 0.1)" }}>
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <h3 className="font-medium text-gray-500">{item.title}</h3>
                </div>

                <div className="text-3xl md:text-5xl font-bold text-primary">{item.value}</div>

                {item.change && (
                  <p className={cn(
                    "mt-2 text-sm",
                    item.change.startsWith("+") ? "text-green-600" : "text-red-600",
                  )}>
                    {item.change}
                  </p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-lg border border-border bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 rounded-md p-3 bg-gray-50"
                  >
                    <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(59, 130, 246, 0.1)" }}>
                      <span className="text-lg">{activity.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-400">{activity.description}</p>
                    </div>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-lg border border-border bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>

              <div className="grid grid-cols-2 gap-3">
                <button className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  Add Course
                </button>
                <button className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  Add Blog
                </button>
                <button className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  View Enquiries
                </button>
                <button className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors">
                  New Submission
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}