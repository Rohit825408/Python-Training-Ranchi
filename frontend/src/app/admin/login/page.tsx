"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AdminLoginForm {
  email: string;
  password: string;
}

export default function AdminLoginPage() {
  const [form, setForm] = useState<AdminLoginForm>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock login - redirect to dashboard on success
    setLoading(false);
    // In real app: call auth API and set session
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted-100 to-white p-4">
        <div className="max-w-md w-full space-y-8">
          <div>
            <motion.h1
              className="text-3xl font-bold text-gray-900"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Admin Login
            </motion.h1>

            <p className="text-muted-foreground mb-8">
              Sign in to access the admin dashboard
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email address
                </label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                  disabled={loading}
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {error && (
              <p className="text-red-600 text-sm mb-4">{error}</p>
            )}

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?{" "}
                <Link
                  href="/"
                  className="font-medium text-primary hover:text-primary/90 transition-colors"
                >
                  Go to homepage
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}