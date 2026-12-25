"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

const MOCK_CONTACT_SUBMISSIONS: ContactSubmission[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    subject: "Course Inquiry",
    message: "I want to know more about the Python courses.",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91 98765 43211",
    subject: "Placement Assistance",
    message: "Do you provide placement assistance after the course?",
    createdAt: "2024-01-19",
  },
  {
    id: "3",
    name: "Mike Brown",
    email: "mike@example.com",
    phone: "+91 98765 43212",
    subject: "General Query",
    message: "What are the class timings?",
    createdAt: "2024-01-18",
  },
];

export default function AdminContactsPage() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(
    MOCK_CONTACT_SUBMISSIONS
  );
  const [editing, setEditing] = useState<ContactSubmission | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleDelete = (id: string) => {
    setSubmissions(submissions.filter((s) => s.id !== id));
    setShowModal(false);
  };

  return (
    <div className="ml-64 flex-1">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Contact Submissions</h1>
        </div>

        <Card className="mb-6">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h2 className="font-medium text-gray-900">All Submissions</h2>
            <span className="text-sm text-gray-500">{submissions.length} submissions</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full rounded-md">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Name</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Email</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Subject</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Created</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission) => (
                  <tr key={submission.id} className="border-b transition-colors hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-900">{submission.name}</td>
                    <td className="p-3 text-sm text-gray-500">{submission.email}</td>
                    <td className="p-3 text-sm text-gray-500">{submission.subject}</td>
                    <td className="p-3 text-sm text-gray-500">{submission.createdAt}</td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-500 mr-2"
                        onClick={() => handleDelete(submission.id)}
                      >
                        Delete
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80"
                        onClick={() => setEditing(submission)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Submission Details Modal */}
        {editing && showModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.3 }}
          >
            <Card className="max-w-lg p-6 transform scale-95">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Submission Details</h2>

              <div className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">Name</p>
                  <p className="text-lg text-gray-500">{editing.name}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-lg text-gray-500">{editing.email}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-lg text-gray-500">{editing.phone || "Not provided"}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Subject</p>
                  <p className="text-lg text-gray-500">{editing.subject}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Message</p>
                  <p className="text-lg text-gray-500">{editing.message}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Created At</p>
                  <p className="text-lg text-gray-500">{editing.createdAt}</p>
                </div>
              </div>

              <Button
                onClick={() => setEditing(null)}
                variant="outline"
                size="sm"
                className="mt-4 w-full"
              >
                Close
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}