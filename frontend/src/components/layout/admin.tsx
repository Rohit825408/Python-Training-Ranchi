import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface AdminLayoutProps {
  children: ReactNode;
}

export const AdminLayout = ({
  children,
}: AdminLayoutProps) => {
  return (
    <div className="min-h-screen bg-sidebar">
      <aside
        className="fixed left-0 top-0 h-full w-64 bg-sidebar/95 border-r border-border flex-shrink-0 transition-transform duration-300 sm:translate-x-0 md:translate-x-0"
        style={{ transform: "translateX(0)" }}
      >
        <div className="h-full flex flex-col p-4 pt-6">
          <div className="flex-shrink-0 mb-8">
            <Image
              src="/python-training-logo.svg"
              alt="Python Training Ranchi"
              width={40}
              height={40}
              className="rounded-md"
            />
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
        {children}
      </div>
    </div>
  );
};