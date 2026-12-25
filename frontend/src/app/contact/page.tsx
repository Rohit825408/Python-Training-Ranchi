"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Mock form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setSubmitting(false);
    setStatus("success");

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Contact Us</h1>
            <p className="text-lg text-gray-500">Get in touch with Python Training Ranchi for inquiries about our courses.</p>
          </div>
        </div>

        {status === "success" && (
          <motion.div
            className="rounded-lg border border-border bg-green-50 p-6 mb-8"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-green-600 mb-2">Thank you! Your message has been sent successfully.</p>
            <p className="text-sm text-green-500">
              We'll get back to you within 24 hours.
            </p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-lg p-8 shadow-sm max-w-md mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Input
              type="text"
              name="name"
              placeholder="Full name"
              required
              disabled={submitting}
            />
            <Input
              type="email"
              name="email"
              placeholder="Email address"
              required
              disabled={submitting}
            />
          </div>

          <Input
            type="text"
            name="phone"
            placeholder="Phone number (optional)"
            disabled={submitting}
          />

          <Textarea
            name="subject"
            placeholder="Subject (optional)"
            rows={3}
            disabled={submitting}
          />

          <Textarea
            name="message"
            placeholder="Your message"
            rows={5}
            required
            disabled={submitting}
          />

          <Button
            type="submit"
            disabled={submitting}
            className="w-full mt-6"
          >
            {submitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </main>
  );
}