
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type EnquiryStatus = "new" | "contacted" | "enrolled" | "closed";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestedCourse: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

const MOCK_ENQUIRIES: Enquiry[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    phone: "+91 98765 43210",
    interestedCourse: "Python Programming Basics",
    message: "I'm interested in learning Python from basics. Please send me course details.",
    status: "new",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    phone: "+91 98765 43211",
    interestedCourse: "Advanced Django Framework",
    message: "Want to build APIs with Django. Need more information about the syllabus.",
    status: "contacted",
    createdAt: "2024-01-14",
  },
  {
    id: "3",
    name: "Carol Davids",
    email: "carol@example.com",
    phone: "+91 98765 43212",
    interestedCourse: "Data Science with Python",
    message: "Career switcher looking for data science training.",
    status: "new",
    createdAt: "2024-01-13",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  interestedCourse: "",
  message: "",
  status: "new" as EnquiryStatus,
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(MOCK_ENQUIRIES);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState<Enquiry | null>(null);
  const [showModal, setShowModal] = useState(false);

  const openNewEnquiry = () => {
    setEditing(null);
    setForm(initialForm);
    setShowModal(true);
  };

  const openEditEnquiry = (enquiry: Enquiry) => {
    setEditing(enquiry);
    setForm({
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      interestedCourse: enquiry.interestedCourse,
      message: enquiry.message,
      status: enquiry.status,
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    setEnquiries((previous) =>
      previous.filter((enquiry) => enquiry.id !== id)
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editing) {
      setEnquiries((previous) =>
        previous.map((enquiry) =>
          enquiry.id === editing.id
            ? {
                ...enquiry,
                ...form,
              }
            : enquiry
        )
      );
    } else {
      const newEnquiry: Enquiry = {
        id: Date.now().toString(),
        ...form,
        createdAt: new Date().toISOString().split("T")[0],
      };

      setEnquiries((previous) => [newEnquiry, ...previous]);
    }

    setShowModal(false);
    setEditing(null);
    setForm(initialForm);
  };

  const statusStyles: Record<EnquiryStatus, string> = {
    new: "bg-yellow-100 text-yellow-800",
    contacted: "bg-blue-100 text-blue-800",
    enrolled: "bg-green-100 text-green-800",
    closed: "bg-red-100 text-red-800",
  };

  return (
    <div className="ml-64 flex-1 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Enquiries Management
          </h1>

          <Button onClick={openNewEnquiry} className="flex items-center gap-2">
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Enquiry
          </Button>
        </div>

        <Card className="mb-6">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="font-medium text-gray-900">All Enquiries</h2>
            <span className="text-sm text-gray-500">
              {enquiries.length} enquiries
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full rounded-md">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Name</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Email</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Course</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Status</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Created</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Actions</th>
                </tr>
              </thead>

              <tbody>
                {enquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="border-b transition-colors hover:bg-gray-50"
                  >
                    <td className="p-3 font-medium text-gray-900">
                      {enquiry.name}
                    </td>
                    <td className="p-3 text-sm text-gray-500">
                      {enquiry.email}
                    </td>
                    <td className="p-3 text-sm text-gray-500">
                      {enquiry.interestedCourse}
                    </td>
                    <td className="p-3">
                      <span
                        className={cn(
                          "rounded px-2 py-1 text-xs font-medium capitalize",
                          statusStyles[enquiry.status]
                        )}
                      >
                        {enquiry.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-500">
                      {enquiry.createdAt}
                    </td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mr-2 text-red-600 hover:text-red-500"
                        onClick={() => handleDelete(enquiry.id)}
                      >
                        Delete
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80"
                        onClick={() => openEditEnquiry(enquiry)}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}

                {enquiries.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-8 text-center text-gray-500"
                    >
                      No enquiries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Card className="p-6">
                <h2 className="mb-5 text-xl font-bold text-gray-900">
                  {editing ? "Update Enquiry" : "New Enquiry"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    required
                    className="w-full rounded-md border border-input bg-background p-2 text-sm"
                  />

                  <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    className="w-full rounded-md border border-input bg-background p-2 text-sm"
                  />

                  <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-md border border-input bg-background p-2 text-sm"
                  />

                  <input
                    placeholder="Interested course"
                    value={form.interestedCourse}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        interestedCourse: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-md border border-input bg-background p-2 text-sm"
                  />

                  <textarea
                    placeholder="Message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full resize-y rounded-md border border-input bg-background p-2 text-sm"
                  />

                  {editing && (
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          status: e.target.value as EnquiryStatus,
                        })
                      }
                      className="w-full rounded-md border border-input bg-background p-2 text-sm"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="enrolled">Enrolled</option>
                      <option value="closed">Closed</option>
                    </select>
                  )}

                  <div className="flex gap-3 pt-3">
                    <Button type="submit" className="flex-1">
                      {editing ? "Update Enquiry" : "Submit Enquiry"}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
